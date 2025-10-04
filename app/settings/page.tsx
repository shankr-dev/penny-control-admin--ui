"use client";

import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    ShieldCheckIcon,
    BellIcon,
    UserIcon,
} from "@heroicons/react/24/outline";

export default function SettingsPage() {
    const [accountSettings, setAccountSettings] = useState({
        email: "admin@pennycontrol.com",
        name: "Admin User",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [securitySettings, setSecuritySettings] = useState({
        mfaEnabled: false,
        sessionTimeout: "30",
    });

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        pushNotifications: false,
        weeklyReports: true,
    });

    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [confirmAction, setConfirmAction] = useState<
        "account" | "password" | "security" | "notifications" | null
    >(null);

    const handleSaveAccount = (e: React.FormEvent) => {
        e.preventDefault();
        setConfirmAction("account");
        setShowConfirmDialog(true);
    };

    const handleSavePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (accountSettings.newPassword !== accountSettings.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        setConfirmAction("password");
        setShowConfirmDialog(true);
    };

    const handleSaveSecurity = (e: React.FormEvent) => {
        e.preventDefault();
        setConfirmAction("security");
        setShowConfirmDialog(true);
    };

    const handleSaveNotifications = (e: React.FormEvent) => {
        e.preventDefault();
        setConfirmAction("notifications");
        setShowConfirmDialog(true);
    };

    const handleConfirm = () => {
        console.log("Saving settings:", confirmAction);
        setShowConfirmDialog(false);
        setConfirmAction(null);

        // Clear password fields after saving
        if (confirmAction === "password") {
            setAccountSettings((prev) => ({
                ...prev,
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            }));
        }
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    Settings
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage your account and system preferences
                </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                {/* Account Settings */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <UserIcon className="h-5 w-5 text-primary" />
                            <CardTitle>Account Information</CardTitle>
                        </div>
                        <CardDescription>
                            Update your account details
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleSaveAccount}
                            className="space-y-4"
                        >
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    value={accountSettings.name}
                                    onChange={(e) =>
                                        setAccountSettings({
                                            ...accountSettings,
                                            name: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={accountSettings.email}
                                    onChange={(e) =>
                                        setAccountSettings({
                                            ...accountSettings,
                                            email: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full">
                                Save Changes
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Change Password */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <ShieldCheckIcon className="h-5 w-5 text-primary" />
                            <CardTitle>Change Password</CardTitle>
                        </div>
                        <CardDescription>
                            Update your password to keep your account secure
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleSavePassword}
                            className="space-y-4"
                        >
                            <div className="space-y-2">
                                <Label htmlFor="current-password">
                                    Current Password
                                </Label>
                                <Input
                                    id="current-password"
                                    type="password"
                                    value={accountSettings.currentPassword}
                                    onChange={(e) =>
                                        setAccountSettings({
                                            ...accountSettings,
                                            currentPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-password">
                                    New Password
                                </Label>
                                <Input
                                    id="new-password"
                                    type="password"
                                    value={accountSettings.newPassword}
                                    onChange={(e) =>
                                        setAccountSettings({
                                            ...accountSettings,
                                            newPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">
                                    Confirm New Password
                                </Label>
                                <Input
                                    id="confirm-password"
                                    type="password"
                                    value={accountSettings.confirmPassword}
                                    onChange={(e) =>
                                        setAccountSettings({
                                            ...accountSettings,
                                            confirmPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full">
                                Update Password
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Security Settings */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <ShieldCheckIcon className="h-5 w-5 text-primary" />
                            <CardTitle>Security</CardTitle>
                        </div>
                        <CardDescription>
                            Manage your security preferences
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleSaveSecurity}
                            className="space-y-4"
                        >
                            <div className="flex items-center justify-between space-x-4">
                                <div className="flex-1">
                                    <Label
                                        htmlFor="mfa"
                                        className="font-medium"
                                    >
                                        Multi-Factor Authentication
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Add an extra layer of security to your
                                        account
                                    </p>
                                </div>
                                <Switch
                                    id="mfa"
                                    checked={securitySettings.mfaEnabled}
                                    onCheckedChange={(checked) =>
                                        setSecuritySettings({
                                            ...securitySettings,
                                            mfaEnabled: checked,
                                        })
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="session-timeout">
                                    Session Timeout (minutes)
                                </Label>
                                <Input
                                    id="session-timeout"
                                    type="number"
                                    min="5"
                                    max="120"
                                    value={securitySettings.sessionTimeout}
                                    onChange={(e) =>
                                        setSecuritySettings({
                                            ...securitySettings,
                                            sessionTimeout: e.target.value,
                                        })
                                    }
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    Automatically log out after period of
                                    inactivity
                                </p>
                            </div>
                            <Button type="submit" className="w-full">
                                Save Security Settings
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <BellIcon className="h-5 w-5 text-primary" />
                            <CardTitle>Notifications</CardTitle>
                        </div>
                        <CardDescription>
                            Manage how you receive notifications
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleSaveNotifications}
                            className="space-y-4"
                        >
                            <div className="flex items-center justify-between space-x-4">
                                <div className="flex-1">
                                    <Label
                                        htmlFor="email-notifications"
                                        className="font-medium"
                                    >
                                        Email Notifications
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Receive notifications via email
                                    </p>
                                </div>
                                <Switch
                                    id="email-notifications"
                                    checked={
                                        notificationSettings.emailNotifications
                                    }
                                    onCheckedChange={(checked) =>
                                        setNotificationSettings({
                                            ...notificationSettings,
                                            emailNotifications: checked,
                                        })
                                    }
                                />
                            </div>
                            <div className="flex items-center justify-between space-x-4">
                                <div className="flex-1">
                                    <Label
                                        htmlFor="push-notifications"
                                        className="font-medium"
                                    >
                                        Push Notifications
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Receive push notifications in your
                                        browser
                                    </p>
                                </div>
                                <Switch
                                    id="push-notifications"
                                    checked={
                                        notificationSettings.pushNotifications
                                    }
                                    onCheckedChange={(checked) =>
                                        setNotificationSettings({
                                            ...notificationSettings,
                                            pushNotifications: checked,
                                        })
                                    }
                                />
                            </div>
                            <div className="flex items-center justify-between space-x-4">
                                <div className="flex-1">
                                    <Label
                                        htmlFor="weekly-reports"
                                        className="font-medium"
                                    >
                                        Weekly Reports
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Receive weekly summary reports
                                    </p>
                                </div>
                                <Switch
                                    id="weekly-reports"
                                    checked={notificationSettings.weeklyReports}
                                    onCheckedChange={(checked) =>
                                        setNotificationSettings({
                                            ...notificationSettings,
                                            weeklyReports: checked,
                                        })
                                    }
                                />
                            </div>
                            <Button type="submit" className="w-full">
                                Save Notification Settings
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Confirmation Dialog */}
            <Dialog
                open={showConfirmDialog}
                onOpenChange={setShowConfirmDialog}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Changes</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to save these changes? This
                            will update your settings.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowConfirmDialog(false)}
                        >
                            Cancel
                        </Button>
                        <Button onClick={handleConfirm}>Confirm</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
