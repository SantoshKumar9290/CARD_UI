import React from 'react'
import { Button } from 'react-bootstrap'
import { useEffect, useMemo, useState } from 'react';
import { CallingAxios, Loading, ShowAlert, encryptId } from "../GenericFunctions";
import { getDistricts, UseGetSROListbyDR, getDocnature, getPdfDocumentDetails, getDistrictDetails } from '../axios';
// import { Loading, ShowAlert } from '../../GenericFunctions';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import TableSelectDate from '../components/TableSelectDate';
import Image from "next/image";
import moment from 'moment';
const Documentdetailsreport = () => {

    const [districts, setDistricts] = useState([]);
    const [srolist, setSrolist] = useState([]);
    const [reportdata, setReportdata] = useState([]);
    const [pageObj, setPageObj] = useState({
        district: "",
        sro: "",
        village: "",
        sryno: "",
        Maj: '',
        regnType:'',
        feevalue:'',
        amount:''
    });
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [Maj, setMaj] = useState([])
    useEffect(() => {
        (async () => {
            Loading(true)
            let result = await getDistrictDetails();
            Loading(false)
            if (!result.status) {
                ShowAlert(false, result.message, '');
            } else {
                const mappedData = result.data.map(item => ({
                    id: item.DR_CD,
                    name: item.DR_NAME
                }));
                // setSetDistrict(mappedData);

                setDistricts(mappedData);
            }
        })()
    }, [])
    console.log('date', fromDate, toDate);
console.log(pageObj.feevalue,  'prem');


    useEffect(() => {
        if (pageObj.district) {
            (async () => {
                Loading(true)
                let result = await UseGetSROListbyDR(pageObj.district);
                Loading(false)
                if (!result.status) {
                    ShowAlert(false, result.message, "");
                    setSrolist([]);
                } else {
                    const mappedData = result.data.map(item => ({
                        id: item.SR_CD,
                        name: item.SR_NAME
                    }));
                    setSrolist(mappedData);
                }
            })()
        }
    }, [pageObj.district])

    useEffect(() => {
        // if (pageObj.sro) {
        (async () => {
            Loading(true)
            let result = await getDocnature();
            Loading(false)
            if (!result.status) {
                ShowAlert(false, result.message, "");
                // setSrolist([]);
            } else {
                const mappedData = result.data.map(item => ({
                    id: item.TRAN_MAJ_CODE,
                    name: item.TRAN_DESC
                }));
                setMaj(mappedData);
            }
        })()
        // }
    }, [pageObj.district])

    // const CallSROList = async () => {
    //     let result = await CallingAxios(useGetSroList());
    //     if (result && result.status) {
    //         result.data.map(x => {
    //             x.OFFICE_NAME = x.SR_NAME;
    //             x.CODE = x.SR_CD;
    //         })
    //         setOfficeList(Sort(result.data, "SR_NAME"));
    //     }
    //     else {
    //         ShowAlert(false, result.message, "")
    //     }
    // }

    let b64Data;

    const printReport = async () => {
        let data = {
            SR_CODE: pageObj.sro,
            fromDate: fromDate,
            toDate: toDate,
            orderBy: orderBy,
            entryMode: entryMode,
            docNature: pageObj.Maj,
            feevalue:pageObj.feevalue, 
            regn_type:pageObj.regnType,
            amount:pageObj.amount,
            docType:selectedFormat

        };
        let result = await CallingAxios(getPdfDocumentDetails(data));
        if (result.status) {
            if (selectedFormat == 'pdf') {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                // const binaryExcel = atob(result.data.excel);
                // const arrayBufferexcel = new ArrayBuffer(binaryExcel.length);
                // const uint8ArrayExcel = new Uint8Array(arrayBufferexcel);
                // for (let i = 0; i < binaryExcel.length; i++) {
                //     uint8ArrayExcel[i] = binaryExcel.charCodeAt(i);
                // }
                // const blobExcel = new Blob([uint8ArrayExcel], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
                // const urlExcel = URL.createObjectURL(blobExcel);
                // window.open(urlExcel);
                // ShowAlert(true, "Successful", "");
                 b64Data=result.data.excel;
                 const decodedData = safeDecodeBase64(b64Data);

                 if (decodedData !== null) {
                     // Convert the decoded data to a Blob object
                     const byteArray = new Uint8Array(decodedData.length);
                     for (let i = 0; i < decodedData.length; i++) {
                         byteArray[i] = decodedData.charCodeAt(i);
                     }
                     const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                 
                     // Create a URL for the Blob
                     const url = URL.createObjectURL(blob);
                 
                     // Open the Excel file in a new tab
                     window.open(url, '_blank');
                 } else {
                     console.error('Failed to decode base64 data.');
                 }
            }
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }


    function safeDecodeBase64(base64Data) {
        try {
            return atob(base64Data);
        } catch (error) {
            console.error('Error decoding base64 data:', error);
            return null;
        }
    }
    function b64toBlob(b64Data, contentType='', sliceSize=512) {
        const byteCharacters = atob(b64Data);
        const byteArrays = [];
    
        for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
            const slice = byteCharacters.slice(offset, offset + sliceSize);
            const byteNumbers = new Array(slice.length);
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }
    
        const blob = new Blob(byteArrays, { type: contentType });
        return blob;
    }

    const [selectedFormat, setSelectedFormat] = useState('pdf');
    const handleFormatChange = (event) => {
        setSelectedFormat(event.target.value);
    };

    console.log(selectedFormat);
    const [orderBy, setOrderBy] = useState('');
    const handleOrderby = (event) => {
        setOrderBy(event.target.value);
    };

    const [entryMode, setEntryMode] = useState('');
    const handleentryMode = (event) => {
        setEntryMode(event.target.value);
    };
    console.log(Maj, 'bcnvbdnvbdvhdhf');
    const [filter, setFilter] = useState(false)
    const showfilter = () => {
        console.log('came inside');

        setFilter(!filter);
         if (!filter) {
        // Reset optional filter fields when showing the filters
        setPageObj({
            ...pageObj,
            Maj: '',
            regnType: '',
            feevalue: '',
            amount: ''
        });
        setEntryMode('');        
    }
    }

    return (
        <div>
            <div className="container">
                <div
                    className="p-3 mx-auto mt-5 rounded-3 mb-lg-5 mb-md-3 border-0 shadow shadow-3"
                    style={{
                        maxWidth: "50rem",
                        background:
                            "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))",
                        fontWeight: 600
                    }}
                >
                    <div className="mx-auto text-center">
                        <h1 className="rptitle align-items-center d-flex fs-4 justify-content-center">
                            <span
                                className="text-white p-2 lh-1 rounded-1"
                                style={{ background: "#274c77" }}
                            >
                                Document Details Report
                            </span>
                        </h1>
                    </div>
                    <div id="Table7">
                        <div id="Table8">
                            <div id="Table8">
                                <div className="mx-auto text-center fw-bold">
                                    <p id="demo">Enter The Details</p>
                                </div>
                                <div className="row mb-2">

                                    <div className="col-md-6">
                                        <TableDropDown multi={true} required={true} keyName='' keyValue='' label="District" errorMessage='' value={pageObj.district} name="district" options={districts} onChange={(e) => {
                                            setPageObj({
                                                ...pageObj,
                                                district: e.target.value,
                                            });
                                        }} />
                                    </div>
                                
                                {/* <div className="row mb-2"> */}

                                    <div className="col-md-6">
                                        <TableDropDown multi={true} required={true} keyName='' keyValue='' label="Sro" errorMessage='' value={pageObj.sro} name="sro" options={srolist} onChange={(e) => {
                                            setPageObj({
                                                ...pageObj,
                                                sro: e.target.value,
                                            });
                                        }} />
                                    </div>
                                    {/* </div> */}
                                </div>
                                <div className="row mb-2">
                                <div className="col-md-6"> <TableSelectDate name={"fromDate"} label={"From Date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={fromDate} disabled={false} onChange={(e) => { setFromDate(e.target.value) }} placeholder={''} required={true}/>
                                </div>
                                <div className="col-md-6">  <TableSelectDate name={"toDate"} label={"To Date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={toDate}  disabled={fromDate ? false:true} onChange={(e) => { setToDate(e.target.value) }} placeholder={''} required={true}/>
                                </div>
                                </div>
                                <div className="row mb-2">
                                <div style={{ display: 'flex', alignItems: 'center' }}>
    <span >Optional Filters</span>
    {filter ? <img alt='Image' width={15} height={60} src="/card/images/arrow.svg"  style={{ transform: 'rotate(180deg)' }}onClick={showfilter}/>:<img alt='Image' width={15} height={60} src="/card/images/arrow.svg" onClick={showfilter}/>}
</div>
                                    {filter && <div id="optional">
                                        <div className="col-md-12">
                                            <div className="row align-items-center flex-lg-row flex-column d-flex">
                                                <div className="col-lg-2 col-auto">Nature :</div>
                                                <div className="col-lg-4 col-auto">
                                                    <TableDropDown multi={true} required={true} keyName='' keyValue='' label="Nature" errorMessage='' value={pageObj.Maj} name="DocNature" options={Maj}
                                                     onChange={(e) => {
                                                        setPageObj({
                                                            ...pageObj,
                                                            Maj: e.target.value,
                                                        });
                                                    }} />
                                                </div>
                                                <div className="col-lg-3 col-auto ">Registration Type :</div>
                                                <div className="col-lg-3 col-auto">
                                                    <select
                                                        name="regType"
                                                        id="regType"
                                                        className="form-select"
                                                        value={pageObj.regnType}
                                                        onChange={(e) => {
                                                            setPageObj({
                                                                ...pageObj,
                                                                regnType: e.target.value,
                                                            });}}
                                                        autoComplete="off"
                                                    >
                                                        <option value="">Select...</option>
                                                        <option value="N">Own Office</option>
                                                        <option value="A">Anywhere</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-12 mt-2">
                                            <div className="row align-items-center flex-lg-row flex-column d-flex">
                                                <div className="col-lg-2">Mode of Entry</div>
                                                <div className="col-lg-3">
                                                    <select
                                                        name="moe"
                                                        id="moe"
                                                        className="form-select"
                                                        value={entryMode}
                                                        onChange={handleentryMode}
                                                        autoComplete="off"
                                                    >
                                                        <option value="">Select...</option>
                                                        <option value="O">Online</option>
                                                        <option value="M">Post Manual</option>
                                                    </select>
                                                </div>
                                                <div className="col-lg-3">
                                                    <select
                                                        name="amountFilter"
                                                        id="amountFilter"
                                                        className="form-select"
                                                        value={pageObj.feevalue}
                                                        onChange={(e) => {
                                                            setPageObj({
                                                                ...pageObj,
                                                                feevalue: e.target.value,
                                                            });}}
                                                        autoComplete="off"
                                                    >
                                                        <option value="">Select...</option>
                                                        <option value="FTV">Chargeable value</option>
                                                        <option value="MKT_VAL">Market Value</option>
                                                        <option value="CON_VAL">Consideration Value</option>
                                                        <option value="SD_BORN">SD Borne by Document</option>
                                                        <option value="DSD">Deficit Stamp Duty</option>
                                                        <option value="TD">Transfer Duty</option>
                                                        <option value="RF">Registration Fee</option>
                                                        <option value="UC">User Charges</option>
                                                        <option value="OTHERS_PAID">Others Paid</option>
                                                        <option value="EXEMPTED">Exempted Amount</option>
                                                    </select>
                                                </div>
                                                <div className="col-lg-1 fs-3 text-danger fw-bold">&gt;</div>
                                                <div className="col-lg-1">Amount</div>
                                                <div className="col-lg-2">
                                                    <input
                                                        type="text"
                                                        name="amount"
                                                        id="amount"
                                                        className="form-control"
                                                        defaultValue={0}
                                                        value={pageObj.amount}
                                                        onChange={(e) => {
                                                            setPageObj({
                                                                ...pageObj,
                                                                amount: e.target.value,
                                                            });}}
                                                        autoComplete="off"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>}
                                </div>
                                <div className="row mb-2">
                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Order By<span className="text-danger fs-6 fw-bold">*</span>
                                        </label>
                                        <select
                                            name="orderBy"
                                            id="orderBy"
                                            className="form-select h-50"
                                            value={orderBy}
                                            onChange={handleOrderby}
                                            style={{ maxWidth: "85%" }}
                                            autoComplete="off"
                                            required={true}
                                        >
                                            <option value=''>select..</option>
                                            <option value="DOCT_NO">CS No.</option>
                                            <option value="RDOCT_NO">Regular No.</option>
                                            <option value="NATURE_OF_DOC">Nature</option>
                                            <option value="VILLAGE">Village</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Format<span className="text-danger fs-6 fw-bold">*</span>
                                        </label>
                                        <select
                                            name="formatBy"
                                            id="formatBy"
                                            className="form-select h-50"
                                            style={{ maxWidth: "85%" }}
                                            autoComplete="off"
                                            value={selectedFormat}
                                            onChange={handleFormatChange}
                                        >
                                            <option value="pdf">PDF</option>
                                            <option value="spreadsheet">Excel</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="offset-lg-5">
                                    <Button
                                        type="button"
                                        onClick={printReport}
                                        disabled={pageObj.district === '' || pageObj.sro === '' || fromDate === '' || toDate === '' || orderBy === ''}
                                        className="btn btn-success rounded-1"
                                    >
                                        Report
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Documentdetailsreport
