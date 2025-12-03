import React, { useEffect, useState, useMemo } from "react";
import Head from "next/head";
import Image from "next/image";


// import { Row, Col, Nav, Tab, Tabs, Form, Button } from "react-bootstrap";
import { Row, Col, Nav, Tab, Modal, Button } from "react-bootstrap";
import TableInputText from "../components/TableInputText";

import { useTable, usePagination, useRowSelect } from "react-table";
import { DatePicker } from 'antd';
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort, DateFormator } from "../GenericFunctions";
import { UsePreRegistraion, UseMVGetVillagebySRO, sendMarketValueEnableRequestData, makeEffectiveRequestSRO } from "../axios";
import { useAppSelector } from "../redux/hooks";
import styles from '../styles/Mixins.module.scss';
// import TableInputRadio from "../../components/TableInputRadio";
import { ImCross } from "react-icons/im";
import TableSelectDate from '../components/TableSelectDate';
import moment from "moment";
import { Key } from "react-bootstrap-icons";


const MVMakeEffectiveRequest = () => {
    let router = useRouter();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [LoginDetails, setLoginDetails] = useState<any>({})
    const [searchTerm, setSearchTerm] = useState("");
    const [MarketValueDetails, setMarketValueDetails] = useState("SPECIAL")
    const [VillageList, setVillageList] = useState([]);
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", SR_CODE: "", SR_NAME: "", LAND_TYPE: "Agriculture", SEARCH_TYPE: "Village Code", EMPL_NAME: "", EFFECTIVE_DATE : "" });
    const tableColumns = React.useMemo(() => [
        { Header: "Village Code", accessor: "VILLAGE_CODE", },
        { Header: "Village Name", accessor: "VILLAGE_NAME", },
    ],
        []);
    const [isCheckAll, setIsCheckAll] = useState(false);
    const [isCheck, setIsCheck] = useState([]);
    const [selectedList, setSelectedList] = useState([]);
    
const [show1, setShow1] = useState(false);
const handleClose1 = () => setShow1(false);
const handleShow1 = (row) => { setShow1(true); setSelectedVllage(row) }; 
// setSelectedVllage(row)
const [drDate, setDRDate] = useState('');
const [selectedVillage, setSelectedVllage] = useState<any>({})



    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login = Memory[0];
            setLoginDetails(login);
            if (login.role == "SRO") {
                CallVillageList(login.SR_CODE);
                setRegDocDetails({ ...RegDocDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME, EMPL_NAME: login.EMPL_NAME })
            }
        }
    }, [])


    const CallVillageList = async (SR_CD) => {
        try {
          let data = {
            sroCode: SR_CD,
            type: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U"
          };
          let result = await CallingAxios(UseMVGetVillagebySRO(data));
          if (result.status) {
            setVillageList(Sort(result.data, ""));
          }
        } catch (error) {
          console.error("Error in CallVillageList:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    // const handleSearchInputChange = (e) => { setSearchTerm(e.target.value); };
    const handleSearchInputChange = (e) => {
        let inputValue = e.target.value;
    
        if (RegDocDetails.SEARCH_TYPE === "Village Name") {
            // Allow only alphabets and spaces, avoid special characters
            inputValue = inputValue.replace(/[^a-zA-Z\s]/g, "");
        } else if (RegDocDetails.SEARCH_TYPE === "Village Code") {
            // Allow only numbers, avoid special characters
            inputValue = inputValue.replace(/[^0-9]/g, "");
        }
    
        setSearchTerm(inputValue);
    };
    
    const filterData = () => {
        const searchType = RegDocDetails.SEARCH_TYPE === "Village Name" ? "VILLNAME" : "VILLAGE_CODE"
        return VillageList.filter((item) => {
            return searchType ? item[searchType] ? String(item[searchType]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[searchType]).includes(searchTerm) : item[searchType] === "" : true;
        });
    };
    const filteredData = filterData();

    useEffect(() => {
        if (RegDocDetails.SR_CODE) {
            CallVillageList(RegDocDetails.SR_CODE)
        }
    }, [RegDocDetails.LAND_TYPE]);

    const OnChange = (e) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...RegDocDetails };
        if (addName == "LAND_TYPE") {
            TempDetails = { ...TempDetails, location: addValue, LAND_TYPE: addValue }
        }
        else if (addName == "SEARCH_TYPE") {
            if (addValue === "Village Code") {
                TempDetails = { ...TempDetails, SEARCH_TYPE: "VILLAGE_CODE" }
            } else {
                TempDetails = { ...TempDetails, SEARCH_TYPE: "VILLNAME" }
            }
        } else if (addName === "ListType") {
            setMarketValueDetails(addValue);
        }
        setRegDocDetails({ ...TempDetails, [addName]: addValue })

    }
    


    let selectedRows = "";
    function Table({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize, selectedRowIds },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 10 }, getRowId: (row) => row.VILLAGE_CODE }, usePagination, useRowSelect,
            (hooks) => {
                hooks.visibleColumns.push((columns) => [
                    // Let's make a column for selection
                    {
                        id: "anyThing",
                        Header: ({ toggleRowSelected, isAllPageRowsSelected, page }) => {
                            const modifiedOnChange = (event) => {
                                page.forEach((row) => {
                                    //check each row if it is not disabled
                                    toggleRowSelected(row.id, event.currentTarget.checked);
                                });
                            };
                            //Count number of selectable and selected rows in the current page
                            //to determine the state of select all checkbox
                            let selectableRowsInCurrentPage = 0;
                            let selectedRowsInCurrentPage = 0;
                            page.forEach((row) => {
                                row.isSelected && selectedRowsInCurrentPage++;
                                !row.original.disabled && selectableRowsInCurrentPage++;
                            });
                            //If there are no selectable rows in the current page
                            //select all checkbox will be disabled -> see page 2
                            const checked =
                                (isAllPageRowsSelected ||
                                    selectableRowsInCurrentPage === selectedRowsInCurrentPage);
                            return (
                                <div>
                                    <input
                                        type="checkbox"
                                        className="form-check-input m-1"
                                        onChange={modifiedOnChange}
                                        checked={checked}
                                    /> <span className="px-2">ALL</span>
                                </div>
                            );
                        },
                        Cell: ({ row }) => (
                            <div>
                                <input
                                    type="checkbox"
                                    className="form-check-input m-1"
                                    {...row.getToggleRowSelectedProps()}
                                />
                            </div>
                        ),
                    },
                    ...columns
                ]);
            });
        selectedRows = selectedRowIds;
        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead>
                        {headerGroups.map((headerGroup, index) =>
                        (
                            <tr Key= {index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column) => (
                                    <th key={column.id} {...column.getHeaderProps()} className="text-center p-3">
                                        {column.render("Header")}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {row.cells.map((cell, i) => {
                                        return (
                                            <td key={i} className="text-center p-3" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {(VillageList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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

    function PendingTable({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 10 } }, usePagination)
        return (
            <div className="tableWithPagination">
                <table className="tableData listData tableheadBg table" {...getTableProps()}>
                    <thead className="hiddenHead">
                        {headerGroups.map((headerGroup, index) =>
                        (
                            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column) => (
                                    <th key={column.id} {...column.getHeaderProps()} className="text-center p-3">
                                        {column.render("Header")}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            <th rowSpan={2} className="text-center">
                                Village Code
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Name
                            </th>
                            <th rowSpan={2} className="text-center">
                                Survey No. / Door No.
                            </th>
                            <th rowSpan={1} className="text-center">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                <td className="text-center">{row.original.VILLAGE_CODE}</td>
                                <td className="text-center">{row.original.VILLAGE_NAME}</td>
                                <td className="text-center">{row.original.SNO_DNO ? row.original.SNO_DNO : '-' }</td>
                                {/* <td className="text-center">{row.original.VILLAGE_NAME}</td> */}
                                {/* <td className="text-center">{row.original.NATURE === "R" ? "RURAL" : "URBAN"}</td> */}
                                {/* <td className="text-center">{DateFormator(row.original.REQUEST_DT, "dd/mm/yyyy")}</td> */}
                                <td className="text-center d-flex justify-content-center p-3 ">
                                    <button className="Acceptbtn" onClick={() => handleShow1(row.original)}>Submit Request</button>
                                    {/* <button className="Rejectbtn" onClick={() => handleShow2(row.original)}>Reject</button> */}
                                    {/* <td className="text-center ms-5" ><Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" /> </td> */}

                                </td>

                            </tr>
                                // <tr key={i} {...row.getRowProps()}>
                                //     {row.cells.map((cell, i) => {
                                //         return (
                                //             <td key={i} className="text-center p-3" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                //         );
                                //     })}
                                //     <td className="text-center ">
                                //         <button className="Acceptbtn" onClick={() => handleShow1(cell)}>Submit Request</button>
                                //     </td>

                                // </tr>
                            );
                        })}
                    </tbody>
                </table>

                {(VillageList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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

   
    const submitRequest = async (id: any) => {
        try {
            if(!RegDocDetails.EFFECTIVE_DATE){
                ShowAlert(false, "Please select the date", "");
            }
            else {
          const selectedListRows = Object.keys(7);
          let data = {};
          data = {
            SR_CODE: Number(RegDocDetails.SR_CODE),
            SNO_DNO: selectedVillage.SNO_DNO,
            VILL_CODE: selectedVillage.VILLAGE_CODE,
            EFFECTIVE_DATE: moment(RegDocDetails.EFFECTIVE_DATE).format("DD-MM-YYYY"),
            STATUS: "R",
            NATURE: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U",
          };
      
          let result = await CallingAxios(makeEffectiveRequestSRO(data));
          if (result.data === 1) {
            ShowAlert(true, "Enable Make Effective Request Sent Successful", "");
            CallVillageList(RegDocDetails.SR_CODE);
            handleClose1();
            setSelectedList([]);
            setIsCheck([]);
            setRegDocDetails({ ...RegDocDetails, SEARCH_TYPE: "", EFFECTIVE_DATE: "" });
          } else if (result.data === 0) {
            ShowAlert(false, "Enable Make Effective Request Already Sent", "");
          } else {
            ShowAlert(false, result.mesaage, "");
          }
        }
        } catch (error) {
          console.error("Error in Enable Make Effective Request:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    const CallSendEnableRequest = async () => {
        const selectedListRows = Object.keys(selectedRows);
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let currentDate = `${day}-${month}-${year}`;
        let data = {};
        data = {
            SR_CODE: Number(RegDocDetails.SR_CODE),
            VILLAGE_CODE: selectedListRows,
            REQUEST_DT: currentDate,
            REQUEST_BY: RegDocDetails.EMPL_NAME + RegDocDetails.SR_CODE, //Sub Register Name + SRO Code
            REQUEST_REASONS: "",
            STATUS: "R",
            REVISION_TYPE: MarketValueDetails,
            NATURE: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U",
        }

        let result = await CallingAxios(sendMarketValueEnableRequestData(data));
        if (result.status) {
            ShowAlert(true, "Enable Request Send Sucessful", "");
            CallVillageList(RegDocDetails.SR_CODE);
            setSelectedList([]);
            setIsCheck([]);
            setRegDocDetails({ ...RegDocDetails, SEARCH_TYPE: "" });
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    return (
        <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
            <Head>
                <title>Market Value Make Effective Enable</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/igrsfavicon.ico" />
            </Head>
            <div className="mainWrapper m-0">
                <div className="otherMenuwrapperInner1">
                    <div className="acknowledgement">
                        <h4>Market Value Make Effective Request</h4>
                    </div>
                    <div className="documentsTable pageTableMain pageTableContainer">

                        <Tab.Container defaultActiveKey="pending">
                            <div className="pageTabsMain">
                                <div className="pageTableTabs">
                                <Tab.Container defaultActiveKey="pending">
                                     <div className="pageTabsMain">
                                         <div className="pageTableTabs">
                                             <Row className="tableMarginTop mt-3">
                                                 <Col lg={4}>
                                                     <TableDropDown required={false} onChange={OnChange} options={[{ LAND_TYPE: "Agriculture" }, { LAND_TYPE: "Non-Agriculture" }]} name={"LAND_TYPE"} value={RegDocDetails.LAND_TYPE} keyName={"LAND_TYPE"} label={"Land Type"} errorMessage={""} keyValue={"LAND_TYPE"} removeRoundBoundary={true} />
                                                 </Col>
                                                 <Col lg={4} md={6} sm={12}></Col>
                                                 <Col lg={4} md={6} sm={12} className="d-flex mb-3">
                                                     <div className={styles.searchdropdown}>
                                                         <TableDropDown required={false} onChange={OnChange} options={[{ SEARCH_TYPE: "Village Code" }, { SEARCH_TYPE: "Village Name" }]} name={"SEARCH_TYPE"} value={RegDocDetails.SEARCH_TYPE} keyName={"SEARCH_TYPE"} label={"Select Option"} errorMessage={""} keyValue={"SEARCH_TYPE"} removeRoundBoundary={true} />
                                                     </div>
                                                     <div className={styles.searchBar}>
                                                         <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                                     </div>
                                                 </Col>
                                             </Row>
                                               <div className="tableWithPagination table-responsive ">
                                                    <PendingTable columns={tableColumns} data={filteredData} />
                                                </div>
                                            {/* <PendingTable columns={columns} data={""} /> */}
                                        </div>
                                    </div>
                                </Tab.Container>
                       
                                    <Tab.Content>
                                        <Tab.Pane eventKey="pending">
                                            <Modal show={show1} onHide={handleClose1} className='documentModal modal-md '>
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Make Effective Date</Modal.Title>
                                                </Modal.Header>
                                                <div className='mx-3'>
                                                    <div className="documentsTable pageTableMain pageTableContainer mt-4">
                                                        <Row className="mb-3">
                                                        <Col><TableSelectDate name="EFFECTIVE_DATE" label={"Make Effective Date"} errorMessage={""} value={RegDocDetails.EFFECTIVE_DATE}  disabled={false} onChange={OnChange} placeholder={''} required={true}/>

                                                            {/* <Col><TableInputText type="date" name="EFFECTIVE_DATE" value={RegDocDetails.EFFECTIVE_DATE} label={"Make Effective Date"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} /> */}
                                                            </Col>
                                                        </Row>
                                                        <Row className=" d-flex pageNextBtn mb-3">
                                                            <Col lg={3}></Col>
                                                            <Col lg={4} md={3} sm={12} >
                                                                <button className='next' onClick={submitRequest}>Submit Request</button>
                                                            </Col>
                                                            <Col lg={4}></Col>
                                                        </Row>
                                                    </div>
                                                </div>
                                            </Modal>

                                        </Tab.Pane></Tab.Content>
                                   
                                </div>
                            </div>
                        </Tab.Container>
                    </div>
                </div >
            </div >
        </div >

    );
};

export default MVMakeEffectiveRequest;