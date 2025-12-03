import React, { useEffect,ChangeEvent, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import TableInputText from "../../components/TableInputText";
import { Row, Col, Form, Nav, Tab, Tabs, OverlayTrigger, Tooltip, Modal, Button, Table } from "react-bootstrap";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, CheckStorageData, DateFormator, DownloadDocument, Loading, ShowAlert, ShowPDFPopup, formatDate, getLocalStorageData, openPdfInNewTab, z } from "../../GenericFunctions";
import { GetSroJobRequestStatus, UseGetCC, UseGetSroJobStatus, UseGet_CheckSlip_Doc, UseUpdateRescan, getCheckSlipData, saverequestdetails, useGetSroList, verifydetails, UseSrtoDRRequest83_98, UseGetSrandDRRequestData, UseGetSROPDFS } from "../../axios";
import { get } from "lodash";
import { EXECUTANT_CODES } from "../../util/Constants";
import { setShowElements } from "../../redux/docUsersSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getYears, toBase64 } from "../../util/CommonFunctions";
import TableInputLongText from "../../components/TableInputLongText";
import { Link } from "react-bootstrap-icons";
import { useRouter } from "next/router";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import dastyles from '../../styles/Mixins.module.scss';
import moment from "moment";



const initialForm = {
    'radio': 'reg_doc',
    'bookNo': '',
    'rDoc': '',
    'docNo': '',
    'regYear': '',
    'srCode': ''
};
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doct No.', 'value': 'RDOCT_NO' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];
function OldEditIndex() {
    const dispatch = useAppDispatch();
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("DOCT_NO");
    const [getdetailsdata, setgetdetailsdata] = useState({ exList: [], clList: [], scheduleList: [], RYEAR: "", DOCT_NO: "", STATUS: "", APPID: "", BOOK_NO: "", SR_CODE: "", REG_YEAR: "", RDOCT_NO: "" })
    const [YearList, setYearList] = useState([{ label: "", value: "" }])
    const [LoginDetails, setLoginDetails] = useState({ EMPL_ID: "", SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "" });
    const [selectRescan, setselectRescan] = useState({
        imageUrl: '', showImageAndDownload: false, pdfUrl: '', showdata: false, isLoading: false, showPopup: false, registrationYearError: '', options: [], APPID: "", DOCT_NO: "", RYEAR: "", REQUEST_BY: "", REQUEST_TIME: "", RESPONSE_BY: "", RESPONSE_TIME: "", REJECT_REASONS: "", EVENT: "", STATUS: "",
        SR_CODE: "", BOOK_NO: "", RDOCT_NO: "", REG_YEAR: "", REQUEST_REASONS: "", SR_NAME: "", NEW_DOCTNO: "", REQ_NO: "",
    });
    const [Status, setStatus] = useState("");
    const router = useRouter();
    const [checkslipshow, setcheckslipshow] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const checkslipshowdata = () => {
        setcheckslipshow(false)
    }
    const [errorMessage, setErrorMessage] = useState('');
    const modalRef = useRef(null);
    const [showTable, setShowTable] = useState(false);
    const Loading = useAppSelector((state) => state.common.Loading);
    const [currentPage6, setCurrentPage6] = useState(1);
    const [PageSize6, setPageSize6] = useState(5);
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [showReport, setShowReport] = useState<any>(false);
    const yearsArr = useMemo(() => getYears(), []);
    const [show2, setShow2] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleClose2 = () => {
        setShow2(false); cleardata();
        GetSrandDrRequestData(selectRescan.SR_CODE)
    };
    const handleShow2 = () => setShow2(true);
    const handleClosedata = () => { setshowdata(false); GetSrandDrRequestData(selectRescan.SR_CODE); cleardata(); }
    const tooltip1 = (
        <Tooltip id="tooltip-top">
            {rescanSroData?.length > 0 &&
                rescanSroData.some((x: any) =>
                    x.STATUS == 'A' ? 'Accepted' : (x.STATUS == 'P' ? 'Pending' : (x.STATUS == 'R' || x.STATUS == 'C' ? 'Rejected' : ""))
                )}
            20/05/2020 @ 10:00am
        </Tooltip>
    );
    const handleFetchData = (e) => {
        e.preventDefault();
        const {
            SR_CODE,
            BOOK_NO,
            REG_YEAR,
            RDOCT_NO,
        } = selectRescan;
        if (SR_CODE && BOOK_NO && REG_YEAR && RDOCT_NO) {
            CallCertifiedCopy();
            setShowTable(true)
        } else {
            setShowTable(false)
        }
    };

    function TableData({ columns, data }) {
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

        const viewdownloadPdf = async (pdfdata) => {
                console.log(pdfdata,'000000');
                
                try {
                    let data = {
                        SR_CODE: pdfdata.SR_CODE,
                        REG_YEAR: pdfdata.REG_YEAR,
                        DOCT_NO: pdfdata.DOCT_NO,
                        ROWID: pdfdata.ROWID,
                        SR_PATH: pdfdata.DR_PATH
        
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
       
        return (
            <div className="tableWithPagination">
                <table className="tableData listData editindexTable" {...getTableProps()}>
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
                            {/* <th rowSpan={2} className="text-center">CS No.</th> */}
                            <th rowSpan={2} className="text-center">Doc No.</th>
                            <th rowSpan={2} className="text-center">Reg Year</th>
                            <th rowSpan={2} className="text-center">Book No.</th>
                            <th rowSpan={2} className="text-center">Request Date</th>
                            <th rowSpan={2} className="text-center">Action Date</th>
                            <th rowSpan={2} className="text-center resonText">Reject Reason</th>
                            <th rowSpan={2} className="text-center resonText">View Proceeding Document</th>
                            <th rowSpan={2} className="text-center">Status</th>
                            <th rowSpan={2} className="text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody {...getTableBodyProps()}>

                        {page.map((row, i) => {
                            prepareRow(row);
                            let StatusValue = get(row, 'original.STATUS', '');
                            let DOCT_NO = get(row, 'original.DOCT_NO', '');
                            let RDOCT_NO = get(row, 'original.RDOCT_NO', '');
                            let REG_YEAR = get(row, 'original.REG_YEAR', '');
                            let BOOK_NO = get(row, 'original.BOOK_NO', '');
                            let SR_CODE = get(row, 'original.SR_CODE', '');

                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {row.cells.map((cell, i) => {
                                        console.log(cell.render("Cell"));

                                        return (
                                            <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                        );
                                    })}
                                    {StatusValue ==='A'? (<td>
          <div
            onClick={() => viewdownloadPdf(row.original)}
            className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center `}
          >
        
            <h6 style={{color:'blue',fontSize:"15px",fontWeight:"600"}}><a href="#"><u>View Doc</u></a></h6>
          </div>
        </td>):<td></td>}
                                    <td className="text-center">{StatusValue == 'A' ? 'Accepted' : StatusValue == 'P' ? 'Pending' : StatusValue == 'R' ? 'Rejected' : StatusValue == 'C' ? 'Rejected' : StatusValue}</td>
                                    <td className="text-center">
                                        {/* <Link href="/UpdateDocument"> */}
                                        {StatusValue === 'A' ? (
                                            <Button onClick={() => EditDocAction(SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO)} className="Verifybtn">
                                                Edit
                                            </Button>
                                        ) : null
                                        }
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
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
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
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
    const viewPdf = async (rescanSroData) => {
        try {
            const pdfData = rescanSroData.DR_FILE;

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
    const columns = React.useMemo(() => [
        {

            Header: "1",
            columns: [
                { Header: "Sr code", accessor: "SR_CODE", },
                { Header: "Reg Doc No.", accessor: "DOCT_NO", },
                // { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                { Header: "Reg Year", accessor: "REG_YEAR", },
                { Header: "Book No", accessor: "BOOK_NO", },
                { Header: "Request Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                { Header: "Action Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                { Header: "Reason", accessor: "REJECT_REASONS", },
                // {
                //     Header: "View Document",
                //     accessor: "DR_FILE",
                //     Cell: ({ row }) => (
                //         row.original.STATUS === "A" ? (
                //             <button
                //                 className="btn btn-link"
                //                 onClick={() => viewPdf(row.original)}
                //                 style={{ cursor: 'pointer', textDecoration: 'underline', color: '#007bff' }}
                //             >
                //                 View PDF
                //             </button>
                //         ) : null // Render nothing if STATUS is not "A"
                //     )
                // },     // { Header: "status", accessor: "STATUS", },
            ],
        },
    ], []);
    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };

    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length >= 20) {
            setSearchTerm(inputValue);
        } else {
            setSearchTerm(inputValue.slice(0, 20));
        }
    };

    const YearListCreater = () => {
        let FinalList: any = [];
        let CurrentYear = new Date().getFullYear()
        for (let i = Number(CurrentYear); i >= 2000; i--) {
            FinalList.push({ label: String(i) })
        }
        setYearList(FinalList);
    }
    const GetSrandDrRequestData = async (SR_CODE) => {
        let data = {
            SR_CODE: SR_CODE,
            EVENT: "2",
        }
        let result: any = await CallingAxios(UseGetSrandDRRequestData(data));
        console.log(result);
        if (result.status) {
            let list = [];
            result?.data?.map((x: any) => {
                if (x?.STATUS != "D") {
                    list.push(x);
                }
            })
            setrescanSroData(list);
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }


    const GetSrToDrRequest = async (SR_CODE, BOOK_NO, REG_YEAR, RDOCT_NO,REQUEST_REASONS) => {
        // window.alert(JSON.stringify(LoginDetails))
        let data = {
            SR_CODE: SR_CODE,
            BOOK_NO: BOOK_NO,
            REG_YEAR: REG_YEAR,
            DOCT_NO: RDOCT_NO,
            SR_FILE:selectedFile?selectedFile:"",
            REQUEST_REASONS: REQUEST_REASONS,
            "REQUEST_BY": LoginDetails.EMPL_NAME,
            "RESPONSE_BY": "",
            "RESPONSE_TIME": "", 
            "STATUS": "P",
            "NEW_DOCTNO": "",
            "REJECT_REASONS": "",
            // "REQUEST_REASONS": "need to edit"
        }
        console.log(selectedFile,'dddddddddddddddddddddddddddddddd');
        
        let result: any = await CallingAxios(UseSrtoDRRequest83_98(data));
        console.log(result);
        if (result.status) {
            setgetdetailsdata({ ...getdetailsdata, RYEAR: result.data[0]?.RYEAR, DOCT_NO: result.data[0]?.DOCT_NO, APPID: result.data[0]?.APPID, SR_CODE: result.data[0]?.SR_CODE, BOOK_NO: result.data[0]?.BOOK_NO, REG_YEAR: result.data[0]?.REG_YEAR, RDOCT_NO: result.data[0]?.RDOCT_NO })
            // if (selectRescan.RDOCT_NO == result.data[0]?.RDOCT_NO && LoginDetails.SR_CODE == result.data[0]?.SR_CODE) {
                GetSrandDrRequestData(SR_CODE)
                setshowdata(false);
                setShow2(false);
            // } else {
            cleardata();
            ShowAlert(true, "Request Succesfully Created.","")
            //     return ShowAlert(false, "No Data Found", "")
            // }
        }
        else {
            setShow2(false);
            // window.alert(JSON.stringify(result))
            ShowAlert(false, result.message, "");
        }
    }

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
            YearListCreater();
            GetSrandDrRequestData(Memory[0].SR_CODE);
            setselectRescan({ ...selectRescan, SR_CODE: Memory[0].SR_CODE, SR_NAME: Memory[0].SR_NAME })
        }
    }, [])

    const filterData = () => {
        // window.alert(JSON.stringify(rescanSroData))
        return rescanSroData.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
        });
        
    };
    const filteredData = filterData();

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
    const Onchange = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...selectRescan };
        if (addName === 'RDOCT_NO') {
            if (addValue.startsWith('0')) {
                return;
            }
            else {
                setselectRescan({ ...TempDetails, [addName]: addValue });
            }
        }
        if (addName === 'REG_YEAR') {
            if (addValue.startsWith('0') || addValue.length > 4) {
                setErrorMessage('Registration year must not start with 0 and must be exactly 4 digits.');
            } else {
                setErrorMessage('');
                setselectRescan({ ...TempDetails, [addName]: addValue });
            }
        }
        if (addName === 'REQUEST_REASONS') {
            if (emojiRegex.test(addValue) || specialCharRegex.test(addValue) || startsWithSpace.test(addValue)) {
                // alert('Emojis are not allowed in the comment.');
                return;
            } else if (!emojiRegex.test(addValue)) {
                setselectRescan({ ...TempDetails, [addName]: addValue });
            }
            else if (addValue.length > 20) {
                // setErrorMessage('Comments should not exceed 20 characters.');
                return;
            }
        }
        else {
            setselectRescan({ ...TempDetails, [addName]: addValue });
        }
    }
    const onPaste = (event) => {
        event.preventDefault();
        // alert('Copy-pasting is not allowed.');
    };
    const [showdata, setshowdata] = useState(false);
    const cleardata = () => {
        setselectRescan({ ...selectRescan, BOOK_NO: "", REG_YEAR: "", RDOCT_NO: "", REQUEST_REASONS: "" })
    }
    const verifydetailsnew = async (BOOK_NO, REG_YEAR, SR_CODE, RDOCT_NO) => {
        let data = {
            SR_CODE: SR_CODE,
            REG_YEAR: REG_YEAR,
            RDOCT_NO: RDOCT_NO,
            STATUS: 'P',
            BOOK_NO: BOOK_NO,
        }
        let result: any = await CallingAxios(verifydetails(data));
        console.log(result);
        if (result.status) {
            if (selectRescan.RDOCT_NO == result.data[0]?.RDOCT_NO && selectRescan.BOOK_NO == result.data[0]?.BOOK_NO && selectRescan.REG_YEAR == result.data[0]?.REG_YEAR && LoginDetails.SR_CODE == result.data[0]?.SR_CODE) {
                handleClosedata();
                ShowAlert(false, "The Request is Already pending", "")
            } else {

                GetSrToDrRequest(LoginDetails.SR_CODE, selectRescan.BOOK_NO, selectRescan.REG_YEAR, selectRescan.RDOCT_NO,selectRescan.REQUEST_REASONS)
                setShow2(false)
            }
        }
    }
    const handleProceedClick = () => {
        if (selectRescan.BOOK_NO == "" || selectRescan.RDOCT_NO == "" || selectedFile === null || selectRescan.REG_YEAR.length !== 4) {
            ShowAlert(false, "Please fill all the required fields properly.", "")
        }
        else if (Number(selectRescan.REG_YEAR) < 1983 || Number(selectRescan.REG_YEAR) > 2003) {
            setselectRescan({ ...selectRescan, REG_YEAR: "" })
            ShowAlert(false, "The registration year should be between 1983 and 2003.", "")
        }
        // else if (
        //     rescanSroData?.length > 0 &&
        //     rescanSroData.some((x: any) =>
        //         parseInt(x.RDOCT_NO) == parseInt(selectRescan.RDOCT_NO) &&
        //         parseInt(x.REG_YEAR) == parseInt(selectRescan.REG_YEAR) &&
        //         parseInt(x.BOOK_NO) == parseInt(selectRescan.BOOK_NO) && x.STATUS !== 'R' && x.STATUS !== 'D' && x.STATUS !== 'C'
        //     )
        // ) {
        //     handleClosedata();
        //     return ShowAlert(false, "Request Has Been Already Raised", "");
        // } 
        else {
            // SR_CODE, BOOK_NO, REG_YEAR, RDOCT_NO
            GetSrToDrRequest(LoginDetails.SR_CODE, selectRescan.BOOK_NO, selectRescan.REG_YEAR, selectRescan.RDOCT_NO,selectRescan.REQUEST_REASONS);
        }
    };

    const getCheckSlip = async () => {
        let result = await CallingAxios(getCheckSlipData({ srCode: selectRescan.SR_CODE, docNo: getdetailsdata.DOCT_NO, regYear: selectRescan.REG_YEAR, bookNo: selectRescan.BOOK_NO }))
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

    const CallCertifiedCopy = async () => {
        setselectRescan((prevState) => ({
            ...prevState,
            imageUrl: '',
            pdfUrl: ''
        }));
        let data = {
            SR_CODE: selectRescan.SR_CODE,
            BOOK_NO: selectRescan.BOOK_NO,
            REG_YEAR: selectRescan.REG_YEAR,
            DOCT_NO: selectRescan.RDOCT_NO,
        };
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

    const EditDocAction = async (SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO) => {
        let data = { SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO }
        await localStorage.setItem("EditIndex83to03", JSON.stringify(data))
        router.push("/SROScreens/AddIndexDocs")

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
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>DR Edit Index</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Request For Edit Index (1983 - 2003)</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Tab.Container >
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Modal show={show2} onHide={handleClose2} className='documentModal modal-xl ' style={{ paddingTop: "10%" }} backdrop="static">
                                            <Modal.Header closeButton>
                                                <Modal.Title>Edit Index (1983 - 2003) Enable Request</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    {/* <div className="col ">
                                                        <h6 className="crop-image-text text-center">SRO Name : 617-KANKIPADU</h6>
                                                    </div> */}

                                                    <Row>
                                                        <Col lg={12} md={4} sm={12} >
                                                            <h5 className="crop-image-text ms-1 ">Basic Details</h5>
                                                        </Col>
                                                    </Row>
                                                    <Row className="align-items-center mb-1 mx-3">
                                                        <Col lg={4} md={4} sm={12} >
                                                            <TableInputText type="number" name="SR_CODE" value={selectRescan.SR_CODE} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={3} sm={12} className="mb-2 my-2" >
                                                            <TableDropDown required={true}
                                                                options={[
                                                                    { value: 1, label: 1 },
                                                                    { value: 3, label: 3 },
                                                                    { value: 4, label: 4 },
                                                                ]}
                                                                name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No"} errorMessage={""} disabled={false} onChange={Onchange} value={selectRescan.BOOK_NO} />
                                                        </Col>
                                                        <Col lg={4} md={4} sm={12} >
                                                            <TableInputText type="number" name="RDOCT_NO" value={selectRescan.RDOCT_NO} label={"Reg. Doc No."} errorMessage={""} required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={6} splChar={false} />
                                                        </Col>
                                                    </Row>
                                                    <Row className="align-items-center mb-2 mx-3">
                                                        <Col lg={4} md={4} sm={12} >
                                                            <TableInputText type="number" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={4} minLength={4} splChar={false} allowNeg={false} />
                                                        </Col>               
                                                    <Col lg={4} md={4} sm={12} >
                                                    <div className="uploadeditInputCon">
                                                            <Form.Floating>
                                                                <TableInputLongText
                                                                    name="REQUEST_REASONS"
                                                                    onChange={Onchange}
                                                                    label="Reason for Edit Reg Doc No."
                                                                    value={selectRescan.REQUEST_REASONS}
                                                                    placeholder="Comments"
                                                                    required={true}
                                                                />
                                                            </Form.Floating>
                                                            </div>
                                                        </Col>
                                                        <Col lg={4} md={4} sm={12} >
                                                        <div className="uploadeditInputCon">
                                                            <label> Upload Document <span>*</span></label>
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
                                                    {/* <Row>
                                                        <Col lg={6} md={4} sm={12} >
                                                            <TableInputText type="text" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={4} minLength={4} splChar={false} allowNeg={false} />
                                                        </Col>
                                                        </Row> */}
                                                        <Row>
                                                        <Col lg={12} md={12} sm={12}>
                                                        <div className="editnoteText">
                                                        <h6>Note:</h6>
                                                        <ul>
                                                            <li>Edit indexes are generally for offices that were computerized in 1999. </li>
                                                            <li>Edit index facility is also provided for some of the offices which were computerized in 2003.</li>
                                                        </ul>
                                                        </div>
                                                       
                                                        </Col>  
                                                        </Row>

                                                    <Row>
                                                        <Col lg={4} md={4} sm={12}></Col>
                                                        <Col lg={4} md={4} sm={12} className="pageNextBtn text-center d-flex mb-3">
                                                            <Button className='next ' onClick={() => { handleProceedClick() }}>Proceed</Button>
                                                            <div className="mx-2"><Button className='clear' onClick={cleardata}>Clear </Button></div>
                                                        </Col>
                                                        <Col lg={4} md={4} sm={12}></Col>
                                                    </Row>
                                                </div>
                                            </div>
                                        </Modal>

                                     

                                        {/* <Row>
                                            <Col lg={3} md={3} xs={12} className="col  ">
                                                <h4 className="crop-image-text">SRO Code : {LoginDetails.SR_CODE}</h4>
                                            </Col>
                                            <Col xxl={3} xl={3} lg={3} md={4} sm={0}></Col>

                                            <Col xxl={3} xl={4} lg={12} md={8} sm={12} className="float-end mb-4 d-flex">

                                                <div className={dastyles.searchdropdown}>
                                                    <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""}  value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true}/>
                                                </div>&nbsp;
                                                <div className={dastyles.searchBar} style={{ height: "56px" }}>
                                                    <input
                                                        type="text"
                                                        className={dastyles.searchBarInput}
                                                        maxLength={6}
                                                        placeholder="Search..."
                                                        value={searchTerm}
                                                        onChange={handleSearchInputChange}
                                                    />
                                                    </div>
                                            </Col>
                                            <Col xxl={2} xl={2} lg={3} md={4} sm={12} className="my-0">
                                                <button className="digital-sign-btn-enable" onClick={handleShow2} >Add Request</button>
                                            </Col>
                                        </Row> */}

                                        <Row className="mb-2">
                                            <Col lg={3} md={3} xs={12} className="col  ">

                                                <h4 className="crop-image-text">SRO Code : {LoginDetails.SR_CODE}</h4>
                                            </Col>
                                            <Col lg={3} md={3} >
                                            </Col>
                                            <Col xxl={4} xl={4} lg={12} md={12} sm={12} className="d-flex">
                                                <div className={dastyles.searchdropdown}>
                                                    {/* <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} /> */}
                                                    <TableDropDown
                                                        required={false}
                                                        onChange={handleDropdownChange}
                                                        options={columns[0].columns.filter(column => column.Header !== "Request Date" && column.Header !== "Action Date")}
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
                                            </Col>
                                            <Col xxl={2} xl={2} lg={3} md={4} sm={12} className="my-0 d-flex justify-content-end">
                                                <button className="add-request-btn" onClick={handleShow2} >Add Request</button>
                                            </Col>
                                        </Row>
                                        <div className="table-responsive">
                                            <TableData columns={columns} data={filteredData} />
                                        </div>
                                    </div>
                                </div>
                            </Tab.Container>
                        </div>
                    </div>
                </div>
                {/* <pre>{JSON.stringify(rescanSroData, null, 2)}</pre> */}
            </div>

        </>
    );
}
export default OldEditIndex;