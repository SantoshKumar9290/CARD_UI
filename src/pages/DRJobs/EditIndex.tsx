import React, { useEffect, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import dastyles from '../../styles/Mixins.module.scss';
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { Row, Col, Nav, Tab, Modal, Button, Table, Container } from "react-bootstrap";
import { DatePicker } from "antd";
import TableDropDown from "../../components/TableDropDown";
import { UseGetDrJobStatus, UseGetEditIndexRequestedForm, UseGetEditIndexSROPDFS, UseGetEndorseSRNames, UseGetSROListbyDR, UseGetSroJobStatus, UseGet_CheckSlip_Doc, UseUpdateRescanByDR, UseUpdateRescanByDRaccept, getCheckSlipData, getDrJobStatusbySroName, getDrJobStatusbySroNameForEditIdex, getSroCode, getSroName, saveproceedingdetails, geteditIndexEsignDoct, editIndexEsign, editIndexEsignStatus, UseUpdateRescan, UseGetCC } from "../../axios";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, ShowPDFPopup, Sort, openPdfInNewTab, formatDate, z } from "../../GenericFunctions";
import TableInputText from "../../components/TableInputText";
import TableSelectDate from "../../components/TableSelectDate";
import { get } from "lodash";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getYears } from "../../util/CommonFunctions";
import { EXECUTANT_CODES } from "../../util/Constants";
import { setShowElements } from "../../redux/docUsersSlice";
import moment from 'moment';
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doct No.', 'value': 'RDOCT_NO' }
    // , { 'label': 'CS No.', 'value': 'CS_NO' }
]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];

