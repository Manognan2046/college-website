import connect from "../../../lib/mongoose.js";
import Department from "../../../models/Department.js";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connect();
    const departments = await Department.find({})
      .populate("courses", "code title")
      .populate("faculty", "name designation")
      .populate("students", "name rollNumber")
      .lean();
    return NextResponse.json({ ok: true, departments });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, code, description } = body || {};
    if (!name) {
      return NextResponse.json(
        { ok: false, error: "name required" },
        { status: 400 }
      );
    }

    await connect();
    const dept = await Department.create({ name, code, description });
    return NextResponse.json({ ok: true, department: dept }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}
