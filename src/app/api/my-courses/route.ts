import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { UserCourseRepository } from "@/lib/repositories/implementations/user-course.repository.impl";
import { CourseRepository } from "@/lib/repositories/implementations/course.repository.impl";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "user") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userCourseRepo = new UserCourseRepository();
  const courseRepo = new CourseRepository();
  const userRepo = new UserRepository();

  // Get all user courses for this user
  const userCourses = await userCourseRepo.findByUserId(session.userId);

  const coursesWithDetails = await Promise.all(
    userCourses.map(async (uc) => {
      const course = await courseRepo.findById(uc.courseId);
      if (!course) {
        return null;
      }

      const instructor = await userRepo.findById(course.instructorId);
      return {
        ...course,
        instructorName: instructor?.name || "Unknown",
        purchasedAt:
          uc.purchasedAt instanceof Date
            ? uc.purchasedAt.toISOString()
            : uc.purchasedAt,
      };
    })
  );

  return NextResponse.json(coursesWithDetails.filter(Boolean));
}
