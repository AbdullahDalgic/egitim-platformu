import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { UserCourseRepository } from "@/lib/repositories/implementations/user-course.repository.impl";
import { CourseRepository } from "@/lib/repositories/implementations/course.repository.impl";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";
import { PaymentRepository } from "@/lib/repositories/implementations/payment.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userCourseRepo = new UserCourseRepository();
  const courseRepo = new CourseRepository();
  const userRepo = new UserRepository();
  const paymentRepo = new PaymentRepository();

  // Get all user courses (purchases)
  const allUserCourses = await userCourseRepo.findAll();

  const purchasesWithDetails = await Promise.all(
    allUserCourses.map(async (uc) => {
      const course = await courseRepo.findById(uc.courseId);
      const user = await userRepo.findById(uc.userId);
      const payments = await paymentRepo.findByUserId(uc.userId);
      const payment = payments.find((p) => p.courseId === uc.courseId);

      if (!course || !user) {
        return null;
      }

      const instructor = await userRepo.findById(course.instructorId);

      return {
        id: `${uc.userId}-${uc.courseId}`,
        userId: uc.userId,
        userName: user.name,
        userEmail: user.email,
        courseId: uc.courseId,
        courseTitle: course.title,
        courseDescription: course.description,
        instructorName: instructor?.name || "Unknown",
        price: course.price,
        purchasedAt:
          uc.purchasedAt instanceof Date
            ? uc.purchasedAt.toISOString()
            : uc.purchasedAt,
        paymentId: payment?.id || null,
        paymentStatus: payment?.status || null,
        paymentProvider: payment?.provider || null,
      };
    })
  );

  // Sort by purchase date, newest first
  purchasesWithDetails.sort((a, b) => {
    if (!a || !b) return 0;
    const dateA = new Date(a.purchasedAt).getTime();
    const dateB = new Date(b.purchasedAt).getTime();
    return dateB - dateA;
  });

  return NextResponse.json(purchasesWithDetails.filter(Boolean));
}
