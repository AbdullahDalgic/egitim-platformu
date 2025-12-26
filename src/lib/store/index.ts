import { User } from "../types/user";
import { Course, UserCourse } from "../types/course";
import { Payment } from "../types/payment";
import { LiveLessonRequest } from "../types/live-lesson";

// In-memory data stores
export const users: User[] = [
  {
    id: "1",
    email: "user@example.com",
    password: "password123",
    name: "Test User",
    role: "user",
    createdAt: new Date(),
  },
  {
    id: "2",
    email: "instructor@example.com",
    password: "password123",
    name: "Test Instructor",
    role: "instructor",
    createdAt: new Date(),
  },
  {
    id: "3",
    email: "admin@example.com",
    password: "password123",
    name: "Test Admin",
    role: "admin",
    createdAt: new Date(),
  },
];

export const courses: Course[] = [
  {
    id: "1",
    title: "React Fundamentals",
    description: "Learn React from scratch",
    instructorId: "2",
    price: 99.99,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Next.js Advanced",
    description: "Master Next.js for production",
    instructorId: "2",
    price: 149.99,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "TypeScript Deep Dive",
    description: "Advanced TypeScript patterns",
    instructorId: "2",
    price: 79.99,
    createdAt: new Date(),
  },
];

export const userCourses: UserCourse[] = [];

export const payments: Payment[] = [];

export const liveLessonRequests: LiveLessonRequest[] = [];
