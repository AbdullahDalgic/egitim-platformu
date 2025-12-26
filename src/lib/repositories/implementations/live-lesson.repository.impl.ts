import { ILiveLessonRepository } from "../live-lesson.repository";
import { LiveLessonRequest } from "../../types/live-lesson";
import { liveLessonRequests } from "../../store";

export class LiveLessonRepository implements ILiveLessonRepository {
  async findById(id: string): Promise<LiveLessonRequest | null> {
    return liveLessonRequests.find((r) => r.id === id) || null;
  }

  async findByUserId(userId: string): Promise<LiveLessonRequest[]> {
    return liveLessonRequests.filter((r) => r.userId === userId);
  }

  async findByInstructorId(instructorId: string): Promise<LiveLessonRequest[]> {
    return liveLessonRequests.filter((r) => r.instructorId === instructorId);
  }

  async findAll(): Promise<LiveLessonRequest[]> {
    return liveLessonRequests;
  }

  async create(
    requestData: Omit<LiveLessonRequest, "id" | "requestedAt">
  ): Promise<LiveLessonRequest> {
    const newRequest: LiveLessonRequest = {
      ...requestData,
      id: String(Date.now() + Math.random()),
      requestedAt: new Date(),
    };
    liveLessonRequests.push(newRequest);
    return newRequest;
  }

  async update(
    id: string,
    data: Partial<LiveLessonRequest>
  ): Promise<LiveLessonRequest | null> {
    const index = liveLessonRequests.findIndex((r) => r.id === id);
    if (index === -1) return null;

    liveLessonRequests[index] = { ...liveLessonRequests[index], ...data };
    return liveLessonRequests[index];
  }
}

