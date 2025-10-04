"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Role } from "@/lib/types";

interface DeleteRoleDialogProps {
    role: Role;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DeleteRoleDialog({
    role,
    open,
    onOpenChange,
}: DeleteRoleDialogProps) {
    const handleDelete = () => {
        // Handle role deletion
        console.log("Deleting role:", role);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Delete Role</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to delete this role? This action
                        cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <div className="rounded-lg bg-muted p-4">
                        <p className="text-sm font-medium">{role.name}</p>
                        <p className="text-sm text-muted-foreground">
                            {role.description}
                        </p>
                        {role.userCount > 0 && (
                            <p className="mt-2 text-xs text-destructive">
                                Warning: This role is currently assigned to{" "}
                                {role.userCount} user
                                {role.userCount !== 1 ? "s" : ""}.
                            </p>
                        )}
                    </div>
                </div>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                    >
                        Delete Role
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
