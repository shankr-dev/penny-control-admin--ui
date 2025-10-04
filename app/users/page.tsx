"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    MagnifyingGlassIcon,
    PencilIcon,
    TrashIcon,
    EyeIcon,
} from "@heroicons/react/24/outline";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockUsers } from "@/lib/mock-data";
import { User, UserRole, UserStatus } from "@/lib/types";
import { AddUserDialog } from "@/components/users/add-user-dialog";
import { EditUserDialog } from "@/components/users/edit-user-dialog";
import { DeleteUserDialog } from "@/components/users/delete-user-dialog";

const ITEMS_PER_PAGE = 10;

// Helper function to get user initials
const getUserInitials = (name: string) => {
    const parts = name.split(" ");
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export default function UsersPage() {
    const [users] = useState<User[]>(mockUsers);
    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
    const [statusFilter, setStatusFilter] = useState<UserStatus | "all">("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);

    // Filter users
    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === "all" || user.role === roleFilter;
        const matchesStatus =
            statusFilter === "all" || user.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
    });

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedUsers = filteredUsers.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const getRoleBadgeVariant = (role: UserRole) => {
        const variants = {
            admin: "purple" as const,
            manager: "info" as const,
            user: "success" as const,
            viewer: "gray" as const,
        };
        return variants[role];
    };

    const getStatusBadgeVariant = (status: UserStatus) => {
        const variants = {
            active: "success" as const,
            inactive: "error" as const,
            pending: "warning" as const,
        };
        return variants[status];
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Users
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your system users and their permissions
                    </p>
                </div>
                <AddUserDialog />
            </div>

            {/* Filters */}
            <Card className="border-0 p-5 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search users by name or email..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="h-9 pl-9 text-sm shadow-none"
                        />
                    </div>
                    <Select
                        value={roleFilter}
                        onValueChange={(value) => {
                            setRoleFilter(value as UserRole | "all");
                            setCurrentPage(1);
                        }}
                    >
                        <SelectTrigger className="h-9 w-full text-sm md:w-[160px]">
                            <SelectValue placeholder="Filter by role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Roles</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select
                        value={statusFilter}
                        onValueChange={(value) => {
                            setStatusFilter(value as UserStatus | "all");
                            setCurrentPage(1);
                        }}
                    >
                        <SelectTrigger className="h-9 w-full text-sm md:w-[160px]">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </Card>

            {/* Users Table */}
            <Card className="border-0 shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="border-b border-border/40 hover:bg-transparent">
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Name
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Email
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Role
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Status
                            </TableHead>
                            <TableHead className="h-12 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedUsers.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-32 text-center text-sm text-muted-foreground"
                                >
                                    No users found
                                </TableCell>
                            </TableRow>
                        ) : (
                            paginatedUsers.map((user) => (
                                <TableRow
                                    key={user.id}
                                    className="border-b border-border/30 transition-colors hover:bg-muted/20"
                                >
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                                                    {getUserInitials(user.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium text-foreground">
                                                {user.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-sm text-muted-foreground">
                                        {user.email}
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <Badge
                                            variant={getRoleBadgeVariant(
                                                user.role
                                            )}
                                        >
                                            {user.role.charAt(0).toUpperCase() +
                                                user.role.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <Badge
                                            variant={getStatusBadgeVariant(
                                                user.status
                                            )}
                                        >
                                            {user.status
                                                .charAt(0)
                                                .toUpperCase() +
                                                user.status.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="flex items-center justify-end gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-primary"
                                                title="View"
                                            >
                                                <EyeIcon className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-primary"
                                                onClick={() =>
                                                    setEditingUser(user)
                                                }
                                                title="Edit"
                                            >
                                                <PencilIcon className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                onClick={() =>
                                                    setDeletingUser(user)
                                                }
                                                title="Delete"
                                            >
                                                <TrashIcon className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between border-t border-border/40 px-6 py-4">
                        <p className="text-xs text-muted-foreground">
                            Showing {startIndex + 1} to{" "}
                            {Math.min(
                                startIndex + ITEMS_PER_PAGE,
                                filteredUsers.length
                            )}{" "}
                            of {filteredUsers.length} users
                        </p>
                        <div className="flex gap-1">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    setCurrentPage((p) => Math.max(1, p - 1))
                                }
                                disabled={currentPage === 1}
                                className="h-8 text-xs"
                            >
                                Previous
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    setCurrentPage((p) =>
                                        Math.min(totalPages, p + 1)
                                    )
                                }
                                disabled={currentPage === totalPages}
                                className="h-8 text-xs"
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Edit User Dialog */}
            {editingUser && (
                <EditUserDialog
                    user={editingUser}
                    open={!!editingUser}
                    onOpenChange={(open) => !open && setEditingUser(null)}
                />
            )}

            {/* Delete User Dialog */}
            {deletingUser && (
                <DeleteUserDialog
                    user={deletingUser}
                    open={!!deletingUser}
                    onOpenChange={(open) => !open && setDeletingUser(null)}
                />
            )}
        </div>
    );
}
