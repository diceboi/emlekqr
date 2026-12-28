import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "A partner jelentkezés jelenleg szünetel." },
    { status: 403 }
  );
}
