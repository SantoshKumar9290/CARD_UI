import React, { useMemo, useEffect } from "react";
import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Button from "../../components/Button";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import {get} from 'lodash';
import { getYears } from "../../util/CommonFunctions";
import { getCheckSlipData, setDeclareCopy } from "../../axios";
import { ShowAlert, formatDate, getLocalStorageData } from "../../GenericFunctions";
import { DOC_STATUS_NAMES } from "../../util/Constants";

const cols = [{'label': "Doc Nature", 'value': 'OTHERS_DESC'}, {'label': 'SRO Office', 'value': 'SRNAME'}, {'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date'}, {'label': 'Date of Execution', 'value': 'E_DATE', 'type': 'Date'}, {'label': 'Book No', 'value': 'BOOK_NO'}, {'label': 'Checkslip No', 'value': 'DOCT_NO'}, {'label': 'SRO Code', 'value': 'SR_CODE'}, {'label': 'Regn Year', 'value':'REG_YEAR'}, {'label': "Volume No", 'value': "VOL_NO"}, {'label': 'Page No', 'value': 'PAGE_NO'}];

const initialForm = {
    'bookNo': '',
    'docNo': '',
    'regYear': '',
    'srCode': '',
    'VOL_NO': '',
    'PAGE_NO': ''
};


const DeclareCopy = () => {
    const [formData, setFormData] = useState({...initialForm});

    const [loading, setLoading] = useState(false);
    const [showReport, setShowReport] = useState<any>(false);
    const [docData, setDocData] = useState<any>({});

    const yearsArr = useMemo(() => getYears(), []);

    const validate = (initialVal, current) => {
        if (/^\d+$/.test(current) && current <= 9999){
            return current;
        } else {
            return initialVal;
        }
    }

    const onChange = (e) => {
        let fData = {...formData};
        let name = e.target.name;
        let value = e.target.value;
        if(['VOL_NO', 'PAGE_NO'].includes(name)){
            if(value){
                value = validate(fData[name], value);
            }
        }
        setFormData({
            ...fData,
            [name]: value
        })
    }

    const getdocumentdetails = async() => {
        let logDetails = getLocalStorageData('loginDetails', true);
        setLoading(true);
        let result = await getCheckSlipData({...formData, srCode: logDetails.SR_CODE, sliceNumer: 1});
        setLoading(false);
        if(result.status){
                setDocData({...get(result, 'data.docDetails.0', {})});
                setTimeout(() => {
                    setShowReport(true);
                }, 0)
        } else {
            ShowAlert(false, result.message, '');
        }
    }

    const updateDeclareCopy = async() => {
        setLoading(true);
        let logDetails = getLocalStorageData('loginDetails', true);
       let result = await setDeclareCopy({...formData, srCode: logDetails.SR_CODE});
       setLoading(false);
       if(result.status){
            ShowAlert(true, 'Document declared as copied', '');
            setShowReport(false);
       } else {
            ShowAlert(false, result.message, '');
       }
    }

    return (
        <>
        <Head>
            <title>Declare Copy - CARD</title>
            <meta name="description" content="Declare copy" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        {
            showReport ? <div className={styles.pdfContainer}>
                <div className={styles.heading} key='1'>Document Details:</div>
                <div className={styles.dataDiv} key='2'>
                {
                    cols.map((o, index) => {
                        let value = get(docData, `${o.value}`, '--');
                        if(o.type === 'Date' && value && value !== '--' && typeof value === 'string'){
                            value = formatDate(value);
                        }
                        return <div className={styles.pair} key={`doc_${index}`}>
                            <div>{o.label}:</div>
                            <div>{value}</div>
                        </div>
                    })
                }</div>
                {
                    docData.SCANNED === 'T' ? <div className={styles.donecopy}>Document already declared Copied.</div> : 
                    <div className={styles.btnDiv} key = {2}>
                    <TableInputText name='VOL_NO' value={formData.VOL_NO} required={true} onChange={onChange} errorMessage="" type="text" label="Volume Number" maxLength={4}/>
                    <TableInputText name='PAGE_NO' value={formData.PAGE_NO} required={true} onChange={onChange} errorMessage="" type="text" label="Page Number" maxLength={4}/>
                    </div>
                }
                
                <div className={styles.btnDiv}>
                    {
                        docData.SCANNED !== 'T' && 
                        <><Button btnName="Submit" type="button" onClick={updateDeclareCopy} loading={loading}/></>
                    }
                <Button btnName="Back" type="button" outlined={true} onClick={()=> {setShowReport(false)}} disabled={loading}/>
                </div>
            </div>
            :
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Declare Copy</h4>
                        </div>
                        <form className={styles.container} onSubmit={(e) => {
                            e.preventDefault();
                            getdocumentdetails();
                        }}>
                            <TableDropDown options={[...Array(4)].map((_, i) => i + 1)} name='bookNo' onChange={onChange} required={true} value={formData.bookNo} keyName="" keyValue="" errorMessage="" label='Book No' />
                            <TableInputText name='docNo' value={formData.docNo} required={true} onChange={onChange} errorMessage="" type="text" label="Check Slip Number" maxLength={6}/>
                            <TableDropDown options={yearsArr} name='regYear' onChange={onChange} value={formData.regYear} label="Regn Year" required={true} errorMessage="" keyName="" keyValue="" />
                            
                            <div className={styles.btnDiv}>
                                <Button btnName="View" type="submit" loading={loading}/>
                                <Button btnName="Clear" type="button" outlined={true} onClick={() => {
                                    setFormData({...initialForm});
                                }} disabled={loading}/>
                            </div>
                        </form>
                        </div>
                    </div>
            </div>
}
        </>
        )
} 

export default DeclareCopy;