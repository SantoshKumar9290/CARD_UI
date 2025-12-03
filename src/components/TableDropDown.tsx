import { Form } from 'react-bootstrap';
import styles from '../styles/components/Table.module.scss';
import TableInputText from './TableInputText';
interface PropsTypes {
    required: boolean;
    onChange: any;
    options: any;
    name: string;
    value: string;
    keyName: string;
    onkeydown?: any;
    disabled?: boolean;
    label: string;
    errorMessage: string;
    keyValue: string;
    onBlurCapture?: any;
    removeRoundBoundary?: boolean,
    multi?: boolean
}
const TableDropDown = ({ required = false, onBlurCapture, onChange, onkeydown, options = [], keyName, keyValue, name, value = "", disabled = false, label, errorMessage, removeRoundBoundary = false, multi = false }: PropsTypes) => {

    const FindValue = (value: any, keyType: string) => {
        if (options) {
            let data = options?.find(x => x[keyValue] === value);
            if (data) {
                if (keyType == "value") { return data[keyValue] }
                else {
                    return data[keyName]
                }
            } else {
                return value
            }
        }

    }

    return (
        <div>
            <Form.Floating>
                {!disabled ?
                    <Form.Select className={`${styles.columnDropDownBox} ${removeRoundBoundary ? styles.removeBoundary : ''}`} onKeyDown={onkeydown} name={name} value={value} onBlurCapture={onBlurCapture} onChange={onChange} required={required}>
                        <option disabled selected key='' value=''>SELECT . . .</option>
                        {multi ? options.map((singleOption: any, index: any) => {
                            return (
                                <option key={index} value={singleOption['id']}>{singleOption['name']}</option>
                            )
                        }) : options.map((singleOption: any, index: any) => {
                            return (
                                keyName == "" && keyValue == "" ?
                                    <option key={index} value={singleOption}>{singleOption}</option>
                                    :
                                    <option key={index} value={singleOption[keyValue]}>{singleOption[keyName]}</option>
                            );
                        })}
                    </Form.Select>
                    :
                    <TableInputText required={false} type='text' disabled={true} name={name} value={FindValue(value, "name")} onChange={undefined} label={label} errorMessage={errorMessage} />
                }
                {label == "" || disabled ? null : <Form.Label for="my-dropdown">
                    {label} {required && <span style={{ color: 'red' }}>*</span>}
                </Form.Label>}
            </Form.Floating>
            <Form.Text className="text-danger">{errorMessage}</Form.Text>
        </div>
    );
}
export default TableDropDown;