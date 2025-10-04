export type UserStatus = "active" | "inactive" | "pending";

export type UserRole = "admin" | "manager" | "user" | "viewer";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    createdAt: Date;
}

export interface Role {
    id: string;
    name: string;
    description: string;
    userCount: number;
    permissions: string[];
}
