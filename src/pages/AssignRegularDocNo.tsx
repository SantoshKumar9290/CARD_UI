import React, { useEffect, useMemo, useState, } from "react";
import Head from "next/head";
import Image from 'next/image';
import { Row, Col, } from "react-bootstrap";
import { DatePicker } from "antd";
import TableInputText from "../components/TableInputText";
import TableSelectDate from "../components/TableSelectDate";
import TableDropDown from "../components/TableDropDown";
import TableInputRadio from "../components/TableInputRadio";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort } from "../GenericFunctions";
import { UseGetDenotify, UseGetPendingAssign, UseGetSROListbyDR, UseGetVSWSVillagebySRO, UseGetVillagebySRO, UseProvideRegNo, UseReqRegNoByVSWS, UsegetRegDocListofSRO, useGetSroList } from "../axios";
import { useAppSelector } from "../redux/hooks";
import { useRouter } from "next/router";

function AssignRegularDocNo() {
    let router = useRouter();
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const [RegDocDetails, setRegDocDetails] = useState({ location: "Urban", SR_CODE: "", SR_NAME: "", VILLAGE_CODE: "", VILLAGE_NAME: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const [LoginData, setLoginData] = useState<any>({});
    const [SROList, setSROList] = useState([]);
    const [VillageList, setVillageList] = useState([]);
    const [RegDocList, setRegDocList] = useState([]);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) { ShowAlert(false, "Invalid Login", "/", "4000"); }
        else {
            let login = Memory[0];
            setLoginData(login);
            if(Memory[0].Status != 'ITINER') {
            if (login.role == "SRO") {
                CallSROList();
                CallGetVSWSVillageList(login.SR_CODE)
                setRegDocDetails({ ...RegDocDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME })
            }
            else if (login.role == "VSWS") {
                CallSROList();
                CallGetVSWSVillageList(login.SR_CODE);
                CallPendingAssign(login.SR_CODE);
                setRegDocDetails({ ...RegDocDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME, VILLAGE_CODE: login.VILLAGE_CODE, VILLAGE_NAME: login.VILLAGE_NAME })
            }
        }
        else {
            router.push("/pdeScrutinyList");
        }
        }
    }, [])

    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "RegularNumber") {
            let result: any = InputPopupMemory.result;
            CallProvideRegNo(result.RDOCT_NO, InputPopupMemory.passData)
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    const CallProvideRegNo = async (RDOCT_NO, item) => {
        let data = {
            RDOCT_NO: RDOCT_NO,
            SR_CODE: item.SR_CODE,
            BOOK_NO: item.BOOK_NO,
            REG_YEAR: item.REG_YEAR,
            DOCT_NO: item.DOCT_NO
        }
        let result = await UseProvideRegNo(data);
        if (result.status) {
            ShowAlert(true, "Regular Number Assigned Successfully", "");
            CallGetRegDocListofSRO(RegDocDetails.VILLAGE_CODE)

        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallSROList = async () => {
        let result = await CallingAxios(useGetSroList());
        if (result.status) {
            result.data.map(x => x.OFFICE_NAME = x.SR_NAME)
            setSROList(Sort(result.data, "SR_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const CallGetVSWSVillageList = async (SR_CD) => {
        let result = await CallingAxios(UseGetVSWSVillagebySRO(SR_CD));
        if (result.status) {
            setVillageList(Sort(result.data, "VILLAGE_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const tableData = [
        {
            surveyno: 'User Name',
            subsurveyno: 2320,
            plotno: 2022,
            extent: '2023',
            units: 'User Name',
            prohibitedunder: 2320,
            holdername: 2022,
            number: '2023',
            date: "04042023",
            reference: "abc",
        }
    ]

    const currentTableData = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return RegDocList.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, RegDocList]);

    const totalPages = Math.ceil(RegDocList.length / PageSize);

    const CallPendingAssign = async (SR_CODE) => {
        let data = {
            sroCode: SR_CODE,
            regYear: 2023,
            status: "R",
        }
        let result: any = await CallingAxios(UseGetPendingAssign(data));
        console.log(result);
        if (result.status) {
            setRegDocList(result.data)
        }

        else { ShowAlert(false, result.message, ""); }
    }

    const OnChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...RegDocDetails };
        if (addName == "SR_NAME") {
            let Selected = SROList.find(x => x.SR_NAME == addValue);
            CallVillageList(Selected.SR_CD);
            TempDetails = { ...TempDetails, SR_CODE: Selected.SR_CD }
        }
        else if (addName == "VILLAGE_NAME") {
            let Selected = VillageList.find(x => x.VILLAGE_NAME == addValue);
            TempDetails = { ...TempDetails, VILLAGE_CODE: Selected.VILLAGE_CODE }
            CallGetRegDocListofSRO(Selected.VILLAGE_CODE)
        }
        setRegDocDetails({ ...TempDetails, [addName]: addValue })

    }

    const CallVillageList = async (SR_CD) => {
        let data = {
            sroCode: SR_CD,
            type: RegDocDetails.location == "Rural" ? "R" : "U"
        }
        let result = await CallingAxios(UseGetVillagebySRO(data));
        if (result.status) {
            setVillageList(Sort(result.data, ""));
        }
    };

    const CallGetRegDocListofSRO = async (VILLAGE_CODE) => {
        let data = {
            SR_CODE: RegDocDetails.SR_CODE,
            VSWS_CODE: VILLAGE_CODE
        }
        let result = await CallingAxios(UsegetRegDocListofSRO(data));
        if (result.status) {
            setRegDocList(result.data);
        }
    }

    const CallReqRegNoByVSWS = async (item) => {
        const date = new Date();

        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let currentDate = `${day}-${month}-${year}`
        let data = {
            SR_CODE: item.SR_CODE,
            BOOK_NO: item.BOOK_NO,
            DOCT_NO: item.DOCT_NO,
            REG_YEAR: item.REG_YEAR,
            RYEAR: item.REG_YEAR,
            RDOCT_NO: null,
            REQUESTED_BY: LoginData.EMPL_NAME,
            REQUESTED_ON: currentDate,
            VSWS_CODE: RegDocDetails.VILLAGE_CODE
        }
        let result = await UseReqRegNoByVSWS(data);
        if (result.status) {
            ShowAlert(true, "Document has been Requested for Regular Number", "");
            CallPendingAssign(RegDocDetails.SR_CODE);
        }
    }

    const CallAllot = (item: any) => {
        let inputs = [
            { name: "RDOCT_NO", type: "number", label: "Enter Regular Number", maxLength: 6, required: true, dot: false },
        ];
        ShowInputPopup("Allot New Regular Number", inputs, "RegularNumber", item);
    }
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Assign Regular Doc No</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Assign Regular Doc No</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row>
                                <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableDropDown disabled={true} required={true} onChange={OnChange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"Sub Register Office"} errorMessage={""} keyValue={"SR_NAME"} value={RegDocDetails.SR_NAME} />
                                </Col>
                                <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableDropDown disabled={LoginData.role == "VSWS" ? true : false} required={true} onChange={OnChange} options={VillageList} name={"VILLAGE_NAME"} keyName={"VILLAGE_NAME"} label={"Village Name"} errorMessage={""} keyValue={"VILLAGE_NAME"} value={RegDocDetails.VILLAGE_NAME} />
                                </Col>
                            </Row>
                            <Row>
                                <Col lg={6} md={6} xs={12}>
                                    <h4 className="crop-image-text">{LoginData.role == "VSWS" ? "Request Regular Number (VSWS)" : "Regular Number Allocation (SRO)"}</h4>
                                </Col>
                            </Row>

                            <div className="tableWithPagination table-responsive-xl  ">
                                <table className="tableData listData tableheadBg table  ">
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} className="text-center" >App ID</th>
                                            <th rowSpan={2} className="text-center">Ack No.</th>
                                            <th rowSpan={2} className="text-center">Year</th>
                                            <th rowSpan={2} className="text-center">CS Number</th>
                                            <th rowSpan={2} className="text-center">Presenter Name</th>
                                            <th rowSpan={2} className="text-center">Book No</th>
                                            <th rowSpan={2} className="text-center">Nature of Document</th>
                                            <th rowSpan={2} className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-center">
                                        {currentTableData.map((item: any, i) => {
                                            return (
                                                <tr key={i}>
                                                    <td >{item.APP_ID}</td>
                                                    <td>{item.ACK_NO}</td>
                                                    <td >{item.REG_YEAR}</td>
                                                    <td>{item.DOCT_NO}</td>
                                                    <td>{item.P_NAME}</td>
                                                    <td >{item.BOOK_NO}</td>
                                                    <td >{item.TRANDESC}</td>
                                                    {
                                                        LoginData.role == "VSWS" ? <td width={180} className="px-3"><button className='digital-sign-btn-enable ' style={{ color: "white" }} onClick={() => CallReqRegNoByVSWS(item)} >Request</button></td>
                                                            :
                                                            <td width={180} className="px-3"><button className='digital-sign-btn-enable ' style={{ color: "white" }} onClick={() => CallAllot(item)} >Allot</button></td>}
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <div className="pagination d-flex align-items-center justify-content-end ">
                                    <div className="paginationMain mb-4">
                                        <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                            <li className="PageItems">
                                                Items per page:{" "}
                                                <select className='text-center' value={PageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}>
                                                    {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (<option key={pageSize} value={pageSize}>{pageSize}</option>))}
                                                </select>
                                            </li>
                                            <li className="pagesList">
                                                <a className="page-link">Page {currentPage} of {Math.ceil(RegDocList.length / PageSize)}</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className='paginationMain d-flex'>
                                        <ul className='pagination d-flex'>
                                            <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)} >
                                                <a className="page-link mb-5"  ><Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" /></a>
                                            </li>
                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)} >
                                                <a className="page-link mb-5"> <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" /></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                {/* <Row>
                                    <Col lg={11}></Col>
                                    <Col lg={1}>
                                        <button className='digital-sign-btn-enable'>Denotify</button>
                                    </Col>
                                </Row> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <pre>{JSON.stringify(RegDocList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(VillageList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(SROList,null,2)}</pre> */}
            {/* <pre>{JSON.stringify(LoginData, null, 2)}</pre> */}

        </>
    );
}
export default AssignRegularDocNo;


