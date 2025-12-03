import React, { useEffect, useMemo } from "react";
import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Button from "../../components/Button";
import { ShowAlert, formatDate, getLocalStorageData, spellNumber, z } from "../../GenericFunctions";
import {get} from 'lodash';
import { Table } from "react-bootstrap";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { setShowElements } from "../../redux/docUsersSlice";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { getCashPaid, getCashReceiptData } from "../../axios";
import Image from "next/image";

const initialForm = {
    'receipt_no': '',
    'receipt_date': '',
    'srCode': ''
};

const pageData = [[{'label': 'SRO Code', 'value': 'SR_CODE'}, {"label": 'SRO NAME', 'value': "SR_NAME"}],
        [{'label': "Receipt No", 'value': "C_RECEIPT_NO"},{"label": "Doct No", "value": "DOCT_NO"}, {"label": "Date", "value": "RECEIPT_DATE", 'type': 'Date'}],
    [{'label': "Account Description", 'value': 'ACCDESC'}, {"label": "Cash", 'value': 'AMOUNT'}, {"label": "Challan", 'value': "AMOUNT_BY_CHALLAN"}, {"label": "Online", "value": 'AMOUNT_BY_ONLINE'}, {'label': "Stock Holding", 'value': 'AMOUNT_BY_SHC'}]];

const ReceiptCash = () => {

    const dispatch = useAppDispatch();

    const [formData, setFormData] = useState({...initialForm});
    const [logDet, setLogDet] = useState<any>({});

    const [loading, setLoading] = useState(false);
    const [RData, setRData] = useState([]);

    const showDetails = useAppSelector(state => state.docUsers.showElements);
    
    const [showReport, setShowReport] = useState<any>(false);

    


    const onChange = (e) => {
        let fData = {...formData};
        let name = e.target.name;
        let value = e.target.value;
        console.log(value);
        setFormData({
            ...fData,
            [name]: value
        })
    }

    useEffect(() => {
        let logDetails = getLocalStorageData('loginDetails', true);
        if(logDetails){
            setLogDet({...logDetails});
        }
    }, []);

    const getCashReceipt = async() => {
        const f = {...formData, srCode: logDet.SR_CODE, receipt_date: formatDate(formData.receipt_date).replaceAll('/', '-')};
        setLoading(true);
        let result1 = await getCashReceiptData(f);
        let result2 = await getCashPaid(f);
        setLoading(false);
        if(result1.status && result2.status){
            let ar = [...result1.data, ...result2.data];
            if(ar.length){
                setShowReport(true);
                setRData(ar);
            } else {
                ShowAlert(false, 'No Data Found', '');
            }
        } else {
            ShowAlert(false, result1.message, '');
        }
    }

    const getTotal = (ar) => {
        let sum = [0, 0, 0, 0];
        for(let i = 0; i< ar.length; i++){
            pageData[2].forEach((p, index) => {
                if(index > 0){
                    sum[index - 1] = sum[index - 1]   + (ar[i][p.value] ? ar[i][p.value] : 0)
                }
            })
        }
        return sum;
    }

    const total = useMemo(() => getTotal(RData), [RData]);
    return (<>
    <Head>
            <title>Cash Receipt-CARD</title>
            <meta name="description" content="cashreceipt" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
    </Head>
    {
            showReport ? 
            <div className={styles.pdfContainer}>
                {
              !showDetails &&  <>
                  <div className={styles.apHeader}>
                    <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                    <div>
                        <span>REGISTRATION & STAMPS DEPARTMENT</span>
                        <span>GOVERNMENT OF ANDHRA PRADESH</span>
                    </div>
                  </div>
                  <div className={styles.docHead}><span>CASH RECEIPT</span></div>
                  <div className={styles.DandT}>
                    <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                    <div><label>Time:</label><span>{z(new Date().getHours())+":"+z(new Date().getMinutes())+":"+ z(new Date().getSeconds())}</span></div>
                  </div>
                </>
            }
                <div className={styles.firstRow}>
                    {
                        pageData[0].map((o, index) => {
                            return (
                                <div key={index} className={styles.rowItem}>
                                    <label>{o.label}: </label>
                                    <span>{o.type === 'currentDate' ? formatDate(' ', true) : logDet[o.value]}</span>
                                </div>
                            )
                        })
                    }
                </div>
                <div className={`${styles.borderHeading} ${styles.withFlex}`} key="1">
                    <div className={styles.heading}>Receipt Details</div>
                    {
                        pageData[1].map((p,index) => {
                            return (
                                <div className={styles.rowItem} key={index}>
                                    <label>{p.label}:</label>
                                    <span>{p.type === 'Date' ? formatDate(RData[0][p.value]) : RData[0][p.value]}</span>
                                </div>
                            )
                        })
                    }
                </div>
                <div className={styles.borderHeading} key="2">
                    <div className={styles.heading}>Cash Entry Details</div>
                    <Table striped bordered hover className={styles.receiptTable}>
                        <thead>
                            <tr>
                            {
                                pageData[2].map((p => <th key={p.label}>{p.label}</th>))
                            }
                            </tr>
                        </thead>
                        <tbody>
                            {
                                RData.map((r, ind) => {
                                    return (
                                        <tr key={ind}>
                                            {
                                                pageData[2].map((p:any, j: number) => {
                                                    return <td key={j}>{r[p.value] ? r[p.value] : 0}</td>
                                                })
                                            }
                                        </tr>
                                    )
                                })
                            }
                            <tr>
                                <td>Total</td>
                                {
                                    total.map((t, k) => <td key={k}>{t}</td>)
                                }
                            </tr>
                        </tbody>
                    </Table>
                    <div className={styles.totalRow}>
                                Total: {total.reduce((i, sum)=> sum + i, 0)}
                            </div>
                    <div className={styles.firstRow}>
                    <div  className={styles.rowItem}>
                                    <label>Prepared by:</label>  
                                    <span>{logDet.EMPL_NAME}</span>
                    </div>
                    <div  className={`${styles.rowItem} ${styles.toUpper}`}>
                                    <label>In Words:</label>  
                                    <span>{spellNumber(total.reduce((i, sum)=> sum + i, 0))}</span>
                    </div>
                    </div>
                </div>
                <div className={styles.signature}>Signature</div>
                {
                showDetails && <div className={styles.btnDiv}>
                <Button btnName="Print" type='button' onClick={(e) => {
                    dispatch(setShowElements(false));
                    setTimeout(() => {
                        window.print();
                        dispatch(setShowElements(true));
                    }, 100);
                }}/>
                <Button btnName="Back" type="button" outlined={true} onClick={()=> {setShowReport(false)}}/>
            </div>
            }
            </div>
             :
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Cash Receipt</h4>
                        </div>
                        <form className={styles.container} onSubmit={(e) => {
                            e.preventDefault();
                            getCashReceipt();
                        }}>
                            <TableInputText name='receipt_no' value={formData.receipt_no} required={true} onChange={onChange} errorMessage="" type="text" label="Receipt Number" />
                            <TableInputText name="receipt_date" value={formData.receipt_date} required={true} onChange={onChange} errorMessage="" type='date' label="Receipt Date" />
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
    </>)
}

export default ReceiptCash;