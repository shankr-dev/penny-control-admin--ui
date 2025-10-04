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
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    EllipsisVerticalIcon,
    MagnifyingGlassIcon,
    PencilIcon,
    ShieldCheckIcon,
    TrashIcon,
} from "@heroicons/react/24/outline";
import { mockRoles } from "@/lib/mock-data";
import { Role } from "@/lib/types";
import { AddRoleDialog } from "@/components/roles/add-role-dialog";
import { EditRoleDialog } from "@/components/roles/edit-role-dialog";
import { DeleteRoleDialog } from "@/components/roles/delete-role-dialog";

export default function RolesPage() {
    const [roles] = useState<Role[]>(mockRoles);
    const [searchQuery, setSearchQuery] = useState("");
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const [deletingRole, setDeletingRole] = useState<Role | null>(null);

    // Filter roles
    const filteredRoles = roles.filter(
        (role) =>
            role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            role.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Roles
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage roles and permissions for your system
                    </p>
                </div>
                <AddRoleDialog />
            </div>

            {/* Search */}
            <Card className="border-0 p-5 shadow-sm">
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search roles by name or description..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-9 pl-9 text-sm shadow-none"
                    />
                </div>
            </Card>

            {/* Roles Grid - Mobile Friendly */}
            <div className="grid gap-4 md:hidden">
                {filteredRoles.length === 0 ? (
                    <Card className="border-0 p-6 text-center text-sm text-muted-foreground shadow-sm">
                        No roles found
                    </Card>
                ) : (
                    filteredRoles.map((role) => (
                        <Card key={role.id} className="border-0 p-5 shadow-sm">
                            <div className="space-y-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheckIcon className="h-4 w-4 text-primary" />
                                        <h3 className="text-sm font-semibold">
                                            {role.name}
                                        </h3>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8"
                                            >
                                                <EllipsisVerticalIcon className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    setEditingRole(role)
                                                }
                                            >
                                                <PencilIcon className="mr-2 h-4 w-4" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                className="text-destructive focus:text-destructive"
                                                onClick={() =>
                                                    setDeletingRole(role)
                                                }
                                            >
                                                <TrashIcon className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {role.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <Badge variant="gray">
                                        {role.userCount}{" "}
                                        {role.userCount === 1
                                            ? "user"
                                            : "users"}
                                    </Badge>
                                    <div className="flex flex-wrap gap-1">
                                        {role.permissions
                                            .slice(0, 3)
                                            .map((permission) => (
                                                <Badge
                                                    key={permission}
                                                    variant="outline"
                                                    className="text-xs"
                                                >
                                                    {permission.replace(
                                                        "_",
                                                        " "
                                                    )}
                                                </Badge>
                                            ))}
                                        {role.permissions.length > 3 && (
                                            <Badge
                                                variant="outline"
                                                className="text-xs"
                                            >
                                                +{role.permissions.length - 3}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {/* Roles Table - Desktop */}
            <Card className="hidden border-0 shadow-sm md:block">
                <Table>
                    <TableHeader>
                        <TableRow className="border-b border-border/40 hover:bg-transparent">
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Role Name
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Description
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Users
                            </TableHead>
                            <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Permissions
                            </TableHead>
                            <TableHead className="h-12 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRoles.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-32 text-center text-sm text-muted-foreground"
                                >
                                    No roles found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredRoles.map((role) => (
                                <TableRow
                                    key={role.id}
                                    className="border-b border-border/30 transition-colors hover:bg-muted/20"
                                >
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-2">
                                            <ShieldCheckIcon className="h-4 w-4 text-primary" />
                                            <span className="font-medium text-foreground">
                                                {role.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="max-w-md py-4 text-sm text-muted-foreground">
                                        {role.description}
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <Badge variant="gray">
                                            {role.userCount}{" "}
                                            {role.userCount === 1
                                                ? "user"
                                                : "users"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="flex flex-wrap gap-1">
                                            {role.permissions
                                                .slice(0, 3)
                                                .map((permission) => (
                                                    <Badge
                                                        key={permission}
                                                        variant="outline"
                                                        className="text-xs"
                                                    >
                                                        {permission.replace(
                                                            "_",
                                                            " "
                                                        )}
                                                    </Badge>
                                                ))}
                                            {role.permissions.length > 3 && (
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs"
                                                >
                                                    +
                                                    {role.permissions.length -
                                                        3}
                                                </Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                >
                                                    <EllipsisVerticalIcon className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent
                                                align="end"
                                                className="w-40"
                                            >
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        setEditingRole(role)
                                                    }
                                                >
                                                    <PencilIcon className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive focus:text-destructive"
                                                    onClick={() =>
                                                        setDeletingRole(role)
                                                    }
                                                >
                                                    <TrashIcon className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </Card>

            {/* Edit Role Dialog */}
            {editingRole && (
                <EditRoleDialog
                    role={editingRole}
                    open={!!editingRole}
                    onOpenChange={(open) => !open && setEditingRole(null)}
                />
            )}

            {/* Delete Role Dialog */}
            {deletingRole && (
                <DeleteRoleDialog
                    role={deletingRole}
                    open={!!deletingRole}
                    onOpenChange={(open) => !open && setDeletingRole(null)}
                />
            )}
        </div>
    );
}
