import mongoose from "mongoose";
import connect from "@/lib/mongoose.js";
import StudentLoginDetails from "@/models/StudentLoginDetails.js";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing credentials" },
        { status: 400 }
      );
    }

    await connect();
    const login = await StudentLoginDetails.findOne({ email: email }).populate(
      "student"
    );

    if (!login) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const supplied = String(password || "");

    // Try to compare using bcrypt if available, otherwise fall back to plain text compare.
    let matched = false;
    try {
      const bcrypt = await import("bcryptjs");
      if (login.password && typeof login.password === "string") {
        matched = await bcrypt.compare(supplied, login.password);
      }
    } catch (e) {
      matched = login.password === supplied;
    }

    if (!matched) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const students = Array.isArray(login.student)
      ? login.student.map((s) => (s && s._id ? s._id.toString() : String(s)))
      : [];

    const primaryStudent = students.length ? students[0] : null;

    return NextResponse.json({ ok: true, email, students, primaryStudent });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
