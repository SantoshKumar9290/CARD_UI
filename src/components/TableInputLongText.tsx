import styles from '../styles/components/Table.module.scss';

interface PropsTypes {
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: any;
  name: string,
  disabled?:boolean;
  maxLength?: number;
  label?: string;
}

const TableInputLongText = ({ name, placeholder,label, required = false, value, onChange, maxLength= null,disabled=false }: PropsTypes) => {

  return (
    <div >
      <label> {label} {label != "" && required === true ? <span style={{color:'red'}}>*</span> : null}</label>
      <textarea className={styles.columnInputLongBox}
        placeholder={placeholder}
        required={required}
        value={value}
        name={name}
        onChange={onChange}
        disabled={disabled}
        maxLength={maxLength}
      />
    </div>
  );
}

export default TableInputLongText;
