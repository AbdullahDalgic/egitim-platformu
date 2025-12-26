"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import PaymentModal from "@/components/PaymentModal";

interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructorName: string;
  price: number;
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses");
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

  const handlePurchaseClick = (course: Course) => {
    setSelectedCourse(course);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentComplete = () => {
    window.location.href = "/my-courses";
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
            Tüm Eğitimler
          </h2>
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
                <button
                  onClick={() => handlePurchaseClick(course)}
                  className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Satın Al
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setSelectedCourse(null);
        }}
        course={selectedCourse}
        onPaymentComplete={handlePaymentComplete}
      />
    </>
  );
}
