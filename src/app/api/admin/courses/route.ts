import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { CourseRepository } from "@/lib/repositories/implementations/course.repository.impl";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const courseRepo = new CourseRepository();
  const userRepo = new UserRepository();
  const courses = await courseRepo.findAll();

  const coursesWithInstructor = await Promise.all(
    courses.map(async (course) => {
      const instructor = await userRepo.findById(course.instructorId);
      return {
        ...course,
        instructorName: instructor?.name || "Unknown",
        instructorEmail: instructor?.email || "Unknown",
        createdAt:
          course.createdAt instanceof Date
            ? course.createdAt.toISOString()
            : course.createdAt,
      };
    })
  );

  return NextResponse.json(coursesWithInstructor);
}
