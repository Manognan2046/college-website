import { NextResponse } from "next/server";
import connect from "../../../lib/mongoose";
import User from "../../../models/User";

// GET /api/mongoose-example  -> list users (limit 50)
export async function GET() {
  try {
    await connect();
    const users = await User.find({}).limit(50).lean();
    return NextResponse.json({ ok: true, users });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

// POST /api/mongoose-example  -> create a user { name, email }
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email } = body;
    if (!email) {
      return NextResponse.json(
        { ok: false, error: "email required" },
        { status: 400 }
      );
    }

    await connect();
    const user = await User.create({ name, email });
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}
