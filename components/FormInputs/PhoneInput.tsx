"use client";

import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CircleHelp, ChevronDown } from "lucide-react";
import { countries } from "@/countries";
import Image from "next/image";

type PhoneInputProps = {
  register: any;
  setPhoneCode: any;
  errors: any;
  label: string;
  type?: string;
  name: string;
  tooltipText?: string;
  unit?: string;
  placeholder?: string;
  icon?: any;
};

export default function PhoneInput({
  register,
  errors,
  label,
  type = "text",
  name,
  tooltipText,
  unit,
  icon,
  placeholder,
  setPhoneCode
}: PhoneInputProps) {
  const Icon = icon;
  const initialCountryLabel = "Nigeria";

  const modifiedCountries = countries.map((country) => ({
    value: country.value,
    label: country.label,
    phoneCode: country.phoneCode,
    currencyCode: country.currencyCode,
    countryCode: country.countryCode,
  }));

  const initialCountry = modifiedCountries.find(
    (item) => item.label === initialCountryLabel
  );

  const [selectedCountry, setSelectedCountry] = useState<any>(initialCountry);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const handleCountryChange = (country: any) => {
    setSelectedCountry(country);
    setPhoneCode(country.phoneCode);
    setIsDropdownOpen(false);
    setSearchInput("");
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const cleanValue = value.replace(/\D/g, "");
    setPhoneNumber(cleanValue);

    // Update the hidden input with full phone number
    register(name).onChange({
    target: {
    name,
    value: cleanValue,
   },
   });
  };

  const filteredCountries = modifiedCountries.filter((country) =>
    country.label.toLowerCase().includes(searchInput.toLowerCase()) ||
    country.phoneCode.includes(searchInput)
  );

  useEffect(() => {
    setPhoneCode("+234");
  }, [setPhoneCode]);


  return (
    <div>
      <div className="flex space-x-2 items-center">
        <label
          htmlFor={name}
          className="block text-sm font-medium leading-6 text-gray-900"
        >
          {label}
        </label>
        {tooltipText && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button">
                  <CircleHelp className="w-4 h-4 text-slate-500" />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{tooltipText}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      <div className="mt-2">
        <div className="flex gap-2">
          {/* Country Dropdown */}
          <div className="relative w-32">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full h-11 px-3 flex items-center justify-between px-3 py-2 rounded-md border-2 border-black bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            >
              {selectedCountry && (
                <span className="flex items-center gap-2">
                  <Image
                  src={`https://flagcdn.com/w40/${selectedCountry.countryCode.toLowerCase()}.png`}
                  alt={selectedCountry.label}
                  width={20}
                  height={15}
                  className="rounded-sm"
                />
                  <span className="text-sm font-medium">{selectedCountry.phoneCode}</span>
                </span>
              )}
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-gray-400 transition-transform duration-300",
                  isDropdownOpen && "rotate-180"
                )}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 w-48 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10">
                {/* Search Input */}
                <div className="p-2 border-b border-gray-200">
                  <input
                    type="text"
                    placeholder="Search country..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                {/* Options List */}
                <div className="max-h-48 overflow-y-auto">
                  {filteredCountries.map((country) => (
                    <button
                      key={country.value}
                      type="button"
                      onClick={() => handleCountryChange(country)}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-indigo-50 focus:outline-none focus:bg-indigo-50 flex items-center gap-2"
                    >
                      <Image
                      src={`https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png`}
                      alt={country.label}
                      width={20}
                      height={15}
                      className="rounded-sm"
                      />
                      <span className="flex-1">{country.label}</span>
                      <span className="text-gray-500 text-xs">{country.phoneCode}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Backdrop to close dropdown */}
            {isDropdownOpen && (
              <div
                className="fixed inset-0 z-0"
                onClick={() => setIsDropdownOpen(false)}
              />
            )}
          </div>

          {/* Phone Input */}
          <div className="relative rounded-md flex-1">
            {icon && (
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon className="text-slate-300 w-4 h-4" />
              </div>
            )}

            <input
              id={name}
              type="tel"
              {...register(`${name}`, { required: true })}
              value={phoneNumber}
              onChange={handlePhoneChange}
              className={cn(
                "h-11 px-3 block w-full rounded-md border-2 border-black py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 text-sm",
                (errors[`${name}`] && "focus:ring-red-500 pl-8") ||
                  (icon && "pl-8")
              )}
              placeholder={placeholder || label}
            />

            {unit && (
              <p className="bg-white py-2 px-3 rounded-tr-md rounded-br-md absolute inset-y-0 right-1 my-[2px] flex items-center">
                {unit}
              </p>
            )}
          </div>
        </div>

        {errors[name] && (
          <span className="text-xs text-red-600">{label} is required</span>
        )}
      </div>
    </div>
  );
}
