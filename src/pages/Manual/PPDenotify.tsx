import React, { memo, useEffect, useMemo, useState, } from "react";
import Head from "next/head";
import Image from 'next/image';
import { Row, Col, Button, } from "react-bootstrap";
import TableDropDown from "../../components/TableDropDown";
import TableInputRadio from "../../components/TableInputRadio";
import { CallingAxios, CheckStorageData, ClearInputPopup, DateFormator, ShowAlert, ShowInputPopup, Sort,Sort2,SortP } from "../../GenericFunctions";
import { UseGetDenotify, UseGetSROListbyDR, UseGetVillagebySRO, UseSaveDENOTIFY, PPDenotifypendingesignlist } from "../../axios";
import { useAppSelector } from "../../redux/hooks";
import moment from "moment";
import { stringify } from "querystring";
import { useTable, usePagination } from "react-table";
import styles from '../../styles/Mixins.module.scss';


function PPDenotify() {
    const [DenotifyDetails, setDenotifyDetails] = useState({ location: "", SR_CODE: "", SR_NAME: "", VILLAGE_CODE: "", VILLNAME: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const [LoginData, setLoginData] = useState<any>({});
    const [SROList, setSROList] = useState([]);
    const [VillageList, setVillageList] = useState([]);
    const [DenotifyRuralList, setDenotifyRuralList] = useState([]);
    const [DenotifyUbanList, setDenotifyUbanList] = useState([]);
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const [selectedOption, setSelectedOption] = useState("SURVEY_NO");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption1, setSelectedOption1] = useState("DOOR_NO");
    const [searchTerm1, setSearchTerm1] = useState("");

    let ConfirmPopup = useAppSelector((state) => state.common.ConfirmPopupMemory);
    const [showesign, setShowesign] = useState(true);
    const [srodetails, setSrodetails] = useState([]);
    const [showremarks, setShowremarks] = useState(false);
    const [LoginDetails, setLoginDetails] = useState({
      SR_NAME: "",
      EMPL_NAME: "",
      EMPL_Data: "",
      SR_CODE: "",
    });


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login = Memory[0];
            setLoginData(login);
            if (login.role == "DR") {
                CallGetSRList(login.DR_CD)
            }
        }
    }, []);

    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "RuralDenotify") {
            let result: any = InputPopupMemory.result;
            CallSaveDENOTIFY(result, InputPopupMemory.passData, "rural")
            // ClearInputPopup();
        }
        else if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "UrbanDenotify") {
            let result: any = InputPopupMemory.result;
            CallSaveDENOTIFY(result, InputPopupMemory.passData, "urban")
            // ClearInputPopup();
        }
    }, [InputPopupMemory])

    

    const igrsEsign = true;
    const [esignUrl, setEsignUrl] = useState("");
    const [xmlValue, setXMLValue] = useState('');
    const [FieldName, setFieldName] = useState("esignRequest");
    const [reportID, setReportID] = useState('');
    const [type, setType] = useState('');

    
    useEffect(() => {
        if (esignUrl && esignUrl.length > 0 && esignUrl != 'undefined' && esignUrl != undefined) {
          // Create a form dynamically
          dynamicformsubmit()
        }
    
      }, [esignUrl])
    
      async function dynamicformsubmit() {
        var form = document.createElement("form");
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
        await sleep(100)
        s.click()
      }
      
      function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }
      useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
          ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
          setLoginDetails(Memory[0]);
        }
      }, []);


    // useEffect(() => {
    //     if (xmlValue) {
    //         if (igrsEsign) {
    //             let ID: any = document.getElementById('igrs_input');
    //             ID.click();
    //         } else {
    //             let ID = document.getElementById('xmlInput');
    //             ID.click();
    //         }
    //     }
    // }, [xmlValue])


    useEffect(() => {
        if (sessionStorage.getItem('rrn')) {
            fetchData()
        }
    }, []);

    const columns = React.useMemo(
        () => [{
            Header: "1",
            columns: [
                { Header: "Survey No.", accessor: "SURVEY_NO", },
                { Header: "Sub Survey No.", accessor: "SUB_SURVEY_NO", },
                { Header: "Plot No.", accessor: "PLOT_NO", },
                { Header: "Extent", accessor: "EXTENT", },
                { Header: "Unit", accessor: "UNIT", },
                { Header: "Prohibited Name", accessor: "PROBDESC", },
                { Header: "Prohibited Code", accessor: "PROHIB_CD", },
                {
                    Header: "Prohibited Type",
                    accessor: row => row.PP_TYPE === "P" ? "Permanent" : "Temporary",
                },
                {
                    Header: "Holder Name", accessor: "H_NAME",
                    Cell: ({ value }) => (
                        <div style={{ whiteSpace: "normal", wordWrap: "break-word" }}>
                            {value}
                        </div>
                    ),
                },
                { Header: "Notify Number", accessor: "NOTI_GAZ_NO", },
                { Header: "Notify Date", accessor: "NOTI_GAZ_DT", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                { Header: "Reference", accessor: "OTH_REF", },
            ],
        },], []);

        const [pageindex, setPageindex] = useState(0)
        const [pagesize, setPagesize] = useState(5)

    const Table = ({ columns, data }) => {
        const { getTableProps, getTableBodyProps, prepareRow, page, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: pageindex != 0 ? pageindex : 0, pageSize: pagesize != 5 ? pagesize : 5}, }, usePagination);
        setPageindex(pageIndex);
        setPagesize(pageSize);
        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead>
                        <tr>
                            <th rowSpan={2} className="text-center" >Survey No.</th>
                            <th rowSpan={2} className="text-center">Sub Survey No.</th>
                            <th rowSpan={2} className="text-center">Plot No.</th>
                            <th rowSpan={2} className="text-center">Extent</th>
                            <th rowSpan={2} className="text-center">Unit</th>
                            <th rowSpan={2} className="text-center">Prohibited Name</th>
                            <th rowSpan={2} className="text-center">Prohibited Code</th>
                            <th rowSpan={2} className=" text-center">Prohibited Type</th>
                            <th rowSpan={2} className=" text-center">Holder Name</th>
                            <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                            <th rowSpan={2} className="text-center">Reference</th>
                            <th rowSpan={2} className="extraFont text-center">Denotify Gazette</th>
                        </tr>
                        <tr>
                            <th className="text-center rounded-0">Number</th>
                            <th className="text-center">Date</th>
                        </tr>
                    </thead>
                    {/* <tbody {...getTableBodyProps()}> {page.map((row, i) => {
                        prepareRow(row);
                        return (
                            <tr key={i} {...row.getRowProps()}> {row.cells.map((cell, index) => { return (<td key={index} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>); })}
                                <td className="text-center"><input type='checkbox' onChange={() => handleCheckboxChange(pageIndex, i)} checked={selectedCheckboxes[pageIndex + 1]?.[i] || false} /></td>
                            </tr>);
                    })}
                    </tbody> */}
                    <tbody {...getTableBodyProps()}>
    {page.map((row, i) => {
        prepareRow(row);
        const  rowId = `${row.original.ROWID}`; // Use a unique identifier from your data
        return (
            <tr key={rowId} {...row.getRowProps()}>
                {row.cells.map((cell, index) => {
                    return (
                        <td key={index} className="text-center" {...cell.getCellProps()}>
                            {cell.render("Cell")}
                        </td>
                    );
                })}
                <td className="text-center">
                    <input
                        type="checkbox"
                        onChange={() => handleCheckboxChange(rowId)}
                        checked={!!selectedCheckboxes[rowId]} // Check if this row's id is in selectedCheckboxes
                    />
                </td>
            </tr>
        );
    })}
