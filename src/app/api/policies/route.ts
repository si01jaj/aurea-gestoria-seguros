import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
  }

  const where = user.role === "BROKER" ? {} : { userId: user.id };

  const policies = await prisma.policy.findMany({
    where,
    include: {
      user: {
        select: { name: true, email: true, companyName: true },
      },
    },
    orderBy: { renewalDate: "asc" },
  });

  return NextResponse.json({ policies });
}
