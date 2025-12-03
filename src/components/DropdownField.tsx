import React from "react";
import { Form } from "react-bootstrap";
import styles from "../styles/components/Table.module.scss";
 
interface Option {
  value: string | number;
  label: string;
}
 
interface DropdownFieldProps {
  id?: string;
  name: string;
  label: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  required?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  placeholder?: string;
}
 
const DropdownField = ({
  id,
  name,
  label,
  value,
  onChange,
  options,
  required = false,
  errorMessage = "",
  disabled = false,
  placeholder = "Select . . .",
} : DropdownFieldProps) => {
  return (
    <div>
      <Form.Floating>
        <Form.Select
          id={id}
          name={name}
          className={`${styles.customDropdownField} ${styles.columnInputBox}`}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className={value === opt.value ? styles.selectedOption : ""}
            >
              {opt.label}
            </option>
          ))}
        </Form.Select>
        {!!label && (
          <label htmlFor={id}>
            {label} {required && <span style={{ color: "red" }}>*</span>}
          </label>
        )}
      </Form.Floating>
      <Form.Text className="text-danger">{errorMessage}</Form.Text>
    </div>
  );
};
 
export default DropdownField;
 
 