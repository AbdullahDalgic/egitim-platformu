import { Course } from "../types/course";

export interface ICourseRepository {
  findById(id: string): Promise<Course | null>;
  findAll(): Promise<Course[]>;
  findByInstructorId(instructorId: string): Promise<Course[]>;
  create(course: Omit<Course, "id" | "createdAt">): Promise<Course>;
}

