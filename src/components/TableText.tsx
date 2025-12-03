import styles from '../styles/components/Table.module.scss';

interface PropsTypes {
  label: string;
  required: boolean;
  LeftSpace: boolean;
}

const TableText = ({label,required=false,LeftSpace=false}:PropsTypes) => {
    
    return (
      <div >
        <p className={styles.columnText2}>{label}{required && <span style={{color:'red'}}>*</span>}</p>
      </div>
    );
  }

  export default TableText;
