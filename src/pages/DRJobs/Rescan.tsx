import React, { useEffect, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import dastyles from '../../styles/Mixins.module.scss';
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { Row, Col, Nav, Tab, Modal, Button, Table } from "react-bootstrap";
import { DatePicker } from "antd";
import TableDropDown from "../../components/TableDropDown";
import { Rescanpendingesignlist, RescanpreviewPDF, UseGetDrJobStatus, UseGetEndorseSRNames, UseGetSROListbyDR, UseGetSroJobStatus, UseGet_CheckSlip_Doc, UseUpdateRescanByDR, UseUpdateRescanByDRaccept, getCheckSlipData, getDrJobStatusbySroName, getSroCode, getSroName, rescanDrJob, saveproceedingdetails } from "../../axios";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, ShowPDFPopup, Sort, decryptData, encryptData, formatDate, z } from "../../GenericFunctions";
import TableInputText from "../../components/TableInputText";
import TableSelectDate from "../../components/TableSelectDate";
import { get } from "lodash";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getYears } from "../../util/CommonFunctions";
import { EXECUTANT_CODES } from "../../util/Constants";
import { setShowElements } from "../../redux/docUsersSlice";
import moment from 'moment';
import TableInputLongText from "../../components/TableInputLongText";
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doc No.', 'value': 'RDOCT_NO' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];


