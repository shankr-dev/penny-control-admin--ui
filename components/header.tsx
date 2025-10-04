"use client";

import {
    BellIcon,
    MagnifyingGlassIcon,
    ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-border/40 bg-card px-6 lg:px-8">
            {/* Spacer to push everything to the right */}
            <div className="flex-1"></div>

            {/* Right Section - All items aligned to right */}
            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
                    <Input
                        type="search"
                        placeholder="Search here..."
                        className="h-10 w-[280px] rounded-full border-border/50 bg-background pl-10 pr-4 text-sm shadow-none focus-visible:border-border"
                    />
                </div>

                {/* Theme Toggle */}
                <ThemeToggle />

                {/* Notifications */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative h-9 w-9 rounded-full bg-muted/50 hover:bg-primary/10 hover:text-primary"
                        >
                            <BellIcon className="h-4 w-4" />
                            <span className="absolute right-2 top-2 flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary"></span>
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                        <DropdownMenuLabel className="font-semibold">
                            Notifications
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <div className="max-h-[300px] overflow-y-auto">
                            <div className="flex flex-col gap-1 px-4 py-3">
                                <p className="text-sm font-medium">
                                    New user registered
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    John Doe just signed up
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    2 minutes ago
                                </p>
                            </div>
                            <DropdownMenuSeparator />
                            <div className="flex flex-col gap-1 px-4 py-3">
                                <p className="text-sm font-medium">
                                    Role updated
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Manager role permissions changed
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    1 hour ago
                                </p>
                            </div>
                            <DropdownMenuSeparator />
                            <div className="flex flex-col gap-1 px-4 py-3">
                                <p className="text-sm font-medium">
                                    System update
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    New features available
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    3 hours ago
                                </p>
                            </div>
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* User Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 rounded-full p-0"
                        >
                            <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground">
                                    AD
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col gap-1">
                                <p className="text-sm font-medium leading-none">
                                    Admin User
                                </p>
                                <p className="text-xs leading-none text-muted-foreground">
                                    admin@pennycontrol.com
                                </p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <ArrowRightOnRectangleIcon className="mr-2 h-4 w-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
