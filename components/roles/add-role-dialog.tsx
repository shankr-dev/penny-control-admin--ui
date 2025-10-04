"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { PlusIcon } from "@heroicons/react/24/outline";

const availablePermissions = [
    { id: "read", label: "Read", description: "View content and data" },
    { id: "write", label: "Write", description: "Create and edit content" },
    { id: "delete", label: "Delete", description: "Remove content and data" },
    {
        id: "manage_users",
        label: "Manage Users",
        description: "Add, edit, and remove users",
    },
    {
        id: "manage_roles",
        label: "Manage Roles",
        description: "Create and modify roles",
    },
];

export function AddRoleDialog() {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        permissions: [] as string[],
    });

    const togglePermission = (permissionId: string) => {
        setFormData((prev) => ({
            ...prev,
            permissions: prev.permissions.includes(permissionId)
                ? prev.permissions.filter((p) => p !== permissionId)
                : [...prev.permissions, permissionId],
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log("New role:", formData);
        setOpen(false);
        setFormData({
            name: "",
            description: "",
            permissions: [],
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <PlusIcon className="h-4 w-4" />
                    Add Role
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Add New Role</DialogTitle>
                        <DialogDescription>
                            Create a new role with specific permissions. Fill in
                            the details below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="role-name">Role Name</Label>
                            <Input
                                id="role-name"
                                placeholder="e.g., Content Manager"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="role-description">
                                Description
                            </Label>
                            <Textarea
                                id="role-description"
                                placeholder="Describe the purpose of this role..."
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        description: e.target.value,
                                    })
                                }
                                rows={3}
                                required
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label>Permissions</Label>
                            <div className="space-y-3 rounded-lg border p-4">
                                {availablePermissions.map((permission) => (
                                    <div
                                        key={permission.id}
                                        className="flex items-start justify-between space-x-4"
                                    >
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">
                                                {permission.label}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {permission.description}
                                            </p>
                                        </div>
                                        <Switch
                                            checked={formData.permissions.includes(
                                                permission.id
                                            )}
                                            onCheckedChange={() =>
                                                togglePermission(permission.id)
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">Create Role</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
