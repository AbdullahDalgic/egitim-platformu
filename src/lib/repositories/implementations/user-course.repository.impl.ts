import { IUserCourseRepository } from "../user-course.repository";
import { UserCourse } from "../../types/course";
import { userCourses } from "../../store";

export class UserCourseRepository implements IUserCourseRepository {
  async findAll(): Promise<UserCourse[]> {
    return userCourses;
  }

  async findByUserId(userId: string): Promise<UserCourse[]> {
    // Ensure we're comparing strings
    const result = userCourses.filter(
      (uc) => String(uc.userId) === String(userId)
    );
    return result;
  }

  async findByCourseId(courseId: string): Promise<UserCourse[]> {
    return userCourses.filter((uc) => uc.courseId === courseId);
  }

  async findByUserAndCourse(
    userId: string,
    courseId: string
  ): Promise<UserCourse | null> {
    return (
      userCourses.find(
        (uc) =>
          String(uc.userId) === String(userId) &&
          String(uc.courseId) === String(courseId)
      ) || null
    );
  }

  async create(
    userCourse: Omit<UserCourse, "purchasedAt">
  ): Promise<UserCourse> {
    const newUserCourse: UserCourse = {
      ...userCourse,
      purchasedAt: new Date(),
    };
    userCourses.push(newUserCourse);
    return newUserCourse;
  }
}
