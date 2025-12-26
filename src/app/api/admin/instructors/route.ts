import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";
import { CourseRepository } from "@/lib/repositories/implementations/course.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userRepo = new UserRepository();
  const courseRepo = new CourseRepository();
  const allUsers = await userRepo.findAll();

  const instructors = allUsers.filter((user) => user.role === "instructor");

  const instructorsWithStats = await Promise.all(
    instructors.map(async (instructor) => {
      const courses = await courseRepo.findByInstructorId(instructor.id);
      return {
        id: instructor.id,
        email: instructor.email,
        name: instructor.name,
        role: instructor.role,
        courseCount: courses.length,
        createdAt:
          instructor.createdAt instanceof Date
            ? instructor.createdAt.toISOString()
            : instructor.createdAt,
      };
    })
  );

  return NextResponse.json(instructorsWithStats);
}
