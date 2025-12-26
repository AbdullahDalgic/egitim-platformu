import { LiveLessonRequest } from "../types/live-lesson";

export interface ILiveLessonRepository {
  findById(id: string): Promise<LiveLessonRequest | null>;
  findByUserId(userId: string): Promise<LiveLessonRequest[]>;
  findByInstructorId(instructorId: string): Promise<LiveLessonRequest[]>;
  findAll(): Promise<LiveLessonRequest[]>;
  create(request: Omit<LiveLessonRequest, "id" | "requestedAt">): Promise<LiveLessonRequest>;
  update(id: string, data: Partial<LiveLessonRequest>): Promise<LiveLessonRequest | null>;
}

