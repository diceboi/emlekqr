import { NextResponse } from "next/server";

export const POST = async () => {
  return NextResponse.json(
    { error: "A partner regisztráció jelenleg szünetel." },
    { status: 403 }
  );
};
