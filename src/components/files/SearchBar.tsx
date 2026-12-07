import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  placeholder: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, onSearchChange, placeholder }) => {
  return (
    <div className="relative mb-6 animate-rise [animation-delay:60ms]">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-[18px] w-[18px] text-faint" strokeWidth={2} />
      </div>
      <input
        type="text"
        className="block w-full h-12 pl-11 pr-4 border border-line rounded-card bg-card text-[15px] text-foreground shadow-xs placeholder:text-faint transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-foreground/30 focus:ring-4 focus:ring-ring/[0.07]"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
