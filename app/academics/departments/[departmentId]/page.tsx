/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/ban-ts-comment */
import React from "react";
import connect from "../../../../lib/mongoose.js";
import Department from "../../../../models/Department.js";
import Course from "../../../../models/Course.js";
import Student from "../../../../models/Student.js";
import Faculty from "../../../../models/Faculty.js";

type Props = {
  params: Promise<{ departmentId: string }>;
};

export default async function DepartmentPage({ params }: Props) {
  const { departmentId } = await params;

  await connect();

  const dept = (await Department.findOne({ code: departmentId })
    .populate({ path: "courses", model: Course })
    .populate({ path: "faculty", model: Faculty })
    .populate({ path: "students", model: Student })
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

  if (!dept) {
    return (
      <div className="py-20 px-4">
        <h1 className="text-3xl font-bold text-center">Department not found</h1>
        <p className="mt-4 text-center">
          No department matches ID: {departmentId}
        </p>
      </div>
    );
  }

  return (
    <>
      <main className="max-w-6xl mx-auto py-12 px-4">
        <header className="bg-blue-50 rounded-md p-8 mb-8">
          <h1 className="text-4xl font-extrabold">{dept.name}</h1>
          {dept.code && (
            <p className="text-sm text-gray-600">Code: {dept.code}</p>
          )}
          {dept.description && (
            <p className="mt-3 text-gray-700">{dept.description}</p>
          )}
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-1 bg-white shadow rounded p-6">
            <h2 className="text-2xl font-semibold mb-3">Courses</h2>
            {dept.courses && dept.courses.length ? (
              <ul className="space-y-3">
                {dept.courses.map((c: any) => (
                  <li key={c._id} className="border-l-4 border-blue-200 pl-3">
                    <div className="font-medium">
                      {c.title}{" "}
                      <span className="text-sm text-gray-500">({c.code})</span>
                    </div>
                    {c.credits != null && (
                      <div className="text-sm text-gray-500">
                        Credits: {c.credits}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No courses added yet.</p>
            )}
          </div>

          <div className="bg-white shadow rounded p-6">
            <h2 className="text-2xl font-semibold mb-3">Faculty</h2>
            {dept.faculty && dept.faculty.length ? (
              <ul className="space-y-3">
                {dept.faculty.map((f: any) => (
                  <li key={f._id} className="flex flex-col">
                    <div className="font-medium">{f.name}</div>
                    <div className="text-sm text-gray-500">
                      {f.designation}
                      {f.email ? ` — ${f.email}` : ""}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No faculty listed yet.</p>
            )}
          </div>

          <div className="bg-white shadow rounded p-6">
            <h2 className="text-2xl font-semibold mb-3">Students</h2>
            {dept.students && dept.students.length ? (
              <ul className="space-y-3">
                {dept.students.map((s: any) => (
                  <li key={s._id} className="flex flex-col">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-sm text-gray-500">
                      {s.rollNumber}
                      {s.year ? ` — Year ${s.year}` : ""}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No students enrolled yet.</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
