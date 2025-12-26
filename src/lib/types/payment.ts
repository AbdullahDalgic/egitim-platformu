export type PaymentProvider = "mock" | "stripe" | "paytr" | "iyzico";
export type PaymentStatus = "pending" | "success" | "failed";

export interface Payment {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  provider: PaymentProvider;
  status: PaymentStatus;
  createdAt: Date;
}

