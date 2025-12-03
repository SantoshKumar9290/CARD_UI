import React, { useMemo, useState, useEffect, useRef } from "react";
import Head from "next/head";
import Image from "next/image";
import { DatePicker } from "antd";
import TableInputText from "../components/TableInputText";
import { Row, Col, Nav, Tab, Modal, Button } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { useTable, usePagination } from "react-table";
import styles from '../styles/Mixins.module.scss';
import { getMakeEffectiveRequestBySro, makeEffectiveFinalDRApprove, UseGetReportsData, UseGetReportsPDF } from "../axios";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort, DateFormator } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import TableInputRadio from "../components/TableInputRadio";


const { RangePicker } = DatePicker;
function MVMakeEffectiveEnableDr() {
    let router = useRouter();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1 = (row) => { setShow1(true); setSelectedVllage(row) };
    const [show2, setShow2] = useState(false);
    const handleClose2 = () => setShow2(false);
    const [show3, setShow3] = useState(false);
    const handleClose3 = () => setShow3(false);
    const handleShow2 = (row) => { setShow2(true); setSelectedVllage(row) };
    const [drNum, setDRNum] = useState("");
    const [rejReason, setRejReason] = useState('');
    const [drDate, setDRDate] = useState('');
    const [mvRequestList, setMVRequestListPending] = useState([]);
    const [mvRequestListApproved, setMVRequestListApproved] = useState([]);
    const [mvRequestListReject, setMVRequestListReject] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [searchTermApproved, setSearchTermApproved] = useState("");
    const [searchTermReject, setSearchTermReject] = useState("");
    const [statusResult, setStatusResult] = useState("pending")
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", DR_CD: "", DR_NAME: "", LAND_TYPE: "", SEARCH_TYPE: "", EMPL_NAME: "" });
    
    const [searchType, setSearchType] = useState("SRO Name")
    const PDF = useRef();
    // const [searchType, setSearchType] = useState("Revision Type")
    const [LoginDetails, setLoginDetails] = useState<any>({})
    const [selectedVillage, setSelectedVllage] = useState<any>({})
    const tableColumnsPending = React.useMemo(() => [{
        Header: "1",
        columns: [
            { Header: "Revision Type", accessor: "REVISION_TYPE", },
            { Header: "SRO Name", accessor: "SR_NAME", },
            { Header: "Village Name", accessor: "VILLAGE_NAME", },
            { Header: "Nature of Request", accessor: "NATURE", },
            // { Header: "Requested Reason", accessor: "REQUEST_REASONS", },
            { Header: "Requested Date and Time", accessor: "REQUEST_DT", },
        ],
    },], []);
    const tableColumnsApproved = React.useMemo(() => [{
        Header: "1",
        columns: [
            { Header: "Revision Type", accessor: "REVISION_TYPE", },
            { Header: "SRO Name", accessor: "SR_NAME", },
            { Header: "Village Name", accessor: "VILLAGE_NAME", },
            { Header: "Nature of Request", accessor: "NATURE", },
            // { Header: "Requested Reason", accessor: "REQUEST_REASONS", },
            { Header: "Proceeding No", accessor: "PROCEEDING_NO", },
            { Header: "Proceeding Date", accessor: "PROCEEDING_DATE", },
        ],
    },], []);
    const tableColumnsRejected = React.useMemo(() => [{
        Header: "1",
        columns: [
            { Header: "Revision Type", accessor: "REVISION_TYPE", },
            { Header: "SRO Name", accessor: "SR_NAME", },
            { Header: "Village Name", accessor: "VILLAGE_NAME", },
            { Header: "Nature of Request", accessor: "NATURE", },
            // { Header: "Requested Reason", accessor: "REQUEST_REASONS", },
            { Header: "Rejected Reason", accessor: "REJECT_REASONS", },
            { Header: "Rejected Date and Time", accessor: "RESPONSE_DT", },
        ],
    },], []);
    const [LoginData, setLoginData] = useState<any>({})


    const [MarketValueDetails, setMarketValueDetails] = useState("ALL")


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login = Memory[0];
            setLoginDetails(login);
            if (login.role == "DR") {
                CallMVRequestList(login.DR_CD);
                setRegDocDetails({ ...RegDocDetails, DR_CD: login.DR_CD, DR_NAME: login.SR_NAME, EMPL_NAME: login.EMPL_NAME })
            }
        }
    }, [])

    const OnChange = (e) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        if (addName === "DRNumber") {
            setDRNum(addValue);
        } else if (addName === "DRDate") {
            setDRDate(addValue);
        } else if (addName === "REJECT_REASON") {
            setRejReason(addValue);
        } else if (addName === "ListType") {
            setMarketValueDetails(addValue);
        } else {
            setSearchType(addValue);
            setSearchTerm("");
            setSearchTermApproved("");
            setSearchTermReject("");
        }

    }


    const CallMVRequestList = async (DR_CD) => {
        try {
          let result = await CallingAxios(getMakeEffectiveRequestBySro(DR_CD));
          if (result.status) {
            let PendingList = result.data.filter(item => item.STATUS === "R");
            let ApprovedList = result.data.filter(item => item.STATUS === "A");
            let RejectedList = result.data.filter(item => item.STATUS === "C");
            setMVRequestListPending(Sort(PendingList, ""));
            setMVRequestListApproved(Sort(ApprovedList, ""));
            setMVRequestListReject(Sort(RejectedList, ""));
          }
        } catch (error) {
          console.error("Error in CallMVRequestList:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

const [getFormDeletedData, setGetFormDeletedData] = useState([])
const [getForm1DeletedData, setGetForm1DeletedData] = useState([])
const [getFormData, setGetFormData] = useState([])
const [getFormData1, setGetForm1Data] = useState([])
const [formNumber, setFormNumber] = useState();

const [pdfData,setPdfData] = useState({
    sr_code : '',
    vill_code : '',
    formNumber : '',
    sno_dno : ''
})
const handleForm = async (row, formNumber) => {
    try {
      let data = {};
      setGetForm1Data([]);
      setGetFormData([]);
      setGetFormDeletedData([]);
      setGetForm1DeletedData([]);
      setPdfData({
        ...pdfData,
        sr_code: row.SR_CODE,
        vill_code: row.VILL_CODE,
        formNumber : formNumber,
        sno_dno : row.SNO_DNO
      })
      data = {
        FORMNUMBER: formNumber,
        SRO_CODE: row.SR_CODE,
        VILLAGE_CODE: row.VILL_CODE,
        SNO_DNO : row.SNO_DNO
      };
      
      let result = await CallingAxios(UseGetReportsData(data));
      if (result.status) {
        if (formNumber === 3 || formNumber === 4) {
            setGetFormData(result.data.data);
            setGetFormDeletedData(result.data.deletedData);
        }
        if (formNumber === 1 || formNumber === 2) {
            setGetForm1Data(result.data.data);
            setGetForm1DeletedData(result.data.deletedData);
        }
        setShow3(true);
      }
    } catch (error) {
      console.error("Error in handleForm:", error);
      ShowAlert(false, error.message, "");
    }
  };


  const handleFormPdf = async () => {
    try {
      let data = {};
      data = {
        FORMNUMBER: pdfData.formNumber,
        SRO_CODE: pdfData.sr_code,
        VILLAGE_CODE: pdfData.vill_code,
        FILTER : MarketValueDetails,
        SNO_DNO : pdfData.sno_dno
      };
      let result = await CallingAxios(UseGetReportsPDF(data));
      if (result.status && result.data.pdf) {
        const binaryPdf = atob(result.data.pdf);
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
window.open(url);
      }
      else {
      ShowAlert(false, "No Data Found", '');
      }
    } catch (error) {
      console.error("Error in handleFormPdf:", error);
      ShowAlert(false, error.message, "");
    }
  };
  



    function Table({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

        return (
            <div className="tableWithPagination mvTable">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead className="hiddenHead">
                        {headerGroups.map((headerGroup, index) => (
                            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column, index) => (
                                    <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            {/* <th rowSpan={2} className="text-center">
                                Revision Type
                            </th> */}
                            <th rowSpan={2} className="text-center">
                                SRO Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Code
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            <th rowSpan={2} className="text-center">
                                Survey No. / Door No.
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Make Effective Date
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Requested Date & Time
                            </th>
                            <th className="extraFont text-center" style={{width : '40%'}}>
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {/* <td className="text-center">{row.original.REVISION_TYPE}</td> */}
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILL_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.EFFECTIVE_DT ? row.original.EFFECTIVE_DT : '-'}</td>  
                                    <td className="text-center">{DateFormator(row.original.REQUEST_DATE, "dd/mm/yyyy")}</td>
                                    <td className="text-center p-3">
                                        <button className="Acceptbtn" onClick={() => CallApproveEnableRequest(row.original)}>Accept</button>
                                        <button className="Rejectbtn" onClick={() => handleShow2(row.original)}>Reject</button>
                                        {/* <td className="text-center ms-5" ><Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" /> </td> */}
                                        <button style={{ paddingLeft: '20px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => handleForm(row.original, row.original.NATURE === "U" ? 1 : 3)}>
                        <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                        {row.original.NATURE === "U" ? <div>Form 1</div> : <div>Form 3</div>}
                        {/* <small>Document</small> */}
                      </button>

                      <button style={{ paddingLeft: '20px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => {handleForm(row.original, row.original.NATURE === "U" ? 2 : 4)}}>
                        <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                        {row.original.NATURE === "U" ? <div>Form 2</div> : <div>Form 4</div>}
                        {/* <small>Document</small> */}
                      </button>

                                    </td>

                                </tr>

                            );
                        })}

                    </tbody>
                </table>
                {(mvRequestList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems">
                            Items per page:{" "}
                            <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>
                                        {pageSize}
                                    </option>
                                ))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
                        </li>
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-prev.jpg" /></a>
                        </li>
                        <li className="paginationNext pageNav" onClick={() => nextPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-next.jpg" /></a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
    function TableApproved({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead className="hiddenHead">
                        {headerGroups.map((headerGroup, index) => (
                            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column, index) => (
                                    <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            {/* <th rowSpan={2} className="text-center">
                                Revision Type
                            </th> */}
                            <th rowSpan={2} className="text-center">
                                SRO Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Code
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            <th rowSpan={2} className="text-center">
                                Survey No. / Door No.
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Requested Date & Time
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Approved Date & Time
                            </th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {/* <td className="text-center">{row.original.REVISION_TYPE}</td> */}
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILL_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>  
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.REQUEST_DATE}</td>
                                    <td className="text-center">{DateFormator(row.original.APPROVE_DATE, "dd/mm/yyyy")}</td>
                                </tr>

                            );
                        })}
                    </tbody>
                </table>
                {(mvRequestListApproved.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems">
                            Items per page:{" "}
                            <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>
                                        {pageSize}
                                    </option>
                                ))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
                        </li>
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-prev.jpg" /></a>
                        </li>
                        <li className="paginationNext pageNav" onClick={() => nextPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-next.jpg" /></a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
    function TableRejected({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead className="hiddenHead">
                        {headerGroups.map((headerGroup, index) => (
                            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column, index) => (
                                    <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            {/* <th rowSpan={2} className="text-center">
                                Revision Type
                            </th> */}
                            <th rowSpan={2} className="text-center">
                                SRO Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Code
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            <th rowSpan={2} className="text-center">
                                Survey No. / Door No.
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Rejected Reason
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Requested Date & Time
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Rejected Date & Time
                            </th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {/* <td className="text-center">{row.original.REVISION_TYPE}</td> */}
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILL_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.REJECT_REASON}</td>
                                    <td className="text-center">{row.original.REQUEST_DATE}</td>
                                    <td className="text-center">{DateFormator(row.original.APPROVE_DATE, "dd/mm/yyyy")}</td>

                                </tr>

                            );
                        })}
                    </tbody>
                </table>
                {(mvRequestListReject.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems">
                            Items per page:{" "}
                            <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>
                                        {pageSize}
                                    </option>
                                ))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
                        </li>
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-prev.jpg" /></a>
                        </li>
                        <li className="paginationNext pageNav" onClick={() => nextPage()}>
                            <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-next.jpg" /></a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }

    const handleSearchInputChange = (e) => {
        if (statusResult === "pending") {
            setSearchTerm(e.target.value);
            setSearchTermApproved("");
            setSearchTermReject("");
        } else if (statusResult === "approved") {
            setSearchTerm("");
            setSearchTermApproved(e.target.value);
            setSearchTermReject("");
        } else {
            setSearchTerm("");
            setSearchTermApproved("");
            setSearchTermReject(e.target.value);
        }
    };
    const filterData = () => {
        const searchTypeFilter = searchType === "Revision Type" ? "REVISION_TYPE" : searchType === "SRO Name" ? "SR_NAME" : "VILLAGE_NAME";
        return mvRequestList.filter((item) => {
            return searchTypeFilter ? item[searchTypeFilter] ? String(item[searchTypeFilter]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[searchTypeFilter]).includes(searchTerm) : item[searchTypeFilter] === "" : true;
        });
    };
    const filterDataApproved = () => {
        const searchTypeFilter = searchType === "Revision Type" ? "REVISION_TYPE" : searchType === "SRO Name" ? "SR_NAME" : "VILLAGE_NAME";
        return mvRequestListApproved.filter((item) => {
            return searchTypeFilter ? item[searchTypeFilter] ? String(item[searchTypeFilter]).toLowerCase().includes(searchTermApproved.toLowerCase()) || String(item[searchTypeFilter]).includes(searchTermApproved) : item[searchTypeFilter] === "" : true;
        });
    };

    const filterDataReject = () => {
        const searchTypeFilter = searchType === "Revision Type" ? "REVISION_TYPE" : searchType === "SRO Name" ? "SR_NAME" : "VILLAGE_NAME";
        return mvRequestListReject.filter((item) => {
            return searchTypeFilter ? item[searchTypeFilter] ? String(item[searchTypeFilter]).toLowerCase().includes(searchTermReject.toLowerCase()) || String(item[searchTypeFilter]).includes(searchTermReject) : item[searchTypeFilter] === "" : true;
        });
    };

    const filteredData = filterData();
    const filteredDataApproved = filterDataApproved();
    const filteredDataReject = filterDataReject();

    
    const CallApproveEnableRequest = async (row) => {
        try {
          let data = {};
          if (window.confirm('Are you sure to Accept?')) {
            data = {
              SR_CODE: row.SR_CODE,
              VILLAGE_CODE: row.VILL_CODE,
              SNO_DNO: row.SNO_DNO,
              STATUS: "A",
              DR_CD: RegDocDetails.DR_CD,
              NATURE: row.NATURE
            };
      
            let result = await CallingAxios(makeEffectiveFinalDRApprove(data));
            if (result.status) {
              ShowAlert(true, "MakeEffective Request Approved Successfully", "");
              setShow1(false);
              CallMVRequestList(RegDocDetails.DR_CD);
            } else {
              ShowAlert(false, result.message, "");
            }
          }
        } catch (error) {
          console.error("Error in CallApproveEnableRequest:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    const CallRejectEnableRequest = async () => {
        try {
            if(!rejReason) {
                ShowAlert(false, "Please fill the reason", "");
            }
            else {
          let data = {
            SR_CODE: selectedVillage.SR_CODE,
            VILLAGE_CODE: selectedVillage.VILL_CODE,
            SNO_DNO: selectedVillage.SNO_DNO,
            STATUS: "C",
            DR_CD: RegDocDetails.DR_CD,
            REJECT_REASON: rejReason,
            NATURE: selectedVillage.NATURE
          };
      
          let result = await CallingAxios(makeEffectiveFinalDRApprove(data));
          if (result.status) {
            ShowAlert(true, "Rejected Successfully", "");
            setShow2(false);
            CallMVRequestList(RegDocDetails.DR_CD);
            setSearchTerm("");
            setSearchTermApproved("");
            setSearchTermReject("");
          } else {
            ShowAlert(false, result.message, "");
          }
        }
        } catch (error) {
          console.error("Error in CallRejectEnableRequest:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    // const handleExportToPDF = () => {
    //     // Initialize jsPDF
    //     const doc = new jsPDF();

    //     // Get the table element
    //     const table = document.querySelector('.tableData');

    //     // Convert table to PDF
    //     doc.text(20, 20, 'Table to PDF');
    //     doc.autoTable({ html: table });

    //     // Save the PDF
    //     doc.save('table.pdf');
    // };



    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
                <Head>
                    <title>Market Value Make Effective Enable</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper m-0">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Market Value Make Effective</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">

                            <Tab.Container defaultActiveKey="pending">
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Row>
                                            <Col xxl={4} xl={4} lg={12} md={12} sm={12}>
                                                <Nav variant="pills">
                                                    <Nav.Item className="pageTableTabs p-0  pb-1 mb-3">
                                                        <Nav.Link eventKey="pending"><button className="button mt-3" onClick={() => setStatusResult("pending")}>Pending</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="approved"><button className="button mt-3" onClick={() => setStatusResult("approved")}>Approved</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="rejected"><button className="button mt-3" onClick={() => setStatusResult("reject")}>Rejected</button></Nav.Link>
                                                    </Nav.Item>
                                                </Nav>
                                            </Col>
                                            <Col xxl={4} xl={4} lg={3} md={4} sm={12} className=" d-flex justify-content-lg-end pt-1">

                                            </Col>
                                            <Col xxl={4} xl={4} lg={3} md={4} sm={12} className=" d-flex justify-content-lg-end pt-1">

                                            </Col>


                                            <Col lg={4} md={6} sm={12} className="d-flex mt-2">
                                                <div className={styles.searchdropdown}>
                                                    <TableDropDown required={false} onChange={OnChange} options={[{ SEARCH_TYPE: "Revision Type" }, { SEARCH_TYPE: "SRO Name" }, { SEARCH_TYPE: "Village Name" }]} name={"SEARCH_TYPE"} value={searchType} keyName={"SEARCH_TYPE"} label={"Select Option"} errorMessage={""} keyValue={"SEARCH_TYPE"} removeRoundBoundary={true} />
                                                </div>
                                                <div className={styles.searchBar}>
                                                    <input type="text" className={styles.searchBarInput} placeholder="Search..." value={statusResult === "pending" ? searchTerm : statusResult === "approved" ? searchTermApproved : searchTermReject} onChange={handleSearchInputChange} />
                                                </div>
                                            </Col>

                                        </Row>
                                        <Tab.Content className="mt-4">
                                            <Tab.Pane eventKey="pending">
                                                <Table columns={tableColumnsPending} data={filteredData} />
                                                <Modal show={show1} onHide={handleClose1} className='documentModal modal-md '>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>DR Proceeding Details</Modal.Title>
                                                    </Modal.Header>
                                                    <div className='mx-3'>
                                                        <div className="documentsTable pageTableMain pageTableContainer mt-4">
                                                            <Row className="mb-3">
                                                                <Col><TableInputText type="text" name="DRNumber" value={drNum} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} />
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                <Col><TableInputText type="date" name="DRDate" value={drDate} label={"DR Proceeding Date"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} />
                                                                </Col>
                                                            </Row>
                                                            <Row className=" d-flex pageNextBtn mb-3">
                                                                <Col lg={3}></Col>
                                                                <Col lg={4} md={3} sm={12} >
                                                                    <button className='next' onClick={CallApproveEnableRequest}>Done</button>
                                                                </Col>
                                                                <Col lg={4}></Col>
                                                            </Row>
                                                        </div>
                                                    </div>
                                                </Modal>
                                                <Modal show={show2} onHide={handleClose2} className='documentModal modal-md '>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>Rejected</Modal.Title>
                                                    </Modal.Header>
                                                    <div className='mx-3 mt-4'>
                                                        <div className="documentsTable pageTableMain pageTableContainer">
                                                            <Row className="mb-3">
                                                                <Col><TableInputText type="text" name="REJECT_REASON" value={rejReason} label={"Rejected Reason"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} maxLength={90} />
                                                                </Col>
                                                            </Row>
                                                            <Row className=" d-flex pageNextBtn mb-3">
                                                                <Col lg={3}></Col>
                                                                <Col lg={4} md={3} sm={12} >
                                                                    <button className='next' onClick={CallRejectEnableRequest} >Done</button>
                                                                </Col>
                                                                <Col lg={4}></Col>
                                                            </Row>
                                                        </div>
                                                    </div>
                                                </Modal>
                                                <Modal show={show3} onHide={handleClose3} className='documentModal modal-xl '>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>Action</Modal.Title>
                                                    </Modal.Header>
                                                    <div className='mx-3 mt-4'>
                                                    <Row className="px-2 DocumentDetails mb-3">
                                    <Col lg={4} md={4} xs={12}>
                                        {/* <TableInputRadio defaultValue={MarketValueDetails} required={true} options={[{ label: "ALL", value: 'ALL' }, { label: "UPDATED GREATER VALUE",  value: 'GREATER' }, {label: "UPDATED LESSER VALUE", value: 'LESS'}, {label: "DELETED", value: 'delete'}, {label: "NOT UPDATED", value: 'NOTUPDATED'}]} name={"ListType"} onChange={OnChange} keyName={"label"} keyValue={"value"} /> */}
                                        <TableDropDown required={false} onChange={OnChange} options={[{ label: "ALL", value: 'ALL' }, { label: "UPDATED GREATER VALUE",  value: 'GREATER' }, {label: "UPDATED LESSER VALUE", value: 'LESS'}, {label: "DELETED", value: 'delete'}, {label: "NOT UPDATED", value: 'NOTUPDATED'}]} name={"ListType"} value={MarketValueDetails} keyName={"label"} label={"Select Option"} errorMessage={""} keyValue={"value"} removeRoundBoundary={true} />
                                        {/* <Button onClick={handleExportToPDF}>Export to PDF</Button> */}
                                    </Col>
                                    <Col lg={4} md={4} xs={12}>
                                    <Button onClick={handleFormPdf}>Export to PDF</Button>
                                    </Col>
                                    <Col lg={12} md={4} xs={12}>
                                            <div>Note: <span className="text-success">Green Color</span> - Updated Greater Value</div>
                                            <div className="ms-5"><span className="text-warning">Yellow Color</span> - Updated Lesser Value</div>
                                    </Col>
                                </Row>
                                                        { (getFormData.length > 0 || getFormDeletedData.length > 0) &&  <div className="documentsTable pageTableMain pageTableContainer" ref={PDF}>
                                                                <div className="text-center">Market Value Revision</div>
                                                                <div className="text-center">GOVERNMENT OF ANDHRA PRADESH SR-OFFICE-CODE: {getFormData.length > 0 && getFormData[0].SRO_CODE  }, VILLAGE CODE: {getFormData.length > 0 && getFormData[0].REV_VILL_CODE+' - '+getFormData[0].VILLNAME} </div>
                                                                <div className="mvTable">
                                                                <table className="tableData listData tableheadBg table text-center">
                                                                    <thead>
                                                                        <tr>
                                                                            <th>VILLAGE NAME</th>
                                                                            {pdfData.formNumber == '4' && <th>SURVEY NO.</th>}
                                                                            {pdfData.formNumber == '4' && <th>SUB SURVEY NO.</th>}
                                                                            <th>LOCAL BODY NAME</th>
                                                                            <th>GRADE OF LOCAL BODY</th>
                                                                            <th>CLASSIFICATION</th>
                                                                            <th>VALUE OF ACRE</th>
                                                                            <th>NEW VALUE PER ACRE</th>
                                                                            <th>UNITS</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        { 
                                                                            MarketValueDetails === 'delete' ? 
                                                                            getFormDeletedData.map((item, index) => (
                                                                                <tr key={index}>
                                                                                    <td>{item.VILLNAME}</td>
                                                                                    {pdfData.formNumber == '4' && <td>{item.SURVEY_NO}</td>}
                                                                                    {pdfData.formNumber == '4' && <td>{item.SUB_SURVEY_NO}</td>}
                                                                                    <td>{item.LOCAL_BODY_NAME}</td>
                                                                                    <td>{item.GRADE_OF_LOCAL_BODY}</td>
                                                                                    <td>{item.CLAS}</td>
                                                                                    <td>{item.UNIT_RATE}</td>
                                                                                    <td>{item.REV_RATE}</td>
                                                                                    <td>{item.UNITS=='A' ? 'Acres': ''}</td>
                                                                                </tr>
                                                                                ))
                                                                            : getFormData.map((item, index) => (
                                                                                MarketValueDetails === 'ALL' ? 
                                                                                <tr key={index}>
                                                                                    <td>{item.VILLNAME}</td>
                                                                                    {pdfData.formNumber == '4' && <td>{item.SURVEY_NO}</td>}
                                                                                    {pdfData.formNumber == '4' && <td>{item.SUB_SURVEY_NO}</td>}
                                                                                    <td>{item.LOCAL_BODY_NAME}</td>
                                                                                    <td>{item.GRADE_OF_LOCAL_BODY}</td>
                                                                                    <td>{item.CLAS}</td>
                                                                                    <td>{item.UNIT_RATE}</td>
                                                                                    <td style={{color: item.REV_RATE > item.UNIT_RATE ? 'green' : item.REV_RATE < item.UNIT_RATE ? 'orange' : 'black'}}>{item.REV_RATE}</td>
                                                                                    <td>{item.UNITS=='A' ? 'Acres': ''}</td>
                                                                                </tr> :
                                                                                (MarketValueDetails === 'GREATER' && item.REV_RATE > item.UNIT_RATE) ?
                                                                                <tr key={index}>
                                                                                    <td>{item.VILLNAME}</td>
                                                                                    {pdfData.formNumber == '4' && <td>{item.SURVEY_NO}</td>}
                                                                                    {pdfData.formNumber == '4' && <td>{item.SUB_SURVEY_NO}</td>}
                                                                                    <td>{item.LOCAL_BODY_NAME}</td>
                                                                                    <td>{item.GRADE_OF_LOCAL_BODY}</td>
                                                                                    <td>{item.CLAS}</td>
                                                                                    <td>{item.UNIT_RATE}</td>
                                                                                    <td>{item.REV_RATE}</td>
                                                                                    <td>{item.UNITS=='A' ? 'Acres': ''}</td>
                                                                                </tr> :
                                                                                (MarketValueDetails === 'LESS' && item.REV_RATE < item.UNIT_RATE) ?
                                                                                <tr key={index}>
                                                                                    <td>{item.VILLNAME}</td>
                                                                                    {pdfData.formNumber == '4' && <td>{item.SURVEY_NO}</td>}
                                                                                    {pdfData.formNumber == '4' && <td>{item.SUB_SURVEY_NO}</td>}
                                                                                    <td>{item.LOCAL_BODY_NAME}</td>
                                                                                    <td>{item.GRADE_OF_LOCAL_BODY}</td>
                                                                                    <td>{item.CLAS}</td>
                                                                                    <td>{item.UNIT_RATE}</td>
                                                                                    <td>{item.REV_RATE}</td>
                                                                                    <td>{item.UNITS=='A' ? 'Acres': ''}</td>
                                                                                </tr> :
                                                                                (MarketValueDetails === 'NOTUPDATED' && item.REV_RATE === item.UNIT_RATE) &&
                                                                                <tr key={index}>
                                                                                    <td>{item.VILLNAME}</td>
                                                                                    {pdfData.formNumber == '4' && <td>{item.SURVEY_NO}</td>}
                                                                                    {pdfData.formNumber == '4' && <td>{item.SUB_SURVEY_NO}</td>}
                                                                                    <td>{item.LOCAL_BODY_NAME}</td>
                                                                                    <td>{item.GRADE_OF_LOCAL_BODY}</td>
                                                                                    <td>{item.CLAS}</td>
                                                                                    <td>{item.UNIT_RATE}</td>
                                                                                    <td>{item.REV_RATE}</td>
                                                                                    <td>{item.UNITS=='A' ? 'Acres': ''}</td>
                                                                                </tr>
                                                                            ))
                                                                        }
                                                                    </tbody>
                                                                </table>
                                                                </div>
                                                               {/* <button className="Acceptbtn" onClick={() => CallApproveEnableRequest(row.original)}>Accept</button> */}
                                                               {/* <button className="Rejectbtn" onClick={() => handleShow2(row.original)}>Reject</button> */}
                                                        </div>}
                                                        { (getFormData1.length > 0 || getForm1DeletedData.length > 0) && <div className="documentsTable pageTableMain pageTableContainer" ref={PDF}>
                                                                <div className="text-center">Market Value Revision</div>
                                                                <div className="text-center">GOVERNMENT OF ANDHRA PRADESH SR-OFFICE-CODE: {getFormData1.length > 0 && getFormData1[0].SRO_CODE  }, VILLAGE CODE: {getFormData1.length > 0 && (`${getFormData1[0].HAB_NAME}-${getFormData1[0].HABITATION}`)} </div>
                                                                <div className="mvTable">
                                                                <table className="tableData listData tableheadBg table text-center">
                                            <thead>
                                                    <tr>
                                                        <th>WARD NO</th>
                                                        <th>BLOCK NO</th>
                                                        {pdfData.formNumber == '1' && <th>LOCALITY/ STREET/ ROAD</th>}
                                                        <th>DOOR NO</th>
                                                        <th>BI WARD NO</th>
                                                        <th>BI BLOCK NO</th>
                                                        {pdfData.formNumber == '2' && <th>BI NUMBER</th>}
                                                        {pdfData.formNumber == '1' && <th>LSR NUMBER</th>}
                                                        {pdfData.formNumber == '1' && <th>CLASSIFICATION</th>}
                                                        <th>HOUSE NUMBER</th>
                                                        <th>UNIT RATE</th>
                                                        <th>GROUND FLOOR</th>
                                                        <th>FIRST FLOOR</th>
                                                        <th>OTHER FLOOR</th>
                                                        <th>UNIT RATE NEW</th>
                                                        <th>GROUND FLOOR NEW</th>
                                                        <th>FIRST FLOOR NEW</th>
                                                        <th>OTHER FLOOR NEW</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {
                                                        MarketValueDetails === 'delete' ?
                                                            getForm1DeletedData.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td>{item.WARD_NO}</td>
                                                                    <td>{item.BLOCK_NO}</td>
                                                                    {pdfData.formNumber == '1' && <td>{item.LOCALITY_STREET}</td>}
                                                                    <td>{item.FR_DOOR_NO}</td>
                                                                    <td>{item.BI_WARD}</td>
                                                                    <td>{item.BI_BLOCK}</td>
                                                                    {pdfData.formNumber == '2' && <td>{item.LSR_NO}</td>}
                                                                    {pdfData.formNumber == '1' && <td>{item.LSR_NO}</td>}
                                                                    {pdfData.formNumber == '1' && <td>{item.CLASS_DESC}</td>}
                                                                    <td>{item.TO_DOOR_NO}</td>
                                                                    <td>{item.UNIT_RATE_RES}</td>
                                                                    <td>{item.UNIT_RATE_COM}</td>
                                                                    <td>{item.COMP_FLOOR1}</td>
                                                                    <td>{item.COMP_FLOOR_OTH}</td>
                                                                    <td>{item.REV_UNIT_RATE_RES}</td>
                                                                    <td>{item.REV_UNIT_RATE_COM}</td>
                                                                    <td>{item.REV_COMP_FLOOR1}</td>
                                                                    <td>{item.REV_COMP_FLOOR_OTH}</td>
                                                                </tr>
                                                            ))
                                                            : getFormData1.map((item, index) => (
                                                                MarketValueDetails === 'ALL' ?
                                                                    <tr key={index}>
                                                                        <td>{item.WARD_NO}</td>
                                                                        <td>{item.BLOCK_NO}</td>
                                                                        {pdfData.formNumber == '1' && <td>{item.LOCALITY_STREET}</td>}
                                                                        <td>{item.FR_DOOR_NO}</td>
                                                                        <td>{item.BI_WARD}</td>
                                                                    <td>{item.BI_BLOCK}</td>
                                                                        {pdfData.formNumber == '2' && <td>{item.LSR_NO}</td>}
                                                                        {pdfData.formNumber == '1' && <td>{item.LSR_NO}</td>}
                                                                        {pdfData.formNumber == '1' && <td>{item.CLASS_DESC}</td>}
                                                                        <td>{item.TO_DOOR_NO}</td>
                                                                        <td>{item.UNIT_RATE_RES}</td>
                                                                        <td>{item.UNIT_RATE_COM}</td>
                                                                        <td>{item.COMP_FLOOR1}</td>
                                                                        <td>{item.COMP_FLOOR_OTH}</td>
                                                                        <td>{item.REV_UNIT_RATE_RES}</td>
                                                                        <td>{item.REV_UNIT_RATE_COM}</td>
                                                                        <td>{item.REV_COMP_FLOOR1}</td>
                                                                        <td>{item.REV_COMP_FLOOR_OTH}</td>
                                                                    </tr> :
                                                                                (MarketValueDetails === 'GREATER' && item.REV_UNIT_RATE_RES > item.UNIT_RATE_RES || item.REV_UNIT_RATE_COM > item.UNIT_RATE_COM || item.REV_COMP_FLOOR1 > item.COMP_FLOOR1  || item.REV_COMP_FLOOR_OTH > item.COMP_FLOOR_OTH) ?
                                                                        <tr key={index}>
                                                                            <td>{item.WARD_NO}</td>
                                                                            <td>{item.BLOCK_NO}</td>
                                                                            {pdfData.formNumber == '1' && <td>{item.LOCALITY_STREET}</td>}
                                                                            <td>{item.FR_DOOR_NO}</td>
                                                                            <td>{item.BI_WARD}</td>
                                                                    <td>{item.BI_BLOCK}</td>
                                                                            {pdfData.formNumber == '2' && <td>{item.LSR_NO}</td>}
                                                                            {pdfData.formNumber == '1' && <td>{item.LSR_NO}</td>}
                                                                            {pdfData.formNumber == '1' && <td>{item.CLASS_DESC}</td>}
                                                                            <td>{item.TO_DOOR_NO}</td>
                                                                            <td>{item.UNIT_RATE_RES}</td>
                                                                            <td>{item.UNIT_RATE_COM}</td>
                                                                            <td>{item.COMP_FLOOR1}</td>
                                                                            <td>{item.COMP_FLOOR_OTH}</td>
                                                                            <td>{item.REV_UNIT_RATE_RES}</td>
                                                                            <td>{item.REV_UNIT_RATE_COM}</td>
                                                                            <td>{item.REV_COMP_FLOOR1}</td>
                                                                            <td>{item.REV_COMP_FLOOR_OTH}</td>
                                                                        </tr> :
                                                                                (MarketValueDetails === 'LESS' && item.REV_UNIT_RATE_RES < item.UNIT_RATE_RES || item.REV_UNIT_RATE_COM < item.UNIT_RATE_COM || item.REV_COMP_FLOOR1 < item.COMP_FLOOR1  || item.REV_COMP_FLOOR_OTH < item.COMP_FLOOR_OTH) ?
                                                                            <tr key={index}>
                                                                                <td>{item.WARD_NO}</td>
                                                                                <td>{item.BLOCK_NO}</td>
                                                                                {pdfData.formNumber == '1' && <td>{item.LOCALITY_STREET}</td>}
                                                                                <td>{item.FR_DOOR_NO}</td>
                                                                                <td>{item.BI_WARD}</td>
                                                                    <td>{item.BI_BLOCK}</td>
                                                                                {pdfData.formNumber == '2' && <td>{item.LSR_NO}</td>}
                                                                                {pdfData.formNumber == '1' && <td>{item.LSR_NO}</td>}
                                                                                {pdfData.formNumber == '1' && <td>{item.CLASS_DESC}</td>}
                                                                                <td>{item.TO_DOOR_NO}</td>
                                                                                <td>{item.UNIT_RATE_RES}</td>
                                                                                <td>{item.UNIT_RATE_COM}</td>
                                                                                <td>{item.COMP_FLOOR1}</td>
                                                                                <td>{item.COMP_FLOOR_OTH}</td>
                                                                                <td>{item.REV_UNIT_RATE_RES}</td>
                                                                                <td>{item.REV_UNIT_RATE_COM}</td>
                                                                                <td>{item.REV_COMP_FLOOR1}</td>
                                                                                <td>{item.REV_COMP_FLOOR_OTH}</td>
                                                                            </tr> :
                                                                                (MarketValueDetails === 'NOTUPDATED' && item.REV_UNIT_RATE_RES == item.UNIT_RATE_RES && item.REV_UNIT_RATE_COM == item.UNIT_RATE_COM && item.REV_COMP_FLOOR1 == item.COMP_FLOOR1  && item.REV_COMP_FLOOR_OTH == item.COMP_FLOOR_OTH) &&
                                                                            <tr key={index}>
                                                                                <td>{item.WARD_NO}</td>
                                                                                <td>{item.BLOCK_NO}</td>
                                                                                {pdfData.formNumber == '1' && <td>{item.LOCALITY_STREET}</td>}
                                                                                <td>{item.FR_DOOR_NO}</td>
                                                                                <td>{item.BI_WARD}</td>
                                                                                <td>{item.BI_BLOCK}</td>
                                                                                {pdfData.formNumber == '2' && <td>{item.LSR_NO}</td>}
                                                                                {pdfData.formNumber == '1' && <td>{item.LSR_NO}</td>}
                                                                                {pdfData.formNumber == '1' && <td>{item.CLASS_DESC}</td>}
                                                                                <td>{item.TO_DOOR_NO}</td>
                                                                                <td>{item.UNIT_RATE_RES}</td>
                                                                                <td>{item.UNIT_RATE_COM}</td>
                                                                                <td>{item.COMP_FLOOR1}</td>
                                                                                <td>{item.COMP_FLOOR_OTH}</td>
                                                                                <td>{item.REV_UNIT_RATE_RES}</td>
                                                                                <td>{item.REV_UNIT_RATE_COM}</td>
                                                                                <td>{item.REV_COMP_FLOOR1}</td>
                                                                                <td>{item.REV_COMP_FLOOR_OTH}</td>
                                                                            </tr>
                                                            ))
                                                    }
                                                </tbody>
                                            </table>
                                                                </div>
                                                               {/* <button className="Acceptbtn" onClick={() => CallApproveEnableRequest(row.original)}>Accept</button> */}
                                                               {/* <button className="Rejectbtn" onClick={() => handleShow2(row.original)}>Reject</button> */}
                                                        </div>}
                                                    </div>
                                                </Modal>

                                            </Tab.Pane></Tab.Content>
                                        <Tab.Content>
                                            <Tab.Pane eventKey="approved">

                                                <TableApproved columns={tableColumnsApproved} data={filteredDataApproved} />
                                            </Tab.Pane>
                                        </Tab.Content>
                                        <Tab.Content>
                                            <Tab.Pane eventKey="rejected">
                                                <TableRejected columns={tableColumnsRejected} data={filteredDataReject} />

                                            </Tab.Pane>
                                        </Tab.Content>
                                    </div>
                                </div>
                            </Tab.Container>
                        </div>
                    </div >
                </div >
            </div >
        </>
    );
}
export default MVMakeEffectiveEnableDr;


