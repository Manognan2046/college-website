import React from "react";
import connect from "../../../../lib/mongoose.js";
import Department from "../../../../models/Department.js";
import DepartmentNavbar from "../components/DepartmentNavbar";
import MyFooter from "@/components/MyFooter";

type Props = {
  children: React.ReactNode;
  params: Promise<{ departmentId: string }>;
};

export default async function DepartmentLayout({ children, params }: Props) {
  const { departmentId } = await params;
  await connect();

  const dept = await Department.findOne({ code: departmentId })
    .populate("courses")
    .populate("faculty")
    .populate("students")
    .populate("projects")
    .populate("publications")
    .lean()
    .exec();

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
    <div>
      <header className="sticky top-0 z-50 bg-white/5 backdrop-blur">
        <DepartmentNavbar dept={JSON.parse(JSON.stringify(dept))} />
      </header>
      <div>{children}</div>
      <MyFooter />
    </div>
  );
}
