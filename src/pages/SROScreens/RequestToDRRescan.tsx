import React, { useEffect, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import dastyles from '../../styles/Mixins.module.scss';
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import TableInputText from "../../components/TableInputText";
import { Row, Col, Form, Nav, Tab, Tabs, OverlayTrigger, Tooltip, Modal, Button, Table } from "react-bootstrap";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, CheckStorageData, DateFormator, DownloadDocument, Loading, ShowAlert, ShowPDFPopup, decryptData, encryptData, formatDate, getLocalStorageData, openPdfInNewTab, z } from "../../GenericFunctions";
import { GetSroJobRequestStatus, Rescanpendingesignlist, RescanpreviewPDF, UseGetCC, UseGetSroJobStatus, UseGet_CheckSlip_Doc, UseUpdateRescan, getCheckSlipData, saveScanrequestdetails, saverequestdetails, useGetSroList, verifydetails } from "../../axios";
import { get } from "lodash";
import { EXECUTANT_CODES } from "../../util/Constants";
import { setShowElements } from "../../redux/docUsersSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getYears, toBase64 } from "../../util/CommonFunctions";
import TableInputLongText from "../../components/TableInputLongText";
import moment from "moment";

const initialForm = {
    'radio': 'reg_doc',
    'bookNo.': '',
    'rDoc': '',
    'docNo.': '',
    'regYear': '',
    'srCode': ''
};
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doc No.', 'value': 'RDOCT_NO' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];
function Rescan() {
    const dispatch = useAppDispatch();
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("RDOCT_NO");
    const [getdetailsdata, setgetdetailsdata] = useState({ exList: [], clList: [], scheduleList: [], RYEAR: "", DOCT_NO: "", STATUS: "", APPID: "", BOOK_NO: "", SR_CODE: "", REG_YEAR: "", RDOCT_NO: "", REQ_NO:'' })
    const [YearList, setYearList] = useState([{ label: "", value: "" }])
    const [LoginDetails, setLoginDetails] = useState({ EMPL_ID: "", SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "" });
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage6, setCurrentPage6] = useState(1);
    const [showTable, setShowTable] = useState(false);
    const modalRef = useRef(null);
    const Loading = useAppSelector((state) => state.common.Loading);
    const [esignRequestValue,setEsignRequestValue]=useState('');

    const [PageSize6, setPageSize6] = useState(5);
    const [showdata, setshowdata] = useState(false);
    const [selectRescan, setselectRescan] = useState({
        imageUrl: '', showImageAndDownload: false, pdfUrl: '', showdata: false, isLoading: false, showPopup: false, registrationYearError: '', options: [], APPID: "", DOCT_NO: "", RYEAR: "", REQUEST_BY: "", REQUEST_TIME: "", RESPONSE_BY: "", RESPONSE_TIME: "", REJECT_REASONS: "", EVENT: "", STATUS: "",
        SR_CODE: "", BOOK_NO: "", RDOCT_NO: "", REG_YEAR: "", REQUEST_REASONS: "", SR_NAME: "", NEW_DOCTNO: "", REQ_NO: "",
    });
    const [checkslipshow, setcheckslipshow] = useState(false);
    const checkslipshowdata = () => {
        setcheckslipshow(false)
    }
    const [errorMessage, setErrorMessage] = useState('');
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const [showReport, setShowReport] = useState<any>(false);
    const [show2, setShow2] = useState(false);
    const igrsEsign = true;
