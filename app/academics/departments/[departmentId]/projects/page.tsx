/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";
import Link from "next/link";

export default async function ProjectsPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .populate("projects")
    .lean()
    .exec()) as unknown as {
    _id: string;
    name?: string;
    projects?: any[];
  } | null;

  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Projects — {dept.name}</h1>
      {dept.projects && dept.projects.length ? (
        <ul className="space-y-3">
          {dept.projects.map((p: any) => (
            <li key={p._id}>
              <Link
                href={`/academics/departments/${departmentId}/projects/${p._id}`}
                className="text-blue-600 hover:underline"
              >
                {p.title}
              </Link>
              <div className="text-sm text-gray-600">
                {p.fundingAgency} — {p.amount ?? ""}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No projects found.</p>
      )}
    </main>
  );
}
