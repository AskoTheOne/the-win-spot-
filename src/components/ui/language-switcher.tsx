"use client"

import * as React from "react"
import { Languages } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { Language } from "@/lib/translations"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const languageOptions = [
    { code: 'en' as Language, label: 'English', flag: '🇺🇸' },
    { code: 'fr' as Language, label: 'Français', flag: '🇫🇷' },
    { code: 'ar' as Language, label: 'العربية', flag: '🇲🇦' },
];

export function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Switch language">
                    <Languages className="h-[1.2rem] w-[1.2rem]" />
                    <span className="sr-only">Switch language</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {languageOptions.map((option) => (
                    <DropdownMenuItem
                        key={option.code}
                        onClick={() => setLanguage(option.code)}
                        className={language === option.code ? "bg-accent" : ""}
                    >
                        <span className="mr-2">{option.flag}</span>
                        {option.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
