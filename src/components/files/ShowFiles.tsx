"use client";

import React, { useEffect, useState } from "react";
import { filterPdfs, unslugify } from "@/lib/utils";
import Header from "./Header";
import SearchBar from "./SearchBar";
import PdfCard from "./PdfCard";
import { useParams, usePathname } from "next/navigation";
import { drive_v3 } from "googleapis";
import { FaYoutube } from "react-icons/fa";
import Link from "next/link";
import { youtubeLinks } from "@/data/youtube";

type SchemaFile = drive_v3.Schema$File;

interface FilesPageProps {
  files: SchemaFile[];
}
interface ParamsProps {
  branch: string;
  notes: string;
  subject: string;
}

export interface Pdf {
  name: string;
  webViewLink: string;
}

const ShowFiles = ({ files }: FilesPageProps) => {
  const params = useParams() as {
    branch: string;
    subject: string;
    year: string;
  };
  const pathname = usePathname();
  const isNotesPage = pathname.startsWith("/notes");
  const [YtLink, setYtLink] = useState("");
  const [YtChannel, setYtChannel] = useState("");

  const { subject, branch, year } = params;
  useEffect(() => {
    const subjectData = youtubeLinks[year]?.[subject];

    const finalLink = subjectData?.link?.trim()
      ? subjectData.link
      : "https://www.youtube.com";
    const finalChannel = subjectData?.channel?.trim()
      ? subjectData.channel
      : "Youtube Learning";
    setYtLink(finalLink);
    setYtChannel(finalChannel);
  }, [pathname, subject, year]);

  let heading = `${branch.toUpperCase()} Syllabus`;
  if (isNotesPage) {
    heading = `${unslugify(subject)} Notes`;
  }

  const [searchQuery, setSearchQuery] = useState("");

  const filteredPdfs = filterPdfs(files, searchQuery);
  console.log("Result", subject);

  return (
    <div className="min-h-screen text-foreground px-5 py-8 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Header heading={heading} tag="files" total={filteredPdfs.length} />

        {/* YouTube Recommendation Card */}
        {isNotesPage && (
          <div className="surface rounded-card overflow-hidden flex items-center justify-between gap-4 mt-4 mb-6 p-4 pr-5 animate-rise [animation-delay:40ms] bg-gradient-to-r from-[#EFEBE1]/70 via-card to-card dark:from-sunken">
            <div className="flex items-center space-x-4 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card">
                <FaYoutube size={22} />
              </div>
              <div className="min-w-0">
                <p className="eyebrow">Recommended Channel</p>
                <p className="text-base font-bold tracking-snug truncate">
                  {YtChannel}
                </p>
              </div>
            </div>
            <Link
              href={YtLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink h-9 px-4 shrink-0"
            >
              Watch
            </Link>
          </div>
        )}

        <SearchBar
          placeholder="Search files..."
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="stagger space-y-3">
          {filteredPdfs.map((pdf: Pdf, index: number) => (
            <PdfCard key={index} {...pdf} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowFiles;
