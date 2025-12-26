import { IUserRepository } from "../user.repository";
import { User } from "../../types/user";
import { users } from "../../store";

export class UserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    return users.find((u) => u.id === id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return users.find((u) => u.email === email) || null;
  }

  async findAll(): Promise<User[]> {
    return users;
  }

  async create(userData: Omit<User, "id" | "createdAt">): Promise<User> {
    const newUser: User = {
      ...userData,
      id: String(users.length + 1),
      createdAt: new Date(),
    };
    users.push(newUser);
    return newUser;
  }
}

