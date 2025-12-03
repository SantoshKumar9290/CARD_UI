import React, { useMemo } from "react";
import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import Button from "../../components/Button";
import { getCheckSlipData } from "../../axios";
import { ShowAlert, formatDate, getLocalStorageData} from "../../GenericFunctions";
import { Col, Table } from "react-bootstrap";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getYears } from "../../util/CommonFunctions";
import CheckSlipview from "./checkSlipPopup";

const initialForm = {
    'radio': '',
    'bookNo': '',
    'rDoc': '',
    'docNo': '',
    'regYear': '',
    'srCode': ''
};

const doc_req = [ {'label': "Doc Nature", 'value': 'OTHERS_DESC'}, {'label': 'SRO Office', 'value': 'SRNAME'},{'label': 'CS. NO.', 'value': 'DOCT_NO'},{'label': 'REG.DOCT. NO. ', 'value': 'RDOCT_NO'},{'label': 'REG. YEAR.', 'value': 'REG_YEAR'}, {'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date'}, {'label': 'Date of Execution', 'value': 'E_DATE1'}] 

const CheckSlip = () => {

    const dispatch = useAppDispatch();

    const [formData, setFormData] = useState({ ...initialForm });

    const [loading, setLoading] = useState(false);
    const [showReport, setShowReport] = useState<any>(false);

    const yearsArr = useMemo(() => getYears(), []);

    const onChange = (e) => {
        let fData = { ...formData };
        let name = e.target.name;
        let value = e.target.value;
        if (name === 'radio') {
            fData.docNo = '';
            fData.rDoc = '';
        } else if (['docNo', 'rDoc'].includes(name)) {
            if (value && isNaN(value)) {
                value = fData[name];
            }
        }
        setFormData({
            ...fData,
            [name]: value
        })
    }

    const getCheckSlip = async () => {
        // let result = await getCheckSlipBase64('');
        let logDetails = getLocalStorageData('loginDetails', true);
        if (logDetails) {
            setLoading(true);
            let result = await getCheckSlipData({ ...formData, srCode: logDetails.SR_CODE })
            setLoading(false);
            if (result.status) {
                setShowReport(result.data);
                // setFileData(result.dataBase64);
            } else {
                ShowAlert(false, result.message, '');
            }
        } else {
            ShowAlert(false, "SRO Code not found", '')
        }
    }

    
    return (
        <>
        <Head>
            <title>CheckSlip-CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        {
                            showReport  ?
                            <CheckSlipview showReport={showReport} onBack={() => setShowReport(false)} ></CheckSlipview>
                             :<>
                        <div className="acknowledgement">
                            <h4>Check Slip</h4>
                        </div>
                        <form className={styles.container} onSubmit={(e) => { e.preventDefault(); getCheckSlip()}}>
                            {/* <TableInputRadio options={[{'label': 'Reg. Doc', 'value': 'reg_doc'}, {'label': 'Check Slip No.', 'value': 'cs_no'}]} defaultValue={formData.radio} onChange={onChange} name='radio' required={true} keyName="label" keyValue="value" /> */}
                            <TableDropDown options={[...Array(4)].map((_, i) => i + 1)} name='bookNo' onChange={onChange} required={true} value={formData.bookNo} keyName="" keyValue="" errorMessage="" label='Book No' />
                            {/*
                                // formData.radio === 'reg_doc' ? <TableInputText name='rDoc' value={formData.rDoc} required={true} onChange={onChange} errorMessage="" type="text" label="Reg. Number" /> : 
                                <TableInputText name='docNo' value={formData.docNo} required={true} onChange={onChange} errorMessage="" type="text" label="Check Slip Number" maxLength={6}/>
                            } */}
                                            <TableDropDown
                                                options={[
                                                    // {label: "Select", value: ""},
                                                    { label: "CS No.", value: "cs_no" },
                                                    { label: "DOCT. No.", value: "r_doc" },
                                                ]}
                                                name="radio"
                                                onChange={(e) => setFormData({ ...formData, radio: e.target.value })}
                                                value={formData.radio}
                                                label="Select Option"
                                                required={true} // Set true if selection is mandatory
                                                keyName="label"
                                                keyValue="value"
                                                errorMessage=""
                                            />

                                            {formData.radio === "cs_no" ? (
                                                <TableInputText
                                                    name="docNo"
                                                    value={formData.docNo}
                                                    required={true}
                                                    onChange={onChange}
                                                    errorMessage=""
                                                    type="text"
                                                    label="Check Slip Number"
                                                    maxLength={6}
                                                />
                                            ) : formData.radio === "r_doc" ? (
                                                <TableInputText
                                                    name="rDoc"
                                                    value={formData.rDoc}
                                                    required={true}
                                                    onChange={onChange}
                                                    maxLength={10}
                                                    errorMessage=""
                                                    type="text"
                                                    label="Reg. Document Number"
                                                />
                                            ) : null}

                                            <TableDropDown options={yearsArr} name='regYear' onChange={onChange} value={formData.regYear} label="Regn Year" required={true} errorMessage="" keyName="" keyValue="" />
                                            <div className={styles.btnDiv}>
                                                <Button btnName="View" type="submit" loading={loading} />
                                                <Button btnName="Clear" type="button" outlined={true} onClick={() => {
                                                    setFormData({ ...initialForm });
                                                }} />
                                            </div>
                                        </form>
                                        </>
                                }
                            </div>
                        </div>
                    </div>
        </>
    );
}
export default CheckSlip;