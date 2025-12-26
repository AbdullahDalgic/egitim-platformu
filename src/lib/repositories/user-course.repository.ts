import { UserCourse } from "../types/course";

export interface IUserCourseRepository {
  findAll(): Promise<UserCourse[]>;
  findByUserId(userId: string): Promise<UserCourse[]>;
  findByCourseId(courseId: string): Promise<UserCourse[]>;
  findByUserAndCourse(
    userId: string,
    courseId: string
  ): Promise<UserCourse | null>;
  create(userCourse: Omit<UserCourse, "purchasedAt">): Promise<UserCourse>;
}
