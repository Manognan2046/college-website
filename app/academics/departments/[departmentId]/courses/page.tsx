/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import connect from "../../../../../lib/mongoose.js";
import Department from "@/models/Department.js";
import Link from "next/link";

export default async function CoursesPage({
  params,
}: {
  params: { departmentId: string };
}) {
  const { departmentId } = params;
  await connect();
  const dept = (await Department.findOne({ code: departmentId })
    .populate("courses")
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
      <h1 className="text-2xl font-bold mb-4">Courses — {dept.name}</h1>
      {dept.courses && dept.courses.length ? (
        <ul className="space-y-3">
          {dept.courses.map((c: any) => (
            <li key={c._id}>
              <Link
                href={`/academics/departments/${departmentId}/courses/${c._id}`}
                className="text-blue-600 hover:underline"
              >
                {c.title || c.name || c.code}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No courses available.</p>
      )}
    </main>
  );
}