function DRRescan() {
    const modalRef = useRef(null);
    const dispatch = useAppDispatch();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [showReport, setShowReport] = useState<any>(false);
    const [showView, setShowView] = useState(false);
    const [showReject, setshowReject] = useState(false);
    const [tabledisplay, settabledisplay] = useState(false)
    const [rejectreasondata, setrejectreasondata] = useState({ REJECT_REASONS: "" });
    const [proceedingDetails, setproceedingDetails] = useState({ PROCEEDING_NO: "", PROCEEDING_DATE: "" });
    const [checkslipshow, setcheckslipshow] = useState(false);
    const checkslipshowdata = () => {
        setcheckslipshow(false)
    }
    const [currentPage9, setCurrentPage9] = useState(1);
    const [PageSize9, setPageSize9] = useState(5);
    const [currentPage8, setCurrentPage8] = useState(1);
    const [PageSize8, setPageSize8] = useState(5);
    const [index, setindex] = useState<any>(-1)
    const [activeTab, setActiveTab] = useState(0)
    const [clicked, setclicked] = useState<boolean>(false)
    const [LoginDetails, setLoginDetails] = useState({ DR_CD: "", DR_NAME: "", DR_EMAIL: "", ROLE: "", SR_NAME: "", EMPL_ID: '', SR_CODE: '' });
    const [getsrorescandetails, setgetsrorescandetails] = useState({ EVENT: "", SR_NAME: "", SR_CD: "", STATUS: "" })
    const [SROList, setSROList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption, setSelectedOption] = useState("RDOCT_NO");
    const [SRNameList, setSRNameList] = useState("")
    const [Status, setStatus] = useState("P");
    const igrsEsign = true;
    const [esignUrl, setEsignUrl] = useState("");
    const [xmlValue, setXMLValue] = useState('');
    const [FieldName, setFieldName] = useState("esignRequest");
    const cleardata = () => {
        setproceedingDetails({ ...proceedingDetails, PROCEEDING_DATE: "", PROCEEDING_NO: "" })
        setShowView(false)
    }
    const datanewdata = () => {
        cleardata()
        GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, 'P');
    }
    const cleardatareject = () => {
        setrejectreasondata({ ...rejectreasondata, REJECT_REASONS: "" })
        setshowReject(false)
    }

    useEffect(() => {
        if (xmlValue) {
            if (igrsEsign) {
                let ID: any = document.getElementById('igrs_input');
                ID.click();
            } else {
                let ID = document.getElementById('xmlInput');
                ID.click();
            }
        }
    }, [xmlValue])

    useEffect(() => {
if(sessionStorage.getItem("storedData")){
        let decodedData = decodeURIComponent(sessionStorage.getItem("storedData") || ''); 
        let retrievedData = JSON.parse(decryptData(decodedData));
        let decodedData1 = decodeURIComponent(sessionStorage.getItem("proceedingDetails") || ''); 
        let proceedingDetails = JSON.parse(decryptData(decodedData1));        
        // let retrievedData = JSON.parse(sessionStorage.getItem("storedData"));        
        if (retrievedData) {
            let data = {
                DR_CD: retrievedData.DR_CD,
                SR_CODE: retrievedData.SR_CODE,
                BOOK_NO: retrievedData.BOOK_NO,
                RDOCT_NO: retrievedData.RDOCT_NO,
                REG_YEAR: retrievedData.REG_YEAR,
                STATUS: retrievedData.STATUS,
                RESPONSE_BY: retrievedData.RESPONSE_BY,
                RESPONSE_TIME: retrievedData.RESPONSE_TIME,
                EVENT: retrievedData.EVENT,
                DOCT_NO: retrievedData.DOCT_NO,
                EMPL_ID: retrievedData.EMPL_ID,
                EMPL_SRCD: retrievedData.EMPL_SRCD,
                esignstatus: sessionStorage.getItem("rrn"),
                esignfor:'DR',
                REQ_NO:retrievedData.REQ_NO,
                PROCEEDING_DATE: proceedingDetails.PROCEEDING_DATE,
                PROCEEDING_NO:proceedingDetails.PROCEEDING_NO
            };
            Pendingesign(data);
        }
    }
    }, []);

    const Pendingesign = async (data) => {
        try {

            let encodeddata= encryptData(JSON.stringify(data)); 
            encodeddata =encodeURIComponent(encodeddata);
            const response = await CallingAxios(Rescanpendingesignlist(encodeddata));
            if(response.status){
            //   let result = await CallingAxios(UseUpdateRescanByDRaccept(data));
            // if (result.status) {
                    ShowAlert(true, "Proceeding details saved successfully", "");
                    window.location.reload(); 
                     sessionStorage.removeItem("filteredData");
                    sessionStorage.removeItem("proceedingDetails");
                    sessionStorage.removeItem("rrn");
                    // sessionStorage.clear();

                // } else {
                //     ShowAlert(false, "Proceeding details not saved", "");
                // }
            } else {
                ShowAlert(false, "Not Updated", "");
        }
              sessionStorage.clear();
        }
        catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    const Acceptdata = async (index, status) => {
        setindex(index)
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let data = {
            DR_CD: LoginDetails.DR_CD,
            SR_CODE: filteredData[index].SR_CODE,
            BOOK_NO: filteredData[index].BOOK_NO,
            RDOCT_NO: filteredData[index].RDOCT_NO,
            REG_YEAR: filteredData[index].REG_YEAR,
            STATUS: status,
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
            EVENT: filteredData[index].EVENT,
            DOCT_NO: filteredData[index].DOCT_NO,
            EMPL_ID: LoginDetails.EMPL_ID,
            EMPL_SRCD: LoginDetails.SR_CODE,
            REQ_NO:filteredData[index].REQ_ID
        };
        if (!proceedingDetails.PROCEEDING_DATE || !proceedingDetails.PROCEEDING_NO) {
            ShowAlert(false, "Please Enter Required Fields", "");
            return;
        }
        let esignresp = await CallingAxios(rescanDrJob(data));
        if (esignresp.status) {
            let rrnvalue = esignresp.data.result.rrn;
            sessionStorage.setItem("rrn", rrnvalue);
            let encodeddata1= encryptData(JSON.stringify(data)); 
            encodeddata1 =encodeURIComponent(encodeddata1)
            sessionStorage.setItem("storedData", encodeddata1);
            let encodeddata2= encryptData(JSON.stringify(proceedingDetails)); 
            encodeddata2 =encodeURIComponent(encodeddata2)
            // sessionStorage.setItem("proceedingDetails", JSON.stringify(proceedingDetails));
            sessionStorage.setItem("proceedingDetails", encodeddata2);
            let encodeddata3= encryptData(JSON.stringify(filteredData[index])); 
            encodeddata3 =encodeURIComponent(encodeddata3)
            // sessionStorage.setItem("filteredData", JSON.stringify(filteredData[index]));
            sessionStorage.setItem("filteredData", encodeddata3);
            setEsignUrl(esignresp?.data?.data?.esignPostUrl);
            setXMLValue(esignresp?.data?.data?.eSignRequest);
            setFieldName(esignresp?.data?.data?.fieldName);
            // let result = await CallingAxios(UseUpdateRescanByDRaccept(data));
            // if (result.status) {
            //     let saveResult = CallsaveProceedingdetails(proceedingDetails, filteredData[index]);

            //     if (saveResult) {
            //         // ShowAlert(true, "Proceeding details saved successfully", "");
            //         // window.location.reload(); 
            //     } else {
            //         ShowAlert(false, "Proceeding details not saved", "");
            //     }
            // } else {
            //     ShowAlert(false, "Not Updated", "");
            // }
        }
    };

    const Rescanpreview = async (data) => {
        const response = await CallingAxios(RescanpreviewPDF(data));
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    }
    const [columns, setcolumns] = useState<any>([{
        Header: "1",
        columns: [
            { Header: "SRO Code", accessor: "SR_CODE", },
            { Header: "Book No.", accessor: "BOOK_NO", },
            { Header: "Reg Doct No.", accessor: "RDOCT_NO", },
            { Header: "Reg Year", accessor: "REG_YEAR", },
            { Header: " CS No.", accessor: "DOCT_NO", },
            { Header: "Reasons for Rescan", accessor: "REQUEST_REASONS", },
            // { Header: "Requested Date", accessor: "REQUEST_TIME", },
            { Header: "Requested Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') }],
    }]);
    const ColumnStatusDefine = (status) => {
        setStatus(status);
        if (status == "P") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No.", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Rescan", accessor: "REQUEST_REASONS", },
                    // { Header: "Requested Date", accessor: "REQUEST_TIME", },
                    { Header: "Requested Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') }
                    // { Header: "status", accessor: "STATUS", }
                ]

            }])
        }
        else if (status == "A") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No.", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Rescan", accessor: "REQUEST_REASONS", },
                    // { Header: "Requested Date", accessor: "REQUEST_TIME", },
                    { Header: "Requested Date", accessor: "REQUEST_TIME", Cell: ({ value }: any) => moment(value).format('DD-MM-YYYY') },
                    { Header: "Approved Date", accessor: "RESPONSE_TIME", Cell: ({ value }: any) => moment(value).format('DD-MM-YYYY') },
                ],
            }])
        } else if (status == "R") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No.", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reject Reason", accessor: "REJECT_REASONS", },
                    // { Header: "Requested Date", accessor: "REQUEST_TIME", },
                    { Header: "Requested Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                    { Header: "Proceeding Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') }
                ],
            }])
        }
    }

    const filterData = () => {
        return rescanSroData.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
        });
    };
    const filteredData = filterData();
    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };

    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length >= 20) {
            setSearchTerm(inputValue);
        } else {
            setSearchTerm(inputValue.slice(0, 20));
        }
    };
    function TableData({ columns, data, status }) {
        setindex(index)
        setStatus(status)
        setActiveTab(activeTab)
        const {
            getTableProps,
            getTableBodyProps,
            headerGroups,
            prepareRow,
            page,
            canPreviousPage,
            canNextPage,
            pageOptions,
            nextPage,
            previousPage,
            setPageSize,
            state: { pageIndex, pageSize },
        } = useTable(
            {
                columns,
                data,
                initialState: { pageIndex: 0, pageSize: 5 },
            },
            usePagination
        );
        return (
            <div className="tableWithPagination">
                {status == "P" ?
                    <table
                        className="tableData listData editindexTable"
                        {...getTableProps()}
                    >
                        <thead className="hiddenHead">
                            {headerGroups.map((headerGroup, i) => (
                                <tr key={i} {...headerGroup.getHeaderGroupProps()}>
                                    {headerGroup.headers.map((column, i) => (
                                        <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                    ))}
                                </tr>
                            ))}
                        </thead>

                        <thead>

                            <tr>
                                <th rowSpan={2} className="text-center">SRO Code</th>
                                <th rowSpan={2} className="text-center">Book No.</th>
                                <th rowSpan={2} className="text-center"> Reg. Doc Number</th>
                                <th rowSpan={2} className="text-center">Registration Year</th>
                                <th rowSpan={2} className="text-center">CS No.</th>
                                <th rowSpan={2} className="extraFont text-center resonText">Reasons for Rescan</th>
                                <th rowSpan={2} className="text-center">Requested Date</th>
                                <th rowSpan={2} className="text-center">View Check slip</th>
                                <th rowSpan={2} className="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody {...getTableBodyProps()}>

                            {page.map((row, i) => {
                                prepareRow(row);
                                return (
                                    <tr key={i} {...row.getRowProps()}>
                                        {row.cells.map((cell, i) => {
                                           let test = true;
                                           if (i === 7) {
                                               test = false;
                                           }
                                           return (
                                               test ? <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td> : ''
                                           );
                                        })}
                                        <td className="text-center">
                                            <button onClick={() => { getCheckSlip(i + (pageIndex * pageSize)) }}>
                                                <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                                <small>View Check Slip</small>
                                            </button>
                                        </td>
                                        <td>
                                            <div className="d-flex ps-3">
                                            <button ><Image alt="Image" width={25} height={25} src="/card/images/ammend.svg"  title="Accept"  onClick={() => { setShowView(true); setindex(i + (pageIndex * pageSize)) }}/></button>
                                                {/* <button className="Acceptbtn" onClick={() => { setShowView(true); setindex(i + (pageIndex * pageSize)) }}>Accept</button> */}
                                                <button ><Image alt="Image" width={25} height={25} src="/card/images/refuse.svg"  title="Reject"   onClick={() => { setshowReject(true); setindex(i + (pageIndex * pageSize)) }}/></button>
                                                {/* <button className="Cancelbtn" onClick={() => { setshowReject(true); setindex(i + (pageIndex * pageSize)) }}>Reject</button> */}
                                                <button data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => Rescanpreview(row.original)}>
                                                    <Image width={25} height={25} src="/card/images/Viewdetails.svg" alt="img" title="Preview" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table> :

                    <table
                        className="tableData listData editindexTable"
                        {...getTableProps()}
                    >
                        <thead className="hiddenHead">
                            {headerGroups.map((headerGroup, i) => (
                                <tr key={i} {...headerGroup.getHeaderGroupProps()}>
                                    {headerGroup.headers.map((column, i) => (
                                        <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                    ))}
                                </tr>
                            ))}
                        </thead>

                        <thead>

                            <tr>
                                <th rowSpan={2} className="text-center">SRO Code</th>
                                <th rowSpan={2} className="text-center">Book No.</th>
                                <th rowSpan={2} className="text-center"> Reg. Doc Number</th>
                                <th rowSpan={2} className="text-center">Registration Year</th>
                                <th rowSpan={2} className="text-center">CS No.</th>
                                <th rowSpan={2} className="extraFont text-center resonText">{status == 'A' ? "Reasons for Rescan" : status == 'R' ? "Reject Reason" : null}</th>
                                <th rowSpan={2} className="text-center">Requested Date</th>
                                <th rowSpan={2} className="text-center">
                                    {status == "A" ? "Approved Date" : status == "R" ? "Proceeding Date" : null}</th>
                                    {status == "A" || status == "P" ? <th  rowSpan={2} className="text-center"> Action </th> : ""}

                            </tr>
                        </thead>
                        <tbody {...getTableBodyProps()}>

                            {page.map((row, i) => {
                                prepareRow(row);
                                return (
                                    <tr key={i} {...row.getRowProps()}>
                                        {row.cells.map((cell, i) => {
                                            return (
                                                <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                            );
                                        })}
                                        {status == "A" || status == "P" ?<td className="text-center"><button className="print" title="Rescan Preview" onClick={() => Rescanpreview(row.original)} >
                                            <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />  </button></td>:''}

                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>}
                {(rescanSroData.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems">
                            Items per page:{" "}
                            <select className="text-center"
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                }}
                            >
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>
                                        {pageSize}
                                    </option>
                                ))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link">
                                Page {pageIndex + 1} of {pageOptions.length}{" "}
                            </a>
                        </li>
                        <li
                            className="paginationPrev pageNav"
                            onClick={() => previousPage()}
                        >
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li
                            className="paginationNext pageNav"
                            onClick={() => nextPage()}
                        >
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
    const Rejectdata = async (index, status, REJECT_REASONS) => {
        setindex(index)
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let data = {
            DR_CD: LoginDetails.DR_CD,
            SR_CODE: parseInt(rescanSroData[index].SR_CODE),
            DOCT_NO: rescanSroData[index].DOCT_NO,
            BOOK_NO: rescanSroData[index].BOOK_NO,
            RDOCT_NO: rescanSroData[index].RDOCT_NO,
            REG_YEAR: rescanSroData[index].REG_YEAR,
            STATUS: status,
            EVENT: "3",
            REJECT_REASONS: String(REJECT_REASONS),
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
        }
        let result = await UseUpdateRescanByDR(data);
        if (result.status) {
            if (rejectreasondata.REJECT_REASONS != "") {
                ShowAlert(true, "Rejected  Successfully", "")
                newdatareject()
            } else if (rejectreasondata.REJECT_REASONS == "") {
                ShowAlert(false, "Please Fill The Required Details", "")
            }
        }
        else {
            ShowAlert(false, "Not Updated", "");
        }
    }

    const currentTableData8 = useMemo(() => {
        const firstPageIndex = (currentPage8 - 1) * PageSize8;
        const lastPageIndex = firstPageIndex + PageSize8;
        return rescanSroData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage8, PageSize8, rescanSroData]);
    const totalPages8 = Math.ceil(rescanSroData.length / PageSize8);

    const currentTableData9 = useMemo(() => {
        const firstPageIndex = (currentPage9 - 1) * PageSize9;
        const lastPageIndex = firstPageIndex + PageSize9;
        return rescanSroData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage9, PageSize9, rescanSroData]);
    const totalPages9 = Math.ceil(rescanSroData.length / PageSize9);
    const CallsaveProceedingdetails = async (proceedingdetails, data) => {
        let Calldata = {
            SR_CD: parseInt(data.SR_CODE),
            DOCT_NO: data.DOCT_NO,
            BOOK_NO: data.BOOK_NO,
            RDOCT_NO: data.RDOCT_NO,
            REG_YEAR: data.REG_YEAR,
            PROCEEDING_DATE: DateFormator(proceedingdetails.PROCEEDING_DATE, "dd-mm-yyyy"),
            PROCEEDING_NO: parseInt(proceedingdetails.PROCEEDING_NO),
        }
        let result = await CallingAxios(saveproceedingdetails(Calldata))
        if (!result.status) { ShowAlert(false, result.message, ""); } else {
            ShowAlert(true, "Approved Successfully", "")
            datanewdata()

        }
        return result
    }
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(result.data)
        }
    }
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
            CallGetSRList(Memory[0].DR_CD);
        }
    }, [])
    const getdatabysro = () => {
        setActiveTab(0)
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else if (getsrorescandetails.SR_NAME == "") {
            ShowAlert(false, "Please Select SRO", "")
        } else {
            setLoginDetails(Memory[0])
            CallGetSRList(Memory[0].DR_CD);
            GetDRRescanDetails(getsrorescandetails.SR_NAME, Memory[0].DR_CD, "P");
            settabledisplay(true)
        }
    }

    const getCheckSlip = async (index) => {
        setindex(index)
        let result = await CallingAxios(getCheckSlipData({ srCode: filteredData[index].SR_CODE, docNo: filteredData[index].DOCT_NO, regYear: filteredData[index].REG_YEAR, bookNo: filteredData[index].BOOK_NO }));
        if (result.status) {
            setShowReport(result.data);
            setcheckslipshow(true)
        } else {
            ShowAlert(false, result.message, '');
        }
    }
    const sellerList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => EXECUTANT_CODES.includes(s.CODE))
        } else {
            return [];
        }
    }, [showReport]);
    const BuyersList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => !EXECUTANT_CODES.includes(s.CODE))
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
    }, [showReport])
    const structure = useMemo(() => {
        if (showReport) {
            return get(showReport, 'structure', [])
        } else {
            return []
        }
    }, [showReport])
    // const onChangeHandlerInputs = (event) => {
    //     let addName = event.target.name;
    //     let addValue = event.target.value;
    //     let TempDetails = { ...rejectreasondata }
    //     setrejectreasondata({ ...TempDetails, [addName]: addValue });
    // }
    const emojiRegex = new RegExp([
        '[\\u{1F600}-\\u{1F64F}]',
        '[\\u{1F300}-\\u{1F5FF}]',
        '[\\u{1F680}-\\u{1F6FF}]',
        '[\\u{1F700}-\\u{1F77F}]',
        '[\\u{1F780}-\\u{1F7FF}]',
        '[\\u{1F800}-\\u{1F8FF}]',
        '[\\u{1F900}-\\u{1F9FF}]',
        '[\\u{1FA00}-\\u{1FA6F}]',
        '[\\u{1FA70}-\\u{1FAFF}]',
        '[\\u2600-\\u26FF]',
        '[\\u2700-\\u27BF]',
        '[\\u2B50-\\u2B55]',
        '[\\u{1F1E0}-\\u{1F1FF}]'
    ].join('|'), 'gu');
    const specialCharRegex = /['"&]/;
    const startsWithSpace = /^\s/;
    const onChangeHandlerInputs = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...rejectreasondata };
        if (addName === 'REJECT_REASONS') {
            if (emojiRegex.test(addValue) || specialCharRegex.test(addValue) || startsWithSpace.test(addValue)) {
                // alert('Emojis are not allowed in the comment.');
                return;
            } else if (!emojiRegex.test(addValue)) {
                setrejectreasondata({ ...TempDetails, [addName]: addValue });
            }
            else if (addValue.length > 20) {
                // setErrorMessage('Comments should not exceed 20 characters.');
                return;
            }
        }
        else {
            setrejectreasondata({ ...TempDetails, [addName]: addValue });
        }
    }
    const newdatareject = () => {
        cleardatareject()
        GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, 'P');
    }
    const onChangeHandler = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...proceedingDetails }
        setproceedingDetails({ ...TempDetails, [addName]: addValue });
    }

    const Onchange = (event) => {
        setActiveTab(0)
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...getsrorescandetails }
        setgetsrorescandetails({ ...TempDetails, [addName]: addValue });
        settabledisplay(false)
    }
    const GetDRRescanDetails = async (SR_NAME, DR_CD, status) => {
        let data = {
            SR_NAME: SR_NAME,
            DR_CD: DR_CD,
            STATUS: status,
            EVENT: "3"
        }
        let result: any = await CallingAxios(getDrJobStatusbySroName(data));
        if (result.status) {
            setSRNameList(result.data)
            setrescanSroData(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    const LimitYearTo = (age: number,) => {
        let date = new Date();
        date.setFullYear(date.getFullYear());
        date.setDate(date.getDate());
        let day = date.getDate().toString();
        let month = (date.getMonth() + 1).toString();
        if (month.length == 1) {
            month = "0" + month;
        }
        if (day.length == 1) {
            day = "0" + day;
        }
        let year = date.getFullYear();
        return `${year}-${month}-${day}`;
    }
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Rescan</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Re-Scan</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer mb-4">
                            <Tab.Container>

                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Row className="ml-3 mb-2">
                                            <Col lg={2} md={2} sm={12} >
                                                <TableDropDown required={true} onChange={Onchange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"SR Name"} errorMessage={""} keyValue={"SR_NAME"} value={getsrorescandetails.SR_NAME} />
                                            </Col>
                                            <Col lg={2} md={2} sm={12} className="">
                                                <button className="today" onClick={getdatabysro}>Proceed</button>
                                            </Col>
                                            <Col xxl={3} xl={3} lg={3} md={1} sm={12} className="d-flex">
                                            </Col>
                                            {tabledisplay &&
                                                <Col xxl={5} xl={5} lg={5} md={8} sm={12} className="d-flex">

                                                    <div className={dastyles.searchdropdown}>
                                                        {/* <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} /> */}
                                                        <TableDropDown
                                                            required={false}
                                                            onChange={handleDropdownChange}
                                                            options={columns[0].columns.filter(column => column.Header !== "Requested Date" && column.Header !== "Approved Date" && column.Header !== "Proceeding Date")}
                                                            name={""}
                                                            value={selectedOption}
                                                            keyName={"Header"}
                                                            label={"Select Option"}
                                                            errorMessage={""}
                                                            keyValue={"accessor"}
                                                            removeRoundBoundary={true}
                                                        />
                                                    </div>
                                                    <div className={dastyles.searchBar}>
                                                        <input type="text" className={dastyles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                                    </div>
                                                </Col>}
                                        </Row>
                                        {tabledisplay &&
                                            <>
                                                <Row >
                                                    <Col xxl={3} xl={4} lg={4} md={12} sm={12} className="pageTableTabs mb-2">
                                                        {["Pending", "Approve", "Reject"].map((o, i) => {
                                                            return (
                                                                <button
                                                                    key={o}
                                                                    className={i === activeTab ? "activeButton" : "button"}
                                                                    onClick={() => {
                                                                        if (o == "Pending") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, "P")
                                                                            setclicked(true);
                                                                            ColumnStatusDefine("P")
                                                                            setSearchTerm('')
                                                                        } else if (o == "Approve") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, "A")
                                                                            setclicked(false);
                                                                            ColumnStatusDefine("A")
                                                                            setSearchTerm('')
                                                                        }
                                                                        else if (o == "Reject") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, "R")
                                                                            setclicked(false);
                                                                            ColumnStatusDefine("R")
                                                                            setSearchTerm('')
                                                                        }
                                                                        setActiveTab(i);
                                                                    }}
                                                                >
                                                                    {o}
                                                                </button>
                                                            )
                                                        })
                                                        }
                                                    </Col>
                                                    <Col xxl={0} xl={0} lg={0} md={0} sm={0}></Col>

                                                </Row>

                                                <Tab.Content>
                                                    {activeTab === 0 ?
                                                        <div className="tableWithPagination table-responsive">
                                                            <div className="table-responsive">
                                                                <TableData columns={columns} data={filteredData} status={"P"} />
                                                            </div>
                                                            <Modal show={showReject} onHide={() => { setshowReject(false); newdatareject(); }}
                                                                className='documentModal modal-md'>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Reject</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-3'>
                                                                    <div className="documentsTable pageTableMain pageTableContainer">
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                <TableInputLongText name="REJECT_REASONS" value={rejectreasondata.REJECT_REASONS} label={"Reject Reasons"} required={true} disabled={false} onChange={onChangeHandlerInputs} placeholder={"Enter Reject Reasons"} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                            <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-1">
                                                                                <Button className='custom-request-btn1' onClick={() => { if (rejectreasondata.REJECT_REASONS == "") { ShowAlert(false, "Please Enter Reject Reasons", "") } else { Rejectdata(index, "R", rejectreasondata.REJECT_REASONS) } }}>Reject</Button>
                                                                            </Col>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                        </Row>
                                                                    </div>
                                                                </div>
                                                            </Modal>
                                                            <Modal show={showView} onHide={() => { setShowView(false); cleardata(); }} className='documentModal modal-md'>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>DR Proceeding Details</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-3'>
                                                                    <div className="documentsTable pageTableMain pageTableContainer">
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                <TableInputText type="text" name="PROCEEDING_NO" value={proceedingDetails.PROCEEDING_NO} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} maxLength={12} splChar={false} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                {/* <TableInputText type="date" name="PROCEEDING_DATE" value={proceedingDetails.PROCEEDING_DATE} label={"DR Proceeding Date"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} /> */}
                                                                                <TableSelectDate name={"PROCEEDING_DATE"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={proceedingDetails.PROCEEDING_DATE} onChange={onChangeHandler}
                                                                                    placeholder={''} required={true} errorMessage={""} label={"DR Proceeding Date"} />
                                                                                {/* <TableSelectDate max={LimitYearTo(0)} placeholder="Select Date of Expiry" required={true} onChange={undefined} name={""} errorMessage={""} label={""} ></TableSelectDate> */}

                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                            <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-0">
                                                                                <Button className='custom-request-btn1' onClick={() => { Acceptdata(index, "A") }}>Approve</Button>
                                                                            </Col>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                        </Row>
                                                                    </div>
                                                                </div>
                                                            </Modal>
                                                            <Modal show={checkslipshow} onHide={checkslipshowdata} className='documentModal modal-xl '>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Check Slip</Modal.Title>
                                                                </Modal.Header>
                                                                {
                                                                    showReport ? <div className={styles.pdfContainer} ref={modalRef}>
                                                                        {
                                                                            !showDetails && <>
                                                                                <div className="imgandhead">
                                                                                    <div className={styles.apHeader}>
                                                                                        <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                                                                                        <div>
                                                                                            <h3 className="heading">REGISTRATION & STAMPS DEPARTMENT</h3>
                                                                                            <h5 className="heading">GOVERNMENT OF ANDHRA PRADESH</h5>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                {/* <div className={styles.docHead}><span>CHECKSLIP</span></div>
                                                                                <div className={styles.DandT}>
                                                                                    <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                                                                    <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
                                                                                </div> */}
                                                                            </>
                                                                        }
                                                                        <div className={`${styles.heading} heading`} key='1'>Document Details:</div>
                                                                        <div className={`${styles.dataDiv} dataDiv`} key='2' style={{ display: 'flex' }}>
                                                                            {
                                                                                doc_req.map((o, index) => {
                                                                                    let value = get(showReport, `docDetails.0.${o.value}`, '--');
                                                                                    if (value !== '--' && o.type === 'Date') {
                                                                                        value = value ? formatDate(value) : '--';
                                                                                    }
                                                                                    return <div className={styles.pair} key={`doc_${index}`} style={{ display: 'flex' }}>
                                                                                        <div>{o.label}:{value}</div>
                                                                                        {/* <div>{value}</div> */}
                                                                                    </div>
                                                                                })
                                                                            }
                                                                        </div>
                                                                        {
                                                                            sellerList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='3'>Seller Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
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
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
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
                                                                            BuyersList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='4'>Buyers Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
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
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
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
                                                                            representativeList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='5'>Representative Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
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
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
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
                                                                            propertyList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='6'>Property Details:</div>
                                                                                    <Table striped bordered hover>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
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
                                                                                    <div className={`${styles.heading} heading`} key='5'>Structure Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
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
                                                                        <div className={`${styles.heading} heading`} key='7'>Chargeable Value Details:</div>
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
                                                                                    <td>{propertyList.reduce((sum, p) => (sum + (get(p, 'CON_VALUE', '0'))), 0)}</td>
                                                                                    <td>{get(showReport, 'docDetails.0.FINAL_TAXABLE_VALUE', 0)}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </Table>
                                                                        <div className={`${styles.heading} heading`}>Payable Amount Details:</div>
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
                                                                                <Button type='button' onClick={(e) => {

                                                                                    dispatch(setShowElements(false));
                                                                                    setTimeout(() => {

                                                                                        // setTimeout(() => {

                                                                                        const printableContent = modalRef.current.innerHTML;
                                                                                        const newWindow = window.open('', '_blank');
                                                                                        const documentContent = `
                                                                                        <html>
                                                                                            <head>
                                                                                            <link rel="stylesheet" type="text/scss" href="../../styles/pages/otherMenu/CheckSlip.module.scss">
                                                                                                <style>
                                                                                                    body {
                                                                                                        font-family: Arial, sans-serif;
                                                                                                        margin: 2;
                                                                                                        padding: 5px;
                                                                                                    }
                                                                                                    table {
                                                                                                        width: 100%;
                                                                                                        border-collapse: collapse;
                                                                                                    }
                                                                                                    table, th, td {
                                                                                                        border: 1px solid black;
                                                                                                    }
                                                                                                    th, td {
                                                                                                        padding: 10px;
                                                                                                        text-align: left;
                                                                                                    th {
                                                                                                        font-weight: bold;
                                                                                                    }
                                                                                                    }
                                                                                                    .btnDiv {
                                                                                                        display: none;
                                                                                                    }
                                                                                                    .imgandhead{
                                                                                                        text-align:center;
                                                                                                        display:block;
                                                                                                        margin: 0 auto;
                                                                                                        padding:4px;
                                                                            
                                                                                                    }
                                                                                                    .dataDiv {
                                                                                                        display: flex;
                                                                                                        flex-wrap: wrap; 
                                                                                                        gap: 5px 25px;
                                                                                                        margin : 5px;
                                                                                                        border: 1px solid black; 
                                                                                                        padding: 8px; 
                                                                                                        box-sizing: border-box;
                                                                                                        width: 100%;
                                                                                                    }
                                                                                                    .heading {
                                                                                                        margin : 0;
                                                                                                        padding : 5px;
                                                                                                        font-weight : 600;
                                                                                                    }
                                                                                                </style>
                                                                                            </head>
                                                                                            <body>
                                                                                                ${printableContent}
                                                                                            </body>
                                                                                        </html>
                                                                                    `;
                                                                                        newWindow.document.write(documentContent);
                                                                                        newWindow.document.close();
                                                                                        newWindow.print();
                                                                                        dispatch(setShowElements(true));
                                                                                    }, 500);

                                                                                }} >Print</Button>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                        :
                                                                        <div className="pageMainWrap innerpage">
                                                                            <div className="mainWrapper">
                                                                                <div className="wrapperInner">
                                                                                    null
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                }
                                                            </Modal>
                                                        </div> : null
                                                    }


                                                    {activeTab === 1 ?
                                                        <div className="table-responsive">

                                                            <TableData columns={columns} data={filteredData} status={"A"} />

                                                        </div>
                                                        : null}

                                                    {activeTab === 2 ?
                                                        <div className="table-responsive">

                                                            <TableData columns={columns} data={filteredData} status={"R"} />

                                                        </div>
                                                        : null}


                                                </Tab.Content>
                                            </>}
                                    </div>
                                </div>
                            </Tab.Container>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                    action={`${process.env.ESIGN_PAGE}`}>
                    <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                    <input type="hidden" name="msg"
                        value={xmlValue} />
                </form>
                <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST">
                    <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                    <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                </form>
            </div>
        </>
    );
}
export default DRRescan;