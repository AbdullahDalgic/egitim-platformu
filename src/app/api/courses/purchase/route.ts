import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { PaymentService } from "@/lib/services/payment.service";

export async function POST(request: Request) {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.role !== "user") {
    return NextResponse.json(
      { error: "Only users can purchase courses" },
      { status: 403 }
    );
  }

  try {
    const { courseId, provider } = await request.json();

    if (!courseId) {
      return NextResponse.json(
        { error: "Course ID is required" },
        { status: 400 }
      );
    }

    const paymentService = new PaymentService();
    const result = await paymentService.processPayment(
      session.userId,
      courseId,
      provider || "mock"
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      payment: result.payment,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

