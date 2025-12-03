import { Form } from 'react-bootstrap';
import styles from '../styles/components/Table.module.scss';
import Image from "next/image";


interface PropsTypes {
  placeholder: string;
  required: boolean;
  value?: string;
  onChange: any;
  name: string;
  max?: any;
  min?: any;
  disabled?: any;
  errorMessage: string;
  label: string;
}

const TableSelectDate = ({ placeholder, required = false,errorMessage, label, name, disabled = false, value, onChange, max, min }: PropsTypes) => {

  return (
    <div className={styles.InputDate}>
      <Form.Floating>
        <Form.Control
          required={required}
          id="datePicker"
          type="date"
          className={styles.columnDateInputBox}
          pattern="\d{4}-\d{2}-\d{2}"
          data-language='en-IN'
          placeholder={label}
          name={name}
          value={value}
          onKeyDown={(e) => e.preventDefault()}
          onChange={onChange}
          max={max}
          min={min}
          disabled={disabled}
          tabIndex={-1}
        />
        {/* {!disabled ? <label htmlFor="floatingInputCustom">{label}</label> : null} */}
        {label == "" || disabled ? null : <label htmlFor="floatingInputCustom">{label} {required && <span style={{color:'red'}}>*</span>}</label>}
      </Form.Floating>
      <Form.Text className="text-danger">{errorMessage}</Form.Text>
      {/* <Image height={14} width={14} src='/card/images/calender.svg' /> */}
    </div>
  );
}

export default TableSelectDate;
