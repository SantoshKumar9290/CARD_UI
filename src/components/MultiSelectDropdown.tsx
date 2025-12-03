import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/components/Table.module.scss";

interface PropsTypes {
  required?: boolean;
  onChange: (selected: any[]) => void;
  options: any[];
  name: string;
  value?: any[];
  keyName: string;
  keyValue: string;
}

const MultiSelectDropdown = ({
  required = false,
  onChange,
  options = [],
  name,
  value = [],
  keyName,
  keyValue,
}: PropsTypes) => {
  const [selectedValues, setSelectedValues] = useState<any[]>(value || []);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedValues(value || []);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleCheckboxChange = (val: string) => {
    const option = options.find((opt) => opt[keyValue] === val);
    if (!option) return;

    const exists = selectedValues.find((v) => v[keyValue] === val);
    const updated = exists
      ? selectedValues.filter((v) => v[keyValue] !== val)
      : [...selectedValues, option];

    setSelectedValues(updated);
    onChange(updated);
  };

  const removeChip = (valToRemove: string) => {
    const updated = selectedValues.filter((val) => val[keyValue] !== valToRemove);
    setSelectedValues(updated);
    onChange(updated);
  };

  const getLabel = (val: any) =>
    options.find((opt) => opt[keyValue] === val?.[keyValue])?.[keyName] || val?.[keyName] || "";

  return (
    <div ref={dropdownRef} style={{ position: "relative" }}>
      <div
        className={styles.columnDropDownBox}
        onClick={handleToggle}
        style={{ cursor: "pointer" }}
      >
        {selectedValues.length > 0
          ? selectedValues.map(getLabel).slice(0, 2).join(", ") +
            (selectedValues.length > 2 ? `, +${selectedValues.length - 2}` : "")
          : "SELECT . . ."}
      </div>

      {isDropdownOpen && (
        <div
          className="bg-white shadow border"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            width: "100%",
            zIndex: 9999,
            background: "#fff",
            boxSizing: "border-box",
            padding: "10px",
          }}
        >
          {selectedValues.length > 0 && (
            <div
              className="d-flex flex-wrap gap-2 mb-2"
              style={{
                maxHeight: "60px",
                overflowY: "auto",
              }}
            >
              {selectedValues.map((val: any) => (
                <span
                  key={val[keyValue]}
                  className="badge bg-primary d-flex align-items-center"
                >
                  {val[keyName]}
                  <button
                    type="button"
                    className="btn-close btn-close-white ms-2"
                    aria-label="Remove"
                    onClick={() => removeChip(val[keyValue])}
                    style={{ fontSize: "0.6rem" }}
                  ></button>
                </span>
              ))}
            </div>
          )}

          <div
            style={{
              maxHeight: "180px",
              overflowY: "auto",
              borderTop: "1px solid #ccc",
              paddingTop: "5px",
            }}
          >
            {options.map((option: any, idx: number) => {
              const val = option[keyValue];
              const label = option[keyName];
              const isChecked = !!selectedValues.find((v) => v[keyValue] === val);

              return (
                <div className="form-check" key={idx}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value={val}
                    checked={isChecked}
                    onChange={() => handleCheckboxChange(val)}
                    id={`${name}_${val}`}
                    style={{ border: "1px solid #6c757d" }}
                  />
                  <label
                    className="form-check-label"
                    htmlFor={`${name}_${val}`}
                  >
                    {label}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
