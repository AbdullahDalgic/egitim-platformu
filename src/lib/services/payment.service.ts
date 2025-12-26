import { PaymentRepository } from "../repositories/implementations/payment.repository.impl";
import { UserCourseRepository } from "../repositories/implementations/user-course.repository.impl";
import { CourseRepository } from "../repositories/implementations/course.repository.impl";
import { Payment } from "../types/payment";

export class PaymentService {
  private paymentRepo = new PaymentRepository();
  private userCourseRepo = new UserCourseRepository();
  private courseRepo = new CourseRepository();

  async processPayment(
    userId: string,
    courseId: string,
    provider: Payment["provider"] = "mock"
  ): Promise<{ success: boolean; payment?: Payment; error?: string }> {
    // Check if course exists
    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      return { success: false, error: "Course not found" };
    }

    // Check if user already purchased the course
    const existingPurchase = await this.userCourseRepo.findByUserAndCourse(
      userId,
      courseId
    );
    if (existingPurchase) {
      return { success: false, error: "Course already purchased" };
    }

    // Simulate payment processing
    const payment = await this.paymentRepo.create({
      userId,
      courseId,
      amount: course.price,
      provider,
      status: "pending",
    });

    // Simulate payment success (in real app, this would be async webhook)
    // For demo, we'll simulate success immediately
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate processing delay

    const updatedPayment = await this.paymentRepo.update(payment.id, {
      status: "success",
    });

    if (!updatedPayment) {
      return { success: false, error: "Payment processing failed" };
    }

    // Assign course to user
    await this.userCourseRepo.create({
      userId: String(userId),
      courseId: String(courseId),
    });

    // Verify the course was assigned
    const verifyPurchase = await this.userCourseRepo.findByUserAndCourse(
      String(userId),
      String(courseId)
    );

    if (!verifyPurchase) {
      return { success: false, error: "Failed to assign course to user" };
    }

    return { success: true, payment: updatedPayment };
  }

  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return this.paymentRepo.findByUserId(userId);
  }
}
