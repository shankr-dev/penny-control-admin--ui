import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    UsersIcon,
    ShieldCheckIcon,
    SignalIcon,
    ArrowTrendingUpIcon,
    ArrowUpIcon,
} from "@heroicons/react/24/outline";

const stats = [
    {
        title: "Total Users",
        value: "2,543",
        change: "+12.5%",
        icon: UsersIcon,
        trend: "up",
    },
    {
        title: "Active Roles",
        value: "12",
        change: "+2",
        icon: ShieldCheckIcon,
        trend: "up",
    },
    {
        title: "Active Sessions",
        value: "1,234",
        change: "+5.2%",
        icon: SignalIcon,
        trend: "up",
    },
    {
        title: "Growth Rate",
        value: "23.5%",
        change: "+4.3%",
        icon: ArrowTrendingUpIcon,
        trend: "up",
    },
];

const recentActivity = [
    {
        user: "John Doe",
        action: "Created new user account",
        time: "2 minutes ago",
    },
    {
        user: "Jane Smith",
        action: "Updated role permissions",
        time: "15 minutes ago",
    },
    {
        user: "Mike Johnson",
        action: "Deleted user account",
        time: "1 hour ago",
    },
    {
        user: "Sarah Williams",
        action: "Modified user settings",
        time: "3 hours ago",
    },
    {
        user: "Tom Brown",
        action: "Added new role",
        time: "5 hours ago",
    },
];

export default function Home() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    Dashboard
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Welcome back! Here's what's happening today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className="border-0 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold">
                                {stat.value}
                            </div>
                            <p className="mt-1 flex items-center text-xs text-muted-foreground">
                                <ArrowUpIcon className="mr-1 h-3 w-3 text-emerald-600" />
                                <span className="font-medium text-emerald-600">
                                    {stat.change}
                                </span>
                                <span className="ml-1">from last month</span>
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Recent Activity & System Overview */}
            <div className="grid gap-5 lg:grid-cols-2">
                {/* Recent Activity */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-semibold">
                            Recent Activity
                        </CardTitle>
                        <CardDescription className="text-sm">
                            Latest actions in your system
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {recentActivity.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 pb-3 last:pb-0"
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                                        <UsersIcon className="h-3.5 w-3.5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 space-y-0.5">
                                        <p className="text-sm font-medium leading-none">
                                            {activity.user}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {activity.action}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {activity.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* System Overview */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-semibold">
                            System Overview
                        </CardTitle>
                        <CardDescription className="text-sm">
                            Key metrics and information
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between border-b pb-3">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">
                                        User Registration
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        This week
                                    </p>
                                </div>
                                <div className="text-xl font-semibold">
                                    +156
                                </div>
                            </div>
                            <div className="flex items-center justify-between border-b pb-3">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">
                                        Active Users
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Last 24 hours
                                    </p>
                                </div>
                                <div className="text-xl font-semibold">
                                    1,234
                                </div>
                            </div>
                            <div className="flex items-center justify-between border-b pb-3">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">
                                        Role Assignments
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        This month
                                    </p>
                                </div>
                                <div className="text-xl font-semibold">89</div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">
                                        System Uptime
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Current status
                                    </p>
                                </div>
                                <div className="text-xl font-semibold text-emerald-600">
                                    99.9%
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
