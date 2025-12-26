export interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  price: number;
  createdAt: Date;
}

export interface UserCourse {
  userId: string;
  courseId: string;
  purchasedAt: Date;
}