function EditIndex() {
    const Loading = useAppSelector((state) => state.common.Loading);
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const dispatch = useAppDispatch();
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [showReport, setShowReport] = useState<any>(false);
    const [showView, setShowView] = useState(false);
    const [showReject, setshowReject] = useState(false);
    const [showRejectEsign, setshowRejectEsign] = useState(false);
    const [rejectreasondata, setrejectreasondata] = useState({ REJECT_REASONS: "" });
    const [proceedingDetails, setproceedingDetails] = useState({ PROCEEDING_NO: "", PROCEEDING_DATE: "" });
    const [index, setindex] = useState<any>(-1)
    const [activeTab, setActiveTab] = useState(0)
    const [LoginDetails, setLoginDetails] = useState({ DR_CD: "", DR_NAME: "", DR_EMAIL: "", ROLE: "", SR_NAME: "", role: "", EMPL_ID: "", SR_CODE: "" });
    const [getsrorescandetails, setgetsrorescandetails] = useState({ EVENT: "", SR_NAME: "", SR_CD: "" })
    const [SROList, setSROList] = useState([]);
    const [SRNameList, setSRNameList] = useState("")
    const [Status, setStatus] = useState("P");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption, setSelectedOption] = useState("RDOCT_NO");
    const [checkslipshow, setcheckslipshow] = useState(false);
    const checkslipshowdata = () => {
        setcheckslipshow(false)
    }
    const modalRef = useRef(null);
    const [tabledisplay, settabledisplay] = useState(false)
    const [clicked, setclicked] = useState<boolean>(false)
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
        setshowRejectEsign(false)
    }
    const viewdownloadPdf = async (pdfdata, fileIndex) => {
        try {
            const fileName = `_${fileIndex}.pdf`;
            const data = {
                SR_CODE: pdfdata.SR_CODE,
                REG_YEAR: pdfdata.REG_YEAR,
                DOCT_NO: pdfdata.DOCT_NO,
                ROWID: pdfdata.ROWID,
                FILE_NAME: fileName, // optional if backend expects file name
                SR_PATH: `${pdfdata.SR_PATH}/${fileName}` // full path with file
            };
            let result = await CallingAxios(UseGetEditIndexSROPDFS(data));
            console.log("result", result);
            console.log("iiiiiiiiiii", result.data);


            if (result.data) {
                const binaryPdf = window.atob(result.data);
                // Convert binary to ArrayBuffer
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }

                // Create a Blob from ArrayBuffer
                const blob = new Blob([uint8Array], { type: "application/pdf" });

                // Create a URL for the Blob
                const url = URL.createObjectURL(blob);

                // Open the PDF in a new tab
                console.log(url, 'llllllllllllllllllll');

                window.open(url, "_blank");
            }

            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewdownloadPdfForm = async (pdfdata) => {
        console.log(pdfdata, '000000');

        try {
            let data = {
                SR_CODE: pdfdata.SR_CODE,
                REG_YEAR: pdfdata.REG_YEAR,
                DOCT_NO: pdfdata.DOCT_NO,
                BOOK_NO: pdfdata.BOOK_NO,
                REFERENCE_ID: pdfdata.REFERENCE_ID

            }
            let result = await CallingAxios(UseGetEditIndexRequestedForm(data));
            console.log("result", result);
            console.log("iiiiiiiiiii", result.data);


            if (result.data) {
                const binaryPdf = window.atob(result.data);
                // Convert binary to ArrayBuffer
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }

                // Create a Blob from ArrayBuffer
                const blob = new Blob([uint8Array], { type: "application/pdf" });

                // Create a URL for the Blob
                const url = URL.createObjectURL(blob);

                // Open the PDF in a new tab
                console.log(url, 'llllllllllllllllllll');

                window.open(url, "_blank");
            }

            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const Acceptdata = async (index, status) => {
        console.log("index", index)
        setindex(index)
        console.log("currentTab", rescanSroData[index])
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;

        let year = date.getFullYear();
        let data = {
            DR_CD: LoginDetails.DR_CD,
            SR_CODE: filteredData[index].SR_CODE,
            BOOK_NO: filteredData[index].BOOK_NO,
            DOCT_NO: filteredData[index].DOCT_NO,
            RDOCT_NO: filteredData[index].RDOCT_NO,
            REG_YEAR: filteredData[index].REG_YEAR,
            STATUS: status,
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
            EVENT: filteredData[index].EVENT,
        }
        if (!proceedingDetails.PROCEEDING_DATE || !proceedingDetails.PROCEEDING_NO) {
            ShowAlert(false, "Please Enter Proceeding Details", "");
            return;
        }
        let result = await UseUpdateRescanByDRaccept(data);
        if (result.status) {
            let saveResult = CallsaveProceedingdetails(data, proceedingDetails);
            if (saveResult) {
                // ShowAlert(true, "Proceeding details saved successfully", "");
                // window.location.reload(); 
            } else {
                ShowAlert(false, "Proceeding details not saved", "");
            }
        }
        else {
            ShowAlert(false, "Not Updated", "");
        }
    }
    const Rejectdata = async (index, status, REJECT_REASONS) => {
        setindex(index)
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let data = {
            DR_CD: LoginDetails.DR_CD,
            SR_CODE: parseInt(filteredData[index].SR_CODE),
            DOCT_NO: filteredData[index].DOCT_NO,
            BOOK_NO: filteredData[index].BOOK_NO,
            RDOCT_NO: filteredData[index].RDOCT_NO,
            REG_YEAR: filteredData[index].REG_YEAR,
            STATUS: status,
            EVENT: "2",
            REJECT_REASONS: String(REJECT_REASONS),
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
        }

        if (rejectreasondata.REJECT_REASONS.trim() != "") {
            let result = await UseUpdateRescanByDR(data);
            if (result.status) {
                ShowAlert(true, "Rejected  Successfully", "")
                newdatareject()
                setSearchTerm("")

            } else {
                ShowAlert(false, "Not Updated", "");
            }
        }
        else {
            ShowAlert(false, "Please Enter Reject Reasons", "")
        }
    }
    const CallsaveProceedingdetails = async (data, proceedingdetails) => {
        // setindex(index)
        let Calldata = {
            SR_CD: parseInt(data.SR_CODE),
            DOCT_NO: data.DOCT_NO,
            BOOK_NO: data.BOOK_NO,
            RDOCT_NO: data.RDOCT_NO,
            REG_YEAR: data.REG_YEAR,
            PROCEEDING_DATE: DateFormator(proceedingdetails.PROCEEDING_DATE, "dd-mm-yyyy"),
            PROCEEDING_NO: parseInt(proceedingdetails.PROCEEDING_NO),
            EVENT: data.EVENT
        }
        let result = await CallingAxios(saveproceedingdetails(Calldata))
        if (!result.status) { ShowAlert(false, result.message, ""); } else {
            ShowAlert(true, "Approved Successfully", "")
            datanewdata()
            setSearchTerm("")
            
        }
        return result;
    }
    const getEsignDoct = async (data) => {
        // setindex(index)
        let result = await CallingAxios(geteditIndexEsignDoct(data))
        if (result.status) {
            openPdfInNewTab(result.data);
        }
        else {
            { ShowAlert(false, result.message, ""); }
        }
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
    const [columns, setcolumns] = useState<any>([{
        Header: "1",
        columns: [
            { Header: "SRO Code", accessor: "SR_CODE", },
            { Header: "Book No.", accessor: "BOOK_NO", },
            { Header: "Reg Doct No", accessor: "RDOCT_NO", },
            { Header: "Reg Year", accessor: "REG_YEAR", },
            { Header: "CS No.", accessor: "DOCT_NO", },
            { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
            { Header: "Requested Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') }
        ],
    }]);
    const ColumnStatusDefine = (status) => {
        setStatus(status);
        if (status == "P") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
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
                    { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
                    { Header: "Requested Date ", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                    { Header: "Approved Date", accessor: "RESPONSE_TIME", Cell: ({ value }: any) => moment(value).format('DD-MM-YYYY') },
                ],
            }])
        } else if (status == "R") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
                    { Header: "Reason", accessor: "REJECT_REASONS", },
                    { Header: "Requested Date ", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                    { Header: "Proceeding Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                ],
            }])
        } else if (status == "S") {
            setcolumns([{
                Header: "1",
                columns: [
                    { Header: "SRO Code", accessor: "SR_CODE", },
                    { Header: "Book No.", accessor: "BOOK_NO", },
                    { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: " CS No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
                    { Header: "Requested Date ", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                    { Header: "Proceeding Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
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

        const igrsEsign = true;
        const [esignUrl, setEsignUrl] = useState("");
        const [xmlValue, setXMLValue] = useState("");
        const [FieldName, setFieldName] = useState("esignRequest");
        console.log(esignUrl, 'esign');

        async function dynamicformsubmit(esignUrl, xmlValue, FieldName) {
            var form = document.createElement("form");
            console.log(form, '************************');

            form.setAttribute("method", "post");
            form.setAttribute("action", esignUrl);
            if (!igrsEsign) {
                let encType = "multipart/formdata";
                form.setAttribute("encType", encType);
            }
            var FN = document.createElement("input");
            FN.setAttribute("type", "hidden");
            FN.setAttribute("name", FieldName);
            FN.setAttribute("value", xmlValue);
            var s = document.createElement("input");
            s.setAttribute("type", "submit");
            s.setAttribute("value", "Submit");
            s.setAttribute("id", "igrs_input1");
            form.appendChild(FN);
            form.appendChild(s);
            document.body.appendChild(form);
            await sleep(100);
            s.click();
        }
        function sleep(ms) {
            return new Promise((resolve) => setTimeout(resolve, ms));
        }




        //   useEffect(() => {
        //     console.log(esignUrl,'useEffect');
        //     if (
        //       esignUrl &&
        //       esignUrl.length > 0 &&
        //       esignUrl != "undefined" &&
        //       esignUrl != undefined
        //     ) {
        //       // Create a form dynamically
        //       dynamicformsubmit();
        //     }
        //   }, [esignUrl]);


        const FreezeDoc = async (item) => {
            let data = {
                SR_CODE: item.SR_CODE,
                BOOK_NO: item.BOOK_NO,
                DOCT_NO: item.DOCT_NO,
                REG_YEAR: item.REG_YEAR,
                REFERENCE_ID: item.REFERENCE_ID,
                ROLE: LoginDetails.role,
                EMPL_ID: LoginDetails.EMPL_ID,
                RDOCT_NO: item.RDOCT_NO,
                LOGIN_SRCODE: LoginDetails.SR_CODE,
                // REQUEST_REASONS:null,
            };
            // let generateDocument = await CallingAxios(generateEditIndexDoc(data));
            // if (generateDocument.status) {
            let result = await CallingAxios(editIndexEsign(data));
            if (result.status) {
                console.log(result, "********");
                console.log(
                    result?.data?.data?.esignPostUrl
                );
                localStorage.setItem("UpdateDocument", JSON.stringify(data));
                localStorage.setItem("rrn", result?.data?.result.rrn);
                // setEsignUrl(result?.data?.data?.result);
                setEsignUrl(result?.data?.data?.esignPostUrl);
                setXMLValue(result?.data?.data?.eSignRequest);
                setFieldName(result?.data?.data?.fieldName);
                setTimeout(() => {
                    dynamicformsubmit(result?.data?.data?.esignPostUrl, result?.data?.data?.eSignRequest, result?.data?.data?.fieldName);
                }, 2000);
                // ShowAlert(true, "Document has been Freezeed Successfully", "/SROScreens/RequestToDREdit");
                //   }
            } else {
                ShowAlert(false, "Failed to generate the PDF", "");
            }
        };

        return (
            <div className="tableWithPagination">
                <Container>
                    <Row className="p-0">
                        <Col lg={12} md={12} xs={12} className="p-0">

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
                                            <th className="text-center">SRO Code</th>
                                            <th className="text-center">Book No.</th>
                                            <th className="text-center"> Reg. Doc Number</th>
                                            <th className="text-center">Registration Year</th>
                                            <th className="text-center">CS No.</th>
                                            <th className="extraFont text-center">Reasons for Edit Index</th>
                                            <th className="text-center">Requested Date </th>
                                            <th className="text-center">View Check slip</th>
                                            <th className="text-center">View Document</th>
                                            <th className="text-center">View Requested Form</th>
                                            <th className="text-center">View Attachment</th>
                                            <th className="text-center">Action Type</th>
                                            <th className="text-center">Action</th>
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
                                                    <td className="text-center" style={{ width: "100px" }}>
                                                        <button onClick={() => { getCheckSlip(i + (pageIndex * pageSize)) }}>
                                                            <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                                            <small>Check Slip</small>
                                                        </button>
                                                    </td>
                                                    <td className="text-center">
                                                        <button onClick={() => { CallCertifiedCopy(i + (pageIndex * pageSize)) }}>
                                                            <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                                            <small>Document</small>
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <div
                                                            onClick={() => viewdownloadPdfForm(row.original)}
                                                            className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center `}
                                                        >

                                                            <h6 style={{ color: 'blue', fontSize: "15px", fontWeight: "600" }}><a href="#"><u>View Form</u></a></h6>
                                                        </div>
                                                    </td>
                                                    {/* <td>
                                                        <div
                                                            onClick={() => viewdownloadPdf(row.original)}
                                                            className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center `}
                                                        >

                                                            <h6 style={{ color: 'blue', fontSize: "15px", fontWeight: "600" }}><a href="#"><u>View</u></a></h6>
                                                        </div>
                                                    </td> */}
                                                    <td>
                                                        <div className="d-flex flex-wrap gap-1 p-1">
                                                            {[...Array(row.original.FILE_COUNT)].map((_, idx) => (
                                                                <div
                                                                    key={idx}
                                                                    onClick={() => viewdownloadPdf(row.original, idx + 1)}
                                                                    className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center`}
                                                                    style={{ cursor: 'pointer' }}
                                                                >
                                                                    <h6 style={{ color: 'blue', fontSize: "15px", fontWeight: "600" }}>
                                                                        <a href="#"><u>View {idx + 1}</u></a>
                                                                    </h6>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="text-center p-1">
                                             {row.original.REFERENCE_ID?.startsWith('E') && 'Edit'}
                                             {row.original.REFERENCE_ID?.startsWith('A') && 'Add'}
                                             {row.original.REFERENCE_ID?.startsWith('D') && 'Delete'}
                                                </td>
                                                    <td style={{ width: "250px" }}>
                                                        <div className="d-flex">
                                                            <button className="Acceptbtn" onClick={() => { setShowView(true); setindex(i + (pageIndex * pageSize)) }}>Accept</button>
                                                            <button className="Cancelbtn" onClick={() => { setshowReject(true); setindex(i + (pageIndex * pageSize)) }}>Reject</button>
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
                                            <th className="text-center">SRO Code</th>
                                            <th className="text-center">Book No.</th>
                                            <th className="text-center"> Reg. Doc Number</th>
                                            <th className="text-center">Registration Year</th>
                                            <th className="text-center">CS No.</th>
                                            <th className="text-center resonText">Reasons for Edit Index</th>
                                            {(status !== "A" && status !== "S") && (
                                                <th className="text-center resonText">Reject Reason</th>
                                            )}
                                            <th className="text-center">Requested Date </th>
                                            <th className="text-center">
                                                {(status == "A" || status == 'S') ?
                                                    "Approved Date" : status == "R" ? "Proceeding Date" : null}</th>
                                            {status == 'S' && <th className="text-center">SRO E-Sign Document</th>}
                                            {status == 'S' && <th className="text-center">Action</th>}
                                            <th className="text-center">Action Type </th>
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
                                                    {status == 'S' &&
                                                        <td className="text-center">
                                                            <button onClick={() => { getEsignDoct(filteredData[i + (pageIndex * pageSize)]) }}>
                                                                <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                                                <small>View SR <br />E-sign Doct.</small>
                                                            </button>
                                                        </td>}
                                                    {status == 'S' &&
                                                        <td style={{ width: "250px" }}>
                                                            <div className="d-flex">
                                                                <button className="Acceptbtn" onClick={() => { FreezeDoc(filteredData[i + (pageIndex * pageSize)]) }}>E-Sign</button>
                                                                <button className="Cancelbtn" onClick={() => { setshowRejectEsign(true); setindex(i + (pageIndex * pageSize)) }}>Reject</button>
                                                            </div>
                                                        </td>}
                                                        { <td className="text-center">
                                                            {row.original.REFERENCE_ID?.startsWith('E') && 'Edit'}
                                                            {row.original.REFERENCE_ID?.startsWith('A') && 'Add'}
                                                            {row.original.REFERENCE_ID?.startsWith('D') && 'Delete'}
                                                        </td>}
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>}
                            {(rescanSroData.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3 mt-0'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
                        </Col>
                    </Row>
                </Container>
            </div>

        );
    }
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            if (localStorage.getItem("rrn")) {
                console.log(localStorage.getItem("rrn"));
                fetchData(Memory[0].EMPL_ID, Memory[0].role);
            }
            setLoginDetails(Memory[0])
            CallGetSRList(Memory[0].DR_CD);

        }
    }, [])

    const fetchData = async (EMPL_ID, role) => {
        const documentData = JSON.parse(localStorage.getItem("UpdateDocument"));
        const data = {
            rrn: localStorage.getItem("rrn"),
            SR_CODE: documentData.SR_CODE,
            DOCT_NO: documentData.DOCT_NO,
            BOOK_NO: documentData.BOOK_NO,
            REG_YEAR: documentData.REG_YEAR,
            REFERENCE_ID: documentData.REFERENCE_ID,
            RDOCT_NO: documentData.RDOCT_NO,
            EVENT: "2",
            RESPONSE_BY: EMPL_ID,
            REQUEST_REASONS: "",
            STATUS: "D",
            ROLE: role
        };

        console.log(data, "datalog");

        try {
            // Delay API request by 1 second
            setTimeout(async () => {
                // Show loader while the request is being processed
                const response = await CallingAxios(
                    editIndexEsignStatus(data),
                    "Fetching Report please wait.."
                );

                if (response && response.status && response.data) {
                    await CallingAxios(UseUpdateRescan(data));
                    openPdfInNewTab(response.data);
                    // Clear session storage on success
                    localStorage.removeItem("rrn");
                    localStorage.removeItem('UpdateDocument');
                    //   localStorage.removeItem("UpdateDocument");
                    //   ShowAlert(
                    //     true,
                    //     "Document has been Freezeed Successfully",
                    //     "/SROScreens/RequestToDREdit"
                    //   );
                } else {
                    ShowAlert(false, "eSign Failed", "");
                    localStorage.removeItem("rrn");
                    localStorage.removeItem('UpdateDocument');
                }
            }, 3000);
        } catch (error) {
            console.error("Error fetching data:", error);
            ShowAlert(false, "An error occurred", "");
        }
    };

    console.log("rejectreasondata.REJECT_REASONS", rejectreasondata.REJECT_REASONS)
    const getdatabysro = () => {
        setActiveTab(0)
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else if (getsrorescandetails.SR_NAME == "") {
            ShowAlert(false, "Please Select SRO Name", "")
        } else {
            setLoginDetails(Memory[0])
            CallGetSRList(Memory[0].DR_CD);
            GetDRRescanDetails(getsrorescandetails.SR_NAME, Memory[0].DR_CD, 'P');
            console.log("LoginDetails", Memory[0])
            console.log("Memory", Memory[0])
            console.log("Memory[0]", Memory[0].SR_CD)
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
    // const getCheckSlip = async (index) => {
    //     setindex(index)
    //     let result = await CallingAxios(getCheckSlipData({ srCode: filteredData[index].SR_CODE, docNo: filteredData[index].DOCT_NO, regYear: filteredData[index].REG_YEAR, bookNo: filteredData[index].BOOK_NO }));

    //     if (result.status) {
    //         setShowReport(result.data);
    //         setcheckslipshow(true)
    //     } else {
    //         ShowAlert(false, result.message, '');
    //     }
    // }
    const CallCertifiedCopy = async (index) => {
        setindex(index)

        let data = {
            SR_CODE: filteredData[index].SR_CODE,
            DOCT_NO: filteredData[index].RDOCT_NO,
            BOOK_NO: filteredData[index].BOOK_NO,
            REG_YEAR: filteredData[index].REG_YEAR,

        }

        let result = await CallingAxios(UseGetCC(data));
        if (result?.data) {
            if (result?.data[0]?.IMAGE) {
                const imageDataArray = result.data[0].IMAGE.data;
                console.log(imageDataArray);

                // Convert imageDataArray to a Uint8Array
                const uint8Array = new Uint8Array(imageDataArray);

                // Create a Blob from the Uint8Array
                const blob = new Blob([uint8Array], { type: 'image/jpeg' });

                // Create a URL for the Blob and trigger a download
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'image.jpg';
                a.click();

                // Optionally, clean up the object URL
                URL.revokeObjectURL(url);

            } else if (result?.data?.dataBase64) {
                const decodedPdf = atob(result.data.dataBase64);
                const byteArray = new Uint8Array(decodedPdf.length);
                for (let i = 0; i < decodedPdf.length; i++) {
                    byteArray[i] = decodedPdf.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                window.open(url);
                // Trigger download for PDF
                const a = document.createElement('a');
                a.href = url;
                a.download = 'document.pdf';
                a.click();

                // Optionally, clean up the object URL
                URL.revokeObjectURL(url);

            } else {
                ShowAlert(false, result?.message, '');
            }
        }

        else {
            ShowAlert(false, "No Data Found", '');
        }
    };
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
    const onChangeHandlerInputs = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...rejectreasondata }
        setrejectreasondata({ ...TempDetails, [addName]: addValue });
    }
    const newdatareject = () => {
        cleardatareject()
        GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, 'P');
    }
    const newdatarejectInEsign = () => {
        cleardatareject()
        GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, 'S');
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
            EVENT: "2"
        }
        let result: any = await CallingAxios(getDrJobStatusbySroNameForEditIdex(data));
        console.log(result);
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
                    <title>Edit Index</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Edit Index</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer mb-4">
                            <Tab.Container >
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Row className="ml-3 mb-2">
                                            <Col lg={2} md={3} sm={12} className=" mb-1">
                                                <TableDropDown required={true} onChange={Onchange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"SR Name"} errorMessage={""} keyValue={"SR_NAME"} value={getsrorescandetails.SR_NAME} />
                                            </Col>
                                            <Col lg={2} md={3} sm={12} className=" mb-1">
                                                <button className="today" onClick={getdatabysro}>Proceed</button>
                                            </Col>
                                            <Col xxl={3} xl={3} lg={12} > </Col>
                                            {tabledisplay &&
                                                <Col xxl={5} xl={5} lg={6} md={6} sm={12} className="d-flex mb-1">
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
                                                    <Col xxl={6} xl={6} lg={6} md={12} sm={12} className="pageTableTabs mb-2">
                                                        {["Pending", "Approve", "Reject", "E-Sign Pending"].map((o, i) => {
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
                                                                        else if (o == "E-Sign Pending") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_NAME, LoginDetails.DR_CD, "S")
                                                                            setclicked(false);
                                                                            ColumnStatusDefine("S")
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
                                                        <div>
                                                            <div className="table-responsive">
                                                                <TableData columns={columns} data={filteredData} status={"P"} />
                                                            </div>

                                                            <Modal show={showReject} onHide={() => { setshowReject(false); newdatareject(); }}
                                                                className='documentModal modal-md'>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>View</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-3'>
                                                                    <div className="documentsTable pageTableMain pageTableContainer">
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                <TableInputText type="text" name="REJECT_REASONS" value={rejectreasondata.REJECT_REASONS} label={"Reject Reasons"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row className="flex-middle">
                                                                            <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-1 pageNextBtn flex-middle">
                                                                                <Button className='next' disabled={!rejectreasondata.REJECT_REASONS} onClick={() => { Rejectdata(index, "R", rejectreasondata.REJECT_REASONS) }}>Reject</Button>
                                                                            </Col>
                                                                        </Row>
                                                                    </div>
                                                                </div>
                                                            </Modal>
                                                            <Modal show={showView} onHide={() => { setShowView(false); cleardata(); }} className='documentModal modal-md'>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>DR proceeding Details</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-3'>
                                                                    <div className="documentsTable pageTableMain page
                                                                    
                                                                    Container">
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                <TableInputText type="number" name="PROCEEDING_NO" value={proceedingDetails.PROCEEDING_NO} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} maxLength={12} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                {/* <TableInputText type="date" name="PROCEEDING_DATE" value={proceedingDetails.PROCEEDING_DATE} label={"DR Proceeding Date"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} /> */}
                                                                                {/* <TableSelectDate max={LimitYearTo(0)} placeholder="Select Date of Expiry" required={true} onChange={undefined} name={""} errorMessage={""} label={""} ></TableSelectDate> */}
                                                                                <TableSelectDate name={"PROCEEDING_DATE"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={proceedingDetails.PROCEEDING_DATE} onChange={onChangeHandler}
                                                                                    placeholder={''} required={true} errorMessage={""} label={"DR Proceeding Date"} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row className="flex-middle">
                                                                            <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-0 pageNextBtn flex-middle">
                                                                                <Button className='next' disabled={!proceedingDetails.PROCEEDING_DATE || !proceedingDetails.PROCEEDING_NO} onClick={() => { Acceptdata(index, "A") }}>Approve</Button>
                                                                            </Col>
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
                                                                        {!showDetails && <>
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
                                                                                        <div>{o.label}:</div>
                                                                                        <div>{value}</div>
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
                                                                                    <div className={`${styles.heading} heading`} key='5'>Structure Details:</div>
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
                                                                                {/* <Button type="button" onClick={() => { setShowReport(false) }} >Back</Button> */}
                                                                            </div>
                                                                        }
                                                                        {/* {!showDetails && <div className={styles.pageFooter}></div>} */}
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

                                                        </div> : null}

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
                                                    {activeTab === 3 ?
                                                        <div>
                                                            <div className="table-responsive">
                                                                <TableData columns={columns} data={filteredData} status={"S"} />
                                                            </div>

                                                            <Modal show={showRejectEsign} onHide={() => { setshowRejectEsign(false); newdatarejectInEsign(); }}
                                                                className='documentModal modal-md'>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>View</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-3'>
                                                                    <div className="documentsTable pageTableMain pageTableContainer">
                                                                        <Row>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                            <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                                                <TableInputText type="text" name="REJECT_REASONS" value={rejectreasondata.REJECT_REASONS} label={"Reject Reasons"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                            </Col>
                                                                            <Col lg={1} md={1} sm={12} ></Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                            <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-1">
                                                                                <Button className='custom-request-btn1' onClick={() => { Rejectdata(index, "R", rejectreasondata.REJECT_REASONS) }}>Reject</Button>
                                                                            </Col>
                                                                            <Col lg={5} md={5} sm={12} ></Col>
                                                                        </Row>
                                                                    </div>
                                                                </div>
                                                            </Modal>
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
            {/* <pre>{JSON.stringify(rescanSroData,null,2)}</pre> */}
        </>
    );
}
export default EditIndex;
