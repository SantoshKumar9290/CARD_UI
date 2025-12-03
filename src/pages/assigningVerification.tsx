import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Modal } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from "../components/Stepper";
import Link from "next/link";
import { DatePicker } from 'antd';
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, MonthFinder, ShowAlert, ShowInputPopup, anywhereDownloadDocument } from "../GenericFunctions";
import { UseGetPendingAssign, UseReqPendingDoc, checkFreeHold, UseGetDocStatus47ADOC, UseGetAnywhereComment } from "../axios";
import { useAppSelector } from "../redux/hooks";
import styles from '../styles/Mixins.module.scss';
import router from "next/router";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import TableInputText from "../components/TableInputText";
import Button from "../components/Button";
import styles2 from '../styles/pages/ekyc.module.scss';
import TableInputLongText from "../components/TableInputLongText";

const { RangePicker } = DatePicker;

// const data = [
//   {
//     appNo: "456787654",
//     ackNo: "345/2022",
//     csNo: "212",
//     presenterName: "swapna hanumanthu",
//     noofSchedule: "1",
//     generateddatetime: "22/11/2022 @ 11: 48 AM",
//     bookNumber: "1",
//     maj: "Sale",
//     min: "Sales Deed",
//   }
// ];

// function Table({ columns, data }) {
//   const {
//     getTableProps,
//     getTableBodyProps,
//     headerGroups,
//     prepareRow,
//     page,
//     canPreviousPage,
//     canNextPage,
//     pageOptions,
//     nextPage,
//     previousPage,
//     setPageSize,
//     state: { pageIndex, pageSize },
//   } = useTable(
//     {
//       columns,
//       data,
//       initialState: { pageIndex: 0, pageSize: 5 },
//     },
//     usePagination
//   );
//   // Render the UI for your table
//   return (
//     <div className="tableWithPagination">
//       <table
//         className="tableData listData tableheadBg table"
//         {...getTableProps()}
//       >
//         <thead className="hiddenHead">
//           {headerGroups.map((headerGroup) => (
//             <tr {...headerGroup.getHeaderGroupProps()}>
//               {headerGroup.headers.map((column) => (
//                 <th {...column.getHeaderProps()}>{column.render("Header")}</th>
//               ))}
//             </tr>
//           ))}
//         </thead>
//         <thead>
//           <tr>
//             <th className="text-center">App No.</th>
//             <th className="text-center">Ack.No/ Year</th>
//             <th className="text-center">CS No.</th>
//             <th className="text-center">
//               Accepted
//               <br />
//               Date & Timestamp
//             </th>
//             <th className="text-center">Presenter Name</th>
//             <th className="text-center">
//               No. of <br />
//               Schedule
//             </th>
//             <th className="text-center">
//               Book <br />
//               Number
//             </th>
//             <th className="extraFont text-center">Nature of Document</th>
//             <th className="text-center">Action</th>
//           </tr>
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {page.map((row, i) => {
//             prepareRow(row);
//             return (
//               <tr {...row.getRowProps()}>
//                 {row.cells.map((cell) => {
//                   return (
//                     <td className="text-center" {...cell.getCellProps()}>
//                       {cell.render("Cell")}
//                     </td>
//                   );
//                 })}
//                 <td className="text-center">
//                   <Link href="/assigning">
//                   <button className="basicDetails">
//                     <Image width={25} height={25} src="/card/images/Assigning.svg" />
//                     <small>Assigning</small>
//                   </button>
//                   </Link>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//       <div className="paginationMain">
//         <ul className="pagination d-flex align-items-center justify-content-end">
//           <li className="PageItems">
//             Items per page:
//             <select className="text-center"
//               value={pageSize}
//               onChange={(e) => {
//                 setPageSize(Number(e.target.value));
//               }}
//             >
//               {[5, 10, 20, 30, 40, 50].map((pageSize) => (
//                 <option key={pageSize} value={pageSize}>
//                   {pageSize}
//                 </option>
//               ))}
//             </select>
//           </li>
//           <li className="pagesList">
//             <a className="page-link">
//               Page {pageIndex + 1} of {pageOptions.length}
//             </a>
//           </li>
//           <li
//             className="paginationPrev pageNav"
//             onClick={() => previousPage()}

//           >
//             <a className="page-link">
//               <Image src="/card/images/pagination-prev.jpg" />
//             </a>
//           </li>
//           <li
//             className="paginationNext pageNav"
//             onClick={() => nextPage()}

//           >
//             <a className="page-link">
//               <Image src="/card/images/pagination-next.jpg" />
//             </a>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }
function Assigning() {
  const [pedingRegistrationDoc, setpedingRegistrationDoc] = useState<any>([])
  const [PendingRegistrationDocForMonth, setpedingRegistrationDocForMonth] = useState<any>([])
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : "" })
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState<any>("");
  const [P_NUMBER, setP_NUMBER] = useState('');
  const [remarks, setRemarks] = useState('');
  const [inputValue, setInputValue] = useState('');

  const handleClose = () => {
    setShowModal("");
    setP_NUMBER("");
    setRemarks("");
    setInputValue("");
  }

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      YearListCreater();
      CallPendingAssign(String(new Date().getFullYear()), Memory[0].SR_CODE);
    }

  }, [])
  const columns = React.useMemo(
    () => [{
      Header: "1",
      columns: [
        { Header: "Application Id", accessor: "APP_ID", },
        // { Header: " Ack.No", accessor: "ACK_NO", },
        { Header: " Ack Year", accessor: "ACK_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        // { Header: "Accepted Date ", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        // { Header: "No of schedule", accessor: "noofSchedule", },
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },],
    },], []);

  const YearListCreater = () => {
    let FinalList: any = [];
    let CurrentYear = new Date().getFullYear()
    for (let i = Number(CurrentYear); i >= 2000; i--) {
      FinalList.push({ label: String(i) })
    }
    setYearList(FinalList);
  }

  const OnChange = (e: any) => {
    let addName = e.target.name;
    let addValue = e.target.value;
    let TempDetails: any = { ...PageMemory }
    if (addName == "year") {
      CallPendingAssign(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }

    }
    else if (addName == "month") {
      if (PendingRegistrationDocForMonth?.length) {
        if (addValue == 13) {
          setpedingRegistrationDoc(PendingRegistrationDocForMonth);
        }
        else {
          let NewList = []
          PendingRegistrationDocForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setpedingRegistrationDoc(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }

  const CallPendingAssign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "R",
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setpedingRegistrationDoc(result.data)
      setpedingRegistrationDocForMonth(result.data);
    }

    else { ShowAlert(false, result.message, ""); }
  }

  const OnclickAnywhereComment = async (data) => {
    let filterData = data;
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((filterData.TRAN_MAJ_CODE === '01' && filterData.TRAN_MIN_CODE === '25') || (filterData.TRAN_MAJ_CODE === '06' && filterData.TRAN_MIN_CODE === '02') || (filterData.TRAN_MAJ_CODE === '08' && filterData.TRAN_MIN_CODE === '05')) ? true : false : true;
    if (checkStatus === true) {
      let result = await CallingAxios(UseGetAnywhereComment(filterData.APP_ID));
      if (result.status) {
        let input = [];
        result?.data?.map((singleProperty, index) => {
          const buffer = singleProperty?.PP_DOC?.data ? Buffer.from(singleProperty.PP_DOC.data) : ""
          const base64String = buffer.toString('base64');
          const bufferMV = singleProperty?.MV_DOC?.data ? Buffer.from(singleProperty.MV_DOC.data) : ""
          const base64StringMV = bufferMV.toString('base64');
          const bufferOther = singleProperty?.OTHER_DOC?.data ? Buffer.from(singleProperty.OTHER_DOC.data) : ""
          const base64StringOther = bufferOther.toString('base64');
          input.push({ type: "KeyValue", key: "Office Name: ", value: singleProperty.JURINAME + "-" + singleProperty.JURISDICTION });
          singleProperty.PP_CHECK != null && input.push({ type: "KeyValue", key: "PP Check   : ", value: (singleProperty.PP_CHECK == "Y" ? "Yes" : "No") + (singleProperty.PP_CHECK != "Y" ? " - " + singleProperty.PP_COMMENTS : ""), required: false });
          singleProperty.PP_DOC != null && input.push({ type: "link", label: "PP Check  Document : ", required: false, link: base64String });
          singleProperty.MV_CHECK != null && input.push({ type: "KeyValue", key: "MV Check   : ", value: (singleProperty.MV_CHECK == "Y" ? "Yes" : "No") + (singleProperty.MV_CHECK != "Y" ? " - " + singleProperty.MV_COMMENTS : ""), required: false })
          singleProperty.MV_DOC != null && input.push({ type: "link", label: "Market Value Document : ", required: false, link: base64StringMV });
          singleProperty.REJECT_REASON != null && input.push({ type: "KeyValue", key: "Other Comment : ", value: (singleProperty.REJECT_REASON === "undefined" ? "Verified" : singleProperty.REJECT_REASON), required: false })
          singleProperty.OTHER_DOC != null && input.push({ type: "link", label: "Other Document : ", required: false, link: base64StringOther });
        })
        ShowInputPopup("Anywhere Authorization Comments", input, "AnyAuth", "");
      }
      else {
        ShowAlert(false, result.message, "");
      }
    }
    else {
      ShowAlert(false, "Not Authorized to access", "");
    }
  }

  const SelectPendingAssign = async (index: number) => {
    const selectedData = filteredData[index];
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((selectedData.TRAN_MAJ_CODE === '01' && selectedData.TRAN_MIN_CODE === '25') || (selectedData.TRAN_MAJ_CODE === '06' && selectedData.TRAN_MIN_CODE === '02') || (selectedData.TRAN_MAJ_CODE === '08' && selectedData.TRAN_MIN_CODE === '05')) ? true : false : true;
    if(checkStatus === true) {
    const result = await CallingAxios(checkFreeHold(selectedData));
    const checkSec47a = await CallingAxios(UseGetDocStatus47ADOC(selectedData));
    if(result.status && checkSec47a.status) {
      if(result.data === 0 && (checkSec47a.data.length === 0 || (checkSec47a.data.length > 0 && checkSec47a.data[0].SECTION_47A === null || checkSec47a.data[0].SECTION_47A === 'N') || (checkSec47a.data.length > 0 && checkSec47a.data[0].SECTION_47A === 'Y' && checkSec47a.data[0].SR_STATUS === 'Y') || (checkSec47a.data.length > 0 && checkSec47a.data[0].SECTION_47A === 'Y' && checkSec47a.data[0].SR_STATUS))) {
        localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
        router.push("/assigning");
      }
      else if ((checkSec47a.data[0].SECTION_47A === 'Y' && checkSec47a.data[0].SR_STATUS === null) || (checkSec47a.data[0].SECTION_47A === 'Y' && checkSec47a.data[0].SR_STATUS === 'N')) {
        ShowAlert(false, "Cannot proceed as this document falls under section 47A", "")
      }
      else {
        ShowAlert(false, "Document may be kept pending wide Circular No. REVO8-22/490/2024-GENERAL-IGRS", "")
      }
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }
  else {
    ShowAlert(false, "Not Authorized to access","");
  }
  }
  const Table = ({ columns, data }) => {
    const { getTableProps, getTableBodyProps, prepareRow, page, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 }, }, usePagination);

    return (
      <div className="tableWithPagination">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              {/* <th className="text-center">Ack.No.</th> */}
              <th className="text-center">Year</th>
              <th className="text-center">CS No.</th>
              {/* <th className="text-center">Accepted Date </th> */}
              <th className="text-center">Presenter Name</th>
              <th className="text-center">Book Number</th>
              <th className="text-center">Nature of Document</th>
              <th className="text-center">Anywhere Documents</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>  {page.map((row, i) => {
            prepareRow(row);
            console.log(row);
            return (
              <tr key={i}  {...row.getRowProps()}>
                {row.cells.map((cell, index) => {

                  return (
                    <td key={index} className={`${styles.ListviewMain} text-wrap`} style={{ padding: "16px"}}>
                      <div key={index} style={{ color: row.original.DOC_PEND == "Y" ? "red" : "black", display: 'flex',justifyContent:"center" }} className={` ${styles.actionbtn}`} {...cell.getCellProps()}>
                        {cell.render("Cell")}
                        {row.original.DOC_PEND == "Y" ? <span className={styles.tooltiptext}>Pending Documents</span> : null}
                      </div>
                    </td>
                  );
                })}
                <td style={{ padding: "16px"}} className="text-center">
                  <div className="d-flex justify-content-center">
                {(row.original.ANYWHERECNT > 0) ?
                    <div className="me-3"  title="View Anywhere file"><Image alt="Image" width={24} height={24} src="/card/images/Assigning.svg" onClick={() => {
                      let checkStatus = LoginDetails.Status === 'ITINER' ? ((row.original.TRAN_MAJ_CODE === '01' && row.original.TRAN_MIN_CODE === '25') || (row.original.TRAN_MAJ_CODE === '06' && row.original.TRAN_MIN_CODE === '02') || (row.original.TRAN_MAJ_CODE === '08' && row.original.TRAN_MIN_CODE === '05')) ? true : false : true;
                        if(checkStatus === true) {
                          anywhereDownloadDocument(row.original.APP_ID)
                        }
                        else {
                          ShowAlert(false, "Not Authorized to access","");
                        }
                    }} /></div> : null}
                {row.original?.ANYWHERECNT > 0 ? <button className="Amendbtn" onClick={() => OnclickAnywhereComment(row.original)}>Anywhere Comments</button> : null}
                  </div>
                </td>
                <td className={styles.actionItems} style={{ padding: "16px"}}>
                    {
                      row.original.DOC_PEND != "Y" && <div title="Set as pending" ><Image alt="Image" width={24} height={24} src="/card/images/pending.svg" onClick={()=> {
                        let checkStatus = LoginDetails.Status === 'ITINER' ? ((row.original.TRAN_MAJ_CODE === '01' && row.original.TRAN_MIN_CODE === '25') || (row.original.TRAN_MAJ_CODE === '06' && row.original.TRAN_MIN_CODE === '02') || (row.original.TRAN_MAJ_CODE === '08' && row.original.TRAN_MIN_CODE === '05')) ? true : false : true;
                        if(checkStatus === true) {
                        setShowModal({
                          'SR_CODE': row.original.SR_CODE,
                          'DOCT_NO': row.original.DOCT_NO,
                          'REG_YEAR': row.original.REG_YEAR,
                          'BOOK_NO': row.original.BOOK_NO
                        })
                      }
                      else {
                        ShowAlert(false, "Not Authorized to access","");
                      }
                      }}/></div>
                    }
                    {((row.original.JURI_STATUS == "Y" && row.original.DOC_LOCK == 'Y') || (row.original.JURI_STATUS == null && row.original.DOC_LOCK == null)) &&
                    <div  title="Assigning"><Image alt="Image" width={24} height={24} src="/card/images/Assigning.svg" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))} /></div>}                
                    </td>
                {/* <td className={styles.ListviewMain}>  <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))} >
                    {
                      row.original.DOC_PEND != "Y" && <div className={`${styles.actionbtn}`}>
                      <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />
                      <span className={styles.tooltiptext} style={{ marginLeft: "-22px" }}>Set as pending</span>
                      </div>
                    }
                    <div className={`${styles.actionbtn}`}>
                    <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />
                    <span className={styles.tooltiptext} style={{ marginLeft: "-22px" }}>Assigning</span>
                    </div>
                </button>
                </td> */}
              </tr>
            );
          })}
          </tbody>
        </table>

        {/* {(pedingRegistrationDoc.length == 0 && Loading.enable == false) ?
          <><p className="text-center">No Data Available</p></>
          : null} */}
        {(pedingRegistrationDoc.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}

        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">  Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>{pageSize}</option>))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">  Page {pageIndex + 1} of {pageOptions.length}{" "} </a>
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
      </div>
    );
  }

  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };

  const handleDropdown = (e) => { setRemarks(e.target.value); };
 
  const handleInputChange = (e) => {
    const inputValueRead =  /^[A-Za-z\s\d\!@#$%^&*-,.!?]*$/.test(e.target.value) ? e.target.value : inputValue;
    setInputValue(inputValueRead);
  };

  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };

  const filterData = () => {
    return pedingRegistrationDoc.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();

  const SelectPending = async (d) => {
    const date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    let currentDate = `${day}-${month}-${year}`
    let data = {
      SR_CODE: Number(d.SR_CODE),
      BOOK_NO: Number(d.BOOK_NO),
      DOCT_NO: Number(d.DOCT_NO),
      REG_YEAR: Number(d.REG_YEAR),
      KEPT_BY: LoginDetails.EMPL_NAME,
      KEPT_ON: currentDate,
      'P_NUMBER': Number(P_NUMBER),
      PENDING_REMARKS : inputValue ? inputValue : remarks
    }
    let result = await CallingAxios(UseReqPendingDoc(data));
    if (result.status) {
      // ShowAlert(true,"Document status changed to Pending","");
      await CallUpdateCashApplicationStatus(data, "Status Update Failed", "P", "Document Successfully Declared as Pending", "");
      CallPendingAssign(PageMemory.year, LoginDetails.SR_CODE);
      handleClose();
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <Modal show={!!showModal} onHide={handleClose} centered={true} className={`${styles2.modalDiv}`}>
                    <Modal.Header closeButton>
                        <Modal.Title>Provide Pending Number</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>

                    {
            !!showModal && <div>
              <div className="mb-3">
                <TableDropDown required={true} keyName={"label"} keyValue={"value"} label={"Reason For Pending"} errorMessage='' value={remarks} name={"remarks"} options={[{ label: "Pending for Clarification", value: "Pending for Clarification" },
                { label: "Delay in Presentation of document after execution", value: "Delay in Presentation of document after execution" },
                { label: "Impounding of Document", value: "Impounding of Document" },
                { label: "Determination of Market value under section 47A of Stamp Act", value: "Determination of Market value under section 47A of Stamp Act" },
                { label: "Will deed presented after the death of testater", value: "Will deed presented after the death of testater" },
                { label: "Any Other Reason", value: "6" }]} onChange={handleDropdown} />
              </div>
              <div className="mb-3">
                {remarks === "6" && (
                  // <TableInputLongText name="input_text" value={inputValue} label={"Input Text"} errorMessage={""} required={true} disabled={false} onChange={handleInputChange} />
                  <TableInputLongText label={"Reason"} placeholder={"Add Comment for pending of document"} required={true} value={inputValue} onChange={handleInputChange} name={"input_text"} />
 
                )
                }
              </div>
 
              <TableInputText type="text" onChange={(e) => {
                if (e.target.value) {
                  if (e.target.value.length <= 6 && /^[0-9]*$/.test(e.target.value)) {
                    setP_NUMBER(e.target.value);
                  }
                } else {
                  setP_NUMBER('');
                }
              }} name="pnumber" required={true} label="Pending Number" errorMessage="" value={P_NUMBER} />
              <div className={styles2.buttonDiv}>
                {
                  (P_NUMBER && (remarks === '6'? inputValue : remarks) ) && <Button btnName="Submit" onClick={() => {
                    SelectPending(showModal);
                  }} type="button" />
                }
                <Button btnName="Cancel" onClick={handleClose} type="button" />
              </div>
            </div>
          }
                        <div>

                        </div>
                    </Modal.Body>
                </Modal>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Assigning - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Assigning</h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Row className="my-1">
                  <Col lg={4} md={6} sm={12} className="d-flex">
                    <div className={styles.searchdropdown}>
                      <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                    </div>
                    <div className={styles.searchBar}>
                      <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                    </div>
                  </Col>
                  <Col lg={2} md={12} sm={12}></Col>
                  <Col lg={2} md={3} sm={12}>
                    {/* <button className="today float-end" onClick={() => { CallPendingAssign((new Date().getFullYear()),LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month:String(new Date().getMonth()) }); }}>Today</button> */}
                  </Col>
                  <Col lg={2} md={6} sm={12}>
                    {/* <TableDropDown required={false} onChange={ } options={undefined} name={"dropdownValue"} keyName={"label"} label={"Month"} errorMessage={""} keyValue={"value"} /> */}
                    <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                  </Col>
                  <Col xxl={2} xl={2} lg={4} md={6} sm={12} >
                    <div className="searchFiler">
                      {/* <RangePicker /> */}
                      <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                    </div>
                  </Col>
                </Row>
                <div className="table-responsive">
                  <Table columns={columns} data={filteredData} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <pre>{JSON.stringify(pedingRegistrationDoc, null, 2)}</pre> */}
      </div>
    </div>
  );
}
export default Assigning;