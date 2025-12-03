import { Form } from "react-bootstrap";
import styles from "../styles/components/Table.module.scss";
import React, { useEffect, useState } from "react";

interface PropsTypes {
  type: string;
  required?: boolean;
  value?: string;
  onChange: any;
  name: string;
  disabled?: boolean;
  label: string;
  errorMessage?: string;
  splChar?: boolean;
  dot?: boolean;
  emailSplChar?: boolean;
  maxLength?: number;
  minLength?: number;
  allowNeg?: boolean;
  allowFSlash?: boolean;
  onBlurCapture?: any;
  txtNum?: boolean;
  autoComplete?: boolean;
  accept?: string;
  id?: string;
  onPaste?: any;
  space?: any;
  txtChar?: boolean;
  isAddressField?: boolean;
  rows?: number;
  hideErrorMessaage?: boolean;
}
const TableInputText = ({
  id,
  type,
  txtNum = true,
  disabled = false,
  onBlurCapture,
  required = false,
  value,
  name,
  onChange,
  label,
  errorMessage,
  accept,
  splChar = true,
  dot = true,
  onPaste = () => { },
  emailSplChar = false,
  maxLength,
  allowNeg = true,
  allowFSlash = true,
  autoComplete = true,
  txtChar = true,
  space = true,
  minLength,
  isAddressField = false,
  hideErrorMessaage = false,
  rows = 3
}: PropsTypes) => {
  const [AutoErrorHandler, setAutoErrorHandler] = useState("");

  const blockInvalidChar = (e) => {
    if (isAddressField) return;
    if (type === "text") {
      if (value == " " && [" "].includes(e.key)) {
        e.preventDefault();
      }
      if (space == false && [" "].includes(e.key)) {
        e.preventDefault();
      }
      if (!splChar) {
        [
          "=",
          ",",
          "]",
          "[",
          "'",
          ";",
          ":",
          "<",
          ">",
          "{",
          "}",
          "?",
          '"',
          "!",
          "#",
          "$",
          "%",
          "^",
          "&",
          "*",
          "(",
          ")",
          "_",
          "+",
          "~",
          "@",
        ].includes(e.key) && e.preventDefault();
      }
      if (dot == false) {
        ["."].includes(e.key) && e.preventDefault();
      }
      if (txtNum == false) {
        ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].includes(e.key) &&
          e.preventDefault();
      }
      if (txtChar == false) {
        [
          "a",
          "A",
          "b",
          "B",
          "c",
          "C",
          "d",
          "D",
          "e",
          "E",
          "f",
          "F",
          "g",
          "G",
          "h",
          "H",
          "i",
          "I",
          "j",
          "J",
          "k",
          "K",
          "l",
          "L",
          "m",
          "M",
          "n",
          "N",
          "o",
          "O",
          "p",
          "P",
          "q",
          "Q",
          "r",
          "R",
          "s",
          "S",
          "t",
          "T",
          "u",
          "U",
          "v",
          "V",
          "w",
          "W",
          "x",
          "X",
          "y",
          "Y",
          "z",
          "Z",
        ].includes(e.key) && e.preventDefault();
      }
      if (!allowNeg) {
        ["-"].includes(e.key) && e.preventDefault();
      }
      if (allowFSlash == false) {
        ["/"].includes(e.key) && e.preventDefault();
      }
    } else if (type === "email") {
      if (!emailSplChar) {
        [
          "/",
          "=",
          ",",
          "]",
          "[",
          "'",
          ";",
          ":",
          "<",
          ">",
          "{",
          "}",
          "?",
          '"',
          "!",
          "#",
          "$",
          "%",
          "^",
          "&",
          "*",
          "(",
          ")",
        ].includes(e.key) && e.preventDefault();
      }
    } else if (type === "number") {
      if (!splChar) {
        [
          "=",
          ",",
          "]",
          "[",
          "'",
          "e",
          "E",
          ";",
          ":",
          "<",
          ">",
          "{",
          "}",
          "?",
          '"',
          "!",
          "#",
          "$",
          "%",
          "^",
          "&",
          "*",
          "(",
          ")",
          "_",
          "+",
        ].includes(e.key) && e.preventDefault();
      }
      // if (e.key !== 'Backspace') {
      //   const regex = /[0-9/-]/;
      //   if (!regex.test(e.key)) { e.preventDefault() }
      // }
      if (allowFSlash == false) {
        ["/"].includes(e.key) && e.preventDefault();
      }
      if (!allowNeg) {
        ["-"].includes(e.key) && e.preventDefault();
      }
      // console.log(String(e.target.value).length);
      let val = e.target.value;
      // console.log(val);
      if (maxLength && val.length >= maxLength && e.key != "Backspace") {
        e.preventDefault();
      }
      if (dot == false) {
        ["."].includes(e.key) && e.preventDefault();
      }
    }
  };
  const MyOnChange = (e) => {
    if (required == true && e.target.value == "") {
      setAutoErrorHandler((label || "This Field") + " is Required");
    } else {
      setAutoErrorHandler("");
    }
    onChange(e);
  };
  return (
    <div>
      <Form.Floating>
      {
          isAddressField ? (
            <Form.Control
              as="textarea"
              rows={rows}
              className={`${styles.columnInputBox} ${styles.textareaField}`}
              id={id}
              name={name}
              disabled={disabled}
              placeholder={label}
              required={required}
              value={value}
              onChange={MyOnChange}
              onBlurCapture={onBlurCapture}
              onKeyDown={blockInvalidChar}
              onPaste={onPaste}
              autoComplete={autoComplete ? 'on' : 'off'}
            />
          ) : (
            <Form.Control
              className={styles.columnInputBox}
              id={id}
              name={name}
              type={type}
              disabled={disabled}
              placeholder={label}
              required={required}
              value={value}
              onChange={MyOnChange}
              onBlurCapture={onBlurCapture}
              onKeyDown={blockInvalidChar}
              onWheel={event => event.currentTarget.blur()}
              maxLength={maxLength}
              minLength={minLength}
              autoComplete={autoComplete ? 'on' : 'off'}
              accept={accept}
              onPaste={onPaste}
            />
          )
        }
        {!!label &&
          <label htmlFor={id}>
            {label} {required && <span style={{ color: 'red' }}>*</span>}
          </label>
        }
        {/* {!!label  && <label htmlFor="floatingInputCustom">{label} {required && <span style={{color:'red'}}>*</span>} </label>} */}
      </Form.Floating>
      {!hideErrorMessaage && <Form.Text className="text-danger"> {errorMessage || AutoErrorHandler} </Form.Text>}
    </div>
  );
};
export default TableInputText;
