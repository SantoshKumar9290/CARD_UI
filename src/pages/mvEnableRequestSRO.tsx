import React, { useEffect, useState, useMemo } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Nav, Tab, Tabs, Modal, Form, Button } from "react-bootstrap";
import { useTable, usePagination, useRowSelect } from "react-table";
import { DatePicker } from 'antd';
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort, DateFormator } from "../GenericFunctions";
import { UseGetVillagebySRO1, sendMarketValueEnableRequestData, UseGetSurveyNoList } from "../axios";
import { useAppSelector } from "../redux/hooks";
import styles from "../styles/Mixins.module.scss";
import TableInputRadio from "../components/TableInputRadio";
import { ImCross } from "react-icons/im";
import Select from 'react-select';


const MVEnableRequest = () => {
    let router = useRouter();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [LoginDetails, setLoginDetails] = useState<any>({})
    const [searchTerm, setSearchTerm] = useState("");
    const [MarketValueDetails, setMarketValueDetails] = useState("GENERAL")
    
    const [VillageList, setVillageList] = useState([]);
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", SR_CODE: "", SR_NAME: "", LAND_TYPE: "Agriculture", SEARCH_TYPE: "Village Code", EMPL_NAME: "",EMPL_ID:""});
    const tableColumns = React.useMemo(() => [
        { Header: "Village Code", accessor: "VILLAGE_CODE", },
        { Header: "Village Name", accessor: "VILLNAME", },
    ],
        []);
    const [isCheckAll, setIsCheckAll] = useState(false);
    const [isCheck, setIsCheck] = useState([]);
    const [selectedList, setSelectedList] = useState([]);
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const [surveyList, setSurveyList] = useState([]);
    const [selectedSurveyNo, setSelectedSurveyNo] = useState("");



    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login:any = Memory[0];
            setLoginDetails(login);
            if (login.role == "SRO") {
                CallVillageList(login.SR_CODE);
                setRegDocDetails({ ...RegDocDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME, EMPL_NAME: login.EMPL_NAME,EMPL_ID:login.EMPL_ID })
            }
        }
    }, [])


    const CallVillageList = async (SR_CD) => {

        let data = {
            sroCode: SR_CD,
            type: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U"
        }
        let result = await CallingAxios(UseGetVillagebySRO1(data));
        if (result.status) {
            setVillageList(Sort(result.data, ""));
        }
    };


    // const handleSearchInputChange = (e) => { 
    //         setSearchTerm(e.target.value); };
    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        let validatedValue = inputValue;
    
        if (RegDocDetails.SEARCH_TYPE === "Village Name") {
            validatedValue = inputValue.replace(/[^a-zA-Z\s]/g, "");
        } else if (RegDocDetails.SEARCH_TYPE === "Village Code") {
            validatedValue = inputValue.replace(/[^0-9]/g, "");
        }
        setSearchTerm(validatedValue);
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

    const OnChange = (e: { target: { value: any; name: any; }; }) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        if (addName == "selectedSurveyNo"){
            setSelectedSurveyNo(addValue);
        }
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
        } 
        if (addName == "ListType") {
            setMarketValueDetails(addValue);
        }
        setRegDocDetails({ ...TempDetails, [addName]: addValue })
    }

    
    const handleSelectAll = e => {
        setIsCheckAll(!isCheckAll);
        setIsCheck(VillageList.map(li => li.VILLAGE_CODE));
        const listOfVillages = VillageList.map(option => option.VILLAGE_CODE);
        if (isCheckAll) {
            setIsCheck([]);
            setSelectedList([]);
        } else {
            setSelectedList(listOfVillages);
        }
    };

    const handleClick = (e, VILL_CODE) => {
        const { checked } = e.target;
        if (!checked) {
            setIsCheck(isCheck.filter(item => item !== VILL_CODE));
        } else {
            setIsCheck([...isCheck, VILL_CODE]);
        }
    };

    const CallSurveyNolist = async (data) => {
        try {
          let result = await CallingAxios(UseGetSurveyNoList(data));
          let fetchedOptions;
          
          if (result.status) {
            if (data.NATURE === 'R') {
              fetchedOptions = result.data.map(item => ({
                value: `${item.SURVEY_NO}-${item.SUB_SURVEY_NO}`,
                label: `${item.SURVEY_NO}-${item.SUB_SURVEY_NO}`
              }));
            } else {
              fetchedOptions = result.data.map(item => ({
                value: `${item.DOOR_NO}`,
                label: `${item.DOOR_NO}`
              }));
            }
            setSurveyList(fetchedOptions);
          }
        } catch (error) {
          console.error("Error in CallSurveyNolist:", error);
          ShowAlert(false, error.message, "");
        }
      };
      

    const [selectvillageCode, setSelectVillageCode] = useState('') 
    const handleShow = (row) => {
        setShow1(true);
        setSelectedSurveyNo("");
        let data = {
            VILLAGE_CODE : row.original.VILLAGE_CODE,
            NATURE : RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U"
        }
        setSelectVillageCode(row.original.VILLAGE_CODE);
        CallSurveyNolist(data);
    }

    useEffect(() => {
        setSelectedList(isCheck);
    }, [isCheck]);
    

    let selectedRows = "";
    function Table({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize, selectedRowIds },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: MarketValueDetails == 'GENERAL'? VillageList.length : 5  }, getRowId: (row) => row.VILLAGE_CODE }, usePagination, useRowSelect,
            (hooks) => {
                hooks.visibleColumns.push((columns) => [
                    // Let's make a column for selection
                    {
                        id: "anyThing",
                        Header: ({ toggleRowSelected, isAllPageRowsSelected, page }) => {
                            const modifiedOnChange = (event) => {
                                
                                page.forEach((row) => {
                                    //check each row if it is not disabled
                                    !row.original.disabled &&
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
                                    {MarketValueDetails == 'GENERAL' ? <div><input
                                        type="checkbox"
                                        className="form-check-input m-1"
                                        onChange={modifiedOnChange}
                                        checked={checked}
                                    /><span className="px-2">ALL</span></div> : <span className="px-2">SELECT</span>} 
                                </div>
                            );
                        },
                        Cell: ({ row }) => (
                            <div>
                                 {MarketValueDetails == 'GENERAL' ? <input
                                type="checkbox"
                                className="form-check-input m-1"
                                {...row.getToggleRowSelectedProps()} disabled={true}
                            /> : MarketValueDetails == 'SPECIAL' ? <input
                            type="checkbox"
                            className="form-check-input m-1"
                            {...row.getToggleRowSelectedProps()}
                        /> : MarketValueDetails == 'ANOMALY' && <input
                            type="checkbox"
                            className="form-check-input m-1"
                            {...row.getToggleRowSelectedProps()}
                            onClick={() => handleShow(row)}
                        />}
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
                            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column) => (
                                    <th key={column.id} {...column.getHeaderProps()} className="text-center p-3">
                                        {column.render("Header")}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    {/* <thead>
                        <tr>
                            <th></th>
                            <th rowSpan={2} className="text-center">
                                Village Code
                            </th>
                            <th rowSpan={2} className="text-center">
                                Village Name
                            </th>

                        </tr>
                    </thead> */}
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
                {(MarketValueDetails == 'SPECIAL' || MarketValueDetails == 'ANOMALY') && <div className="paginationMain">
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
                </div>}
            </div>
        );
    }

    const CallSendEnableRequest = async () => {
        try {
            const selectedListRows = Object.keys(selectedRows);
            if(selectedListRows.length > 0) {
            let data = {};
                        let formattedSR_CODE = `${RegDocDetails.SR_CODE}`.padStart(4, '0');
                        data = {
                SR_CODE: Number(RegDocDetails.SR_CODE),
                VILLAGE_CODE: selectedListRows,
                // REQUEST_DT: currentDate,
                // REQUEST_BY: RegDocDetails.EMPL_NAME + RegDocDetails.SR_CODE, //Sub Register Name + SRO Code
                REQUEST_BY: `${RegDocDetails.EMPL_ID}${formattedSR_CODE}`,
                REQUEST_REASONS: "",
                STATUS: "R",
                REVISION_TYPE: MarketValueDetails,
                NATURE: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U",
            }
    
            let result = await CallingAxios(sendMarketValueEnableRequestData(data));
            if (result.data >= 1) {
                    ShowAlert(true, "MV Request Sent Successfully", "");
                    CallVillageList(RegDocDetails.SR_CODE);
                    setSelectedList([]);
                    setIsCheck([]);
                    setRegDocDetails({ ...RegDocDetails, SEARCH_TYPE: "" });
                
            } else {
                ShowAlert(false, `${result.data[0].REVISION_TYPE} revision under progress for selected village`, "")
            }   
        }
        else {
            ShowAlert(false, "Please select the checkbox", "");
        }   
        } catch (error) {
            console.error("Error in CallSendEnableRequest:", error);
            ShowAlert(false, "An error occurred while sending the enable request", "");
        }
    }


    const CallSendEnableRequestwithSuveyNo = async () => {
        try {
            const selectedListRows = Object.keys(selectedRows);
            const date = new Date();
            let day = date.getDate();
            let month = date.getMonth() + 1;
            let year = date.getFullYear();
            let currentDate = `${day}-${month}-${year}`;
            let data = {};
                        let formattedSR_CODE = `${RegDocDetails.SR_CODE}`.padStart(4, '0');
                        data = {
                SR_CODE: Number(RegDocDetails.SR_CODE),
                VILLAGE_CODE: selectvillageCode ? [selectvillageCode] : selectedListRows,
                REQUEST_DT: currentDate,
                // REQUEST_BY: RegDocDetails.EMPL_NAME + RegDocDetails.SR_CODE, //Sub Register Name + SRO Code
                REQUEST_BY: `${RegDocDetails.EMPL_ID}${formattedSR_CODE}`,
                REQUEST_REASONS: "",
                STATUS: "R",
                REVISION_TYPE: MarketValueDetails,
                NATURE: RegDocDetails.LAND_TYPE === "Agriculture" ? "R" : "U",
                SNO_DNO: selectedSurveyNo ? selectedSurveyNo : ''
            }
            let result = await CallingAxios(sendMarketValueEnableRequestData(data));
            if (result.data >= 1) {
                ShowAlert(true, "MV Request Sent Successfully", "");
                CallVillageList(RegDocDetails.SR_CODE);
                setSelectedList([]);
                setIsCheck([]);
                setRegDocDetails({ ...RegDocDetails, SEARCH_TYPE: "" });
            
        } else {
            ShowAlert(false, `${result.data[0].REVISION_TYPE} revision under progress for selected village`, "")
        }
        } catch (error) {
            console.error("Error in CallSendEnableRequest:", error);
            ShowAlert(false, "An error occurred while sending the enable request", "");
        }
    }
    
    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <div style={{ width: '100%' }}>
                <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
                    <div className="mainWrapper m-0">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>Market Value Enable Request</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer">
                                <Row className="px-2 DocumentDetails mb-3">
                                    <Col lg={12} md={4} xs={12}>
                                        <TableInputRadio defaultValue={MarketValueDetails} required={true} options={[{ label: "GENERAL" }, { label: "SPECIAL" }]} name={"ListType"} onChange={OnChange} keyName={"label"} keyValue={"label"} />
                                    </Col>
                                </Row>

                                <Tab.Container defaultActiveKey="pending">
                                    <div className="pageTabsMain">
                                        <div className="pageTableTabs">
                                            <Row className="tableMarginTop">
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
                                                <Table columns={tableColumns} data={filteredData} />
                                            </div>
                                            <div className="pageNextBtn mb-4">
                                                <Button className="next" onClick={CallSendEnableRequest}>
                                                    Submit Request
                                                </Button>
                                            </div>

                                            {/* <PendingTable columns={columns} data={""} /> */}
                                        </div>
                                    </div>
                                </Tab.Container>
                                <Tab.Content>
                                            {/* <Tab.Pane eventKey="pending"> */}
                                                {/* <Table columns={tableColumnsPending} data={filteredData} /> */}
                                                <Modal show={show1} onHide={handleClose1} className='documentModal modal-md '>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>{RegDocDetails.LAND_TYPE === "Agriculture" ? "SURVEY NO." : "DOOR NO."}</Modal.Title>
                                                    </Modal.Header>
                                                    <div className='mx-3'>
                                                        <div className="documentsTable pageTableMain pageTableContainer mt-4">
                                                            <Row className="mb-2">
                                                                <Col>
                                                                {/* <TableDropDown required={true} onChange={OnChange} options={surveyList} name={"selectedSurveyNo"} label={RegDocDetails.LAND_TYPE === "Agriculture" ? "SURVEY NO." : "DOOR NO."} errorMessage={""} value={selectedSurveyNo} keyName={"label"}  keyValue={"value"} />  */}
                                                                <Select
                                                                    value={surveyList.find(option => option.value === selectedSurveyNo)}
                                                                    onChange={(selectedOption) => OnChange({ target: { name: "selectedSurveyNo", value: selectedOption ? selectedOption.value : "" } })}
                                                                    options={surveyList}
                                                                    placeholder="Select..."
                                                                    isSearchable={true} // Enable search
                                                                />
                                                                </Col>
                                                                {/* <Col><TableInputText type="text" name="DRNumber" value={drNum} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={OnChange} dot={false} /> */}
                                                                {/* </Col> */}
                                                            </Row>
                                                            <Row className=" d-flex pageNextBtn mb-3">
                                                                <Col lg={3}></Col>
                                                                <Col lg={4} md={3} sm={12} >
                                                                    <button className='next' onClick={
                                                                        CallSendEnableRequestwithSuveyNo}>Submit Request</button>
                                                                </Col>
                                                                <Col lg={4}></Col>
                                                            </Row>
                                                        </div>
                                                    </div>
                                                </Modal>
                                            </Tab.Content>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MVEnableRequest;



