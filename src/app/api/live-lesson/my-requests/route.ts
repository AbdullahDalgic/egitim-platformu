import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { MatchingService } from "@/lib/services/matching.service";
import { UserRepository } from "@/lib/repositories/implementations/user.repository.impl";

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const matchingService = new MatchingService();
  const userRepo = new UserRepository();

  let requests;

  if (session.role === "user") {
    requests = await matchingService.getLiveLessonRequests(session.userId);
  } else if (session.role === "instructor") {
    requests = await matchingService.getInstructorRequests(session.userId);
  } else {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const requestsWithDetails = await Promise.all(
    requests.map(async (req) => {
      const user = await userRepo.findById(req.userId);
      const instructor = req.instructorId
        ? await userRepo.findById(req.instructorId)
        : null;

      return {
        ...req,
        userName: user?.name || "Unknown",
        instructorName: instructor?.name || null,
      };
    })
  );

  return NextResponse.json(requestsWithDetails);
}

