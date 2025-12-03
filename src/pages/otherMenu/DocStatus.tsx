import React, { useMemo, useEffect } from "react";
import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Button from "../../components/Button";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import {get} from 'lodash';
import { getYears } from "../../util/CommonFunctions";
import { getDocStatus } from "../../axios";
import { ShowAlert, getLocalStorageData } from "../../GenericFunctions";
import { DOC_STATUS_NAMES } from "../../util/Constants";

const cols = [{'label': 'Book No', 'value': 'BOOK_NO'}, {'label': 'Checkslip No', 'value': 'DOCT_NO'}, {'label': 'SRO Code', 'value': 'SR_CODE'}, {'label': 'Regn Year', 'value':'REG_YEAR'}, {'label': 'Application No', 'value': 'APP_ID'}];

const initialForm = {
    'bookNo': '',
    'doctNo': '',
    'regYear': '',
    'srCode': ''
};


const DocStatus = () => {
    const [formData, setFormData] = useState({...initialForm});

    const [loading, setLoading] = useState(false);
    const [showReport, setShowReport] = useState<any>(false);
    const [docData, setDocData] = useState({});

    const yearsArr = useMemo(() => getYears(), []);

    const onChange = (e) => {
        let fData = {...formData};
        let name = e.target.name;
        let value = e.target.value;
        setFormData({
            ...fData,
            [name]: value
        })
    }

    const getdocumentdetails = async() => {
        let logDetails = getLocalStorageData('loginDetails', true);
        setLoading(true);
        let result = await getDocStatus({...formData, srCode: logDetails.SR_CODE});
        setLoading(false);
        if(result.status){
            if(result.data.length){
                setDocData({...result.data[0]});
                setTimeout(() => {
                    setShowReport(true);
                }, 0)
            } else {
                ShowAlert(false, 'No record found', '');
            }
        } else {
            ShowAlert(false, result.message, '');
        }
    }

    return (
        <>
        <Head>
            <title>Document Status - CARD</title>
            <meta name="description" content="Document status" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        {
            showReport ? <div className={styles.pdfContainer}>
                <div className={styles.heading} key='1'>Document Details:</div>
                <div className={styles.dataDiv} key='2'>
                {
                    cols.map((o, index) => {
                        let value = get(docData, `${o.value}`, '--');
                        return <div className={styles.pair} key={`doc_${index}`}>
                            <div>{o.label}:</div>
                            <div>{value}</div>
                        </div>
                    })
                }</div>
                <div className={`${styles.heading} ${styles.centerIt}`} key='1'>Document Status</div>
                <div className={styles.list}>
                {
                   Object.keys(DOC_STATUS_NAMES).map((ob) => {
                    let st = get(docData, `${ob}`, 'N');
                    if(ob === 'DOC_RESUBMIT' && get(docData, 'DOC_ACC', '') === 'Y'){
                        return ''
                    } 
                        return (
                            <div key={ob} className={styles.listItem}>
                                <label>{DOC_STATUS_NAMES[ob]}: </label>
                                <span className={st === 'Y' ? styles.gren : ''}>{st === 'Y' ? 'COMPLETED' : 'PENDING'}</span>
                            </div>
                        )
                   })
                }</div>
                                <div className={styles.btnDiv}>
                <Button btnName="Back" type="button" outlined={true} onClick={()=> {setShowReport(false)}}/>
                </div>
            </div>
            :
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Document Status</h4>
                        </div>
                        <form className={styles.container} onSubmit={(e) => {
                            e.preventDefault();
                            getdocumentdetails();
                        }}>
                            <TableDropDown options={[...Array(4)].map((_, i) => i + 1)} name='bookNo' onChange={onChange} required={true} value={formData.bookNo} keyName="" keyValue="" errorMessage="" label='Book No' />
                            <TableInputText name='doctNo' value={formData.doctNo} required={true} onChange={onChange} errorMessage="" type="text" label="Check Slip Number" />
                            <TableDropDown options={yearsArr} name='regYear' onChange={onChange} value={formData.regYear} label="Regn Year" required={true} errorMessage="" keyName="" keyValue="" />

                            <div className={styles.btnDiv}>
                                <Button btnName="View" type="submit" loading={loading}/>
                                <Button btnName="Clear" type="button" outlined={true} onClick={() => {
                                    setFormData({...initialForm});
                                }}/>
                            </div>
                        </form>
                        </div>
                    </div>
            </div>
}
        </>
        )
} 

export default DocStatus;