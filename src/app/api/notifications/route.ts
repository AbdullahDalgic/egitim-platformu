import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { MatchingService } from "@/lib/services/matching.service";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // Only instructors get notifications
  if (session.role !== "instructor") {
    return NextResponse.json([]);
  }

  const matchingService = new MatchingService();
  const userRepo = new UserRepository();

  // Get all requests assigned to this instructor
  const requests = await matchingService.getInstructorRequests(session.userId);

  const notifications = await Promise.all(
    requests.map(async (req) => {
      const user = await userRepo.findById(req.userId);

      return {
        id: req.id,
        type: "live_lesson_request",
        title: "Yeni Canlı Ders Talebi",
        message: `${user?.name || "Bir öğrenci"} "${
          req.subject
        }" konusunda canlı ders talep etti`,
        requestId: req.id,
        userId: req.userId,
        userName: user?.name || "Unknown",
        subject: req.subject,
        description: req.description,
        status: req.status,
        createdAt: req.assignedAt || req.requestedAt,
        read: false, // In a real app, this would be stored in a database
      };
    })
  );

  // Sort by creation date, newest first
  notifications.sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateB - dateA;
  });

  return NextResponse.json(notifications);
}
