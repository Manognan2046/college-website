import React from "react";
import Link from "next/link";

const UpdatesPageTemplate = async ({
  params,
}: {
  params: { updatesPageId: string };
}) => {
  const linkNames = [
    ["Google", "https://www.google.com"],
    ["Youtube", "https://www.youtube.com"],
    ["Zoom", "https://www.zoom.com"],
  ];
  const myparams = await params;
  let heading = myparams.updatesPageId.split("-");
  for (let i = 0; i < heading.length; i++) {
    heading[i] = heading[i].toUpperCase();
  }
  return (
    <div className="min-h-screen">
      <h1 className="bg-blue-300 py-2 pb-5 px-6 pt-6 font-bold text-2xl select-none font-mono border-accent text-start text-white">
        {heading.map((el) => {
          return <span key={el}>{el + " "}</span>;
        })}
      </h1>
      <ul className="mx-5 my-6">
        {linkNames.map((el) => {
          return (
            <li
              key={el[1]}
              className="flex gap-x-1 text-2xl mx-2 wrap-break-word my-2"
            >
              <div className="w-3 h-3 bg-blue-white border-2 border-blue-400 rounded-full mx-2 my-auto" />
              <Link className="hover:underline cursor-pointer" href={el[1]}>
                {el[0]}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UpdatesPageTemplate;
