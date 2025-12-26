"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructorName: string;
  price: number;
  purchasedAt: string;
}

export default function MyCoursesPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const res = await fetch("/api/my-courses");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (error) {
      console.error("Failed to fetch courses", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            Satın Aldığım Eğitimler
          </h2>
          {courses.length === 0 ? (
            <div className="rounded-lg bg-white p-8 text-center shadow-md">
              <p className="text-gray-600">Henüz hiç eğitim satın almadınız.</p>
              <Link
                href="/"
                className="mt-4 inline-block text-blue-600 hover:text-blue-700"
              >
                Eğitimlere göz atın →
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-lg bg-white p-6 shadow-md"
                >
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">
                    {course.title}
                  </h3>
                  <p className="mb-4 text-gray-600">{course.description}</p>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Eğitmen: {course.instructorName}
                    </span>
                    <span className="text-lg font-bold text-blue-600">
                      ${course.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Satın alındı:{" "}
                    {new Date(course.purchasedAt).toLocaleDateString("tr-TR")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
