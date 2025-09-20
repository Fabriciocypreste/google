'use client';

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
    onSearch: (term: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
    return (
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search by title..."
                className="pl-9 w-full md:w-1/2 lg:w-1/3"
                onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    );
}
