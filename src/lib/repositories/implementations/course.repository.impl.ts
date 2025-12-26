import { ICourseRepository } from "../course.repository";
import { Course } from "../../types/course";
import { courses } from "../../store";

export class CourseRepository implements ICourseRepository {
  async findById(id: string): Promise<Course | null> {
    return courses.find((c) => c.id === id) || null;
  }

  async findAll(): Promise<Course[]> {
    return courses;
  }

  async findByInstructorId(instructorId: string): Promise<Course[]> {
    return courses.filter((c) => c.instructorId === instructorId);
  }

  async create(courseData: Omit<Course, "id" | "createdAt">): Promise<Course> {
    const newCourse: Course = {
      ...courseData,
      id: String(courses.length + 1),
      createdAt: new Date(),
    };
    courses.push(newCourse);
    return newCourse;
  }
}

