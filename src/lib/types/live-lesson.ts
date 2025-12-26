export type LiveLessonStatus = "pending" | "assigned" | "completed" | "cancelled";

export interface LiveLessonRequest {
  id: string;
  userId: string;
  instructorId: string | null;
  subject: string;
  description: string;
  status: LiveLessonStatus;
  requestedAt: Date;
  assignedAt: Date | null;
}

