import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../components/TableInputText";
import styles from '../styles/pages/otherMenu/CheckSlip.module.scss';
import Button from "../components/Button";
import { CallingAxios, CheckStorageData, ShowAlert, encryptWithAES } from "../GenericFunctions";
import { useRouter } from "next/router";
import { updateUserPassword } from "../axios";

const initialForm = {
    password: "",
    confirmPassword: ""
};

const passcodeRules = ['* Password should contain atleast 8 characters', '* Atleast one uppercase and lowercase character', '* Atleast one digit', 'Example: tEst1234'];

const UpdatePassword = () => {
    const [passObj, setPassObj] = useState({
        ...initialForm
    });
    const [loading, setLoading] = useState(false);
    const router = useRouter();



    const onChange = (e) => {
        let addValue = e.target.value;
        addValue = addValue.replace(/\s/g, "");
        let obj = { ...passObj };
        obj[e.target.name] = addValue;
        setPassObj({ ...obj });
    }

    const renderHints = () => {
        return <div className={styles.ruleBox}>{passcodeRules.map(rule => {
          return <div key={rule}>{rule}</div>
        })}</div>
      }

    const validate = () => {
        let flag = true, error = '';
        if (!(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(passObj.password))) {
            error = "Please enter a valid and strong password";
            flag = false;
        }
        else if (passObj.password !== passObj.confirmPassword) {
            error = "Password does not match";
            flag = false;
        }
        if (error) {
            ShowAlert(false, error, "");
        }
        return flag
    };

    const onSubmit = async() => {
        if (validate()) {
            const det:any = CheckStorageData(["loginDetails"]);
            if (det.length && det[0]) {
                let d = {
                    'PASSWRD': encryptWithAES(passObj.password),
                    "SRO_CODE": det[0].SR_CODE,
                    "EMPL_ID": det[0].EMPL_ID
                };
                let result = await CallingAxios(updateUserPassword(d));
                if(result.status){
                    ShowAlert(true, result.message, "");
                    localStorage.clear();
                    setTimeout(() => {
                        router.push("/");
                    }, 0);
                } else {
                    ShowAlert(false, result.message, "");
                }
            } else {
                ShowAlert(false, "User details not found", "");
            }
        }
    }
    return (
        <div className="pageMainWrap innerpage">
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Update Password</h4>
                    </div>
                    <form className={styles.container} onSubmit={(e) => {
                        e.preventDefault();
                        onSubmit();
                    }}>
                        <TableInputText name='password' value={passObj.password} required={true} onChange={onChange} errorMessage="" type="password" label="Password" />
                        <TableInputText name='confirmPassword' value={passObj.confirmPassword} required={true} onChange={onChange} errorMessage="" type="password" label="Confirm Password" />
                        {renderHints()}
                        <div className={styles.btnDiv}>
                            <Button btnName="Update" type="submit" loading={loading} />
                            <Button btnName="Clear" type="button" outlined={true} onClick={() => {
                                setPassObj({ ...initialForm });
                            }} />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdatePassword;