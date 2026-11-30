import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const name = String(body.name || "").trim();
    const dniNie = String(body.dniNie || "").trim().toUpperCase();
    const phone = String(body.phone || "").trim();
    const companyName = body.companyName ? String(body.companyName).trim() : null;

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: "Nombre, correo electrónico y contraseña son obligatorios." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres." },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Ya existe una cuenta registrada con este correo electrónico." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashPassword(password),
        name,
        dniNie,
        phone,
        companyName,
        role: "CLIENT",
      },
    });

    await createSession(user.id, user.role);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          dniNie: user.dniNie,
          phone: user.phone,
          companyName: user.companyName,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error en register:", error);
    return NextResponse.json({ error: "Error interno al crear la cuenta." }, { status: 500 });
  }
}
