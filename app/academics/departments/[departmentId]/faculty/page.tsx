/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";
import Link from "next/link";

export default async function FacultyPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .populate("faculty")
    .lean()
    .exec()) as unknown as {
    _id: string;
    name?: string;
    code?: string;
    description?: string;
    courses?: any[];
    faculty?: any[];
    students?: any[];
  } | null;

  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Faculty — {dept.name}</h1>
      {dept.faculty && dept.faculty.length ? (
        <ul className="space-y-3">
          {dept.faculty.map((f: any) => (
            <li key={f._id}>
              <Link
                href={`/academics/departments/${departmentId}/faculty/${f._id}`}
                className="text-blue-600 hover:underline"
              >
                {f.name}
              </Link>
              <div className="text-sm text-gray-600">{f.designation}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No faculty listed.</p>
      )}
    </main>
  );
}