</tbody>
                </table>
                {DenotifyRuralList.length == 0 ?
                    <table className='noDataText'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems"> Items per page:{" "}
                            <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>{pageSize}</option>))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link"> Page {pageIndex + 1} of {pageOptions.length}{" "} </a>
                        </li>
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li className="paginationNext pageNav" onClick={() => nextPage()}>
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="text-end mb-4">
                    <button className='digital-sign-btn-enable' onClick={CallDenotifyRural}>eSign & Denotify</button>
                </div>
            </div>
        );
    }

    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
    const handleSearchInputChange = (e) => { setSearchTerm(e.target.value); };

    const filterData = () => {
        return DenotifyRuralList.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };
    const filteredData = filterData();



    const columnsUrban = React.useMemo(
        () => [{
            Header: "1",
            columns: [
                { Header: "Ward", accessor: "WARD_NO", },
                { Header: "Bi Ward", accessor: "BI_WARD_NO", },
                { Header: "Block", accessor: "BLOCK_NO", },
                { Header: "Bi Block", accessor: "BI_BLOCK_NO", },
                { Header: "Door No.", accessor: 
                    (row: { DOOR_NO: string; }) => {
                        if (!row.DOOR_NO) return ""; // empty/null case handle
                        const parts = row.DOOR_NO.split("-");
                        if (parts.length === 2) { // Only one hyphen -> return value after first hyphen
                            return parts[1];
                        } else if (parts.length >= 3) { // More than one hyphen -> return value after second hyphen
                            return parts.slice(2).join("-");
                        }
                        return row.DOOR_NO; // If no hyphen
                    }  
                },
                { Header: "Apartment Name", accessor: "APT_NAME", },
                { Header: "Flat No.", accessor: "FLAT_NO", },
                { Header: "Plot No.", accessor: "PLOT_NO", },
                { Header: "Revenue Survey No.", accessor: "REV_SURVEY_NO", },
                { Header: "Revenue Sub No.", accessor: "REV_SUB_SURVEY_NO", },
                { Header: "Extent", accessor: "EXTENT", },
                { Header: "Unit", accessor: "UNIT", },
                {
                    Header: "House No.",
                    accessor: row => `${row.DOOR_NO}`,
                },
                { Header: "Name", accessor: "PROBDESC", },
                { Header: "Code", accessor: "PROHIB_CD", },
                { Header: "Number", accessor: "NOTI_GAZ_NO", },
                { Header: "Date", accessor: "NOTI_GAZ_DT", Cell: ({ value }) => moment(value).format('DD-MM-YYYY') },
                {
                    Header: "Prohibited",
                    accessor: row => row.PP_TYPE === "P" ? "Permanent" : "Temporary",
                },

                {
                    Header: "Reference",
                    accessor: "OTH_REF",
                    Cell: ({ value }) => (
                        <div style={{ whiteSpace: "normal", wordWrap: "break-word" }}>
                            {value}
                        </div>
                    ),
                }],
        },], []);

        const [pageindexU, setPageindexU] = useState(0)
        const [pagesizeU, setPagesizeU] = useState(5)

    const TableUrban = ({ columnsUrban, data }) => {
        const { getTableProps, getTableBodyProps, prepareRow, page, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns: columnsUrban, data, initialState: { pageIndex: pageindexU != 0 ? pageindexU : 0, pageSize: pagesizeU != 5 ? pagesizeU : 5 }, }, usePagination);
        setPageindexU(pageIndex);
        setPagesizeU(pageSize);
        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead>
                        <tr>
                            <th rowSpan={2} className="text-center" >Ward</th>
                            <th rowSpan={2} className="text-center">Bi Ward</th>
                            <th rowSpan={2} className="text-center">Block</th>
                            <th rowSpan={2} className="text-center">Bi Block</th>
                            <th rowSpan={2} className="text-center">Door No.</th>
                            <th rowSpan={2} className="text-center">Apartment Name</th>
                            <th rowSpan={2} className="text-center">Flat No.</th>
                            <th rowSpan={2} className="text-center">Plot No.</th>
                            <th rowSpan={2} className="text-center">Revenue Survey No.</th>
                            <th rowSpan={2} className="text-center">Revenue Sub No.</th>
                            <th rowSpan={2} className="text-center">Extent</th>
                            <th rowSpan={2} className="text-center">Unit</th>
                            <th rowSpan={2} className=" text-center">House No.</th>
                            <th colSpan={2} className=" text-center">Prohibited Under</th>
                            <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                            <th rowSpan={2} className="text-center">Prohibited Type</th>
                            <th rowSpan={2} className="text-center">Reference</th>
                            <th rowSpan={2} className="extraFont text-center">Denotify Gazette</th>
                        </tr>
                        <tr>
                            <th className="text-center rounded-0">Name</th>
                            <th className="text-center rounded-0">Code</th>
                            <th className="text-center rounded-0">Number</th>
                            <th className="text-center">Date</th>

                        </tr>
                    </thead>
                    {/* <tbody {...getTableBodyProps()}> {page.map((row, i) => {
                        prepareRow(row);
                        return (
                            <tr key={i} {...row.getRowProps()}> {row.cells.map((cell, index) => { return (<td key={index} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>); })}
                                <td className="text-center"><input type='checkbox' onChange={() => handleUrbCheckboxChange(pageIndex, i)} checked={selectedCheckboxesUrb[pageIndex + 1]?.[i] || false} /></td>
                            </tr>);
                    })}
                    </tbody> */}

