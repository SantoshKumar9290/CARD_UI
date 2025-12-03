import React, { useMemo, useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import { DatePicker } from "antd";
import TableInputText from "../components/TableInputText";
import { Row, Col, Nav, Tab, Modal, Button } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { useTable, usePagination } from "react-table";
import styles from '../styles/Mixins.module.scss';
import TableSelectDate from '../components/TableSelectDate';
import TableInputRadio from "../components/TableInputRadio";
import { UseGetMVRequestList, approveMarketValueEnableRequestData, UseGetSROListbyDR } from "../axios";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort, DateFormator } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import moment from 'moment';


const { RangePicker } = DatePicker;
function MVRevisionEnable() {
    let router = useRouter();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1 = (row) => { setShow1(true); setSelectedVllage(row) };
    const [show2, setShow2] = useState(false);
    const handleClose2 = () => setShow2(false);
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
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", DR_CD: "", DR_NAME: "", LAND_TYPE: "", SEARCH_TYPE: "", EMPL_NAME: "", EMPL_ID: "" });
    const [searchType, setSearchType] = useState("Revision Type")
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


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login = Memory[0];
            setLoginDetails(login);
            if (login.role == "DR") {
                CallGetSRList(login.DR_CD);
                // CallMVRequestList(login.DR_CD);
                setRegDocDetails({ ...RegDocDetails, DR_CD: login.DR_CD, DR_NAME: login.SR_NAME, EMPL_NAME: login.EMPL_NAME, EMPL_ID: login.EMPL_ID })
            }
        }
    }, [])

    const [selectedSRCode, setSelectedSRCode] = useState('');
    const [SROList, setSROList] = useState([]);
    const [MarketValueDetails, setMarketValueDetails] = useState("GENERAL")
    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(result.data)
        }
    }

    useEffect(() => {
        if(selectedSRCode && MarketValueDetails) {
            CallMVRequestList(selectedSRCode);
        }
    },[selectedSRCode, MarketValueDetails])

    const [specialRows, setSpecialRows] = useState([]);
    const handleShow3 = (selectedRows) => {
        if(selectedRows.length > 0) {
            setShow1(true);
            setSpecialRows(selectedRows);
        }
        else {
            ShowAlert(false,'Please select the checkbox',"")
        }
    }

    const handleShow4 = (selectedRows) => {
        if(selectedRows.length > 0) {
            setShow2(true);
            setSpecialRows(selectedRows)
        }
        else {
            ShowAlert(false,'Please select the checkbox',"")
        }
    }

    // const Onchange = (event) => {
    //     setActiveTab(0)
    //     let addName = event.target.name;
    //     let addValue = event.target.value;
    //     let TempDetails = { ...getsrorescandetails }
    //     setgetsrorescandetails({ ...TempDetails, [addName]: addValue });
    //     settabledisplay(false)
    // }

    const OnChange = (e) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        if(addName === 'SR_NAME') {
            setSelectedSRCode(addValue);
            CallMVRequestList(addValue)
        }
        if(addName === 'ListType') {
            setMarketValueDetails(addValue);
        }
        if (addName === "DRNumber") {
            setDRNum(addValue);
        } else if (addName === "DRDate") {
            setDRDate(addValue);
        } else if (addName === "REJECT_REASON") {
            setRejReason(addValue);
            
        } else {
            setSearchType(addValue);
            setSearchTerm("");
            setSearchTermApproved("");
            setSearchTermReject("");
        }
    }

    function DateFormator(dateString, format) {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert hours to 12-hour format
    
        const formattedDate = format
            .replace("dd", day < 10 ? `0${day}` : day)
            .replace("mm", month < 10 ? `0${month}` : month)
            .replace("yyyy", year)
            .replace("hh", formattedHours < 10 ? `0${formattedHours}` : formattedHours)
            .replace("mi", minutes < 10 ? `0${minutes}` : minutes)
            .replace("AM", ampm)
            .replace("PM", ampm);
    
        return formattedDate;
    }

    const CallMVRequestList = async (SR_CODE) => {
        try {
          let result = await CallingAxios(UseGetMVRequestList(SR_CODE));
          if (result.status) {
            let PendingList = result.data.filter(item => item.STATUS === "R" && item.REVISION_TYPE === MarketValueDetails);
            let ApprovedList = result.data.filter(item => item.STATUS === "A" && item.REVISION_TYPE === MarketValueDetails);
            let RejectedList = result.data.filter(item => item.STATUS === "C" && item.REVISION_TYPE === MarketValueDetails);
            setMVRequestListPending(Sort(PendingList, ""));
            setMVRequestListApproved(Sort(ApprovedList, ""));
            setMVRequestListReject(Sort(RejectedList, ""));
          }
        } catch (error) {
          console.error("Error in CallMVRequestList:", error);
          ShowAlert(false, error.message, "");
        }
      };

    function Table({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

        const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);


    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedRows([]); 
        } else {
            const allRowIds = data.map(row => row); 
            setSelectedRows(allRowIds);
        }
        setSelectAll(!selectAll);
    };


    const handleSelectRow = (row) => {
        if (selectedRows.includes(row)) {
            setSelectedRows(selectedRows.filter(selected => selected !== row)); 
        } else {
            setSelectedRows([...selectedRows, row]); 
        }
    };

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
                            {MarketValueDetails === 'GENERAL' && <th className="text-center">
                                <input
                                type="checkbox"
                                className="form-check-input m-1"
                                onChange={handleSelectAll}
                                checked={selectAll}
                            />
                            <span className="px-2">All</span>
                            </th>}
                            <th rowSpan={2} className="text-center">
                                Revision Type
                            </th>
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
                                Survey No. / Door No. 
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            {/* <th rowSpan={2} className="text-center">
                                Requested Reason
                            </th> */}
                            <th rowSpan={2} className="extraFont text-center">
                                Requested Date &Time
                            </th>
                            {MarketValueDetails === 'SPECIAL' && <th className="extraFont text-center">
                                Action
                            </th>}
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            const isSelected = selectedRows.includes(row.original);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {MarketValueDetails === 'GENERAL' && <td className="text-center">
                                    <input
                                        type="checkbox"
                                        className="form-check-input m-1"
                                        checked={isSelected}
                                        onChange={() => handleSelectRow(row.original)}
                                        disabled={true}
                                    />
                                </td>}
                                    <td className="text-center">{row.original.REVISION_TYPE}</td>
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILLAGE_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>
                                    <td className="text-center">{DateFormator(row.original.REQUEST_DT, "dd/mm/yyyy hh:mi AM")}</td>
                                    {MarketValueDetails === 'SPECIAL' && <td className="text-center d-flex p-3 ">
                                        <button className="Acceptbtn" onClick={() => handleShow1(row.original)}>Accept</button>
                                        <button className="Rejectbtn" onClick={() => handleShow2(row.original)}>Reject</button>
                                    </td>}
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
                {MarketValueDetails === 'GENERAL' && <div className="pageNextBtn">
                <button className="next me-3" onClick={() => handleShow3(selectedRows)}>Accept</button>
                <button className="next" onClick={() => handleShow4(selectedRows)}>Reject</button>
                </div>}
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
                            <th rowSpan={2} className="text-center">
                                Revision Type
                            </th>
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
                                Survey NO / Door No
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            {/* <th rowSpan={2} className="text-center">
                                Requested Reason
                            </th> */}
                             <th rowSpan={2} className="extraFont text-center">
                                Requested Date & Time
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Approved Date & Time
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Proceeding No.
                            </th>
                            <th rowSpan={2} className="extraFont text-center">
                                Proceeding Date
                            </th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    <td className="text-center">{row.original.REVISION_TYPE}</td>
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILLAGE_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>
                                    <td className="text-center">{DateFormator(row.original.REQUEST_DT, "dd/mm/yyyy hh:mi AM")}</td>
                                    <td className="text-center">{DateFormator(row.original.RESPONSE_DT, "dd/mm/yyyy hh:mi AM")}</td>
                                    <td className="text-center">{row.original.PROCEEDING_NO}</td>
                                    <td className="text-center">{DateFormator(row.original.PROCEEDING_DATE, "dd/mm/yyyy")}</td>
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
                            <th rowSpan={2} className="text-center">
                                Revision Type
                            </th>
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
                                Survey NO / Door No
                            </th>
                            <th rowSpan={2} className="text-center">
                                Nature of Request
                            </th>
                            {/* <th rowSpan={2} className="text-center">
                                Requested Reason
                            </th> */}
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
                                    <td className="text-center">{row.original.REVISION_TYPE}</td>
                                    <td className="text-center">{row.original.SR_NAME}</td>
                                    <td className="text-center">{row.original.VILLAGE_CODE}</td>
                                    <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                    <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-'}</td>
                                    <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td>
                                    <td className="text-center">{row.original.REJECT_REASONS}</td>
                                    <td className="text-center">{DateFormator(row.original.REQUEST_DT, "dd/mm/yyyy hh:mi AM")}</td>
                                    <td className="text-center">{DateFormator(row.original.RESPONSE_DT, "dd/mm/yyyy hh:mi AM")}</td>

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

    const CallApproveEnableRequest = async () => {
        try {
            if(!drDate || !drNum ) {
                ShowAlert(false, "Please fill the details", "");
            }
            else {
          let data = {};
          let result;
          if(MarketValueDetails === 'GENERAL') {
            for(let i = 0; i < specialRows.length; i++){
                data = {
                    SR_CODE: specialRows[i].SR_CODE,
                    VILLAGE_CODE: specialRows[i].VILLAGE_CODE,
                    REJECT_REASONS: "",
                    STATUS: "A",
                    RESPONSE_BY: RegDocDetails.EMPL_ID + RegDocDetails.DR_CD,
                    REVISION_TYPE: specialRows[i].REVISION_TYPE,
                    NATURE: specialRows[i].NATURE,
                    PROCEEDING_NO: drNum,
                    PROCEEDING_DATE: DateFormator(drDate, "dd-mm-yyyy"),
                    SNO_DNO: specialRows[i].SNO_DNO,
                    // REQUEST_DATE: moment(DateFormator(selectedVillage.REQUEST_DT, "dd-mm-yyyy"), 'DD-MM-YYYY').format('DD-MMM-YY').toUpperCase()
                };
                result = await CallingAxios(approveMarketValueEnableRequestData(data));
            }
          }
          else {
            data = {
                SR_CODE: selectedVillage.SR_CODE,
                VILLAGE_CODE: selectedVillage.VILLAGE_CODE,
                REJECT_REASONS: "",
                STATUS: "A",
                RESPONSE_BY: RegDocDetails.EMPL_ID + RegDocDetails.DR_CD,
                REVISION_TYPE: selectedVillage.REVISION_TYPE,
                NATURE: selectedVillage.NATURE,
                PROCEEDING_NO: drNum,
                PROCEEDING_DATE: DateFormator(drDate, "dd-mm-yyyy"),
                SNO_DNO: selectedVillage.SNO_DNO,
                // REQUEST_DATE: moment(DateFormator(selectedVillage.REQUEST_DT, "dd-mm-yyyy"), 'DD-MM-YYYY').format('DD-MMM-YY').toUpperCase()
            };
            result = await CallingAxios(approveMarketValueEnableRequestData(data));
          }
          if (result.status) {
            ShowAlert(true, "Enable Request Approved Successful", "");
            setShow1(false);
            CallMVRequestList(selectedSRCode);
            setDRNum("");
            setDRDate("");
          } else {
            ShowAlert(false, result.message, "");
          }
        }
        } catch (error) {
          console.error("Error in CallApproveEnableRequest:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    // const CallRejectEnableRequest = async () => {
    //     let data = {};
    //     data = {
    //         SR_CODE: selectedVillage.SR_CODE,
    //         VILLAGE_CODE: selectedVillage.VILLAGE_CODE,
    //         REJECT_REASONS: rejReason,
    //         STATUS: "C",
    //         RESPONSE_BY: RegDocDetails.EMPL_NAME + RegDocDetails.DR_CD,
    //         REVISION_TYPE: selectedVillage.REVISION_TYPE,
    //         NATURE: selectedVillage.NATURE,
    //         PROCEEDING_NO: "",
    //         PROCEEDING_DATE: "",
    //         SNO_DNO: selectedVillage.SNO_DNO,
    //         REQUEST_DATE : moment(DateFormator(selectedVillage.REQUEST_DT, "dd-mm-yyyy"), 'DD-MM-YYYY').format('DD-MMM-YY').toUpperCase()
    //     }

    //     let result = await CallingAxios(approveMarketValueEnableRequestData(data));
    //     if (result.status) {
    //         ShowAlert(true, "Rejected Sucessful", "");
    //         setShow2(false);
    //         CallMVRequestList(RegDocDetails.DR_CD);
    //         setSearchTerm("");
    //         setSearchTermApproved("");
    //         setSearchTermReject("");
    //         setRejReason("")
    //     }
    //     else {
    //         ShowAlert(false, result.message, "");
    //     }
    // }
    const CallRejectEnableRequest = async () => {
        try {
        if(!rejReason) {
            ShowAlert(false, "Please fill the reason", "");
        }
        else {
            let result;
            if(MarketValueDetails === 'GENERAL') {
                for(let i = 0; i < specialRows.length; i++){
                    let data = {
                        SR_CODE: specialRows[i].SR_CODE,
                        VILLAGE_CODE: specialRows[i].VILLAGE_CODE,
                        REJECT_REASONS: rejReason,
                        STATUS: "C",
                        RESPONSE_BY: RegDocDetails.EMPL_ID + RegDocDetails.DR_CD,
                        REVISION_TYPE: specialRows[i].REVISION_TYPE,
                        NATURE: specialRows[i].NATURE,
                        PROCEEDING_NO: "",
                        PROCEEDING_DATE: "",
                        SNO_DNO: specialRows[i].SNO_DNO,
                        // REQUEST_DATE: moment(DateFormator(selectedVillage.REQUEST_DT, "dd-mm-yyyy"), 'DD-MM-YYYY').format('DD-MMM-YY').toUpperCase()
                      };
                      result = await CallingAxios(approveMarketValueEnableRequestData(data));
                }
              }
            else {
            let data = {
                SR_CODE: selectedVillage.SR_CODE,
                VILLAGE_CODE: selectedVillage.VILLAGE_CODE,
                REJECT_REASONS: rejReason,
                STATUS: "C",
                RESPONSE_BY: RegDocDetails.EMPL_ID + RegDocDetails.DR_CD,
                REVISION_TYPE: selectedVillage.REVISION_TYPE,
                NATURE: selectedVillage.NATURE,
                PROCEEDING_NO: "",
                PROCEEDING_DATE: "",
                SNO_DNO: selectedVillage.SNO_DNO,
                // REQUEST_DATE: moment(DateFormator(selectedVillage.REQUEST_DT, "dd-mm-yyyy"), 'DD-MM-YYYY').format('DD-MMM-YY').toUpperCase()
            };
            result = await CallingAxios(approveMarketValueEnableRequestData(data));
          }
          if (result.status) {
            ShowAlert(true, "Rejected Successfully", "");
            setShow2(false);
            CallMVRequestList(selectedSRCode);
            setSearchTerm("");
            setSearchTermApproved("");
            setSearchTermReject("");
            setRejReason("");
          } else {
            ShowAlert(false, result.message, "");
          }
        }
        } catch (error) {
          console.error("Error in CallRejectEnableRequest:", error);
          ShowAlert(false, error.message, "");
        }
      };
      


    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
                <Head>
                    <title>Market Value Revision Enable</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper m-0">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Market Value Revision Enable</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">

                            <Tab.Container defaultActiveKey="pending">
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Row>
                                            <Col lg={2} md={3} sm={12} className=" mb-1">
                                                <TableDropDown required={true} onChange={OnChange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"SR Name"} errorMessage={""} keyValue={"SR_CD"} value={selectedSRCode} />
                                            </Col>
                                            <Col lg={5} md={4} xs={12}>
                                                <TableInputRadio defaultValue={MarketValueDetails} required={true} options={[{ label: "GENERAL" }, { label: "SPECIAL" }]} name={"ListType"} onChange={OnChange} keyName={"label"} keyValue={"label"} />
                                            </Col>
                                        </Row>
                                        {selectedSRCode && <div>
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
                                                                <Col><TableInputText type="text" name="DRNumber" value={drNum} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false}  autoComplete={false} maxLength={100}/>
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                {/* <Col><TableInputText type="date" name="DRDate" value={drDate} label={"DR Proceeding Date"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} max={(moment(moment().toDate())).format("YYYY-MM-DD")} /> */}
                                                                <Col><TableSelectDate name="DRDate" label={"DR Proceeding Date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={drDate}  disabled={false} onChange={OnChange} placeholder={''} required={true}/>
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
                                                                <Col><TableInputText type="text" name="REJECT_REASON" value={rejReason} label={"Rejected Reason"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} maxLength={90}  />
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
                                        </div>}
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
export default MVRevisionEnable;
