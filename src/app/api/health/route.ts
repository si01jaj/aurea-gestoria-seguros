import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({
      status: "ok",
      database: "sqlite",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Healthcheck error:", error);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
