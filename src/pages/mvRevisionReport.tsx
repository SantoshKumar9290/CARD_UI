import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Row, Col, Nav, Tab, Tabs, Modal, Form, Button } from "react-bootstrap";
import { useTable, usePagination, useRowSelect } from "react-table";
import TableDropDown from "../components/TableDropDown";
import { CallingAxios, CheckStorageData, ShowAlert, Sort } from "../GenericFunctions";
import { UseGetVillagebySRO1, UseGetReportsData, UseGetReportsPDF } from "../axios";
import { useAppSelector } from "../redux/hooks";
import styles from "../styles/Mixins.module.scss";


const MvRevisionReport = () => {
    const PDF = useRef();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [LoginDetails, setLoginDetails] = useState<any>({})
    const [searchTerm, setSearchTerm] = useState("");
    const [MarketValueDetails, setMarketValueDetails] = useState("ALL")
    
    const [VillageList, setVillageList] = useState([]);
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", SR_CODE: "", SR_NAME: "", LAND_TYPE: "Agriculture", SEARCH_TYPE: "Village Code", EMPL_NAME: "",EMPL_ID:""});
    const tableColumns = React.useMemo(() => [
        { Header: "Village Code", accessor: "VILLAGE_CODE", },
        { Header: "Village Name", accessor: "VILLNAME", },
    ],
        []);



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
            setVillageList([{VILLNAME : "ALL VILLAGES", VILLAGE_CODE : "-"}, ...result.data]);
        }
    };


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

    const [getFormDeletedData, setGetFormDeletedData] = useState([])
    const [getForm1DeletedData, setGetForm1DeletedData] = useState([])
    const [getFormData, setGetFormData] = useState([])
    const [getFormData1, setGetForm1Data] = useState([])
    const [pdfData, setPdfData] = useState({
        sr_code: '',
        vill_code: '',
        formNumber: '',
        sno_dno: ''
    })
    const [show3, setShow3] = useState(false);
    const handleClose3 = () => setShow3(false);
    
    const handleForm = async (row, formNumber) => {
        try {
            console.log(row)
            let data = {};
            setGetForm1Data([]);
            setGetFormData([]);
            setGetFormDeletedData([]);
            setGetForm1DeletedData([]);
            setPdfData({
                ...pdfData,
                sr_code: row.SRO_CODE,
                vill_code: row.VILLAGE_CODE,
                formNumber: formNumber,
                sno_dno: 'null'
            })
            data = {
                FORMNUMBER: formNumber,
                SRO_CODE: row.SRO_CODE,
                VILLAGE_CODE: row.VILLAGE_CODE,
                SNO_DNO: 'null'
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
                FILTER: MarketValueDetails,
                SNO_DNO: pdfData.sno_dno
            };
            let result = await CallingAxios(UseGetReportsPDF(data));
            if (result.status && result.data.pdf) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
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


    const handleFormAllPdf = async ( form) => {
        try {
            let data = {};
            data = {
                FORMNUMBER: form,
                SRO_CODE: RegDocDetails.SR_CODE,
                VILLAGE_CODE: 'ALL VILLAGES',
                FILTER: 'ALL VILLAGES'
            };
            let result = await CallingAxios(UseGetReportsPDF(data));
            if (result.status && result.data.pdf) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
            }
            else {
                ShowAlert(false, "No Data Found", '');
            }
        } catch (error) {
            console.error("Error in handleFormPdf:", error);
            ShowAlert(false, error.message, "");
        }
    }

    let selectedRows = "";
    function Table({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize, selectedRowIds },
        } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: VillageList.length }, getRowId: (row) => row.VILLAGE_CODE }, usePagination, useRowSelect,
            (hooks) => {
                hooks.visibleColumns.push((columns) => [
                    ...columns,
                    {
                        id: "anyThing",
                        Header: () => {
                            return (
                                <div>
                                    Action
                                </div>
                            );
                        },
                        Cell: ({ row }) => (
                            <div>
                                                                   <button style={{ paddingLeft: '20px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => row.original.VILLNAME === 'ALL VILLAGES' ? handleFormAllPdf(RegDocDetails.LAND_TYPE === "Non-Agriculture" ? 1 : 3) : handleForm(row.original, RegDocDetails.LAND_TYPE === "Non-Agriculture" ? 1 : 3)}>
                                            <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                            {RegDocDetails.LAND_TYPE === "Non-Agriculture" ? <div>Form 1</div> : <div>Form 3</div>}
                                            {/* <small>Document</small> */}
                                        </button>

                                        <button style={{ paddingLeft: '20px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() =>  row.original.VILLNAME === 'ALL VILLAGES' ? handleFormAllPdf(RegDocDetails.LAND_TYPE === "Non-Agriculture" ? 2 : 4) : handleForm(row.original, RegDocDetails.LAND_TYPE === "Non-Agriculture" ? 2 : 4)}>
                                            <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                                            {RegDocDetails.LAND_TYPE === "Non-Agriculture" ? <div>Form 2</div> : <div>Form 4</div>}
                                            {/* <small>Document</small> */}
                                        </button>
                            </div>
                        ),
                    },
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
            </div>
        );
    }
    
    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <div style={{ width: '100%' }}>
                <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
                    <div className="mainWrapper m-0">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>Market Value Revision Report</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer">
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
                                        </div>
                                    </div>
                                </Tab.Container>
                                <Tab.Content>
                                                <Modal show={show3} onHide={handleClose3} className='documentModal modal-xl '>
                                <Modal.Header closeButton>
                                    <Modal.Title>Market Value Revision Report</Modal.Title>
                                </Modal.Header>
                                <div className='mx-3 mt-4'>
                                    <Row className="px-2 DocumentDetails mb-3">
                                        <div className="mvForminfo">
                                        <Col lg={8} md={4} xs={12}>
                                            <TableDropDown required={false} onChange={OnChange} options={[{ label: "ALL", value: 'ALL' }, { label: "UPDATED GREATER VALUE", value: 'GREATER' }, { label: "UPDATED LESSER VALUE", value: 'LESS' }, { label: "DELETED", value: 'delete' }, { label: "NOT UPDATED", value: 'NOTUPDATED' }]} name={"ListType"} value={MarketValueDetails} keyName={"label"} label={"Select Option"} errorMessage={""} keyValue={"value"} removeRoundBoundary={true} />
                                        </Col>
                                        <Col lg={4} md={4} xs={12} className="text-center">
                                            <Button onClick={handleFormPdf}>Export to PDF</Button>
                                        </Col>
                                        </div>
                                        </Row>
                                        <Row>
                                        <div className="mvForminfo mvForminfo1">
                                        <Col lg={12} md={4} xs={12} className="d-flex">
                                            <div><span style={{ color: "red" }}>Note:</span> <span className="text-success">Green Color</span> - Updated Greater Value</div>
                                            <div className="ms-5"><span className="text-warning">Yellow Color</span> - Updated Lesser Value</div>
                                        </Col>
                                        </div>
                                    </Row>
                                    {(getFormData.length > 0 || getFormDeletedData.length > 0) && <div className="documentsTable pageTableMain pageTableContainer" ref={PDF}>
                                        <h5 className="text-center marketText">Market Value Revision</h5>
                                        <div className="text-center">GOVERNMENT OF ANDHRA PRADESH SR-OFFICE-CODE: {getFormData.length > 0 && getFormData[0].SRO_CODE}, VILLAGE CODE: {getFormData.length > 0 && getFormData[0].REV_VILL_CODE + ' - ' + getFormData[0].VILLNAME} </div>
                                        <div className="tablemarketMaincon mvTable">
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
                                                                    <td>{item.UNITS == 'A' ? 'Acres' : ''}</td>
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
                                                                        <td style={{ color: item.REV_RATE > item.UNIT_RATE ? 'green' : item.REV_RATE < item.UNIT_RATE ? 'orange' : 'black' }}>{item.REV_RATE}</td>
                                                                        <td>{item.UNITS == 'A' ? 'Acres' : ''}</td>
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
                                                                            <td>{item.UNITS == 'A' ? 'Acres' : ''}</td>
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
                                                                                <td>{item.UNITS == 'A' ? 'Acres' : ''}</td>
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
                                                                                <td>{item.UNITS == 'A' ? 'Acres' : ''}</td>
                                                                            </tr>
                                                            ))
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>}
                                    {(getFormData1.length > 0 || getForm1DeletedData.length > 0) && <div className="documentsTable pageTableMain pageTableContainer" ref={PDF}>
                                        <h5 className="text-center marketText">Market Value Revision</h5>
                                        <div className="text-center">GOVERNMENT OF ANDHRA PRADESH SR-OFFICE-CODE: {getFormData1.length > 0 && getFormData1[0].SRO_CODE}, VILLAGE CODE: {getFormData1.length > 0 && (`${getFormData1[0].HAB_NAME}-${getFormData1[0].HABITATION}`)} </div>
                                        <div className="tablemarketMaincon mvTable">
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
                                                                    (MarketValueDetails === 'GREATER' && item.REV_UNIT_RATE_RES > item.UNIT_RATE_RES || item.REV_UNIT_RATE_COM > item.UNIT_RATE_COM || item.REV_COMP_FLOOR1 > item.COMP_FLOOR1 || item.REV_COMP_FLOOR_OTH > item.COMP_FLOOR_OTH) ?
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
                                                                        (MarketValueDetails === 'LESS' && item.REV_UNIT_RATE_RES < item.UNIT_RATE_RES || item.REV_UNIT_RATE_COM < item.UNIT_RATE_COM || item.REV_COMP_FLOOR1 < item.COMP_FLOOR1 || item.REV_COMP_FLOOR_OTH < item.COMP_FLOOR_OTH) ?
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
                                                                            (MarketValueDetails === 'NOTUPDATED' && item.REV_UNIT_RATE_RES == item.UNIT_RATE_RES && item.REV_UNIT_RATE_COM == item.UNIT_RATE_COM && item.REV_COMP_FLOOR1 == item.COMP_FLOOR1 && item.REV_COMP_FLOOR_OTH == item.COMP_FLOOR_OTH) &&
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
                                    </div>}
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

export default MvRevisionReport;