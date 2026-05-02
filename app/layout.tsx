import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
    title: "Berrilious DS",
    description: "Design system built with Untitled UI React",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-primary text-primary">{children}</body>
        </html>
    );
}
