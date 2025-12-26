"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

interface LiveLessonRequest {
  id: string;
  userId: string;
  instructorId: string | null;
  subject: string;
  description: string;
  status: string;
  requestedAt: string;
  assignedAt: string | null;
  userName: string;
  instructorName: string | null;
}

interface User {
  role: string;
}

export default function LiveLessonPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<LiveLessonRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchUser();
    fetchRequests();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/live-lesson/my-requests");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } catch (error) {
      console.error("Failed to fetch requests", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !description) {
      alert("Lütfen tüm alanları doldurun");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/live-lesson/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, description }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Talep oluşturulamadı");
        return;
      }

      alert("Canlı ders talebi oluşturuldu ve eğitmen atandı!");
      setSubject("");
      setDescription("");
      fetchRequests();
    } catch (error) {
      alert("Bir hata oluştu");
    } finally {
      setSubmitting(false);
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

  const isUser = user?.role === "user";
  const isInstructor = user?.role === "instructor";

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            {isUser ? "Canlı Ders Talebi" : "Ders Talepleri"}
          </h2>

          {isUser && (
            <div className="mb-8 rounded-lg bg-white p-6 shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Yeni Talep Oluştur
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Konu
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1 block w-full rounded-md text-black border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                    placeholder="Örn: React Hooks"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Açıklama
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="mt-1 block w-full rounded-md text-black border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                    placeholder="Ders hakkında detaylı bilgi..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? "Oluşturuluyor..." : "Talep Oluştur"}
                </button>
              </form>
            </div>
          )}

          <div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              {isUser ? "Taleplerim" : "Atanan Talepler"}
            </h3>
            {requests.length === 0 ? (
              <div className="rounded-lg bg-white p-8 text-center shadow-md">
                <p className="text-gray-600">Henüz talep bulunmuyor.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-lg bg-white p-6 shadow-md"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {request.subject}
                      </h4>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          request.status === "assigned"
                            ? "bg-green-100 text-green-800"
                            : request.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {request.status === "assigned"
                          ? "Atandı"
                          : request.status === "pending"
                          ? "Bekliyor"
                          : request.status}
                      </span>
                    </div>
                    <p className="mb-4 text-gray-600">{request.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                      <div>
                        <span className="font-medium">Öğrenci:</span>{" "}
                        {request.userName}
                      </div>
                      {request.instructorName && (
                        <div>
                          <span className="font-medium">Eğitmen:</span>{" "}
                          {request.instructorName}
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Talep Tarihi:</span>{" "}
                        {new Date(request.requestedAt).toLocaleString("tr-TR")}
                      </div>
                      {request.assignedAt && (
                        <div>
                          <span className="font-medium">Atanma Tarihi:</span>{" "}
                          {new Date(request.assignedAt).toLocaleString("tr-TR")}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
