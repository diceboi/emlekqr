import { NextResponse } from "next/server";

export const POST = async () => {
  return NextResponse.json(
    { error: "Az új regisztráció jelenleg szünetel." },
    { status: 403 }
  );
};