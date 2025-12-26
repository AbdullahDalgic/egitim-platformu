import { NextResponse } from "next/server";
import { CourseRepository } from "@/lib/repositories/implementations/course.repository.impl";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const courseRepo = new CourseRepository();
  const userRepo = new UserRepository();
  const courses = await courseRepo.findAll();

  const coursesWithInstructor = await Promise.all(
    courses.map(async (course) => {
      const instructor = await userRepo.findById(course.instructorId);
      return {
        ...course,
        instructorName: instructor?.name || "Unknown",
      };
    })
  );

  return NextResponse.json(coursesWithInstructor);
}

