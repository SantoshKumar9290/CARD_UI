import React from 'react';
import styles from '../styles/components/Table.module.scss';
import { Col, Row } from 'react-bootstrap';


interface PropsTypes {
  required: boolean;
  options: any;
  name: string;
  onChange: any;
  defaultValue?: any;
  disabled?: boolean;
  keyName: string;
  keyValue: string;

}


const TableInputRadio = ({ options = [], keyName, keyValue, defaultValue, name, onChange, disabled = false }: PropsTypes) => {

  return (


    <div className={styles.CheckboxInfo}>
      <div>
        {options.map((singleOption: any, index: any) => {
          return (
            <label key={index}>
              <input
                className={styles.TableRadioButton}
                type="radio"
                value={singleOption[keyValue]}
                checked={singleOption[keyValue] == defaultValue ? true : false}
                name={name}
                onChange={onChange}
                required={true}
                disabled={disabled}
              />           
                <span className={styles.TableRadioLabel}><label>{singleOption[keyName]}</label></span>
            </label>
          )
        })}
      </div>
    </div>








    // <div className={styles.CheckboxInfo}>
    // <Row className="my-1 loginRadio">
    //   {options.map((singleOption: any, index: any) => {
    //     return (
    //       <Col lg={2} md={2} xs={2}>
    //         <div className={styles.tableRadioInputCon}>
    //           <input
    //             className={styles.TableRadioButton}
    //             type="radio"
    //             value={singleOption[keyValue]}
    //             checked={singleOption[keyValue] == defaultValue ? true : false}
    //             name={name}
    //             onChange={onChange}
    //             required={true}
    //             disabled={disabled}
    //           />
    //           {name == "Presenter" ? null :
    //             <span className={styles.TableRadioLabel}><label>{singleOption[keyName]}</label></span>
    //           }
    //         </div>
    //       </Col>
    //     )
    //   })}
    // </Row>
    // </div>
  );
}

export default TableInputRadio;