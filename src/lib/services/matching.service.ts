import { LiveLessonRepository } from "../repositories/implementations/live-lesson.repository.impl";
import { UserRepository } from "../repositories/implementations/user.repository.impl";
import { LiveLessonRequest } from "../types/live-lesson";

export class MatchingService {
  private liveLessonRepo = new LiveLessonRepository();
  private userRepo = new UserRepository();

  async createLiveLessonRequest(
    userId: string,
    subject: string,
    description: string
  ): Promise<{ success: boolean; request?: LiveLessonRequest; error?: string }> {
    // Create the request
    const request = await this.liveLessonRepo.create({
      userId,
      instructorId: null,
      subject,
      description,
      status: "pending",
      assignedAt: null,
    });

    // Find available instructor (first instructor in the list)
    const instructors = await this.userRepo.findAll();
    const instructor = instructors.find((u) => u.role === "instructor");

    if (!instructor) {
      return {
        success: false,
        error: "No instructor available",
      };
    }

    // Simulate matching delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Assign instructor
    const updatedRequest = await this.liveLessonRepo.update(request.id, {
      instructorId: instructor.id,
      status: "assigned",
      assignedAt: new Date(),
    });

    if (!updatedRequest) {
      return {
        success: false,
        error: "Failed to assign instructor",
      };
    }

    // Simulate notification to instructor
    console.log(
      `[NOTIFICATION] Instructor ${instructor.name} has been assigned to live lesson request: ${subject}`
    );

    return {
      success: true,
      request: updatedRequest,
    };
  }

  async getLiveLessonRequests(userId: string): Promise<LiveLessonRequest[]> {
    return this.liveLessonRepo.findByUserId(userId);
  }

  async getInstructorRequests(instructorId: string): Promise<LiveLessonRequest[]> {
    return this.liveLessonRepo.findByInstructorId(instructorId);
  }
}

