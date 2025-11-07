import React from "react";
import Link from "next/link";

const UpdatesPageTemplate = ({
  params,
}: {
  params: { updatesPageId: string };
}) => {
  const linkNames = [params.updatesPageId];
  const heading = params.updatesPageId.split("-").map((h) => h.toUpperCase());
  return (
    <div className="min-h-screen">
      <h1 className="bg-blue-300 py-2 pb-5 px-6 pt-6 font-bold text-2xl select-none font-mono border-accent text-start text-white">
        {heading.map((el) => {
          return <span key={el}>{el + " "}</span>;
        })}
      </h1>
    </div>
  );
};

export default UpdatesPageTemplate;
