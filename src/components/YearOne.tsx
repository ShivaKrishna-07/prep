"use client";
import { drive_v3 } from "googleapis";
import SubjectCard from "./SubjectCard";
import Header from "./files/Header";
import { useState } from "react";
import SearchBar from "./files/SearchBar";
import { filterFolders } from "@/lib/utils";

type Props = {
  folders: drive_v3.Schema$File[] ;
};

const YearOne = ({folders}:Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredFolders = filterFolders(folders, searchQuery);
  return(
    <>
      <div className="min-h-screen px-5 py-8 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Header
          heading={"Select your Subject"}
          tag="subjects"
          total={folders.length}
        />
        <SearchBar placeholder="Search branch" searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="stagger flex flex-col gap-3">
          {filteredFolders.map((folder:any) => (
            <SubjectCard
              branch={"all-branches"}
              key={folder.id}
              folder={folder}
            />
          ))}
        </div>
      </div>
    </div>
    </>
  )
};

export default YearOne;