const [esignUrl, setEsignUrl] = useState("");
const [xmlValue, setXMLValue] = useState('');
const [FieldName, setFieldName] = useState("esignRequest");
    const handleClose2 = () => {
        setShow2(false); cleardata();
        GetSroRescanDetails(selectRescan.SR_CODE)
    };
    const [showcertifiedcopy, setshowcertifiedcopy] = useState(false);
    const handleshowcertifiedcopy = () => {
        setshowcertifiedcopy(false)
    }
    const handleShow2 = () => setShow2(true);
    const handleClosedata = () => {
        setshowdata(false);
        GetSroRescanDetails(selectRescan.SR_CODE);
        cleardata();
    }
    const tooltip1 = (
        <Tooltip id="tooltip-top">
            Requested Date & Time<br></br>
            20/05/2020 @ 10:00am
        </Tooltip>
    );
    const columns = React.useMemo(() => [
        {

            Header: "1",
            columns: [
                { Header: "SRO Code", accessor: "SR_CODE", },
                { Header: " CS No.", accessor: "DOCT_NO", },
                { Header: "Reg Doct No.", accessor: "RDOCT_NO", },
                { Header: "Reg Year", accessor: "REG_YEAR", },
                { Header: "Book No", accessor: "BOOK_NO", },
                { Header: "Request Date", accessor: "REQUEST_TIME", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                { Header: "Action Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => value ? moment(value).format('DD-MM-YYYY') : '-'  },
                { Header: "Reject Reason", accessor: "REJECT_REASONS", },
                // { Header: "status", accessor: "STATUS", },
            ],
        },
    ], []);
    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };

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
    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length >= 20) {
            setSearchTerm(inputValue);
        } else {
            setSearchTerm(inputValue.slice(0, 20));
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
        const Rescanpreview =async(data)=>{
            const response = await CallingAxios(RescanpreviewPDF(data));            
            const blob = new Blob([response], {type : 'application/pdf'});
            const url = URL.createObjectURL(blob);
            window.open(url,'_blank');
        }
        return (
            <div className="tableWithPagination">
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
                            <th rowSpan={2} className="text-center">CS No.</th>
                            <th rowSpan={2} className="text-center">Reg Doc No.</th>
                            <th rowSpan={2} className="text-center">Reg Year</th>
                            <th rowSpan={2} className="text-center">Book No.</th>
                            <th rowSpan={2} className="text-center">Request Date</th>
                            <th rowSpan={2} className="text-center">Action Date</th>
                            <th rowSpan={2} className="text-center resonText">Reject Reason</th>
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
                                        return (
                                            <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                        );
                                    })}
                                    <td className="text-center">{StatusValue == 'A' ? 'Accepted' : StatusValue == 'P' ? 'Pending' : StatusValue == 'R' ? 'Rejected' : StatusValue == 'C' ? 'Rejected' : StatusValue}</td>
                                    <td><button className="print"  title="Rescan Preview" onClick={() => Rescanpreview(row.original)} >
                                    <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />  </button>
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
    const handleFetchData = (e) => {
        e.preventDefault();
        const {
            SR_CODE,
            BOOK_NO,
            REG_YEAR,
            RDOCT_NO,
        } = selectRescan;
        if (SR_CODE && BOOK_NO && REG_YEAR && RDOCT_NO) {
            setshowcertifiedcopy(true)
            CallCertifiedCopy();
            setShowTable(true)
        } else {
            setShowTable(false)
        }
    };

    const CallPendingSRO = async () => {
        let result: any = await CallingAxios(useGetSroList());
        if (result.status) {
            const fetchedOptions = result.data.map(item => ({
                value: `${item.SR_CD}`,
                label: `${item.SR_NAME}-(${item.SR_CD})`
            }))
            fetchedOptions.sort((a, b) => a.label.localeCompare(b.label));
            setselectRescan(prevState => ({
                ...prevState,
                options: fetchedOptions
            }));
        }
        else { ShowAlert(false, result.message, ""); }
    }
    const YearListCreater = () => {
        let FinalList: any = [];
        let CurrentYear = new Date().getFullYear()
        for (let i = Number(CurrentYear); i >= 2000; i--) {
            FinalList.push({ label: String(i) })
        }
        setYearList(FinalList);
    }
    const GetSroRescanDetails = async (SR_CODE) => {
        let data = {
            SR_CODE: SR_CODE,
            EVENT: "3",
        }
        let result: any = await CallingAxios(UseGetSroJobStatus(data));
        if (result.status) {
            setrescanSroData(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    const saverequestdetailsnew = async (status, getdetailsdata) => {
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let Calldata :any= {
            SR_CODE: LoginDetails.SR_CODE,
            DOCT_NO: getdetailsdata.DOCT_NO,
            BOOK_NO: selectRescan.BOOK_NO,
            RDOCT_NO: selectRescan.RDOCT_NO,
            REG_YEAR: getdetailsdata.REG_YEAR,
            RYEAR: getdetailsdata.RYEAR,
            REQUEST_BY: `${LoginDetails.EMPL_ID}`,
            REQUEST_TIME: `${day}-${date.toLocaleString("default", { month: "short" })}-${year}`,
            REQUEST_REASONS: selectRescan.REQUEST_REASONS,
            STATUS: status,
            EVENT: "3",
        }
        let result = await CallingAxios(saveScanrequestdetails(Calldata))
        if (result.status && result.data.result.rrn) {
            let rrnvalue=result.data.result.rrn;
            Calldata.rrnvalue =rrnvalue;
            Calldata.REQ_NO= result.data.result.REQ_NO
            let encodeddata= encryptData(JSON.stringify(Calldata)); 
            encodeddata =encodeURIComponent(encodeddata)
            localStorage.setItem("SRrequestdata", encodeddata);
            localStorage.setItem("rrn", rrnvalue);
            setEsignUrl(result?.data?.data?.esignPostUrl);
            setXMLValue(result?.data?.data?.eSignRequest);
            setFieldName(result?.data?.data?.fieldName);
            setEsignRequestValue(result.data.data)
        } else { ShowAlert(false, result.data.result, ""); }
    }
    const verifydetailsnew = async (BOOK_NO, REG_YEAR, SR_CODE, RDOCT_NO) => {
        let data = {
            BOOK_NO: BOOK_NO,
            REG_YEAR: REG_YEAR,
            SR_CODE: SR_CODE,
            RDOCT_NO: RDOCT_NO,
            STATUS: 'P',
            EVENT:'3'
        }
        let result: any = await CallingAxios(verifydetails(data));
        if (result.status) {
            if (selectRescan.RDOCT_NO == result.data[0]?.RDOCT_NO && selectRescan.BOOK_NO == result.data[0]?.BOOK_NO && selectRescan.REG_YEAR == result.data[0]?.REG_YEAR && LoginDetails.SR_CODE == result.data[0]?.SR_CODE) {
                handleClosedata();
                ShowAlert(false, "The Request is Already in Pending", "")
            } else {
                setShow2(false)
                GetSroRescanRequestDetails(LoginDetails.SR_CODE, selectRescan.BOOK_NO, selectRescan.REG_YEAR, selectRescan.RDOCT_NO)
            }
        }
    }
    useEffect(() => {
        if(localStorage.getItem("SRrequestdata")){
        let decodedData = decodeURIComponent(localStorage.getItem("SRrequestdata") || ''); 
        let retrievedData = JSON.parse(decryptData(decodedData));
        // let retrievedData = JSON.parse(localStorage.getItem("SRrequestdata"));
        if (retrievedData?.SR_CODE && retrievedData?.BOOK_NO && retrievedData?.REG_YEAR && retrievedData?.DOCT_NO) {
          Pendingesign(retrievedData);
        }
    }
      }, []);
     
     
      const Pendingesign = async (retrievedData) => {
        try {
        retrievedData.esignfor = 'SRO';
        retrievedData.esignstatus= localStorage.getItem("rrn");          
        let encodeddata= await encryptData(JSON.stringify(retrievedData)); 
        encodeddata =encodeURIComponent(encodeddata);
        const response = await CallingAxios(Rescanpendingesignlist(encodeddata));        
        if(response.status){            
    //    await GetSroRescanDetails(retrievedData[0].SR_CODE);
        handleClosedata(); ShowAlert(true, "Request Added Successfully", "", "4000");
        window.location.reload(); 
        }
        localStorage.removeItem("rrn");
       localStorage.removeItem("SRrequestdata");

        }
        catch (error) {
          console.error("Error fetching data:", error);
        }
    }
    const GetSroRescanRequestDetails = async (SR_CODE, BOOK_NO, REG_YEAR, RDOCT_NO) => {
        let data = {
            SR_CODE: SR_CODE,
            BOOK_NO: BOOK_NO,
            REG_YEAR: REG_YEAR,
            RDOCT_NO: RDOCT_NO,
            EVENT:'3'
        }
        let result: any = await CallingAxios(GetSroJobRequestStatus(data));
        if (result.status) {
            setgetdetailsdata({ ...getdetailsdata, RYEAR: result.data[0]?.REG_YEAR, DOCT_NO: result.data[0]?.DOCT_NO, APPID: result.data[0]?.APPID, SR_CODE: result.data[0]?.SR_CODE, BOOK_NO: result.data[0]?.BOOK_NO, REG_YEAR: result.data[0]?.REG_YEAR, RDOCT_NO: result.data[0]?.RDOCT_NO, REQ_NO: result?.data[0]?.REQ_ID })
            if (selectRescan.RDOCT_NO == result.data[0]?.RDOCT_NO && LoginDetails.SR_CODE == result.data[0]?.SR_CODE) {
                setshowdata(true)
            } else {
                cleardata()
                return ShowAlert(false, "No Data Found", "")
            }
        }
        else {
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
            GetSroRescanDetails(Memory[0].SR_CODE);
            setselectRescan({ ...selectRescan, SR_CODE: Memory[0].SR_CODE, SR_NAME: Memory[0].SR_NAME })
        }
    }, [])
    const LandingTableData = useMemo(() => {
        const firstPageIndex = (currentPage6 - 1) * PageSize6;
        const lastPageIndex = firstPageIndex + PageSize6;
        return rescanSroData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage6, PageSize6, rescanSroData]);
    const totalPages6 = Math.ceil(rescanSroData.length / PageSize6);
    const filterData = () => {
        return rescanSroData.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
        });
    };
    // const filteredData = filterData();
    // const Onchange = (event) => {
    //     let addName = event.target.name;
    //     let addValue = event.target.value;
    //     let TempDetails = { ...selectRescan }
    //     setselectRescan({ ...TempDetails, [addName]: addValue });
    // }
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
    const cleardata = () => {
        setselectRescan({ ...selectRescan, BOOK_NO: "", REG_YEAR: "", RDOCT_NO: "", REQUEST_REASONS: "" })
    }
    const handleProceedClick = () => {
        if (selectRescan.BOOK_NO == "" || selectRescan.RDOCT_NO == "" || selectRescan.REG_YEAR.length !== 4) {
            ShowAlert(false, "Please fill all the required fields properly.", "")
        } else if (
            rescanSroData?.length > 0 &&
            rescanSroData.some((x: any) =>
                parseInt(x.RDOCT_NO) == parseInt(selectRescan.RDOCT_NO) &&
                parseInt(x.REG_YEAR) == parseInt(selectRescan.REG_YEAR) &&
                parseInt(x.BOOK_NO) == parseInt(selectRescan.BOOK_NO) && x.STATUS !== 'R' && x.STATUS !== 'C'
            )
        ) {
            handleClosedata();
            return ShowAlert(false, "Request Has Been Already Raised", "");
        } else {

            verifydetailsnew(selectRescan.BOOK_NO, selectRescan.REG_YEAR, LoginDetails.SR_CODE, selectRescan.RDOCT_NO)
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

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
            CallPendingSRO()
        }
    }, [])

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


    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>Request For Rescan</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Request For Rescan</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Tab.Container >
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Modal show={show2} onHide={handleClose2} className='documentModal modal-xl' style={{ paddingTop: "10%" }}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Rescan Enable Request</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    {/* <div className="col ">
                                                        <h6 className="crop-image-text text-center">SRO Name : 617-KANKIPADU</h6>
                                                    </div> */}

                                                    <Row lg={2} className="mx-3">
                                                        <h5 className="crop-image-text ms-1">Basic Details</h5>

                                                    </Row>
                                                    <Row className=" align-items-center mb-5 mx-3">
                                                        <Col lg={2} md={2} sm={12} >
                                                            <TableInputText type="number" name="SR_CODE" value={selectRescan.SR_CODE} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        <Col lg={2} md={2} sm={12} className="mb-2 my-2" >
                                                            <TableDropDown required={true}
                                                                options={[
                                                                    { value: 1, label: 1 },
                                                                    { value: 3, label: 3 },
                                                                    { value: 4, label: 4 },
                                                                ]}
                                                                name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No"} errorMessage={""} disabled={false} onChange={Onchange} value={selectRescan.BOOK_NO} />
                                                        </Col>

                                                        <Col lg={2} md={2} sm={12} >
                                                            <TableInputText type="number" name="RDOCT_NO" value={selectRescan.RDOCT_NO} label={"Reg. Doc No."} errorMessage={""} required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={6} splChar={false} />
                                                        </Col>
                                                        <Col lg={2} md={2} sm={12} >
                                                            <TableInputText type="number" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={4} splChar={false} allowNeg={false} />
                                                        </Col>
                                                        <Col lg={2} md={4} sm={12} className="pageNextBtn mb-3 ">
                                                            <Button className='next ' onClick={() => { handleProceedClick() }}>Proceed</Button>
                                                        </Col>

                                                        <Col lg={2} md={4} sm={12} className="pageNextBtn mb-3">
                                                            <Button className='clear' onClick={cleardata}>Clear </Button>
                                                        </Col>
                                                    </Row>


                                                </div>
                                            </div>
                                        </Modal>

                                        <Modal show={showdata} onHide={handleClosedata} className='documentModal modal-xl' style={{ paddingTop: "3%" }}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Rescan Enable Request</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    <div className="col ">
                                                        <h6 className="crop-image-text text-center">SRO Name : {LoginDetails.SR_CODE}-{LoginDetails.SR_NAME}</h6>
                                                    </div>
                                                    <Row lg={2} className="">
                                                        <h5 className="crop-image-text ms-1">Basic Details</h5>
                                                    </Row>
                                                    <Row className=" align-items-center mb-2">
                                                        <Col lg={3} md={4} sm={12} >
                                                            <TableInputText type="number" name="SR_CODE" value={selectRescan.SR_CODE} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        <Col lg={3} md={4} sm={12} className="mb-2" >
                                                            <TableDropDown required={true}
                                                                options={[
                                                                    { value: 1, label: 1 },
                                                                    { value: 3, label: 3 },
                                                                    { value: 4, label: 4 },
                                                                ]}
                                                                name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No"} errorMessage={""} disabled={true} onChange={() => { }} value={selectRescan.BOOK_NO} />
                                                        </Col>

                                                        <Col lg={3} md={4} sm={12} >
                                                            <TableInputText type="number" name="RDOCT_NO" value={selectRescan.RDOCT_NO} label={"Reg. Doc No."} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />

                                                        </Col>
                                                        <Col lg={3} md={4} sm={12} >
                                                            <TableInputText type="number" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                    </Row>
                                                    <Row lg={2} className="">
                                                        <h5 className="crop-image-text ms-1">View Details</h5>
                                                    </Row>
                                                    <Row className="pageNextBtn py-0 my-0">
                                                        <Col xl={2} lg={4} md={6} sm={12} >
                                                            <Button className='next' onClick={() => { getCheckSlip() }}
                                                            >View CheckSlip</Button>
                                                        </Col>
                                                        <Col xl={2} lg={4} md={6} sm={12} >
                                                            <Button className='clear' onClick={handleFetchData}>Document</Button>
                                                        </Col>
                                                    </Row>
                                                    <div>
                                                        {selectRescan.showdata && selectRescan.showImageAndDownload && selectRescan.imageUrl && (
                                                            <div className='text-start text-primary'>
                                                                <h6 className='mt-2 mb-2'> <a href={`data:image/tiff;base64,${selectRescan.imageUrl}`} className='text-decoration-underline'
                                                                    download={`${selectRescan.SR_CODE}_${selectRescan.BOOK_NO}_${selectRescan.REG_YEAR}_${selectRescan.RDOCT_NO}.tiff`}
                                                                > Click here to Download Image</a></h6>
                                                            </div>
                                                        )}
                                                        {selectRescan.pdfUrl && selectRescan.showImageAndDownload && selectRescan.pdfUrl && (
                                                            <div>
                                                                <div className='font-weight-900'><a className="rounded  mt-2" href={selectRescan.pdfUrl} target="_blank" rel="noopener noreferrer">
                                                                    <h6 className='my-3  text-center text-primary text-decoration-underline'>Click here to Open PDF</h6>
                                                                </a></div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <Row className="justify-content-center mt-3">
                                                        <Col lg={12} md={12} xs={12}>
                                                            <TableInputLongText
                                                                name="REQUEST_REASONS"
                                                                onChange={Onchange}
                                                                label=" Reason for Rescan."
                                                                value={selectRescan.REQUEST_REASONS}
                                                                placeholder="Comments"
                                                            />
                                                        </Col>
                                                    </Row>
                                                    <Row className="justify-content-center mb-3">
                                                        <Col lg={4} md={4} xs={12}>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="pageNextBtn d-flex gap-2 ">
                                                            <Button className='clear' onClick={() => { setshowdata(false); cleardata() }}>Cancel </Button>
                                                            <Button className='next' onClick={() => { if (selectRescan.REQUEST_REASONS != "") { saverequestdetailsnew('P', getdetailsdata) } else { ShowAlert(false, "Please Enter Request Reason For Rescan", "") } }}>Submit Request</Button>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12}>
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

                                                            {/* <div className={styles.docHead}><span>CHECKSLIP</span></div> */}

                                                            {/* <div className={styles.DandT}>
                                                                <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                                                <div><label>Time:</label>
                                                                    <span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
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

                                                                return <div className={styles.pair} key={`doc_${index}`} style={{ display: 'flex' }} >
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
                                                                <div className={`${styles.heading} heading resonText`} key='6'>Property Details:</div>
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
                                            }</Modal>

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
                                            {/* <Col xxl={2} xl={2} lg={3} md={4} sm={12} className="my-0">
                                                <button className="custom-request-btn" onClick={handleShow2} >Add Request</button>
                                            </Col> */}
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
export default Rescan;