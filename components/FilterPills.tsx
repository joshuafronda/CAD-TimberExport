import React from 'react';

interface FilterPillsProps<Option extends string> {
  label: string;
  options: readonly Option[];
  selected: string;
  onSelect: (option: Option) => void;
}

export default function FilterPills<Option extends string>({
  label,
  options,
  selected,
  onSelect,
}: FilterPillsProps<Option>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
          className={option === selected ? 'pill pill-selected' : 'pill'}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
