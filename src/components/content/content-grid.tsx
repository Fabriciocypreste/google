'use client';

import { useState } from "react";
import type { Content } from "@/lib/types";
import { ContentCard } from "./content-card";
import { SearchBar } from "./search-bar";

interface ContentGridProps {
    content: Content[];
}

export function ContentGrid({ content }: ContentGridProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContent = content.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <SearchBar onSearch={setSearchTerm} />
            {filteredContent.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                    {filteredContent.map(item => (
                        <ContentCard key={item.id} content={item} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 text-muted-foreground">
                    <p className="text-lg">No results found for &quot;{searchTerm}&quot;</p>
                    <p className="text-sm">Try searching for something else.</p>
                </div>
            )}
        </div>
    );
}
