import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { MatchingService } from "@/lib/services/matching.service";

export async function POST(request: Request) {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "user") {
    return NextResponse.json(
      { error: "Only users can request live lessons" },
      { status: 403 }
    );
  }

  try {
    const { subject, description } = await request.json();

    if (!subject || !description) {
      return NextResponse.json(
        { error: "Subject and description are required" },
        { status: 400 }
      );
    }

    const matchingService = new MatchingService();
    const result = await matchingService.createLiveLessonRequest(
      session.userId,
      subject,
      description
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      request: result.request,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

