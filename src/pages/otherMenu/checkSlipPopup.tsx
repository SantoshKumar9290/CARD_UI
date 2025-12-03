import React, { useMemo } from "react";
import Head from "next/head";
import { useState } from 'react';
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import Button from "../../components/Button";
import {  formatDate, z, maskAadhaar } from "../../GenericFunctions";
import { get } from 'lodash';
import { EXECUTANT_CODES } from "../../util/Constants";
import { Table } from "react-bootstrap";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { setShowElements } from "../../redux/docUsersSlice";
import {  toBase64 } from "../../util/CommonFunctions";

const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'CS. NO.', 'value': 'DOCT_NO' }, { 'label': 'REG.DOCT. NO. ', 'value': 'RDOCT_NO' }, { 'label': 'REG. YEAR.', 'value': 'REG_YEAR' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }]

const seller_det = [
    { label: 'Photo', 'value': ['PHOTO', 'aadharDetails'] },
    { label: 'Name', 'value': ['NAME', 'name'] },
    { label: 'Age', 'value': ['AGE', 'age'] },
    { label: 'Relation Name', 'value': ['R_NAME', 'relationName'] },
    { label: 'Address', 'value': ['ADDRESS1', 'address'] }
];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': "Type of LocalBody", 'value': "LOCAL_BODY_TYPE" }, { 'label': "LocalBody Name", 'value': "LOCAL_BODY_NAME" }, { 'label': 'Apartment', 'value': 'APT_NAME' }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/SurveyNo./Lpm No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Lpm No', 'value': 'LP_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }, { 'label': 'Ward Secretariat', 'value': 'SECRATARIAT_WARD_NAME' },{ 'label': 'Undivided Share/ Extent', 'value': 'EXTENT' },{ 'label': 'VLT NO./LP NO./IPLP NO', 'value': 'LAYOUT_NO' },{ 'label': 'Layout Name', 'value': 'LAYOUT_NAME'},{ 'label': 'Election Ward', 'value': 'ELECTION_WARD_NAME'},{ 'label': 'Unit', 'value': 'UNIT'}] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" },];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];
const DummyImage = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw0NDQ0NDQ0ICA0IDQ0NDQ0NDQ8IDQ0NFREWFhURExMYHSggGBolGxMTITEhJSkrLi4uFx8zODMsNygtLisBCgoKDQ0NDg0PDy0ZFRk3KzctKysrKy03LTctKzcrKystKystKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAPYAzQMBIgACEQEDEQH/xAAZAAEBAQEBAQAAAAAAAAAAAAAAAQMEAgf/xAAqEAEBAAECBQQCAgIDAAAAAAAAAQIDERIhQWFxBDFRgZGhYrEi8BMUQv/EABcBAQEBAQAAAAAAAAAAAAAAAAABAgP/xAAWEQEBAQAAAAAAAAAAAAAAAAAAARH/2gAMAwEAAhEDEQA/APqYDq5gAAAAAIAAioAAACAAgAACKgAABEWA1AAAAAABAAecspPeyAoxvqJ0lv6eL6i/GM/ZhrpHL/z5fx/C/wDYy/iuGugYT1HzPxWmOrjeu3nkmD2hQAAEAARUAIUgNgAAAAAQGHqNT/zOvuBq6/TH8ue37BpAAQQAAAe8NSzvPh045SzeON608+G/2liutDf9iKAAgAIsRQbAAAAIAJldpb8OG3e7/Lq9Tf8AHzXKsSgCoAgAAAAAAN/T5ctvhq5dG7ZTvydSVqCAgIqAKhAbgAAAgAOf1XT7YNvVe88Vi1EoAIIUAAAAAQAXG855jscUdiVYAiKAAECA3AAQoAioDn9V0+2Lf1PT7YNRKAggAAAACAAAs955dbkw955jrSrBARQEAWIQHQioAACAA49TLe2/7s8g0ygAAAAACFAAAHRpZbzxyc7f0/tfKVY0ARRFQAgQG4ACAAADj1MdsrHh16unxdrHLnjZyrURABAABKqAAAAAOnSm0882eGl1v4bJVgCIoAARCA6AQAAAEAYepntfpu86mO8s+QrjAaZAQAAAABcJvZPlGuhj1+hWwDKoAACAECA6EKCgAggAIqA59fDa79L/AGydmU3m3y5M8drtViIgKgAAACyb8vl04zabfDxo4bc771olagiogAAIUAIEBuAACAAgAADPWxll7c2jPWu2N/AOUBpkAAaaOMt59GbTQvPzBW4DKoAACAAAhAgOgABAAqDznnJ7366g9Fv058te9OX7rLK2++9XE105a2M7+GOrqcXaRmLhoAIAAEu3P4AG01p13n7e5lL7VzCYuuoc+OpZ38tMdWXsmK9gAIqAERYDoRUtAec85Pdlqa/TH8sLftcTWuetb7f4z9sgUEVBAAAAAAAABFQAEB6xzsa46svvy/pgGK6hz452d42xylZxVWIQVvnlJzrl1NS5dp8Jnlbd68rIzoAqAAIAAAAAAAAACAAIAAABL9ADbDU35X3/ALe45mmGp880salQBWQABAAAAAAAAAAQAAQAAAAAAAAGvBexwXsApwXsnBeygJwXscF7ABwXscPgAOG9k4b2UBOG9jhvYAOG9jhvYAOHwcN7ACcHg4PAAcN7HDewAcPg4fAJonD4OHwAHD4OHwoaP//Z"


