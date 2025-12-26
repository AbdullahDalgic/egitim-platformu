import { Payment } from "../types/payment";

export interface IPaymentRepository {
  findById(id: string): Promise<Payment | null>;
  findByUserId(userId: string): Promise<Payment[]>;
  create(payment: Omit<Payment, "id" | "createdAt">): Promise<Payment>;
  update(id: string, data: Partial<Payment>): Promise<Payment | null>;
}

