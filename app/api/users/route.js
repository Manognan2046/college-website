import connectionToDB from "../../../lib/mongoose";
import User from "../../../models/User";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await connectionToDB();
    const { name, email } = await request.json();
    const newUser = new User();
    await newUser.save();
    return NextResponse.json(newUser, { status: 201 });
  } catch (e) {
    console.log(e);
  }
}
