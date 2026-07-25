'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import AddNewButton from './AddNewButton';

export interface SelectOption {
  value: string | number;
  label: string;
}

interface CustomSelectProps {
    options: SelectOption[];
    option: SelectOption | SelectOption[] | null;
    setOption: (option: SelectOption | SelectOption[]) => void;
    placeholder?: string;
    isSearchable?: boolean;
    label?: string;
    labelShown?: boolean;
    isMultiple?: boolean;
    isRequired?: boolean;
    error?: string;
    tooltipText?: string;
    href?: string;
}

export default function FormSelectInput({
    options,
    option,
    setOption,
    placeholder = 'Select an option',
    isSearchable = true,
    label,
    labelShown = true,
    isMultiple = false,
    isRequired = false,
    error,
    tooltipText,
    href,
  
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check if option is an array (multiple) or single
  const selectedOptions = Array.isArray(option) ? option : (option ? [option] : []);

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

  const handleSelect = (selectedItem: SelectOption) => {
    if (isMultiple) {
      const isAlreadySelected = selectedOptions.some(
        (item) => item.value === selectedItem.value
      );
      if (isAlreadySelected) {
        // Remove the item
        const updated = selectedOptions.filter(
          (item) => item.value !== selectedItem.value
        );
        setOption(updated);
      } else {
        // Add the item
        setOption([...selectedOptions, selectedItem]);
      }
    } else {
      setOption(selectedItem);
      setIsOpen(false);
      setSearchTerm('');
    }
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

  const handleRemoveTag = (e: React.MouseEvent, itemToRemove: SelectOption) => {
    e.stopPropagation();
    const updated = selectedOptions.filter(
      (item) => item.value !== itemToRemove.value
    );
    setOption(updated);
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
        <button type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`min-h-11 px-3 py-2 relative w-full text-left bg-white border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex items-center justify-between flex-wrap gap-2 hover:border-gray-400 transition-colors ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          {isMultiple && selectedOptions.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-2">
                {selectedOptions.map((item) => (
                  <span
                    key={item.value}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded"
                  >
                    {item.label}
                    <button
                      type="button"
                      onClick={(e) => handleRemoveTag(e, item)}
                      className="hover:text-blue-900 focus:outline-none"
                      aria-label={`Remove ${item.label}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ml-auto ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </>
          ) : (
            <>
              <span className={selectedOptions.length > 0 ? 'text-gray-900' : 'text-gray-500'}>
                {selectedOptions.length > 0 ? selectedOptions[0].label : placeholder}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </>
          )}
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
              className="max-h-28 overflow-y-auto"
              role="listbox"
            >
              {filteredOptions.map((item) => {
                const isSelected = selectedOptions.some(
                  (selected) => selected.value === item.value
                );
                return (
                  <li key={item.value}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item)}
                      className={`w-full text-left px-3 py-2 text-sm cursor-pointer transition-colors flex items-center gap-2 ${
                        isSelected
                          ? 'bg-blue-500 text-white'
                          : 'text-gray-700 hover:bg-blue-50'
                      }`}
                      role="option"
                      aria-selected={isSelected}
                    >
                      {isMultiple && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          readOnly
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      {href && tooltipText && ( 
              <AddNewButton toolTipText={tooltipText} href={href} />
       )}
    </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <span className="font-semibold">✗</span>
          {error}
        </p>
      )}
    </div>
  );
}
