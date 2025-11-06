import connect from "../../../../../lib/mongoose.js";
import Department from "../../../../../models/Department.js";
import Course from "../../../../../models/Course.js";
import Student from "../../../../../models/Student.js";
import Faculty from "../../../../../models/Faculty.js";
import { NextResponse } from "next/server";

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { type, data } = body || {};
    if (!type || !data) {
      return NextResponse.json(
        { ok: false, error: "type and data required" },
        { status: 400 }
      );
    }

    await connect();
    const dept = await Department.findById(id);
    if (!dept)
      return NextResponse.json(
        { ok: false, error: "department not found" },
        { status: 404 }
      );

    let created;
    if (type === "course") {
      created = await Course.create({ ...data, department: dept._id });
      dept.courses.push(created._id);
    } else if (type === "student") {
      created = await Student.create({ ...data, department: dept._id });
      dept.students.push(created._id);
    } else if (type === "faculty") {
      created = await Faculty.create({ ...data, department: dept._id });
      dept.faculty.push(created._id);
    } else {
      return NextResponse.json(
        { ok: false, error: "unknown type" },
        { status: 400 }
      );
    }

    await dept.save();
    return NextResponse.json({ ok: true, created });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}
