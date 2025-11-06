/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";

export default async function PlacementsPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .lean()
    .exec()) as unknown as {
    name?: string;
  };
  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  const placements: any[] = (dept as any).placements || [];

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Placements — {dept.name}</h1>
      {placements.length ? (
        <ul className="space-y-3">
          {placements.map((pl: any, i: number) => (
            <li key={i} className="text-gray-800">
              <div className="font-medium">{pl.company}</div>
              <div className="text-sm text-gray-600">
                {pl.year} — {pl.package ?? ""}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No placement records available.</p>
      )}
    </main>
  );
}
