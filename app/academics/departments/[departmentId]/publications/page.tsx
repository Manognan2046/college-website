/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";
import Link from "next/link";

export default async function PublicationsPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .populate("publications")
    .lean()
    .exec()) as unknown as {
    _id: string;
    name?: string;
    publications?: any[];
  } | null;

  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Publications — {dept.name}</h1>
      {dept.publications && dept.publications.length ? (
        <ul className="space-y-3">
          {dept.publications.map((pub: any) => (
            <li key={pub._id}>
              <Link
                href={`/academics/departments/${departmentId}/publications/${pub._id}`}
                className="text-blue-600 hover:underline"
              >
                {pub.title}
              </Link>
              <div className="text-sm text-gray-600">
                {pub.venue} — {pub.year}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No publications found.</p>
      )}
    </main>
  );
}
