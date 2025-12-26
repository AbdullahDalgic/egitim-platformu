import { IPaymentRepository } from "../payment.repository";
import { Payment } from "../../types/payment";
import { payments } from "../../store";

export class PaymentRepository implements IPaymentRepository {
  async findById(id: string): Promise<Payment | null> {
    return payments.find((p) => p.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Payment[]> {
    return payments.filter((p) => p.userId === userId);
  }

  async create(
    paymentData: Omit<Payment, "id" | "createdAt">
  ): Promise<Payment> {
    const newPayment: Payment = {
      ...paymentData,
      id: String(Date.now() + Math.random()),
      createdAt: new Date(),
    };
    payments.push(newPayment);
    return newPayment;
  }

  async update(id: string, data: Partial<Payment>): Promise<Payment | null> {
    const index = payments.findIndex((p) => p.id === id);
    if (index === -1) return null;

    payments[index] = { ...payments[index], ...data };
    return payments[index];
  }
}
