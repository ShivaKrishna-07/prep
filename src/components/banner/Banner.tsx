import React from "react";
import Card from "./Card";

const Banner = () => {
  return (
    <div id="learn" className="min-h-screen px-5 py-10 pt-24 md:px-10">
      <h1 className="page-title text-center md:text-5xl">
        Our Resources
      </h1>

      <div className="stagger grid grid-cols-1 sm:grid-cols-2 justify-items-center m-auto gap-5 w-full max-w-[860px] py-10">
        <Card title="Notes" link="/notes" />
        <Card title="Syllabus" link="/syllabus" />
        <Card title="PYQs" link="/pyqs" />
        <Card title="Results" link="results" />
      </div>
    </div>
  );
};

export default Banner;
