/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";
import Link from "next/link";

export default async function StudentsPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .populate("students")
    .lean()
    .exec()) as unknown as {
    _id: string;
    name?: string;
    students?: any[];
  } | null;
  if (!dept) return <div className="py-20 px-4">Department not found</div>;

  return (
    <main className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Students — {dept.name}</h1>
      {dept.students && dept.students.length ? (
        <ul className="space-y-3">
          {dept.students.map((s: any) => (
            <li key={s._id}>
              <Link
                href={`/academics/departments/${departmentId}/students/${s._id}`}
                className="text-blue-600 hover:underline"
              >
                {s.name}
              </Link>
              <div className="text-sm text-gray-600">Roll: {s.rollNumber}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No students found.</p>
      )}
    </main>
  );
}
