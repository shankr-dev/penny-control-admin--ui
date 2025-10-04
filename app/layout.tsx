import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Penny Control - Admin Dashboard",
    description: "Modern user management admin dashboard",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    defaultTheme="system"
                    storageKey="penny-control-theme"
                >
                    <div className="flex h-screen overflow-hidden">
                        <Sidebar />
                        <div className="flex flex-1 flex-col lg:ml-64">
                            <Header />
                            <main className="flex-1 overflow-y-auto bg-background p-4 lg:p-6">
                                {children}
                            </main>
                        </div>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
