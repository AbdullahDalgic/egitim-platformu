"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MdOutlineNotifications } from "react-icons/md";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  requestId: string;
  userId: string;
  userName: string;
  subject: string;
  description: string;
  status: string;
  createdAt: string;
  read: boolean;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user?.role === "instructor") {
      fetchNotifications();
      // Poll for new notifications every 5 seconds
      const interval = setInterval(fetchNotifications, 5000);
      return () => clearInterval(interval);
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (loading) {
    return null;
  }

  if (!user) {
    return (
      <nav className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Eğitim Platformu
              </h1>
            </div>
            <div className="flex items-center">
              <Link
                href="/login"
                className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Giriş Yap
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-gray-900">
              Eğitim Platformu
            </h1>
            <div className="flex space-x-4">
              <Link href="/" className="text-gray-700 hover:text-gray-900">
                Eğitimler
              </Link>
              {user.role === "user" && (
                <>
                  <Link
                    href="/my-courses"
                    className="text-gray-700 hover:text-gray-900"
                  >
                    Satın Aldığım Eğitimler
                  </Link>
                  <Link
                    href="/live-lesson"
                    className="text-gray-700 hover:text-gray-900"
                  >
                    Canlı Ders Talebi
                  </Link>
                </>
              )}
              {user.role === "instructor" && (
                <Link
                  href="/live-lesson"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Ders Talepleri
                </Link>
              )}
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Yönetim Paneli
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user.role === "instructor" && (
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative rounded-full p-2 text-gray-700 hover:bg-gray-100 focus:outline-none"
                >
                  <MdOutlineNotifications className="h-6 w-6" />
                  {unreadCount > 0 && (
                    <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 z-50 mt-2 w-80 rounded-lg bg-white shadow-lg ring-1 ring-gray-200 ring-opacity-5">
                    <div className="border-b border-gray-200 px-4 py-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Bildirimler
                      </h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center text-sm text-gray-500">
                          Bildirim bulunmuyor
                        </div>
                      ) : (
                        <div className="divide-y divide-gray-200">
                          {notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`px-4 py-3 hover:bg-gray-50 ${
                                !notification.read ? "bg-blue-50" : ""
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-gray-900">
                                    {notification.title}
                                  </p>
                                  <p className="mt-1 text-sm text-gray-600">
                                    {notification.message}
                                  </p>
                                  <div className="mt-2 text-xs text-gray-500">
                                    <p>
                                      <span className="font-medium">Konu:</span>{" "}
                                      {notification.subject}
                                    </p>
                                    <p className="mt-1">
                                      {new Date(
                                        notification.createdAt
                                      ).toLocaleString("tr-TR")}
                                    </p>
                                  </div>
                                </div>
                                {!notification.read && (
                                  <span className="ml-2 h-2 w-2 rounded-full bg-blue-600"></span>
                                )}
                              </div>
                              <button
                                onClick={() => {
                                  router.push("/live-lesson");
                                  setShowNotifications(false);
                                }}
                                className="mt-2 text-xs text-blue-600 hover:text-blue-700"
                              >
                                Detayları Gör →
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {notifications.length > 0 && (
                      <div className="border-t border-gray-200 px-4 py-2">
                        <button
                          onClick={() => {
                            router.push("/live-lesson");
                            setShowNotifications(false);
                          }}
                          className="w-full text-center text-sm text-blue-600 hover:text-blue-700"
                        >
                          Tümünü Gör
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            <span className="text-sm text-gray-700">
              {user.name} ({user.role})
            </span>
            <button
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              Çıkış
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