interface PropsTypes {
    showReport: any;
    onBack: () => void;
}

const CheckSlip1: React.FC<PropsTypes> = ({ showReport, onBack }) => {

    const dispatch = useAppDispatch();
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [fileData, setFileData] = useState('');

    const sellerList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => EXECUTANT_CODES.includes(s.partyCode || s.CODE))
        } else {
            return [];
        }
    }, [showReport]);

    const BuyersList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => !EXECUTANT_CODES.includes(s.partyCode || s.CODE))
        } else {
            return [];
        }
    }, [showReport]);

    const representativeList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'representative', [])
        } else {
            return []
        }
    }, [showReport]);

    const propertyList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'schedule', [])
        } else {
            return []
        }
    }, [showReport]);
    const structure = useMemo(() => {
        if (showReport) {
            return get(showReport, 'structure', [])
        } else {
            return []
        }
    }, [showReport])

    const getFirstAvailableValue = (obj, keys, defaultVal = '--') => {
        for (let key of keys) {
            const val = get(obj, key);
            if (val !== undefined && val !== null && val !== '') {
                return val;
            }
        }
        return defaultVal;
    };

    return (
        <>
            <Head>
                <title>CheckSlip-CARD</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>
            {fileData &&
                <div className={styles.backBtn}>
                    <object data={`data:application/pdf;base64,${fileData}`} type="application/pdf" height={400} width={"94%"} />
                    <Button btnName="Back2" outlined={true} onClick={() => setFileData('')} type="button" />
                </div>
            }
            {
                showReport ? <div className={styles.pdfContainer}>
                    
                       <>
                            <div className={styles.apHeader}>
                                <img src="/card/images/APGovtLogo.png" height={80} width={80} />
                                <div>
                                    <span>REGISTRATION & STAMPS DEPARTMENT</span>
                                    <span>GOVERNMENT OF ANDHRA PRADESH</span>
                                </div>
                            </div>
                            <div className={styles.docHead}><span>CHECKSLIP</span></div>
                            <div className={styles.DandT}>
                                <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
                            </div>
                        </>
                    
                    <div className={styles.heading} key='1'>Document Details:</div>
                    <div className={styles.dataDiv} key='2'>
                        {
                            doc_req.map((o, index) => {
                                let value = get(showReport, `docDetails.0.${o.value}`, '--');
                                if (value !== '--' && o.type === 'Date') {
                                    value = value ? formatDate(value) : '--';
                                }
                                return <div className={styles.pair} key={`doc_${index}`}>
                                    <div>{o.label}:</div>
                                    <div>{value}</div>
                                </div>
                            })
                        }
                    </div>
                    {
                        sellerList.length ?
                            <>
                                <div className={styles.heading} key='3'>Seller Details:</div>
                                <Table striped bordered hover className={styles.receiptTable} responsive>
                                    <thead>
                                        <tr>
                                            <th>SL NO.</th>
                                            {
                                                seller_det.map((s, index) => {
                                                    return <th key={index}>{s.label}</th>
                                                })
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            sellerList.map((s, index) => {
                                                return (<tr key={index}>
                                                    <td>{index + 1}</td>
                                                    {
                                                        seller_det.map((d, ind) => {
                                                            let value = getFirstAvailableValue(s, d.value, '--');
                                                            if (d.value.includes('NAME')) {
                                                                const aadhaar = get(s, "AADHAR", "");
                                                                value = aadhaar ? (<>{value} <br /> {maskAadhaar(aadhaar)} </>) : value;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.data) {
                                                                const imgSrc = toBase64(value.data);
                                                                value = imgSrc ? <img src={`data:image/jpeg;base64,${imgSrc}`} alt="Seller" /> : <img src={DummyImage} width={100} height={120} alt="Seller" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.encodedPhoto) {
                                                                value = value.encodedPhoto ? <img src={`data:image/jpeg;base64,${value?.encodedPhoto}`} width={100} height={120} alt="Seller" /> : <img src={DummyImage} width={100} height={120} alt="Seller" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && (!value.encodedPhoto && !value.data)) {
                                                                value = <img src={DummyImage} width={100} height={120} alt="Seller" />;
                                                            }
                                                            return <td key={ind} >{value}</td>;
                                                        }
                                                        )
                                                    }
                                                </tr>)
                                            })
                                        }
                                    </tbody>
                                </Table>
                            </>
                            : <></>
                    }
                    {
                        BuyersList.length ?
                            <>
                                <div className={styles.heading} key='4'>Buyers Details:</div>
                                <Table striped bordered hover className={styles.receiptTable} responsive>
                                    <thead>
                                        <tr>
                                            <th>SL NO.</th>
                                            {
                                                seller_det.map((s, index) => {
                                                    return <th key={index}>{s.label}</th>
                                                })
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            BuyersList.map((s, index) => {
                                                return (<tr key={index}>
                                                    <td>{index + 1}</td>
                                                    {
                                                        seller_det.map((d, ind) => {
                                                            let value = getFirstAvailableValue(s, d.value, '--');
                                                            if (d.value.includes('NAME')) {
                                                                const aadhaar = get(s, "AADHAR", "");
                                                                value = aadhaar ? (<>{value} <br /> {maskAadhaar(aadhaar)} </>) : value;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.data) {
                                                                const imgSrc = toBase64(value.data);
                                                                value = imgSrc ? <img src={`data:image/jpeg;base64,${imgSrc}`} width={100} height={120} alt="Buyer" /> : <img src={DummyImage} width={100} height={120} alt="Buyer" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.encodedPhoto) {
                                                                value = value.encodedPhoto ? <img src={`data:image/jpeg;base64,${value?.encodedPhoto}`} width={100} height={120} alt="Buyer" /> : <img src={DummyImage} width={100} height={120} alt="Buyer" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && (!value.encodedPhoto && !value.data)) {
                                                                value = <img src={DummyImage} width={100} height={120} alt="Buyer" />;
                                                            }
                                                            return <td key={ind} >{value}</td>;
                                                        }
                                                        )
                                                    }
                                                </tr>)
                                            })
                                        }
                                    </tbody>
                                </Table>
                            </>
                            : <></>
                    }
                    {
                        representativeList.length ?
                            <>
                                <div className={styles.heading} key='5'>Representative Details:</div>
                                <Table striped bordered hover className={styles.receiptTable} responsive>
                                    <thead>
                                        <tr>
                                            <th>SL NO.</th>
                                            {
                                                seller_det.map((s, index) => {
                                                    return <th key={index}>{s.label}</th>
                                                })
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            representativeList.map((s, index) => {
                                                return (<tr key={index}>
                                                    <td>{index + 1}</td>
                                                    {
                                                        seller_det.map((d, ind) => {
                                                            let value = getFirstAvailableValue(s, d.value, '--');
                                                            if (d.value.includes('NAME')) {
                                                                const aadhaar = get(s, "AADHAR", "");
                                                                value = aadhaar ? (<>{value} <br /> {maskAadhaar(aadhaar)} </>) : value;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.data) {
                                                                const imgSrc = toBase64(value.data);
                                                                value = imgSrc ? <img src={`data:image/jpeg;base64,${imgSrc}`} width={100} height={120} alt="Represent" /> : <img src={DummyImage} width={100} height={120} alt="Represent" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && value.encodedPhoto) {
                                                                value = value.encodedPhoto ? <img src={`data:image/jpeg;base64,${value?.encodedPhoto}`} width={100} height={120} alt="Represent" /> : <img src={DummyImage} width={100} height={120} alt="Represent" />;
                                                            }
                                                            else if (d.value.includes('PHOTO') && value && (!value.encodedPhoto && !value.data)) {
                                                                value = <img src={DummyImage} width={100} height={120} alt="Represent" />;
                                                            }
                                                            return <td key={ind} >{value}</td>;
                                                        }
                                                        )
                                                    }
                                                </tr>)
                                            })
                                        }
                                    </tbody>
                                </Table>
                            </>
                            : <></>
                    }

                    {
                        propertyList.length ?
                            <>
                                <div className={styles.heading} key='6'>Property Details:</div>
                                <Table striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>SL NO.</th>
                                            {
                                                property_det.map((s, index) => {
                                                    return <th key={index}>{s.label}</th>
                                                })
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            propertyList.map((s, index) => {
                                                return (<tr key={index}>
                                                    <td>{index + 1}</td>
                                                    {
                                                        property_det.map((d, ind) => {
                                                            return <td key={ind} className={typeof d.value !== 'string' ? styles.flexCol : ''}>{
                                                                typeof d.value !== 'string' ?
                                                                    d.value.map((ob, k) => {
                                                                        if (ob.value === 'EXTENT') {
                                                                            const extent = get(s, 'EXTENT', null);
                                                                            const unit = get(s, 'UNIT', null);
                                                                            if (extent !== null) {
                                                                                const [integerPart, decimalPart] = parseFloat(extent).toString().split('.');
                                                                                let formattedExtent;
                                                                                if (decimalPart && decimalPart.length >= 3) {
                                                                                    formattedExtent = parseFloat(`${integerPart}.${decimalPart.slice(0, 3)}`).toFixed(3);
                                                                                } else {
                                                                                    formattedExtent = extent;
                                                                                }
                                                                                return (
                                                                                    <div className={styles.tdRow} key={k}>
                                                                                        <label>{ob.label}: </label>
                                                                                        <span>{formattedExtent} {unit}</span>
                                                                                    </div>
                                                                                );
                                                                            }
                                                                            return (
                                                                                <div className={styles.tdRow} key={k}>
                                                                                    <label>{ob.label}: </label>
                                                                                </div>
                                                                            );
                                                                        }
                                                                        return <div className={styles.tdRow} key={k}>
                                                                            <label>{ob.label}: </label>
                                                                            <span>{get(s, `${ob.value}`, '--')}</span>
                                                                        </div>
                                                                    })
                                                                    :
                                                                    get(s, `${d.value}`, '--')
                                                            }</td>
                                                        })
                                                    }
                                                </tr>)
                                            })
                                        }
                                    </tbody>
                                </Table>
                            </>
                            : <></>
                    }
                    {
                        structure.length ? (
                            <>
                                <div className={styles.heading} key='5'>Structure Details:</div>
                                <Table striped bordered hover className={styles.tabStyle}>
                                    <thead>
                                        <tr>
                                            <th>SL NO.</th>
                                            {structure_det.map((s, index) => (
                                                <th key={index}>{s.label}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {structure.map((s, index) => (
                                            <tr key={index}>
                                                <td>{index + 1}</td>
                                                {structure_det.map((d, ind) => {
                                                    if (Array.isArray(d.value)) {
                                                        const combinedValue = d.value
                                                            .map(val => get(s, val, val === 'PLINTH' ? 0 : 'UNIT'))
                                                            .join(' / ');
                                                        return <td key={ind}>{combinedValue}</td>;
                                                    } else {
                                                        return <td key={ind}>{get(s, d.value, '--')}</td>;
                                                    }
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </>
                        ) : (
                            <></>
                        )
                    }
                    <div className={styles.heading} key='7'>Chargeable Value Details:</div>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>Market Value</th>
                                <th>Consideration Value</th>
                                <th>Chargeable value(Rounded to next Rs.500/-)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{propertyList.reduce((sum, p) => { return sum + (get(p, 'MKT_VALUE', 0)) }, 0)}</td>
                                <td>{get(showReport, 'schedule.0.CON_VALUE', 0)}</td>
                                <td>{get(showReport, 'docDetails.0.FINAL_TAXABLE_VALUE', 0)}</td>
                            </tr>
                        </tbody>
                    </Table>
                    <div className={styles.heading}>Payable Amount Details:</div>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                {
                                    payment_det.map((p, index) => <th key={index}>{p.label}</th>)
                                }
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                {
                                    payment_det.map((p, index) => {
                                        let value = p.value == 500 ? 500 : get(showReport, `docDetails.0.${p.value}`, '--');
                                        return <td key={index}>{value}</td>
                                    })
                                }
                            </tr>
                        </tbody>
                    </Table>
                    {
                        showDetails && <div className={styles.btnDiv}>
                            <Button btnName="Print" type='button' onClick={(e) => {
                                dispatch(setShowElements(false));
                                setTimeout(() => {
                                    window.print();
                                    dispatch(setShowElements(true));
                                }, 100);
                            }} />
                            <Button btnName="Back" type="button" onClick={() => onBack()} />
                        </div>
                    }
                </div>
                    :
                    <div className="pageMainWrap innerpage">
                        <div className="mainWrapper">
                            <div className="wrapperInner">
                                <div className="acknowledgement">
                                    <h4>Check Slip</h4>
                                </div>
                            </div>
                        </div>
                    </div>
            }
        </>
    );
}
export default CheckSlip1;