import React, { useEffect, ChangeEvent, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import dastyles from '../../styles/Mixins.module.scss';
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { Row, Col, Nav, Tab, Modal, Button, Table, Container } from "react-bootstrap";
import { DatePicker } from "antd";
import TableDropDown from "../../components/TableDropDown";
import { UseGetDrJobStatus, UseGetEndorseSRNames, UseGetSROListbyDR, UseGetSroJobStatus, UseGet_CheckSlip_Doc, UseUpdateRescanByDR, UseUpdateRescanByDRaccept, UseGetSROPDFS, getCheckSlipData, getDrJobStatusbySroName, getSroCode, getSroName, saveproceedingdetails, UseGetSrandDRRequestData, UseGetSrandDRRequestByStatus, UseUpdateStatusbyDRandSR_83_03 } from "../../axios";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, ShowPDFPopup, Sort, formatDate, z } from "../../GenericFunctions";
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

function DREditIndexfor83_03() {
    const Loading = useAppSelector((state) => state.common.Loading);
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const dispatch = useAppDispatch();
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [showReport, setShowReport] = useState<any>(false);
    const [showView, setShowView] = useState(false);
    const [showReject, setshowReject] = useState(false);
    const [rejectreasondata, setrejectreasondata] = useState({ REJECT_REASONS: "" });
    const [proceedingDetails, setproceedingDetails] = useState({ PROCEEDING_NO: "", PROCEEDING_DATE: "" });
    const [index, setindex] = useState<any>(-1)
    const [activeTab, setActiveTab] = useState(0)
    const [LoginDetails, setLoginDetails] = useState({ DR_CD: "", DR_NAME: "", DR_EMAIL: "", ROLE: "", SR_NAME: "" });
    const [getsrorescandetails, setgetsrorescandetails] = useState({ EVENT: "", SR_NAME: "", SR_CD: "" })
    const [SROList, setSROList] = useState([]);
    const [SRNameList, setSRNameList] = useState("")
    const [Status, setStatus] = useState("P");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption, setSelectedOption] = useState("DOCT_NO");
    const [checkslipshow, setcheckslipshow] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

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
        GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, 'P');
    }
    const cleardatareject = () => {
        setrejectreasondata({ ...rejectreasondata, REJECT_REASONS: "" })
        setshowReject(false)
    }
    const Acceptdata = async (index, status) => {
        console.log("index", index)
        setindex(index)
        console.log("currentTab", rescanSroData[index])
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;

        let year = date.getFullYear();
        let data = {
            // DR_CD: LoginDetails.DR_CD,
            SR_CODE: rescanSroData[index].SR_CODE,
            BOOK_NO: rescanSroData[index].BOOK_NO,
            DOCT_NO: rescanSroData[index].DOCT_NO,
            REG_YEAR: rescanSroData[index].REG_YEAR,
            STATUS: status,
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
            PROCEEDING_DATE: DateFormator(proceedingDetails.PROCEEDING_DATE, "dd-mm-yyyy"),
            PROCEEDING_NO: proceedingDetails.PROCEEDING_NO,
            DR_FILE: selectedFile ? selectedFile : "",
            ROWID: rescanSroData[index].ROWID
        }
        // window.alert(JSON.stringify(data))
        if (!proceedingDetails.PROCEEDING_DATE || !proceedingDetails.PROCEEDING_NO) {
            ShowAlert(false, "Please Enter Proceeding Details", "");
            return;
        }
        if (selectedFile === null) {
            ShowAlert(false, "Please Upload Proceeding Document", "");
            return;
        }
        let result = await UseUpdateStatusbyDRandSR_83_03(data);
        if (result.status) {
            // let saveResult = CallsaveProceedingdetails(data, proceedingDetails);
            // if (saveResult) {
            setShowView(false);
            ShowAlert(true, "Approved Successfully", "");
            GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, 'P')
            // window.location.reload(); 
            // } else {
            //     ShowAlert(false, "Proceeding details not saved", "");
            // }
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
            // DR_CD: LoginDetails.DR_CD,
            SR_CODE: parseInt(rescanSroData[index].SR_CODE),
            DOCT_NO: rescanSroData[index].DOCT_NO,
            BOOK_NO: rescanSroData[index].BOOK_NO,
            // RDOCT_NO: filteredData[index].RDOCT_NO,
            REG_YEAR: rescanSroData[index].REG_YEAR,
            STATUS: status,
            EVENT: "2",
            REJECT_REASONS: String(REJECT_REASONS),
            DR_FILE: "",
            RESPONSE_BY: `${LoginDetails.SR_NAME}${LoginDetails.DR_CD}`,
            RESPONSE_TIME: `${day}-${month}-${year}`,
            ROWID: rescanSroData[index].ROWID
        }
        // window.alert(JSON.stringify(data))
        if (rejectreasondata.REJECT_REASONS.trim() != "") {
            let result = await UseUpdateStatusbyDRandSR_83_03(data);
            if (result.status) {
                ShowAlert(true, "Rejected  Successfully", "")
                newdatareject()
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
        }
        return result;
    }
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);



    const viewPdf = async (rescanSroData) => {
        try {
            const pdfData = rescanSroData.SR_FILE;

            if (pdfData) {

                const binaryData = atob(pdfData);

                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);
                console.log(blobUrl, 'blob');
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };

    const viewdownloadPdf = async (pdfdata) => {
        console.log(pdfdata,'000000');
        
        try {
            let data = {
                SR_CODE: pdfdata.SR_CODE,
                REG_YEAR: pdfdata.REG_YEAR,
                DOCT_NO: pdfdata.DOCT_NO,
                ROWID: pdfdata.ROWID,
                SR_PATH: pdfdata.SR_PATH

            }
            let result = await CallingAxios(UseGetSROPDFS(data));
            console.log("result",result);
            console.log("iiiiiiiiiii",result.data);
            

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
                console.log(url,'llllllllllllllllllll');
                
                window.open(url,"_blank");}
                        
            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        // window.alert(JSON.stringify(result))
        if (result.status) {
            setSROList(result.data)
        }
    }
    const [columns, setcolumns] = useState<any>([{
        Header: "1",
        columns: [
            { Header: "SRO Code", accessor: "SR_CODE", },
            { Header: "Book No.", accessor: "BOOK_NO", },
            // { Header: "Reg Doct No", accessor: "RDOCT_NO", },
            { Header: "Reg Year", accessor: "REG_YEAR", },
            { Header: "Doct No.", accessor: "DOCT_NO", },
            { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
            // {
            //     Header: "View Document",
            //     accessor: "SR_FILE",
            //     Cell: ({ row }) => (
            //         <button
            //             className="btn btn-link"
            //             onClick={() => viewPdf(row.original)}
            //             style={{ cursor: 'pointer', textDecoration: 'underline', color: '#007bff' }}
            //         >
            //             View PDF
            //         </button>
            //     )
            // },  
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
                    // { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: "Doct No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },

                    // {
                    //     Header: "View Document",
                    //     accessor: "SR",
                    //     Cell: ({ row }) => (
                    //         <button
                    //             className="btn btn-link"
                    //             onClick={() => viewPdf(row.original)}
                    //             style={{ cursor: 'pointer', textDecoration: 'underline', color: '#007bff' }}
                    //         >
                    //             View PDF
                    //         </button>
                    //     )
                    // },          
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
                    // { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: "Doct No.", accessor: "DOCT_NO", },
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
                    // { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                    { Header: "Reg Year", accessor: "REG_YEAR", },
                    { Header: "Doct No.", accessor: "DOCT_NO", },
                    { Header: "Reasons for Edit Index", accessor: "REQUEST_REASONS", },
                    { Header: "Reason", accessor: "REJECT_REASONS", },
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

    const handleDropdownChange = (e) => {

        setSelectedOption(e.target.value);
    };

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
                data: data.filter((row) =>
                    !searchTerm.length || (typeof (row[selectedOption]) === "number" ? row[selectedOption]
                        .toString()
                        .toLowerCase()
                        .includes(searchTerm.toString().toLowerCase()) : typeof (row[selectedOption]) === "string" ? row[selectedOption]
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) : "")
                ),
                initialState: { pageIndex: 0, pageSize: 5 },
            },
            usePagination
        );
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
                                            {/* <th className="text-center"> Reg. Doc Number</th> */}
                                            <th className="text-center">Registration Year</th>
                                            <th className="text-center">Doct No</th>
                                            <th className="extraFont text-center">Reasons for Edit Index</th>
                                            <th className="text-center">Requested Date </th>
                                            <th className="extraFont text-center">Document</th>
                                            {/* <th className="text-center">View Check slip</th> */}
                                            <th className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody {...getTableBodyProps()}>
  {page.map((row, rowIndex) => {
    prepareRow(row);
    console.log(row, "raju");

    return (
      <tr key={rowIndex} {...row.getRowProps()}>
        {row.cells.map((cell, cellIndex) => {
          console.log(row.cells, "raju1");
          let test = true;
          if (cellIndex === 7) {
            test = false;
          }
          return (
            test ? (
              <td key={cellIndex} className="text-center" {...cell.getCellProps()}>
                {cell.render("Cell")}
              </td>
            ) : (
              ''
            )
          );
        })}
        
        {/* Download PDF */}
        <td>
          <div
            onClick={() => viewdownloadPdf(row.original)}
            className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center `}
          >
        
            <h6 style={{color:'blue',fontSize:"15px",fontWeight:"600"}}><a href="#"><u>View Doc</u></a></h6>
          </div>
        </td>

        {/* Accept and Reject */}
        <td>
          <div className="d-flex">
            <button
              className="Acceptbtn"
              onClick={() => {
                setShowView(true);
                setindex(rowIndex + pageIndex * pageSize);
                console.log("Row data:", row.original);
              }}
            >
              Accept
            </button>
            <button
              className="Cancelbtn"
              onClick={() => {
                setshowReject(true);
                setindex(rowIndex + pageIndex * pageSize);
                console.log("Row data:", row.original);
              }}
            >
              Reject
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
                                            <th className="text-center">SRO Code</th>
                                            <th className="text-center">Book No.</th>
                                            {/* <th className="text-center"> Reg. Doc Number</th> */}
                                            <th className="text-center">Registration Year</th>
                                            <th className="text-center">Doc No</th>
                                            <th className="text-center resonText">Reasons for Edit Index</th>
                                            {status !== "A" && (
                                                <th className="text-center resonText">Reject Reason</th>
                                            )}
                                            <th className="text-center">Requested Date </th>
                                            <th className="text-center">
                                                {status == "A" ?
                                                    "Approved Date" : status == "R" ? "Proceeding Date" : null}</th>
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
            setLoginDetails(Memory[0])
            CallGetSRList(Memory[0].DR_CD);

        }
    }, [])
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
            GetDRRescanDetails(getsrorescandetails.SR_CD, Memory[0].DR_CD, 'P');
            console.log("LoginDetails", Memory[0])
            console.log("Memory", Memory[0])
            console.log("Memory[0]", Memory[0].SR_CD)
            settabledisplay(true)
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
        GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, 'P');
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
        if (addName === "SR_NAME") {
            let SRcd: any = SROList.filter((x: any) => {
                return x.SR_NAME == addValue;
            });
            // window.alert(JSON.stringify(SRcd))
            setgetsrorescandetails({ ...TempDetails, [addName]: addValue, SR_CD: SRcd[0].SR_CD });
            settabledisplay(false);
        }
        // setgetsrorescandetails({ ...TempDetails, [addName]: addValue });
        // settabledisplay(false)
    }

    const GetDRRescanDetails = async (SR_CD, DR_CD, status) => {
        let data = {
            SR_CODE: SR_CD,
            DR_CD: DR_CD,
            STATUS: status,
        }
        let result: any = await CallingAxios(UseGetSrandDRRequestByStatus(data));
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
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = (event: ProgressEvent<FileReader>) => {
                const base64String = event.target?.result as string;
                const base64WithoutType = base64String.split(',')[1];
                setSelectedFile(base64WithoutType);
            };
            reader.readAsDataURL(file);
        }
    };
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Edit Index (1983 - 2003)</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Edit Index (1983 - 2003)</h4>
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
                                                    <Col xxl={3} xl={4} lg={4} md={12} sm={12} className="pageTableTabs mb-2">
                                                        {["Pending", "Approve", "Reject"].map((o, i) => {
                                                            return (
                                                                <button
                                                                    key={o}
                                                                    className={i === activeTab ? "activeButton" : "button"}
                                                                    onClick={() => {
                                                                        if (o == "Pending") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, "P")
                                                                            setclicked(true);
                                                                            ColumnStatusDefine("P")
                                                                            setSearchTerm('')
                                                                        } else if (o == "Approve") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, "A")
                                                                            setclicked(false);
                                                                            ColumnStatusDefine("A")
                                                                            setSearchTerm('')
                                                                        }
                                                                        else if (o == "Reject") {
                                                                            GetDRRescanDetails(getsrorescandetails.SR_CD, LoginDetails.DR_CD, "R")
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
                                                        <div>
                                                            <div className="table-responsive">
                                                                <TableData columns={columns} data={rescanSroData} status={"P"} />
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
                                                            <Modal show={showView} onHide={() => { setShowView(false); cleardata(); }} className='documentModal modal-md' backdrop="static">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>DR proceeding Details</Modal.Title>
                                                                </Modal.Header>
                                                                <div className='mx-5'>
                                                                    <div className="documentsTable pageTableMain page Container">
                                                                        <Row>

                                                                            <Col lg={12} md={10} sm={12} className="mb-2 mt-4">
                                                                                <TableInputText type="number" name="PROCEEDING_NO" value={proceedingDetails.PROCEEDING_NO} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} maxLength={12} />
                                                                            </Col>

                                                                        </Row>
                                                                        <Row>

                                                                            <Col lg={12} md={10} sm={12} className="mb-2 mt-2">
                                                                                {/* <TableInputText type="date" name="PROCEEDING_DATE" value={proceedingDetails.PROCEEDING_DATE} label={"DR Proceeding Date"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} /> */}
                                                                                {/* <TableSelectDate max={LimitYearTo(0)} placeholder="Select Date of Expiry" required={true} onChange={undefined} name={""} errorMessage={""} label={""} ></TableSelectDate> */}
                                                                                <TableSelectDate name={"PROCEEDING_DATE"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={proceedingDetails.PROCEEDING_DATE} onChange={onChangeHandler}
                                                                                    placeholder={''} required={true} errorMessage={""} label={"DR Proceeding Date"} />
                                                                            </Col>

                                                                            <Col lg={12} md={10} sm={12}>
                                                                                <div className="uploadeditInputCon">
                                                                                    <label> Upload Proceeding Document <span>*</span></label>
                                                                                    <input
                                                                                        type="file"
                                                                                        className="uploadeditInput"
                                                                                        onChange={handleFileChange}
                                                                                        style={{ backgroundColor: "#f0f5f5", color: "white" }}
                                                                                        accept=".pdf"
                                                                                        required={true}
                                                                                    />
                                                                                </div>
                                                                            </Col>
                                                                        </Row>
                                                                        <Row>
                                                                            <Col lg={4} md={5} sm={12} ></Col>
                                                                            <Col lg={4} md={2} sm={12} className="mb-3 mt-4 p-0">
                                                                                <Button className='custom-request-btn' onClick={() => { Acceptdata(index, "A") }}>Approve</Button>
                                                                            </Col>
                                                                            <Col lg={4} md={5} sm={12} ></Col>
                                                                        </Row>
                                                                    </div>
                                                                </div>
                                                            </Modal>

                                                        </div> : null}

                                                    {activeTab === 1 ?
                                                        <div className="table-responsive">
                                                            <TableData columns={columns} data={rescanSroData} status={"A"} />
                                                        </div>

                                                        : null}
                                                    {activeTab === 2 ?
                                                        <div className="table-responsive">
                                                            <TableData columns={columns} data={rescanSroData} status={"R"} />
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
            {/* <pre>{JSON.stringify(rescanSroData, null, 2)}</pre> */}
        </>
    );
}
export default DREditIndexfor83_03;
