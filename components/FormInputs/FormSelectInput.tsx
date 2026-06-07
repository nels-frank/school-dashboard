'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import AddNewButton from './AddNewButton';

export interface SelectOption {
  value: string | number;
  label: string;
}

interface CustomSelectProps {
  options: SelectOption[];
  option: SelectOption | null;
  setOption: (option: SelectOption) => void;
  placeholder?: string;
  isSearchable?: boolean;
  tooltipText?: string;
  href?: string;
  label?: string;
  labelShown?: boolean;
}

export default function FormSelectInput({
  options,
  option,
  setOption,
  placeholder = 'Select an option',
  isSearchable = true,
  tooltipText,
  href,
  label,
  labelShown = true,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredOptions = searchTerm
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (option: SelectOption) => {
    setOption(option);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (filteredOptions.length > 0) {
        handleSelect(filteredOptions[0]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <div className="w-full">
      {labelShown && label && (
        <label className="pb-2 block text-sm font-medium leading-6 text-gray-900">
          Select {label}
        </label>
      )}

      <div className="relative w-full flex items-center space-x-2" ref={containerRef}>
        {/* Select Button/Input */}
        <button type ="button"
          onClick={() => setIsOpen(!isOpen)}
          className="h-11 px-3 py-2 relative w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex items-center justify-between hover:border-gray-400 transition-colors"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={option ? 'text-gray-900' : 'text-gray-500'}>
            {option ? option.label : placeholder}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
            {/* Search Box */}
            {isSearchable && (
              <div className="p-2 border-b border-gray-200">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                  autoFocus
                />
              </div>
            )}

            {/* Options List */}
            <ul
              className="max-h-72 overflow-y-auto"
              role="listbox"
            >
              {filteredOptions.map((item) => (
                <li key={item.value}>
                <button
                type="button"
                onClick={() => handleSelect(item)}
                className={`w-full text-left px-3 py-2 text-sm cursor-pointer transition-colors ${
                option?.value === item.value
                ? 'bg-blue-500 text-white'
                : 'text-gray-700 hover:bg-blue-50'
               }`}
               role="option"
               aria-selected={option?.value === item.value}
            >
               {item.label}
               </button>
             </li>
             ))
             }
            </ul>
          </div>
        )}
          {href && tooltipText && ( 
          <AddNewButton toolTipText={tooltipText} href={href} />
          )}
      </div>
    </div>
  );
}