<tbody {...getTableBodyProps()}>
    {page.map((row, i) => {
        prepareRow(row);
        const  rowId = `${row.original.ROWID}`; // Use a unique identifier from your data
        return (
            <tr key={rowId} {...row.getRowProps()}>
                {row.cells.map((cell, index) => {
                    return (
                        <td key={index} className="text-center" {...cell.getCellProps()}>
                            {cell.render("Cell")}
                        </td>
                    );
                })}
                <td className="text-center">
                    <input
                        type="checkbox"
                        onChange={() => handleUrbCheckboxChange(rowId)}
                        checked={!!selectedCheckboxesUrb[rowId]} 
                    />
                </td>
            </tr>
        );
    })}
</tbody>
                </table>
                {DenotifyUbanList.length == 0 ?
                    <table className='noDataText'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems"> Items per page:{" "}
                            <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>{pageSize}</option>))}
                            </select>
                        </li>
                        <li className="pagesList">
                            <a className="page-link"> Page {pageIndex + 1} of {pageOptions.length}{" "} </a>
                        </li>
                        <li className="paginationPrev pageNav" onClick={() => previousPage()}>
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li className="paginationNext pageNav" onClick={() => nextPage()}>
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="text-end mb-4">
                    <button className='digital-sign-btn-enable' onClick={CallDenotifyUrban}>Denotify</button>
                </div>
            </div>
        );
    }

    const handleDropdownChangeUrban = (e) => { setSelectedOption1(e.target.value); };
    const handleSearchInputChangeUrban = (e) => { setSearchTerm1(e.target.value); };

    const filterDataUrban = () => {
        return DenotifyUbanList.filter((item) => {
            return selectedOption1 ? item[selectedOption1] ? String(item[selectedOption1]).toLowerCase().includes(searchTerm1.toLowerCase()) : true : true;
        });
    };
    const filteredDataUrban = filterDataUrban();
    const fetchData = async () => {
        const data = {
            selecteddata: JSON.parse(sessionStorage.getItem("DenotifyData")),
            esignstatus: sessionStorage.getItem('rrn') || '',
            reportID: sessionStorage.getItem('ReportID') || '',
            type: sessionStorage.getItem('type') || '',
        };

        console.log(data, 'datalog');

        try {
            setTimeout(async () => {
            // const res = await   CallGetSRList(data.selecteddata.DR_CD);
            const response = await CallingAxios(PPDenotifypendingesignlist(data),"Fetching Report please wait..");
            if (response && response.status && response.data) {
                const binaryPdf = atob(response.data); // Use response.data directly since the base64 PDF is here.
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
                // Show success alert
                ShowAlert(true, "eSigned And Denotified Successfully", "");
                // Open the PDF in a new tab
                window.open(url);
                // Clear session storage on success
                sessionStorage.removeItem('DenotifyData');
                sessionStorage.removeItem('ReportID');
                sessionStorage.removeItem('type');
                sessionStorage.removeItem('rrn');
            } else {
                ShowAlert(false, "eSign Failed", "");

                // Handle additional logic based on the type
                // if (data.type === 'rural') {
                //   CallVillageList('Rural', data.selecteddata[0].SR_CODE);
                //   setRuralList(data.selecteddata);
                //   setNotifyDetails({ ...NotifyDetails, location: "Rural"});
                // } else {
                //     console.log(data.selecteddata[0].SR_NAME,'poiuytre' )
                //     setNotifyDetails({ ...NotifyDetails, location: "Urban",SR_NAME:data.selecteddata[0].SR_NAME,SR_CODE:data.selecteddata[0].SR_CODE,EMPL_ID:data.selecteddata[0].EMPL_ID});
                //   CallVillageList('Urban', data.selecteddata[0].SR_CODE);
                //   console.log(data.selecteddata, '12345');
                //   setUrbanList(data.selecteddata);
                //   console.log(SROList,'list');
                // console.log(NotifyDetails,'1234567');
                // sessionStorage.removeItem('DenotifyData');
                // sessionStorage.removeItem('ReportID');
                // sessionStorage.removeItem('type');
                // sessionStorage.removeItem('rrn');
                // }
            }
        },3000); // Delay of 3 second before the API call
        } catch (error) {
            console.error('Error fetching data:', error);
            ShowAlert(false, "An error occurred", "");
        }
    };

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(Sort(result.data, "SR_NAME"))
        }
        else {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
    }

    const CallGetDenotify = async (VILLAGE_CODE, type) => {
        let data = {
            srCode: DenotifyDetails.SR_CODE,
            villageCode: VILLAGE_CODE
        }
        let result = await CallingAxios(UseGetDenotify(data, type));
        if (result.status) {

            if (type == "rural") {

                setDenotifyRuralList(Sort2(result.data, "SURVEY_NO", true));
            }
            else {
                setDenotifyUbanList(Sort2(result.data, "WARD_NO", true));
            }
        }
        else {
            setDenotifyRuralList([]);
            setDenotifyUbanList([]);

        }
    }


    const CallSaveDENOTIFY = async (popupResult, Document, type) => {
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let currentDate = `${day}-${month}-${year}`;
        console.log(Document, popupResult, type);
        if (!popupResult.DENOTIFY_NUM || !popupResult.DENOTIFY_DATE) {
            ShowAlert(false, "Please fill the details", "");
            return false;
        }
        const denotifyDateStr = popupResult.DENOTIFY_DATE; // "DD-MM-YYYY"
        const denotifyDateParts = denotifyDateStr.split("-");
        
        // Convert to a Date object using YYYY-MM-DD format
        const denotifyDate = new Date(denotifyDateParts[2], denotifyDateParts[1] - 1, denotifyDateParts[0]); 
        
        // Log the denotifyDate for debugging
        console.log("Denotify Date:", denotifyDateStr);
        
        // Find the latest date from the NOTI_GAZ_DT field in the Document array
        let latestNotiGazDate = null;
        
        for (let i = 0; i < Document.length; i++) {
            const notiGazDate = moment(Document[i].NOTI_GAZ_DT); // Using moment to parse
            console.log(`Document[${i}].NOTI_GAZ_DT (raw):`, Document[i].NOTI_GAZ_DT);
            console.log(`Parsed Notify Gazette Date for Document[${i}]:`, notiGazDate.format('DD-MM-YYYY'));
        
            // Update latestNotiGazDate if necessary
            if (!latestNotiGazDate || notiGazDate.isAfter(latestNotiGazDate)) {
                latestNotiGazDate = notiGazDate;
            }
        }
        
        // Log the final latest Notify Gazette Date for debugging
        console.log("Latest Notify Gazette Date:", latestNotiGazDate ? latestNotiGazDate.format('DD-MM-YYYY') : "No dates found");
        
        // Compare the denotifyDate with the latestNotiGazDate
        if (latestNotiGazDate && moment(denotifyDateStr).isBefore(latestNotiGazDate)) {
            ShowAlert(false, `Denotify Date should be greater than or equal to the latest Notify Gazette date (${latestNotiGazDate.format('DD-MM-YYYY')}).`, "");
            return false;
        }
        

        
        // If no issues, return true
        // return true;
        
        let arrayData = [];
        let singleData;
        for (let i = 0; i < Document.length; i++) {
            if (type == "rural") {
                singleData = {
                    ROWID: Document[i].ROWID,
                    SR_CODE: Number(Document[i].SRO_CODE),
                    VILLAGE_CODE: Document[i].VILLAGE_CODE,
                    SURVEY_NO: Number(Document[i].SURVEY_NO),
                    SUB_SURVEY_NO: Document[i].SUB_SURVEY_NO,
                    PLOT_NO: Document[i].PLOT_NO,
                    EXTENT: Number(Document[i].EXTENT),
                    UNIT: Document[i].UNIT,
                    PROHIB_CD: Number(Document[i].PROHIB_CD),
                    NOTI_GAZ_NO: Document[i].NOTI_GAZ_NO,
                    NOTI_GAZ_DT: moment(Document[i].NOTI_GAZ_DT).format('DD-MM-YYYY'),
                    OTH_REF: Document[i].OTH_REF,
                    H_NAME: Document[i].H_NAME, //Document[i].H_NAME,
                    DENOTIFY_DATE: DateFormator(popupResult.DENOTIFY_DATE, "dd-mm-yyyy"),
                    DENOTIFY_NUM: popupResult.DENOTIFY_NUM,
                    ENTRY_DATE: null,
                    DEL_DATE: currentDate,
                    SHIFTING_DATE: Document[i].SHIFTING_DATE,
                    DENOTIFY_IP: null,
                    USER_NAME: LoginData.EMPL_NAME,
                    PROBDESC :Document[i].PROBDESC,
                    PP_TYPE :Document[i].PP_TYPE,

                }
            }
            else {
                singleData = {
                    //urban API body
                    ROWID: Document[i].ROWID,
                    SR_CODE: Number(Document[i].SRO_CODE),
                    VILLAGE_CODE: Document[i].VILLAGE_CODE,
                    WARD_NO: Number(Document[i].WARD_NO),
                    BI_WARD_NO: Document[i].BI_WARD_NO ? Document[i].BI_WARD_NO : "",
                    BLOCK_NO: Number(Document[i].BLOCK_NO),
                    BI_BLOCK_NO: Document[i].BI_BLOCK_NO ? Document[i].BI_BLOCK_NO : "",
                    DOOR_NO: Document[i].DOOR_NO,
                    SURVEY_NO: Number(Document[i].SURVEY_NO),
                    SUB_SURVEY_NO: Document[i].SUB_SURVEY_NO,
                    PLOT_NO: Document[i].PLOT_NO,
                    APT_NAME: Document[i].APT_NAME,
                    FLAT_NO: Document[i].FLAT_NO,
                    EXTENT: Number(Document[i].EXTENT),
                    UNIT: Document[i].UNIT,
                    PROHIB_CD: Number(Document[i].PROHIB_CD),
                    NOTI_GAZ_NO: Document[i].NOTI_GAZ_NO,
                    NOTI_GAZ_DT:moment(Document[i].NOTI_GAZ_DT).format('DD-MM-YYYY'),
                    OTH_REF: Document[i].OTH_REF,
                    DENOTIFY_DATE: DateFormator(popupResult.DENOTIFY_DATE, "dd-mm-yyyy"), //Document[i].DENOTIFY_DATE,
                    DENOTIFY_NUM: popupResult.DENOTIFY_NUM,
                    H_NAME: Document[i].H_NAME,
                    ENTRY_DATE: null,
                    DEL_DATE: moment().format("DD-MM-YYYY"),
                    SHIFTING_DATE: Document[i].SHIFTING_DATE,
                    REV_SURVEY_NO: Document[i].REV_SURVEY_NO,
                    REV_SUB_SURVEY_NO: Document[i].REV_SUB_SURVEY_NO,
                    LOCAL_BODY_CODE: Document[i].LOCAL_BODY_CODE,
                    LOCAL_BODY_NAME: Document[i].LOCAL_BODY_NAME,
                    HAB_CODE: Document[i].HAB_CODE,
                    TOWN_SURVEY_NO: Document[i].TOWN_SURVEY_NO,
                    T_WARD_NO: Document[i].T_WARD_NO,
                    T_BLOCK_NO: null,
                    DENOTIFY_IP: null,
                    USER_NAME: LoginData.EMPL_NAME,
                    PROBDESC :Document[i].PROBDESC,
                    PP_TYPE :Document[i].PP_TYPE,

                }
            }
            arrayData.push(singleData);
        }
        let data = {
            rowidArray: arrayData,
            DENOTIFY_NUM: popupResult.DENOTIFY_NUM,
            DENOTIFY_DATE: DateFormator(popupResult.DENOTIFY_DATE, "dd-mm-yyyy"),
            EMPL_ID: LoginData.EMPL_ID,
            DR_CD: LoginData.SR_CODE,
            SR_NAME: DenotifyDetails.SR_NAME,
            VILLAGE_CODE: DenotifyDetails.VILLAGE_CODE
        };
        // if (type == "rural") {
        //     data = {
        //         ROWID: Document.ROWID,
        //         SR_CODE: Number(Document.SRO_CODE),
        //         VILLAGE_CODE: Document.VILLAGE_CODE,
        //         SURVEY_NO: Number(Document.SURVEY_NO),
        //         SUB_SURVEY_NO: Document.SUB_SURVEY_NO,
        //         PLOT_NO: null,
        //         EXTENT: null,
        //         UNIT: "Y",
        //         PROHIB_CD: Number(Document.PROHIB_CD),
        //         NOTI_GAZ_NO: null,
        //         NOTI_GAZ_DT: null,
        //         OTH_REF: Document.OTH_REF,
        //         H_NAME: null, //Document.H_NAME,
        //         DENOTIFY_DATE: DateFormator(popupResult.DENOTIFY_DATE, "dd-mm-yyyy"),
        //         DENOTIFY_NUM: popupResult.DENOTIFY_NUM,
        //         ENTRY_DATE: null,
        //         DEL_DATE: currentDate,
        //         SHIFTING_DATE: null,
        //         DENOTIFY_IP: null,
        //         USER_NAME: LoginData.EMPL_NAME
        //     }
        // }
        // else {
        //     data = {
        //         //urban API body
        //         ROWID: Document.ROWID,
        //         SR_CODE: Number(Document.SRO_CODE),
        //         VILLAGE_CODE: Document.VILLAGE_CODE,
        //         WARD_NO: Number(Document.WARD_NO),
        //         BLOCK_NO: Number(Document.BLOCK_NO),
        //         DOOR_NO: Document.DOOR_NO,
        //         SURVEY_NO: Number(Document.SURVEY_NO),
        //         SUB_SURVEY_NO: Document.SUB_SURVEY_NO,
        //         PLOT_NO: null,
        //         EXTENT: Number(Document.EXTENT),
        //         UNIT: Document.UNIT,
        //         PROHIB_CD: Number(Document.PROHIB_CD),
        //         NOTI_GAZ_NO: Document.NOTI_GAZ_NO,
        //         NOTI_GAZ_DT: DateFormator(Document.NOTI_GAZ_DT, "dd-mm-yyyy"),
        //         OTH_REF: Document.OTH_REF,
        //         DENOTIFY_DATE: DateFormator(popupResult.DENOTIFY_DATE, "dd-mm-yyyy"), //Document.DENOTIFY_DATE,
        //         DENOTIFY_NUM: popupResult.DENOTIFY_NUM,
        //         H_NAME: null,
        //         ENTRY_DATE: null,
        //         DEL_DATE: moment().format("DD-MM-YYYY"),
        //         SHIFTING_DATE: null,
        //         REV_SURVEY_NO: Document.REV_SURVEY_NO,
        //         REV_SUB_SURVEY_NO: Document.REV_SUB_SURVEY_NO,
        //         LOCAL_BODY_CODE: null,
        //         LOCAL_BODY_NAME: null,
        //         HAB_CODE: null,
        //         TOWN_SURVEY_NO: null,
        //         T_WARD_NO: null,
        //         T_BLOCK_NO: null,
        //         DENOTIFY_IP: null,
        //         USER_NAME: LoginData.EMPL_NAME
        //     }
        // }
        let result = await CallingAxios(UseSaveDENOTIFY(data, type));
        if (result.status) {
            let esigndata;
            let ReportID;
            // let type;
            ReportID = result.response.ReportID;
            // type = type
            console.log(ReportID, '6');

            esigndata = result.response.Result;
            sessionStorage.setItem("rrn", esigndata.rrn);
            sessionStorage.setItem("ReportID", ReportID);
            sessionStorage.setItem("DenotifyData", JSON.stringify(data));
            sessionStorage.setItem("type", type);
            // sessionStorage.setItem("type",type)
            setEsignUrl(result?.response?.data?.esignPostUrl);
            setXMLValue(result?.response?.data?.eSignRequest);
            setFieldName(result?.response?.data?.fieldName);
            setReportID(result?.response?.ReportID);
            setType(result?.response?.type);
            console.log(setReportID, 'hg');

        }
        // if (result.status) {
        //     sessionStorage.setItem(JSON.stringify(data),'denotify');
        //     ClearInputPopup();
        //     ShowAlert(true, "Denotify Request Sucessful", "");
        //     // setDenotifyRuralList([]);
        //     // setDenotifyUbanList([]);
        //     CallGetDenotify(DenotifyDetails.VILLAGE_CODE, DenotifyDetails.location == "Urban" ? "urban" : "rural");
        // }
        else {
            ShowAlert(false, result.message, "");
        }
    }


    const currentTableDataRural = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return DenotifyRuralList.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, DenotifyRuralList]);

    const totalPagesRural = Math.ceil(DenotifyRuralList.length / PageSize);

    const currentTableDataUrban = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return DenotifyUbanList.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, DenotifyUbanList]);

    const totalPagesUrban = Math.ceil(DenotifyUbanList.length / PageSize);


    const OnChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...DenotifyDetails };
        if (addName == "SR_NAME") {
            let Selected = SROList.find(x => x.SR_NAME == addValue);
            TempDetails = { ...TempDetails, SR_CODE: Selected.SR_CD, location: "", VILLNAME: "", VILLAGE_CODE: "" }
            setDenotifyRuralList([]);
            setDenotifyUbanList([]);
        }
        else if (addName == "VILLAGE_CODE") {
            let Selected = VillageList.find(x => x.VILLAGE_CODE == addValue);
            TempDetails = {
                ...TempDetails,
                VILLNAME: Selected.VILLNAME, // Set original VILLNAME
                VILLAGE_CODE: Selected.VILLAGE_CODE // Set VILLAGE_CODE
              };    
            CallGetDenotify(Selected.VILLAGE_CODE, DenotifyDetails.location == "Urban" ? "urban" : "rural");
            // CallGetDenotifyUrban(Selected.VILLAGE_CODE,DenotifyDetails.location == "Rural" ? "rural" : "urban");
        }
        else if (addName == "location") {
            TempDetails = { ...TempDetails, VILLNAME: "", VILLAGE_CODE: "" }
            if (addValue == "Rural") {

                setDenotifyUbanList([])
            }
            else {
                setDenotifyRuralList([])
            }
            if (DenotifyDetails.SR_CODE) {
                CallVillageList(addValue, DenotifyDetails.SR_CODE);
            }
            else {
                ShowAlert(false, "Please Select SRO Office First", "");
                addValue = "";
            }
        }
        setDenotifyDetails({ ...TempDetails, [addName]: addValue })

    }

    const CallVillageList = async (location, SR_CD) => {
        let data = {
            sroCode: SR_CD,
            type: location == "Rural" ? "R" : "U"
        }
        let result = await CallingAxios(UseGetVillagebySRO(data));
        if (result.status) {
            setVillageList(SortP(result.data, 'VILLAGE_CODE',"VILLNAME"));
        }
    };

    // const CallDenotifyRural = (item: any) => {
    //     let inputs = [
    //         { name: "DENOTIFY_NUM", type: "text", label: "Number", required: true, allowNeg: true, allowFSlash: true, dot: true, maxLength: 50 },
    //         { name: "DENOTIFY_DATE", type: "date", label: "Select Date", required: false, max: moment().format("YYYY-MM-DD") },
    //     ];
    //     ShowInputPopup("Denotify for Rural", inputs, "RuralDenotify", item);
    // }
    // const CallDenotifyRural = async () => {
    //     let selectedData = [];
    //     console.log(selectedCheckboxes);
    //     Object.keys(selectedCheckboxes).forEach(page => {
    //         const pageIndex = parseInt(page);
    //         const startIndex = (pageIndex - 1) * PageSize;
    //         selectedCheckboxes[page].forEach((isSelected, index) => {
    //             if (isSelected && DenotifyRuralList[startIndex + index]) {
    //                 selectedData.push(DenotifyRuralList[startIndex + index])
    //             }
    //         })
    //     })
    const CallDenotifyRural = async () => {
        let selectedData = [];
        console.log(selectedCheckboxes);
    
        // Iterate through the keys of selectedCheckboxes
        Object.keys(selectedCheckboxes).forEach(rowId => {
            // Check if the checkbox for this row is selected
            if (selectedCheckboxes[rowId]) {
                // Find the row in DenotifyRuralList with the matching rowId
                const rowData = DenotifyRuralList.find(row => {
                    const currentRowId = `${row.ROWID}`;
                    return currentRowId === rowId;
                });
    
                // If rowData is found, push it to the selectedData array
                if (rowData) {
                    selectedData.push(rowData);
                }
            }
        });
        console.log(selectedData, '123456');
        let inputs = [
            { name: "DENOTIFY_NUM", type: "text", label: "Number", required: true, allowNeg: true, allowFSlash: true, dot: true, maxLength: 50 },
            { name: "DENOTIFY_DATE", type: "date", label: "Select Date", required: false, max: moment().format("YYYY-MM-DD") },
        ];
        ShowInputPopup("Denotify for Rural", inputs, "RuralDenotify", selectedData);
    }
    // const CallDenotifyUrban = (item: any) => {
    //     let inputs = [
    //         { name: "DENOTIFY_NUM", type: "text", label: "Number", required: true, allowNeg: true, allowFSlash: true, dot: true, maxLength: 50 },
    //         { name: "DENOTIFY_DATE", type: "date", label: "Select Date", required: false, max: moment().format("YYYY-MM-DD") },

    //     ];
    // ShowInputPopup("Denotify for Urban", inputs, "UrbanDenotify", item);
    // }

    // const CallDenotifyUrban = () => {
    //     let selectedData = [];
    //     Object.keys(selectedCheckboxesUrb).forEach(page => {
    //         const pageIndex = parseInt(page);
    //         const startIndex = (pageIndex - 1) * PageSize;
    //         selectedCheckboxesUrb[page].forEach((isSelected, index) => {
    //             if (isSelected && DenotifyUbanList[startIndex + index]) {
    //                 selectedData.push(DenotifyUbanList[startIndex + index])
    //             }
    //         })
    //     })
    const CallDenotifyUrban = async () => {
        let selectedData = [];
        console.log(selectedCheckboxesUrb);
    
        // Iterate through the keys of selectedCheckboxesUrb
        Object.keys(selectedCheckboxesUrb).forEach(rowId => {
            // Check if the checkbox for this rowId is selected
            if (selectedCheckboxesUrb[rowId]) {
                // Find the row in DenotifyUbanList with the matching rowId
                const rowData = DenotifyUbanList.find(row => {
                    const currentRowId = `${row.ROWID}`;
                    return currentRowId === rowId;
                });
    
                // If rowData is found, push it to the selectedData array
                if (rowData) {
                    selectedData.push(rowData);
                }
            }
        });
        console.log(selectedData, '123456');
        let inputs = [
            { name: "DENOTIFY_NUM", type: "text", label: "Number", required: true, allowNeg: true, allowFSlash: true, dot: true, maxLength: 50 },
            { name: "DENOTIFY_DATE", type: "date", label: "Select Date", required: false, max: moment().format("YYYY-MM-DD") },

        ];
        ShowInputPopup("Denotify for Urban", inputs, "UrbanDenotify", selectedData);
    }

    const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
    // const handleCheckboxChange = (pageIndex, index) => {
    //     const updatedSelectedCheckboxes = { ...selectedCheckboxes };
    //     const currentPageSelected = updatedSelectedCheckboxes[pageIndex + 1] || [];
    //     currentPageSelected[index] = !currentPageSelected[index];
    //     updatedSelectedCheckboxes[pageIndex + 1] = currentPageSelected;
    //     console.log(updatedSelectedCheckboxes);
    //     console.log('Selected Checkboxes:', selectedCheckboxes);
    //     console.log('Current Page:', currentPage);
    //     setSelectedCheckboxes(updatedSelectedCheckboxes);
    // };
    const handleCheckboxChange = (rowId) => {
        
        const updatedSelectedCheckboxes = { ...selectedCheckboxes };
    
        if (updatedSelectedCheckboxes[rowId]) {
            delete updatedSelectedCheckboxes[rowId];
        } else {
            updatedSelectedCheckboxes[rowId] = true;
        }
        setSelectedCheckboxes(updatedSelectedCheckboxes);
    };


    const [selectedCheckboxesUrb, setSelectedCheckboxesUrb] = useState([]);
    // const handleUrbCheckboxChange = (pageIndex, index) => {
    //     const updatedSelectedCheckboxes = { ...selectedCheckboxesUrb };
    //     const currentPageSelected = updatedSelectedCheckboxes[pageIndex + 1] || [];
    //     currentPageSelected[index] = !currentPageSelected[index];
    //     updatedSelectedCheckboxes[pageIndex + 1] = currentPageSelected;
    //     setSelectedCheckboxesUrb(updatedSelectedCheckboxes);
    // };
    const handleUrbCheckboxChange = (rowId) => {
        const updatedSelectedCheckboxes = { ...selectedCheckboxesUrb };
    
        if (updatedSelectedCheckboxes[rowId]) {
            delete updatedSelectedCheckboxes[rowId];
        } else {
            updatedSelectedCheckboxes[rowId] = true;
        }
    
        console.log(updatedSelectedCheckboxes);
        setSelectedCheckboxesUrb(updatedSelectedCheckboxes);
    };


    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>PP Denotify</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>PP Denotify</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            {/* <Row className="mb-2">
                                <Col lg={4} md={4} xs={12} className="fw-bolder ">District : VIJAYAWAD </Col>
                            </Row> */}
                            <Row className='mt-0 mb-0'>
                                <Col lg={4} md={4} xs={12} className="pb-2">
                                    <TableDropDown required={true} onChange={OnChange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"Sub Register Office"} errorMessage={""} keyValue={"SR_NAME"} value={DenotifyDetails.SR_NAME} />

                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputRadio options={[{ Name: "Urban" }, { Name: "Rural" }]} required={true} defaultValue={DenotifyDetails.location} name='location' onChange={OnChange} keyName={"Name"} keyValue={"Name"} />
                                </Col>
                                <Col lg={5} md={5} xs={12} className="mb-3">
                                <TableDropDown required={true} onChange={OnChange}   options={VillageList.map(village => ({
    label: `${village.VILLNAME} (${village.VILLAGE_CODE})`, // Display text
    value: village.VILLAGE_CODE, // Selected value
    originalName: village.VILLNAME // Preserve the original VILLNAME

  }))}name={"VILLAGE_CODE"} keyName={"label"} label={"Village Name"} errorMessage={""} keyValue={"value"} value={DenotifyDetails.VILLAGE_CODE} />                                </Col>
                            </Row>
                            {/* {DenotifyRuralList.length ? <div className="tableWithPagination table-responsive-xl  ">
                                <Row>
                                    <Col lg={6} md={6} xs={12}>
                                        <h4 className="crop-image-text">List of Prohibited Properties - Rural</h4>
                                    </Col>
                                    <Col lg={4}></Col>
                                </Row>
                                
                                <table className="tableData listData tableheadBg table">
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} className="text-center" >Survey No.</th>
                                            <th rowSpan={2} className="text-center">Sub Survey No.</th>
                                            <th rowSpan={2} className="text-center">Plot No.</th>
                                            <th rowSpan={2} className="text-center">Extent</th>
                                            <th rowSpan={2} className="text-center">Unit</th>
                                            <th rowSpan={2} className="text-center">Prohibited Code</th>
                                            <th rowSpan={2} className=" text-center">Holder Name</th>
                                            <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                                            <th rowSpan={2} className="text-center">Reference</th>
                                            <th rowSpan={2} className="extraFont text-center">Denotify Gazette</th>
                                        </tr>
                                        <tr>
                                            <th className="text-center rounded-0">Number</th>
                                            <th className="text-center">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {currentTableDataRural?.map((item, i) => {
                                            return (
                                                <tr key={i}>
                                                    <td >{item.SURVEY_NO}</td>
                                                    <td>{item.SUB_SURVEY_NO}</td>
                                                    <td>{item.PLOT_NO}</td>
                                                    <td>{item.EXTENT}</td>
                                                    <td >{item.UNIT}</td>
                                                    <td>{item.PROHIB_CD}</td>
                                                    <td className="text-wrap">{item.H_NAME}</td>
                                                    <td>{item.NOTI_GAZ_NO}</td>
                                                    <td>{moment(item.NOTI_GAZ_DT).format('DD-MM-YYYY')}</td>
                                                    <td className="refText">{item.OTH_REF}</td>
                                                    <td><input type='checkbox' onChange={() => handleCheckboxChange(i)}  checked={selectedCheckboxes[currentPage]?.[i]  || false}  /></td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <div className="pagination d-flex align-items-center justify-content-end ">
                                    <div className="paginationMain mb-4">
                                        <ul className="pagination d-flex align-items-center justify-content-end">
                                            <li className="PageItems">
                                                Items per page:{" "}
                                                <select className='text-center' value={PageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}>
                                                    {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (<option key={pageSize} value={pageSize}>{pageSize}</option>))}
                                                </select>
                                            </li>
                                            <li className="pagesList">
                                                <a className="page-link">Page {currentPage} of {Math.ceil(DenotifyRuralList.length / PageSize)}</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className='paginationMain d-flex'>
                                        <ul className='pagination d-flex'>
                                            <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)} >
                                                <a className="page-link mb-5"  ><Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" /></a>
                                            </li>
                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPagesRural ? currentPage + 1 : totalPagesRural)} >
                                                <a className="page-link mb-5"> <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" /></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="text-end mb-4">
                                <button className='digital-sign-btn-enable' onClick={CallDenotifyRural}>Denotify</button>
                                </div>
                            </div> : null} */}
                            {
                                DenotifyRuralList.length > 0 ?
                                    <div>
                                        <Row className="my-1">
                                            <Col lg={8} md={6} sm={12}></Col>
                                            <Col lg={4} md={6} sm={12} className="d-flex">
                                                <div className={styles.searchdropdown}>
                                                    <TableDropDown required={false} onChange={handleDropdownChange} options={[{ label: "Survey No.", value: 'SURVEY_NO' }]} name={""} value={selectedOption} keyName={"label"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                                                </div>
                                                <div className={styles.searchBar}>
                                                    <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                                </div>
                                            </Col>
                                        </Row>
                                        <div className="table-responsive">
                                            <Table columns={columns} data={filteredData} />
                                        </div></div> : null
                            }
                            {
                                DenotifyUbanList.length > 0 ?
                                    <div>
                                        <Row className="my-1">
                                            <Col lg={8} md={6} sm={12}></Col>
                                            <Col lg={4} md={6} sm={12} className="d-flex">
                                                <div className={styles.searchdropdown}>
                                                    <TableDropDown required={false} onChange={handleDropdownChangeUrban} options={[{ label: "House No.", accessor: 'DOOR_NO' }]} name={""} value={selectedOption1} keyName={"label"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                                                </div>
                                                <div className={styles.searchBar}>
                                                    <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm1} onChange={handleSearchInputChangeUrban} />
                                                </div>
                                            </Col>
                                        </Row>
                                        <div className="table-responsive">
                                            <TableUrban columnsUrban={columnsUrban} data={filteredDataUrban} />
                                        </div></div> : null
                            }
                            {/* {DenotifyUbanList.length ? <div className="tableWithPagination table-responsive-xl  ">
                                <Row>
                                    <Col lg={6} md={6} xs={12}>
                                        <h4 className="crop-image-text">List of Prohibited Properties - Urban</h4>
                                    </Col>
                                    <Col lg={4}></Col>
                                </Row>
                                <table className="tableData listData tableheadBg table  ">
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} className="text-center" >Ward</th>
                                            <th rowSpan={2} className="text-center">Block</th>
                                            <th rowSpan={2} className="text-center">Door No.</th>
                                            <th rowSpan={2} className="text-center">Revenue Survey No.</th>
                                            <th rowSpan={2} className="text-center">Revenue Sub No.</th>
                                            <th rowSpan={2} className="text-center">Extent</th>
                                            <th rowSpan={2} className=" text-center">House No.</th>
                                            <th colSpan={2} className=" text-center">Prohibited Under</th>
                                            <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                                            <th rowSpan={2} className="text-center">Type</th>
                                            <th rowSpan={2} className="text-center">Reference</th>
                                            <th rowSpan={2} className="extraFont text-center">Denotify Gazette</th>
                                        </tr>
                                        <tr>
                                            <th className="text-center rounded-0">Name</th>
                                            <th className="text-center rounded-0">Code</th>
                                            <th className="text-center rounded-0">Number</th>
                                            <th className="text-center">Date</th>
                                      
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {currentTableDataUrban.map((item, i) => {
                                            return (
                                                <tr key={i}>
                                                    <td >{item.WARD_NO}</td>
                                                    <td>{item.BLOCK_NO}</td>
                                                    <td>{item.DOOR_NO}</td>
                                                    <td>{item.REV_SURVEY_NO}</td>
                                                    <td >{item.REV_SUB_SURVEY_NO}</td>
                                                    <td>{item.EXTENT}</td>
                                                    <td>{item.WARD_NO + "-" + item.BLOCK_NO + "-" + item.DOOR_NO}</td>
                                                    <td>{item.PROBDESC}</td>
                                                    <td>{item.PROHIB_CD}</td>
                                                    <td >{item.NOTI_GAZ_NO}</td>
                                                    <td >{moment(item.NOTI_GAZ_DT).format('DD-MM-YYYY')}</td>
                                                    <td >{item.PP_TYPE == "P" ? "Permanent" : "Temperory"}</td>
                                                    <td className="text-wrap">{item.OTH_REF}</td>
                                                    <td className="text-center"><input type='checkbox' onChange={() => handleUrbCheckboxChange(i)}  checked={selectedCheckboxesUrb[currentPage]?.[i]  || false}  /></td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <div className="pagination d-flex align-items-center justify-content-end ">
                                    <div className="paginationMain mb-4">
                                        <ul className="pagination d-flex align-items-center justify-content-end">
                                            <li className="PageItems">
                                                Items per page:{" "}
                                                <select className='text-center' value={PageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}>
                                                    {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (<option key={pageSize} value={pageSize}>{pageSize}</option>))}
                                                </select>
                                            </li>
                                            <li className="pagesList">
                                                <a className="page-link">Page {currentPage} of {Math.ceil(DenotifyUbanList.length / PageSize)}</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className='paginationMain d-flex'>
                                        <ul className='pagination d-flex'>
                                            <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)} >
                                                <a className="page-link mb-5"  ><Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" /></a>
                                            </li>
                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPagesUrban ? currentPage + 1 : totalPagesUrban)} >
                                                <a className="page-link mb-5"> <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" /></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="text-end mb-4">
                                <button className='digital-sign-btn-enable' onClick={CallDenotifyUrban}>Denotify</button>
                                </div>

                            </div> : null} */}
                        </div>
                    </div>
                </div>
                {/* <div>
                    <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                        action={`${process.env.ESIGN_PAGE}`}>
                        <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                        <input type="hidden" name="msg"
                            value={xmlValue} />
                    </form>
                    <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST"  >
                        <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                        <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                    </form>
                </div> */}
            </div>
            {/* <pre>{JSON.stringify(DenotifyDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(DenotifyRuralList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(DenotifyUbanList, null, 2)}</pre> */}
        </>
    );
}
export default PPDenotify;

