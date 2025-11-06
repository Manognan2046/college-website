/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";

export default async function ResearchPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .lean()
    .exec()) as unknown as {
    _id: string;
    name?: string;
  } | null;
  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  const areas: string[] = (dept as any).researchAreas || [];

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Research — {dept.name}</h1>
      {areas.length ? (
        <ul className="space-y-3">
          {areas.map((a, i) => (
            <li key={i} id={`area-${i}`} className="text-gray-800">
              {a}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No research areas listed.</p>
      )}
    </main>
  );
}
