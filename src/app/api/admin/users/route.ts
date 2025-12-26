import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userRepo = new UserRepository();
  const users = await userRepo.findAll();

  // Remove password from response
  const usersWithoutPassword = users.map(({ password, ...user }) => ({
    ...user,
    createdAt:
      user.createdAt instanceof Date
        ? user.createdAt.toISOString()
        : user.createdAt,
  }));

  return NextResponse.json(usersWithoutPassword);
}
