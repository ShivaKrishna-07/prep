import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import AppChrome from "@/components/AppChrome";
import Banner from "@/components/banner/Banner";
import HomePage from "@/components/banner/Home";
import { Landing } from "@/components/landing/Landing";
import dotenv from "dotenv";

const DESCRIPTION =
  "Notes, syllabus and past papers for your university, branch and subject, and AI that finds the questions your exam keeps asking. Other apps know your notes. Prep knows your exam.";

export const metadata: Metadata = {
  title: "Prep · Know your exam",
  description: DESCRIPTION,
  openGraph: {
    title: "Prep · Know your exam",
    description: DESCRIPTION,
    type: "website",
    images: [{ url: "/media/prep-film-poster.jpg", width: 1920, height: 1080, alt: "Prep: the exam is tomorrow at 10 AM" }],
  },
  twitter: { card: "summary_large_image", title: "Prep · Know your exam", description: DESCRIPTION, images: ["/media/prep-film-poster.jpg"] },
};

// "/" is two pages: visitors who aren't signed in get the landing (with its own bar and footer); a signed-in
// student gets the app's home, the resources, inside the app's chrome as before.
export default async function Home() {
  const { userId } = await auth();
  if (!userId) return <Landing />;

  dotenv.config();
  return (
    <AppChrome>
      <div className="ooverscroll-contain">
        <HomePage />
        <Banner />
      </div>
    </AppChrome>
  );
}
