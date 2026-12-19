"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Logo({ className, width = 120, height = 35, href = "/" }: { className?: string, width?: number, height?: number, href?: string }) {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Use useEffect to ensure the component is mounted
    useEffect(() => {
        setMounted(true);
    }, []);

    // While not mounted, return a placeholder that matches the final logo dimensions
    if (!mounted) {
        return (
            <Link href={href} className={className} aria-label="Home">
                <div style={{ width, height, minWidth: width, minHeight: height, display: 'inline-block' }} />
            </Link>
        );
    }

    const src = theme === "dark" ? "https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/logo-light.png" : "https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/logo-dark.png";

    return (
        <Link href={href} className={className} aria-label="Home">
            <Image
                src={src}
                width={width}
                height={height}
                alt="The Win Spot"
                priority
                className="w-auto h-auto"
            />
        </Link>
    );
}

export default Logo;