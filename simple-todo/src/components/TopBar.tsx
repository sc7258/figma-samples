"use client";

import { useState } from "react";
import TextField from "./ui/TextField";
import Dropdown from "./ui/Dropdown";

interface TopBarProps {
  filter: "all" | "active" | "completed";
  onFilterChange: (val: "all" | "active" | "completed") => void;
  search: string;
  onSearchChange: (val: string) => void;
}

export default function TopBar({ filter, onFilterChange, search, onSearchChange }: TopBarProps) {
  const [internal, setInternal] = useState(search);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternal(e.target.value);
    onSearchChange(e.target.value);
  };

  return (
    <div>
      <div className="max-w-none w-[var(--container-width)] mx-auto px-0 py-10 flex flex-col items-center gap-[18px]">
        <h1 className="text-[var(--title-size)] leading-[var(--title-leading)] font-medium text-dark-gray uppercase">TODO LIST</h1>
        <div className="flex w-[var(--container-width)] items-start gap-6">
          {/* Search */}
          <div className="w-[var(--search-width)] h-[var(--textfield-height)]">
            <TextField
              value={internal}
              onChange={handleChange}
              placeholder="Search note..."
              className="font-inter h-[calc(var(--textfield-height)-2px)] bg-white border border-primary rounded-[5px] placeholder-[#C3C1E6] text-[14px] font-normal ring-0 focus:ring-0"
              startAdornment={
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              }
            />
          </div>
          {/* Select (All/Active/Completed) */}
          <Dropdown
            value={filter}
            onChange={onFilterChange}
            options={[
              { label: "ALL", value: "all" },
              { label: "ACTIVE", value: "active" },
              { label: "COMPLETED", value: "completed" },
            ]}
            className="shrink-0"
          />
          {/* Color Scheme square */}
          <button
            type="button"
            title="Color scheme"
            className="shrink-0 w-[38px] h-[38px] rounded-[5px] bg-primary grid place-items-center"
          >
            <div className="w-5 h-5 bg-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
