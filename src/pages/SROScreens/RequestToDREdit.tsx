import React, { ChangeEvent, useEffect, useMemo, useRef, useState, } from "react";
import Head from "next/head";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import TableInputText from "../../components/TableInputText";
import { Row, Col, Form, Nav, Tab, Tabs, OverlayTrigger, Tooltip, Modal, Button, Table } from "react-bootstrap";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, CheckStorageData, DateFormator, DownloadDocument, Loading, ShowAlert, ShowPDFPopup, formatDate, getLocalStorageData, openPdfInNewTab, z } from "../../GenericFunctions";
import { GetSroJobRequestStatus, SubmitRequestForm, UseGetCC, UseGetEditIndexRequestedForm, UseGetEditIndexSROPDFS, UseGetSroJobStatus, UseGetSroJobStatusEditIndex, UseGet_CheckSlip_Doc, UseUpdateRescan, getCheckSlipData, getPartpropertiesnames, saverequestdetails, useGetSroList, verifydetails } from "../../axios";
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
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'CS.NO', 'value': 'DOCT_NO' }, { 'label': 'YEAR', 'value': 'REG_YEAR' }, { 'label': 'Doc No.', 'value': 'RDOCT_NO' }, { 'label': 'RYEAR', 'value': 'RYEAR' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];
function EditIndex() {
    const dispatch = useAppDispatch();
    const [rescanSroData, setrescanSroData] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("RDOCT_NO");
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
    const handleClose2 = () => {
        setShow2(false); cleardata();
        GetSroRescanDetails(selectRescan.SR_CODE)
    };
    const handleShow2 = () => setShow2(true);
    const handleClosedata = () => { setshowdata(false); GetSroRescanDetails(selectRescan.SR_CODE); cleardata(); }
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
    const viewdownloadPdf = async (pdfdata,fileIndex) => {
        console.log(pdfdata, '000000');

        try {
            const fileName = `_${fileIndex}.pdf`;
            let data = {
                SR_CODE: pdfdata.SR_CODE,
                REG_YEAR: pdfdata.REG_YEAR,
                DOCT_NO: pdfdata.DOCT_NO,
                ROWID: pdfdata.ROWID,
                SR_PATH: `${pdfdata.SR_PATH}/${fileName}` // full path with file

            }
            let result = await CallingAxios(UseGetEditIndexSROPDFS(data));
            console.log("result", result);
            console.log("iiiiiiiiiii", result.data);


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
                console.log(url, 'llllllllllllllllllll');

                window.open(url, "_blank");
            }

            else {
                ShowAlert(false, result.message, "");

                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewdownloadPdfForm = async (pdfdata) => {
        console.log(pdfdata, '000000');

        try {
            let data = {
                SR_CODE: pdfdata.SR_CODE,
                REG_YEAR: pdfdata.REG_YEAR,
                DOCT_NO: pdfdata.DOCT_NO,
                BOOK_NO: pdfdata.BOOK_NO,
                REFERENCE_ID: pdfdata.REFERENCE_ID

            }
            let result = await CallingAxios(UseGetEditIndexRequestedForm(data));
            console.log("result", result);
            console.log("iiiiiiiiiii", result.data);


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
                console.log(url, 'llllllllllllllllllll');

                window.open(url, "_blank");
            }

            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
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
                            <th rowSpan={2} className="text-center">CS No.</th>
                            <th rowSpan={2} className="text-center">Reg Doc No.</th>
                            <th rowSpan={2} className="text-center">Reg Year</th>
                            <th rowSpan={2} className="text-center">Book No.</th>
                            <th rowSpan={2} className="text-center">Request Date</th>
                            <th rowSpan={2} className="text-center">Dr Approval Date</th>
                            <th rowSpan={2} className="text-center">Reject Reason</th>
                            <th rowSpan={2} className="text-center">Requested Form</th>
                            <th rowSpan={2} className="text-center">View Attachment</th>
                            <th rowSpan={2} className="text-center">Action Type</th>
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
                            let REFERENCE_ID = get(row, 'original.REFERENCE_ID', '');
                            let SERVICE_TYPE = get(row, 'original.SERVICE_TYPE', '');

                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {row.cells.map((cell, i) => {
                                        console.log(cell.render("Cell"));

                                        return (
                                            <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                        );
                                    })}
                                    <td>
                                        <div
                                            onClick={() => viewdownloadPdfForm(row.original)}
                                            className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center `}
                                        >

                                            <h6 style={{ color: 'blue', fontSize: "15px", fontWeight: "600" }}><a href="#"><u>View Form</u></a></h6>
                                        </div>
                                    </td>
                                     <td>
                                                                                            <div className="d-flex flex-wrap gap-1 p-1">
                                                                                                {[...Array(row.original.FILE_COUNT)].map((_, idx) => (
                                                                                                    <div
                                                                                                        key={idx}
                                                                                                        onClick={() => viewdownloadPdf(row.original, idx + 1)}
                                                                                                        className={`${styles.actionTitle} ${styles.actionbtn} ${styles.singleIcon} text-center`}
                                                                                                        style={{ cursor: 'pointer' }}
                                                                                                    >
                                                                                                        <h6 style={{ color: 'blue', fontSize: "15px", fontWeight: "600" }}>
                                                                                                            <a href="#"><u>View {idx + 1}</u></a>
                                                                                                        </h6>
                                                                                                    </div>
                                                                                                ))}
                                                                                            </div>
                                                                                        </td>
                                    <td className="text-center">{SERVICE_TYPE == 'A' ? 'Add' : SERVICE_TYPE == 'E' ? 'Edit' : SERVICE_TYPE == 'D' ? 'Delete' : SERVICE_TYPE}</td>
                                    <td className="text-center">{StatusValue == 'A' ? 'Accepted' : StatusValue == 'P' ? 'Pending' : StatusValue == 'R' ? 'Rejected' : StatusValue == 'C' ? 'Rejected' : StatusValue == 'S' ? 'Pending from DR' : StatusValue}</td>
                                    <td className="text-center">
                                        {/* <Link href="/UpdateDocument"> */}
                                        {StatusValue === 'A' ? (
                                            <Button onClick={() => EditDocAction(SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO, REFERENCE_ID)} className="Verifybtn">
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
                {(rescanSroData.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3 mt-0'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
    const columns = React.useMemo(() => [
        {

            Header: "1",
            columns: [
                { Header: "Sr code", accessor: "SR_CODE", },
                { Header: " CS No.", accessor: "DOCT_NO", },
                { Header: "Reg Doct No", accessor: "RDOCT_NO", },
                { Header: "Reg Year", accessor: "REG_YEAR", },
                { Header: "Book No", accessor: "BOOK_NO", },
                { Header: "Request Date", accessor: "REQUEST_TIME", Cell: ({ value }) => value ? moment(value).format('DD-MM-YYYY') : "-" },
                { Header: "Action Date", accessor: "RESPONSE_TIME", Cell: ({ value }) => value ? moment(value).format('DD-MM-YYYY') : "-" },
                { Header: "Reason", accessor: "REJECT_REASONS", },
                // { Header: "status", accessor: "STATUS", },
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
    const GetSroRescanDetails = async (SR_CODE) => {
        let data = {
            SR_CODE: SR_CODE,
            EVENT: "2",
        }
        let result: any = await CallingAxios(UseGetSroJobStatusEditIndex(data));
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

    console.log("LoginDetails", LoginDetails)
    const saverequestdetailsnew = async (status) => {
        const date = new Date();
        let day = date.getDate();
        let year = date.getFullYear();
        let Calldata = {
            SR_CODE: LoginDetails.SR_CODE,
            DOCT_NO: getdetailsdata.DOCT_NO,
            BOOK_NO: getdetailsdata.BOOK_NO,
            RDOCT_NO: getdetailsdata.RDOCT_NO,
            REG_YEAR: getdetailsdata.REG_YEAR,
            RYEAR: getdetailsdata.RYEAR,
            REQUEST_BY: `${LoginDetails.EMPL_ID}`,
            REQUEST_TIME: `${day}-${date.toLocaleString("default", { month: "short" })}-${year}`,
            REQUEST_REASONS: selectRescan.REQUEST_REASONS,
            STATUS: status,
            EVENT: "2",
        }
        if (!uploadedFiles.length) {
            ShowAlert(false, 'Please upload support document.', "");
            return;
        }
        if (selectedService === '' || selectedServiceP === '') {
            ShowAlert(false, 'Please select service.', "");
            return;
        }

        const validations = [
            {
                service: '1',
                subService: ['1', '3', '5'],
                condition: () => selectedFields.length === 0,
                message: 'Please select atleast one party to edit.'
            },
            {
                service: '1',
                subService: ['2', '3', '5'],
                condition: () => selectedProperties.length === 0,
                message: 'Please add atleast one property to edit.'
            },
            {
                service: '1',
                subService: ['3', '4'],
                condition: () => linkFields.length === 0,
                message: 'Please select at least one link document to edit.'
            },
            {
                service: '2',
                subService: ['1', '3', '5', '6'],
                condition: () => Object.values(partyCounts).every(v => v === ""),
                message: 'Please add at least one party.'
            },
            {
                service: '2',
                subService: ['2', '3', '5', '7'],
                condition: () => numProperties.length === 0,
                message: 'Please add at least one property.'
            },
            {
                service: '2',
                subService: ['3', '4', '6', '7'],
                condition: () => numLinkDocts.length === 0,
                message: 'Please add at least one link document.'
            },
            // {
            //     service: '2',
            //     subService: ['3', '8'],
            //     condition: () => selectedRepresentativeFields.length === 0,
            //     message: 'Select at least one party to add Representative.'
            // },
            {
                service: '3',
                subService: ['1', '3', '5', '6'],
                condition: () => selectedDeleteFields.length === 0,
                message: 'Please select at least one party to delete.'
            },
            {
                service: '3',
                subService: ['2', '3', '5', '7'],
                condition: () => selectedScheduleFields.length === 0,
                message: 'Please select at least one schedule to delete.'
            },
            {
                service: '3',
                subService: ['3', '4', '6', '7'],
                condition: () => deleteLinkFields.length === 0,
                message: 'Please select at least one link document to delete.'
            }
        ];

        for (const { service, subService, condition, message } of validations) {
            if (selectedService === service && subService.includes(selectedServiceP) && condition()) {
                ShowAlert(false, message, "");
                return;
            }
        }

        let PPData = {
            SR_CODE: LoginDetails.SR_CODE,
            DOCT_NO: getdetailsdata.DOCT_NO,
            BOOK_NO: getdetailsdata.BOOK_NO,
            RDOCT_NO: getdetailsdata.RDOCT_NO,
            REG_YEAR: getdetailsdata.REG_YEAR,
            RYEAR: getdetailsdata.RYEAR,
            REQUEST_BY: `${LoginDetails.EMPL_ID}`,
            REQUEST_TIME: `${day}-${date.toLocaleString("default", { month: "short" })}-${year}`,
            REQUEST_REASONS: selectRescan.REQUEST_REASONS,
            STATUS: status,
            EVENT: "2",

            PartyEdit: selectedFields ? selectedFields : "",
            PropertyEdit: selectedProperties ? selectedProperties : "",
            LinkDoctNumberEdit: linkFields ? linkFields : "",

            PartiesNew: partyCounts ? partyCounts : "",
            PropertiesNew: numProperties ? numProperties : "",
            PropertyType: propertyType ? propertyType : "",
            LinkDoctNumberNew: numLinkDocts ? numLinkDocts : "",
            RepresentativesNew: selectedRepresentativeFields ? selectedRepresentativeFields : "",

            PartyDelete: selectedDeleteFields ? selectedDeleteFields : "",
            PropertyDelete: selectedScheduleFields ? selectedScheduleFields : "",
            LinkDoctDelete: deleteLinkFields ? deleteLinkFields : "",

            FILE: uploadedFiles ? uploadedFiles : "",
            ServiceType: selectedService === '1' ? "E" : selectedService === '2' ? "A" : selectedService === '3' ? "D" : ""






        }
        // let result = await CallingAxios(saverequestdetails(Calldata))
        let result1 = await CallingAxios(SubmitRequestForm(PPData))
        if (result1.status) { handleClosedata(); setSearchTerm("")
            ShowAlert(true, "Request Sent Successfully", "")
            handleClosePreview();
         } else { ShowAlert(false, result1.message, ""); }
        // if (result.status) {
        //     let result1 = await CallingAxios(SubmitRequestForm(PPData));
        //     if (result1.status) {
        //         handleClosedata();
        //         ShowAlert(true, "Request Added Successfully", "");
        //     } else {
        //         ShowAlert(false, result1.message, "");
        //     }
        // } else {
        //     ShowAlert(false, result.message, "");
        // }
    }
    const GetSroRescanRequestDetails = async (SR_CODE, BOOK_NO, REG_YEAR, RDOCT_NO) => {
        let data = {
            SR_CODE: SR_CODE,
            BOOK_NO: BOOK_NO,
            REG_YEAR: REG_YEAR,
            RDOCT_NO: RDOCT_NO,
        }
        let result: any = await CallingAxios(GetSroJobRequestStatus(data));
        console.log(result);
        if (result.status) {
            const responseData = result.data[0];

            // if (responseData?.TRAN_MAJ_CODE === '04' || responseData?.TRAN_MAJ_CODE === '06') {
            //     cleardata()
            //     const msg = responseData.TRAN_MAJ_CODE === '04'
            //         ? "Partition documents are not allowed for edit."
            //         : "Exchange documents are not allowed for edit.";
            //     return ShowAlert(false, msg, "");

            // }
            setgetdetailsdata({ ...getdetailsdata, RYEAR: result.data[0]?.RYEAR, DOCT_NO: result.data[0]?.DOCT_NO, APPID: result.data[0]?.APPID, SR_CODE: result.data[0]?.SR_CODE, BOOK_NO: result.data[0]?.BOOK_NO, REG_YEAR: result.data[0]?.REG_YEAR, RDOCT_NO: result.data[0]?.RDOCT_NO })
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
            localStorage.removeItem('AddDetails');
            localStorage.removeItem('UpdateDocument');
            localStorage.removeItem("enableFreezeDoct");
            localStorage.removeItem("rrn");
            setLoginDetails(Memory[0])
            YearListCreater();
            GetSroRescanDetails(Memory[0].SR_CODE);
            setselectRescan({ ...selectRescan, SR_CODE: Memory[0].SR_CODE, SR_NAME: Memory[0].SR_NAME })
        }
    }, [])

    const filterData = () => {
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
        setselectRescan({ ...selectRescan, BOOK_NO: "", REG_YEAR: "", RDOCT_NO: "", REQUEST_REASONS: "" });
        setPartiesResult([]);
        setPropertiesResult([]);
        setSchedulesResult([]);
        setLinkResult([]);
        setSelectedService('');
        setSelectedServiceP('');
        setSelectedRepresentativeFields([]);
        setUploadedFiles([]);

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
                GetSroRescanRequestDetails(LoginDetails.SR_CODE, selectRescan.BOOK_NO, selectRescan.REG_YEAR, selectRescan.RDOCT_NO)
                setShow2(false)
            }
        }
    }
    const handleProceedClick = () => {
        if (selectRescan.BOOK_NO == "" || selectRescan.RDOCT_NO == "" || selectRescan.REG_YEAR.length !== 4) {
            ShowAlert(false, "Please fill all the required fields properly.", "")
        }
       
        else if (
            rescanSroData?.length > 0 &&
            rescanSroData.some((x: any) =>
                parseInt(x.RDOCT_NO) == parseInt(selectRescan.RDOCT_NO) &&
                parseInt(x.REG_YEAR) == parseInt(selectRescan.REG_YEAR) &&
                parseInt(x.BOOK_NO) == parseInt(selectRescan.BOOK_NO) && x.STATUS !== 'R' && x.STATUS !== 'D' && x.STATUS !== 'C'
            )
        ) {
            handleClosedata();
            return ShowAlert(false, "Request Has Been Already Raised", "");
        } else {
            verifydetailsnew(selectRescan.BOOK_NO, selectRescan.REG_YEAR, LoginDetails.SR_CODE, selectRescan.RDOCT_NO)
        }
    };

    const getCheckSlip = async () => {
        let result = await CallingAxios(getCheckSlipData({ srCode: selectRescan.SR_CODE, docNo: getdetailsdata.DOCT_NO, regYear: getdetailsdata.REG_YEAR, bookNo: selectRescan.BOOK_NO }))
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

    const EditDocAction = async (SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO, REFERENCE_ID) => {
        let data = { SR_CODE, BOOK_NO, REG_YEAR, DOCT_NO, RDOCT_NO, REFERENCE_ID }
        await localStorage.setItem("UpdateDocument", JSON.stringify(data))
        router.push("/UpdateDocument")

    }
    const [selectedService, setSelectedService] = useState('');
    const [selectedServiceP, setSelectedServiceP] = useState('');
    const [partiesResult, setPartiesResult] = useState(null);
    const [propertiesResult, setPropertiesResult] = useState(null);
    const [linkResult, setLinkResult] = useState([]);
    const [schedulesResult, setSchedulesResult] = useState([]);
    const [partiesTitle, setPartiesTitle] = useState([]);
    const [docNature, setDocNature] = useState([]);
    const [schedulesQueryResult, setSchedulesQueryResult] = useState(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploadedFiles, setUploadedFiles] = useState<{ name: string, base64: string }[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null); // <== useRef for file input
    const [previewURL, setPreviewURL] = useState(null);
    const [showPreview, setShowPreview] = useState(false);


    console.log(uploadedFiles, "uploadedFiles");



    const ClearAll = () => {
        setDeleteLinkFields([]);
        SetSelectedScheduleFields([]);
        setSelectedDeleteFields([]);
        SetNumLinkDocts('');
        setPropertyType('');
        SetNumProperties('');
        setPartyCounts([]);
        setLinkFields([]);
        setSelectedProperties([]);
        setSelectedFields([]);
        setSelectedPartyType('');
        setTempPropertyFields([]);
        setSelectedSchedule('');
        setUploadedFiles([]);
    }
    // const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    //     const file = e.target.files?.[0];
    //     if (file) {
    //         const reader = new FileReader();
    //         reader.onloadend = (event: ProgressEvent<FileReader>) => {
    //             const base64String = event.target?.result as string;
    //             const base64WithoutType = base64String.split(',')[1];
    //             setSelectedFile(base64WithoutType);
    //         };
    //         reader.readAsDataURL(file);
    //     }
    // };
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && file.type === "application/pdf") {
            setSelectedFile(file);
        } else {
            alert("Only PDF files are allowed.");
            setSelectedFile(null);
        }
    };
    const handleUpload = () => {
        if (selectedFile) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                const base64WithoutType = base64String.split(',')[1];

                setUploadedFiles(prev => [
                    ...prev,
                    {
                        name: selectedFile.name,
                        file: selectedFile,
                        base64: base64WithoutType,
                    },
                ]);

                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
            };
            reader.readAsDataURL(selectedFile);
        } else {
            alert("Please select a file.");
        }
    };

    const handleRemove = (indexToRemove: number) => {
        const fileToRemove = uploadedFiles[indexToRemove];

        setUploadedFiles(prev => prev.filter((_, index) => index !== indexToRemove));

        if (previewURL) {
            URL.revokeObjectURL(previewURL);
            setPreviewURL(null);
            setShowPreview(false);
        }
    };

    const handleClosePreview = () => {
        setShowPreview(false);
        setPreviewURL(null);
    };
    const handlePreview = (fileWrapper) => {
        setPreviewURL(URL.createObjectURL(fileWrapper.file));
        setShowPreview(true);
    };



    const handleServiceChange = async (selectedOption: any, type: string) => {
        if (type === "SERVICE") {
            setSelectedService(selectedOption);
            setSelectedServiceP('');
            ClearAll();
        } else if (type === "SERVICEP") {
            setSelectedServiceP(selectedOption);
            ClearAll();
            const data = {
                DOCT_NO: getdetailsdata.DOCT_NO,
                REG_YEAR: getdetailsdata.REG_YEAR,
                BOOK_NO: getdetailsdata.BOOK_NO,
                SR_CODE: LoginDetails.SR_CODE,
                EC_NUMBER: 1,


            }
            try {
                if (!partiesResult || partiesResult.length === 0) {
                    let result = await CallingAxios(getPartpropertiesnames(data));
                    if (result.status) {
                        setPartiesResult(result.data.PartiesResult);
                        setPropertiesResult(result.data.PropertiesResult);
                        setLinkResult(result.data.LinkDocResults);
                        setSchedulesResult(result.data.schedulesQueryResult);
                        setPartiesTitle(result.data.PartiesTitleResult);
                        setDocNature(result.data.DocNatureResult);
                        console.log("Fetched Data:", result.data);
                    } else {
                        console.error("API Error:", result);
                    }
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
    };
    const [selectedPartyType, setSelectedPartyType] = useState("");
    const [numExParties, setNumExParties] = useState("");
    const [numClParties, setNumClParties] = useState("");
    const [numProperties, SetNumProperties] = useState("");
    const [propertyType, setPropertyType] = useState("");
    const [numLinkDocts, SetNumLinkDocts] = useState("");




    // Handles the change for the party type dropdown
    const handlePartyTypeChange = (type) => {
        setSelectedPartyType(type);

        setPartyCounts((prev) => {
            const updated = {};

            // Reset all to empty
            for (const key in prev) {
                updated[key] = "";
            }

            return updated;
        });
    };

    // Handles the change for EX parties input
    const handleExPartyChange = (e) => {
        setNumExParties(e.target.value);
    };

    // Handles the change for CL parties input
    const handleClPartyChange = (e) => {
        setNumClParties(e.target.value);
    };
    const [selectedFields, setSelectedFields] = useState([]);
    const [selectedDeleteFields, setSelectedDeleteFields] = useState([]);
    const [selectedRepresentativeFields, setSelectedRepresentativeFields] = useState([]);
    const [selectedScheduleFields, SetSelectedScheduleFields] = useState([]);
    const [selectedPropertyFields, setSelectedPropertyFields] = useState([]);
    const [selectedProperties, setSelectedProperties] = useState([]); // Final stored data
    const [tempPropertyFields, setTempPropertyFields] = useState({}); // Temporary selection
    const [linkFields, setLinkFields] = useState([]); // Temporary selection
    const [deleteLinkFields, setDeleteLinkFields] = useState([]); // Temporary selection
    const [selectedSchedule, setSelectedSchedule] = useState(""); // Store selected schedule




    // const handlePropertyAddingNumberChange = (e) => {
    //     SetNumProperties(e.target.value);
    // };

    const handleCheckboxChange = (event, item) => {
        setSelectedFields(prevState => {
            const [EC_NUMBER, CODE, CODEDESC, ...P_NAME] = item.GROUPCOLUMN.split("-");
            const newEntry = {
                EC_NUMBER,
                CODE,
                CODEDESC,
                P_NAME: P_NAME.join("-"),
                PARTY_TYPE: item.PARTY_TYPE,
                FIRM_NUMBER: item.FIRM_NUMBER ? item.FIRM_NUMBER : ""
            };

            if (event.target.checked) {
                return [...prevState, newEntry];
            } else {
                return prevState.filter(field =>
                    `${field.EC_NUMBER}-${field.CODE}-${field.CODEDESC}-${field.P_NAME}` !== item.GROUPCOLUMN
                );
            }
        });
    };
    // const handleCheckboxChangeDelete = (event, field) => {
    //     setSelectedDeleteFields(prevState => {
    //         if (event.target.checked) {
    //             // Parse the selected field
    //             const [EC_NUMBER, CODE, CODEDESC, ...P_NAME] = field.split("-");
    //             const newEntry = {
    //                 EC_NUMBER,
    //                 CODE,
    //                 CODEDESC,
    //                 P_NAME: P_NAME.join("-") // Join back if name has hyphens
    //             };
    //             return [...prevState, newEntry]; // Add to state
    //         } else {
    //             // Remove only the unchecked entry
    //             return prevState.filter(item =>
    //                 `${item.EC_NUMBER}-${item.CODE}-${item.CODEDESC}-${item.P_NAME}` !== field
    //             );
    //         }
    //     });
    // };
    const handleCheckboxChangeDelete = (event, field) => {
        const [EC_NUMBER, CODE, CODEDESC, ...P_NAME] = field.split("-");
        const partyKey = `${EC_NUMBER}-${CODE}-${CODEDESC}-${P_NAME.join("-")}`;

        setSelectedDeleteFields(prevState => {
            const isChecked = event.target.checked;

            // Simulate next state
            const simulatedNextState = isChecked
                ? [...prevState, { EC_NUMBER, CODE, CODEDESC, P_NAME: P_NAME.join("-") }]
                : prevState.filter(item =>
                    `${item.EC_NUMBER}-${item.CODE}-${item.CODEDESC}-${item.P_NAME}` !== partyKey
                );

            // Get all non-representative parties with the same CODE
            const totalSameCodeParties = partiesResult.filter(
                p => p.CODE === CODE && p.PARTY_TYPE !== 'R'
            ).length;

            // Get how many of them are selected in simulated next state
            const selectedSameCodeCount = simulatedNextState.filter(
                p => p.CODE === CODE
            ).length;

            // Prevent selecting all
            if (isChecked && selectedSameCodeCount >= totalSameCodeParties) {
                ShowAlert(false, `All ${CODEDESC}'s cannot be deleted at once. At least one ${CODEDESC} must remain active.`, "");
                return prevState;
            }

            return simulatedNextState;
        });
    };

    const handleCheckboxChangeRepresentative = (event, item) => {
        const [EC_NUMBER, CODE, CODEDESC, ...P_NAME] = item.GROUPCOLUMN.split("-");
        const parsedEntry = {
            EC_NUMBER,
            CODE,
            CODEDESC,
            P_NAME: P_NAME.join("-"),
            PARTY_TYPE: item.PARTY_TYPE,
            FIRM_NUMBER: item.FIRM_NUMBER || ""
        };

        setSelectedRepresentativeFields(prevState => {
            const isAlreadySelected = prevState.some(
                field =>
                    field.EC_NUMBER === parsedEntry.EC_NUMBER &&
                    field.CODE === parsedEntry.CODE &&
                    field.CODEDESC === parsedEntry.CODEDESC &&
                    field.P_NAME === parsedEntry.P_NAME
            );

            if (event.target.checked && !isAlreadySelected) {
                return [...prevState, parsedEntry];
            } else if (!event.target.checked && isAlreadySelected) {
                return prevState.filter(
                    field =>
                        !(
                            field.EC_NUMBER === parsedEntry.EC_NUMBER &&
                            field.CODE === parsedEntry.CODE &&
                            field.CODEDESC === parsedEntry.CODEDESC &&
                            field.P_NAME === parsedEntry.P_NAME
                        )
                );
            }

            return prevState;
        });
    };




    const handleCheckboxChangeScheduleSelect = (event, scheduleNo) => {
        SetSelectedScheduleFields((prevFields) => {
            if (event.target.checked) {
                // Prevent selecting all items
                if (prevFields.length >= schedulesResult.length - 1) {
                    ShowAlert(false, "All schedules cannot be deleted at once. At least one schedule must remain active.", '');
                    return prevFields;
                }
                return [...prevFields, scheduleNo]; // Add to selection
            } else {
                return prevFields.filter((field) => field !== scheduleNo); // Remove from selection
            }
        });
    };


    const handleCheckboxChangeProperty = (event, field) => {
        setTempPropertyFields(prev => {
            const updatedFields = { ...prev };
            if (event.target.checked) {
                updatedFields[field] = "1"; // Mark as selected
            } else {
                delete updatedFields[field]; // Remove if unchecked
            }
            return updatedFields;
        });
    };
    const handleCheckboxLink = (event, field) => {
        setLinkFields(prevState => {
            if (event.target.checked) {
                // Parse the selected field
                const [L_SRCD, L_BNO, L_DOCTNO, L_REGYEAR, ...L_SCHNO] = field.split("-");
                const newEntry = {
                    L_SRCD,
                    L_BNO,
                    L_DOCTNO,
                    L_REGYEAR,
                    L_SCHNO

                };
                return [...prevState, newEntry]; // Add to state
            } else {
                // Remove only the unchecked entry
                return prevState.filter(item =>
                    `${item.L_SRCD}-${item.L_BNO}-${item.L_DOCTNO}-${item.L_REGYEAR}-${item.L_SCHNO}` !== field
                );
            }
        });
    };
    const handleCheckboxLinkDelete = (event, field) => {
        setDeleteLinkFields(prevState => {
            if (event.target.checked) {
                // Parse the selected field
                const [L_SRCD, L_BNO, L_DOCTNO, L_REGYEAR, L_SCHNO] = field.GROUP_VALUE.split("-");
                const newEntry = {
                    L_SRCD,
                    L_BNO,
                    L_DOCTNO,
                    L_REGYEAR,
                    L_SCHNO,
                    C_SCHNO: field.C_SCHNO,
                    CODE: field.CODE,
                    R_DOCTNO: field.R_DOCTNO,
                    R_YEAR: field.R_YEAR,
                };
                return [...prevState, newEntry]; // Add to state
            } else {
                // Remove only the unchecked entry
                return prevState.filter(item =>
                    `${item.L_SRCD}-${item.L_BNO}-${item.L_DOCTNO}-${item.L_REGYEAR}-${item.L_SCHNO}` !== field
                );
            }
        });
    };



    const handleDropdownChange1 = (e) => {
        setSelectedSchedule(e.target.value); // Store selected schedule number
    };
    const handleAddClick = () => {
        if (!selectedSchedule) {
            ShowAlert(false, "Please select a schedule first!", "");
            return;
        }
        // Check if any property fields are selected
        if (!tempPropertyFields || Object.keys(tempPropertyFields).length === 0) {
            ShowAlert(false, "Please select at least one field for edit!", "");
            return;
        }
        // Check if the selected schedule already exists
        const alreadyExists = selectedProperties.some(
            (entry) => entry.SCHEDULE_NO === selectedSchedule
        );

        if (alreadyExists) {
            ShowAlert(false, `Schedule No ${selectedSchedule} is already added!`, "");
            return;
        }

        // Prepare new entry with selected schedule
        const newEntry = {
            SCHEDULE_NO: selectedSchedule,
            ...tempPropertyFields // Merge selected properties
        };
        setSelectedProperties(prev => [...prev, newEntry]); // Add new entry to state
        setTempPropertyFields({}); // Clear temporary selection
        setSelectedSchedule(""); // Reset dropdown
    };


 let partyTypeOptions = [];
   if (partiesTitle && partiesTitle.length > 0) {
    partyTypeOptions = Object.entries(partiesTitle[0])
        .filter(([key]) => key.startsWith("PARTY") && !key.includes("CODE"))
        .map(([key, label]) => {
            const codeKey = key + "_CODE";
            return {
                value: partiesTitle[0][codeKey],
                label
            };
        });

    // Check TRAN_MAJ_CODE === '04' and filter only CLAIMANT(Partition Documents have only Claimant)
    if (docNature[0]?.TRAN_MAJ_CODE === '04') {
        partyTypeOptions = partyTypeOptions.filter(opt => opt.label.toUpperCase().includes("CLAIMANT"));
    } else {
        // Add "BOTH" only if not TRAN_MAJ_CODE '04' and there are options
        if (partyTypeOptions.length > 0) {
            partyTypeOptions.push({ value: "BOTH", label: "Both" });
        }
    }
}

    const initialPartyCounts = partyTypeOptions.reduce((acc, item) => {
        if (item.value !== "BOTH") acc[item.value] = "";
        return acc;
    }, {});

    const [partyCounts, setPartyCounts] = useState(initialPartyCounts);

    const handlePartyCountChange = (type, value) => {
        setPartyCounts((prev) => ({
            ...prev,
            [type]: value,
        }));
    };


    // --------------------------------------------
    const renderPropertyDetailsForm = (numProperties: string, propertyType: string) => {
        return (
            <div className="EditIndexSubHead">
                <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Add Property Details</span></h6>
                <Row>
                    <Col lg={3} md={4} sm={6} xs={12} className="mb-2">


                        {/* Rural/Urban Dropdown */}
                        <TableDropDown
                            options={[
                                { value: "R", label: "Rural" },
                                { value: "U", label: "Urban" }
                            ]}
                            name="propertyType"
                            keyName="label"
                            keyValue="value"
                            errorMessage={""}
                            label="Select Property Type"
                            value={propertyType}
                            onChange={(e) => handlePropertyTypeChange(e.target.value)}
                            required={false} />
                    </Col>
                    {/* Number of Properties Input */}
                    {propertyType !== "" && (<Col lg={3} md={4} sm={6} xs={12} className="mb-2">
                        <TableInputText
                            type="number"
                            name="numProperties"
                            value={numProperties}
                            label="Number of Schedules"
                            errorMessage=""
                            required={true}
                            disabled={false}
                            onChange={handlePropertyAddingNumberChange}
                            dot={false}
                        />
                    </Col>)}
                </Row>
            </div>
        );
    };

    const handlePropertyAddingNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        SetNumProperties((event.target.value));
    };
    const handlePropertyTypeChange = (value: string) => {
        setPropertyType(value);
        SetNumProperties("");
    };

    const handleLinkDoctAddingNumberChange = (value: string) => {
        SetNumLinkDocts(value);
    };
    // -----------------------------------------------


    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>SR Edit Index</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Request For Edit Index</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Tab.Container >
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                                        <Modal show={show2} onHide={handleClose2} className='documentModal modal-xl ' style={{ paddingTop: "10%" }}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Edit Index Enable Request</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    {/* <div className="col ">
                                                        <h6 className="crop-image-text text-center">SRO Name : 617-KANKIPADU</h6>
                                                    </div> */}

                                                    <Row lg={2} className="mx-3">
                                                        <h5 className="crop-image-text ms-1 ">Basic Details</h5>

                                                    </Row>
                                                    <Row className=" align-items-center mb-5 mx-3">
                                                        <Col lg={2} md={4} sm={12} >
                                                            <TableInputText type="number" name="SR_CODE" value={selectRescan.SR_CODE} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        <Col lg={2} md={3} sm={12} className="mb-2 my-2" >
                                                            <TableDropDown required={true}
                                                                options={[
                                                                    { value: 1, label: 1 },
                                                                    { value: 3, label: 3 },
                                                                    { value: 4, label: 4 },
                                                                ]}
                                                                name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No."} errorMessage={""} disabled={false} onChange={Onchange} value={selectRescan.BOOK_NO} />
                                                        </Col>

                                                        <Col lg={2} md={4} sm={12} >
                                                            <TableInputText type="number" name="RDOCT_NO" value={selectRescan.RDOCT_NO} label={"Reg. Doc No."} errorMessage={""} hideErrorMessaage required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={6} splChar={false} />
                                                        </Col>
                                                        <Col lg={2} md={4} sm={12} >
                                                            <TableInputText type="number" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg. Year"} errorMessage={""} hideErrorMessaage required={true} disabled={false} onChange={Onchange} onPaste={onPaste} dot={false} maxLength={4} minLength={4} splChar={false} allowNeg={false} />
                                                        </Col>
                                                        <Col lg={2} md={4} sm={12} className="pageNextBtn mb-3">
                                                            <Button className='next' onClick={() => { handleProceedClick() }}>Proceed</Button>
                                                        </Col>

                                                        <Col lg={2} md={4} sm={12} className="pageNextBtn mb-3">
                                                            <Button className='clear' onClick={cleardata}>Clear </Button>
                                                        </Col>
                                                    </Row>

                                                </div>
                                            </div>
                                        </Modal>

                                        <Modal show={showdata} onHide={handleClosedata} className='documentModal modal-xl ' style={{ paddingTop: "3%", zIndex: checkslipshow ? 0 : 9999 }}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Edit Index Enable Request</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    <div className="col ">
                                                        <h6 className="crop-image-text text-center">SRO Name : {LoginDetails.SR_CODE}-{LoginDetails.SR_NAME}</h6>
                                                    </div>
                                                    <Row lg={2} className="">
                                                        <h5 className="crop-image-text">Basic Details</h5>

                                                    </Row>
                                                    <Row className=" align-items-center mb-2 ">
                                                        <Col lg={3} md={6} sm={12} >
                                                            <TableInputText type="number" name="SR_CODE" value={selectRescan.SR_CODE} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        <Col lg={3} md={6} sm={12} className="mb-2" >
                                                            <TableDropDown required={true}
                                                                options={[
                                                                    { value: 1, label: 1 },
                                                                    { value: 3, label: 3 },
                                                                    { value: 4, label: 4 },
                                                                ]}
                                                                name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No"} errorMessage={""} disabled={true} onChange={() => { }} value={selectRescan.BOOK_NO} />
                                                        </Col>

                                                        <Col lg={3} md={6} sm={12} >
                                                            <TableInputText type="number" name="RDOCT_NO" value={selectRescan.RDOCT_NO} label={"Reg. Doc No."} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />

                                                        </Col>
                                                        <Col lg={3} md={6} sm={12} >
                                                            <TableInputText type="number" name="REG_YEAR" value={selectRescan.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={true} onChange={() => { }} dot={false} />
                                                        </Col>
                                                        {/* {clear && <Col lg={2} md={2} sm={12} className="pageNextBtn mb-3 ">
                                                            <Button className='next ' onClick={handleProceedClick}>Proceed</Button>
                                                        </Col>}

                                                        {proceed && <Col lg={2} md={2} sm={12} className="pageNextBtn mb-3">
                                                            <Button className='clear' onClick={cleardata}>Clear </Button>
                                                        </Col>} */}
                                                    </Row>

                                                    <Row lg={2} className="">
                                                        <h5 className="crop-image-text ms-1">View Details</h5>
                                                    </Row>

                                                    <Row className="pageNextBtn py-0 my-0">
                                                        <Col xl={2} lg={4} md={6} sm={12} >
                                                            <Button className='next' onClick={() => { getCheckSlip() }}
                                                            // onClick={handleShow3}
                                                            >View Check Slip</Button>
                                                        </Col>
                                                        <Col xl={2} lg={4} md={6} sm={12} >
                                                            <Button className='clear' onClick={handleFetchData}>Document</Button>
                                                        </Col>
                                                    </Row>
                                                    {/* // New service code started--------------------------------------------------------------------------------------------------------------------------------------//                                               */}
                                                    <div>
                                                        <Row lg={2} className="">
                                                            <h5 className="crop-image-text ms-1">Services</h5>
                                                        </Row>
                                                        <Row>
                                                            {/* First Dropdown - Select Edit/Add */}
                                                            <Col lg={3} md={6} sm={12} className="mb-2">
                                                                <TableDropDown
                                                                    required={true}
                                                                    options={[
                                                                        { value: 1, label: "Edit" },
                                                                        { value: 2, label: "Add" },
                                                                        { value: 3, label: "Delete" },
                                                                        // { value: 3, label: "Above All" },
                                                                    ]}
                                                                    name={"SERVICE"}
                                                                    keyName={"label"}
                                                                    keyValue={"value"}
                                                                    label={"Select Action Type"}
                                                                    errorMessage={""}
                                                                    disabled={false}
                                                                    onChange={(e) => handleServiceChange(e.target.value, "SERVICE")}
                                                                    value={selectedService}
                                                                />
                                                            </Col>

                                                            {/* Second Dropdown - Select Parties/Properties (Triggers API) */}
                                                            <Col lg={3} md={6} sm={12} className="mb-2">
                                                                <TableDropDown
                                                                    required={true}
                                                                    options={[
                                                                        { value: 1, label: "Parties" },
                                                                        { value: 8, label: "Representatives (For Existing Parties Only." },
                                                                        { value: 2, label: "Schedules" },
                                                                        { value: 4, label: "Link Documents" },
                                                                        { value: 5, label: "Parties & Schedules" },
                                                                        { value: 6, label: "Parties & Link Documents" },
                                                                        { value: 7, label: "Schedules & Link Documents" },
                                                                        { value: 3, label: "All" }
                                                                    ].filter(option => {
                                                                        if (selectedService === '1') {
                                                                            return option.value !== 6 && option.value !== 7 && option.value !== 4 && option.value !== 3 && option.value !== 8;
                                                                        } if (selectedService === '3') {
                                                                            return option.value !== 8;
                                                                        }
                                                                        return true;

                                                                    })}
                                                                    name={"SERVICEP"}
                                                                    keyName={"label"}
                                                                    keyValue={"value"}
                                                                    label={"Select Data"}
                                                                    errorMessage={""}
                                                                    disabled={false}
                                                                    onChange={(e) => handleServiceChange(e.target.value, "SERVICEP")}
                                                                    value={selectedServiceP}
                                                                />
                                                            </Col>
                                                        </Row>
                                                        {/* Conditional Rendering */}
                                                        {selectedService && selectedServiceP && (
                                                            <div className="mt-3">
                                                                {(selectedService === "1" || selectedService === "3") && (
                                                                    <h5 className="crop-image-text">
                                                                        Tick Mark the Fields which you want to {selectedService === "1" ? "Edit" : "Delete"}
                                                                    </h5>
                                                                )}
                                                                {/*Edit Mode - Show Checkboxes both Parties and Properties*/}
                                                                {selectedService === "1" && (
                                                                    <>
                                                                        {(selectedServiceP === "1" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "6") && (
                                                                            <div className="EditIndexSubHeadParty">

                                                                                <>
                                                                                    <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Edit Party Details</span>- <span className="text-danger">Note:</span><span className="text-primary">1.Format of the Values [EcNumber-EX/CL-PartyName].2.Values shown in red are Representatives.</span></h6>
                                                                                    <Row>
                                                                                        {partiesResult?.map((item, index) => (
                                                                                            <div key={index} className="d-flex align-items-center">
                                                                                                <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                                    <input
                                                                                                        type="checkbox"
                                                                                                        id={`party-${item.GROUPCOLUMN}`}
                                                                                                        name={`party-${item.GROUPCOLUMN}`}
                                                                                                        value={item.GROUPCOLUMN}
                                                                                                        checked={selectedFields.some(field =>
                                                                                                            `${field.EC_NUMBER}-${field.CODE}-${field.CODEDESC}-${field.P_NAME}` === item.GROUPCOLUMN
                                                                                                        )}
                                                                                                        onChange={(e) => handleCheckboxChange(e, item)}
                                                                                                    />
                                                                                                    <label htmlFor={`party-${item.GROUPCOLUMN}`} className="ms-2" style={{ color: item.PARTY_TYPE === 'R' ? 'red' : 'black' }}>
                                                                                                        {item.PARTY_TYPE === 'R' && '(R)-'}{item.GROUPCOLUMN}
                                                                                                    </label>
                                                                                                </Col>
                                                                                            </div>
                                                                                        ))}
                                                                                    </Row>
                                                                                </>
                                                                            </div>)}

                                                                        {(selectedServiceP === "2" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "7") && (
                                                                            <div className="EditIndexSubHead">

                                                                                <>
                                                                                    <h6 className="crop-image-text ms-1 mb-3"><span className="subHeadInEditIndex">Edit Property Details</span></h6>
                                                                                    <Row>{Array.isArray(schedulesResult) && schedulesResult.length > 0 && (
                                                                                        <Col lg={3} md={4} sm={6} xs={12} className="mb-2">
                                                                                            <TableDropDown
                                                                                                required={true}
                                                                                                name="dropdown-schedule"
                                                                                                value={selectedSchedule}
                                                                                                onChange={handleDropdownChange1}
                                                                                                options={schedulesResult}
                                                                                                keyName="SCHEDULE_NO"
                                                                                                keyValue="SCHEDULE_NO"
                                                                                                label="Select Schedule"
                                                                                                errorMessage=""
                                                                                            />
                                                                                        </Col>
                                                                                    )}

                                                                                        {/* Property Checkboxes */}
                                                                                        {propertiesResult?.map((item, index) => (
                                                                                            <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                                <div className="d-flex align-items-center">
                                                                                                    <input
                                                                                                        type="checkbox"
                                                                                                        id={`property-${item.TITLE_NAME}`}
                                                                                                        name={`property-${item.TITLE_NAME}`}
                                                                                                        value={item.TITLE_NAME}
                                                                                                        checked={!!tempPropertyFields[item.TITLE_NAME]} // Check only temporary storage
                                                                                                        onChange={(e) => handleCheckboxChangeProperty(e, item.TITLE_NAME)}
                                                                                                    />
                                                                                                    <label htmlFor={`property-${item.TITLE_NAME}`} className="ms-2">
                                                                                                        {item.TITLE}
                                                                                                    </label>
                                                                                                </div>
                                                                                            </Col>
                                                                                        ))}

                                                                                        {/* Add Button */}

                                                                                        <span style={{ display: 'flex', justifyContent: 'start' }}><Button className="AddButtonInEditIndex" style={{ width: '10%' }} onClick={handleAddClick}>Add</Button></span>

                                                                                        {/* Display Added Data with Remove Option */}
                                                                                        {selectedProperties?.length > 0 && <div className="mt-4">
                                                                                            <h5>Added Properties List For Edit Purpose.</h5>
                                                                                            {selectedProperties.map((entry, index) => (
                                                                                                <div key={index} className="border p-2 mb-2">
                                                                                                    <strong>Schedule No:</strong> {entry.SCHEDULE_NO}
                                                                                                    <ul>
                                                                                                        {Object.entries(entry)
                                                                                                            .filter(([key]) => key !== "SCHEDULE_NO") // Show only properties
                                                                                                            .map(([key]) => (
                                                                                                                <li key={key}>{key}</li>
                                                                                                            ))}
                                                                                                    </ul>
                                                                                                    <div title="Delete Added property" onClick={() => handleRemove(index)} style={{ cursor: "pointer" }}><Image alt="Image" width={22} height={22} src="/card/images/delete-red.svg" />
                                                                                                    </div>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>}

                                                                                    </Row>
                                                                                </>
                                                                            </div>)}
                                                                        {(selectedServiceP === "4" || selectedServiceP === "3" || selectedServiceP === "6" || selectedServiceP === "7") && (
                                                                            <div className="EditIndexSubHead">

                                                                                <>
                                                                                    <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Edit Link Document Details</span>- <span className="text-danger">Note:</span><span className="text-primary">Format of the Link Document Details [SroCode<span className="text-danger">-</span>BookNo<span className="text-danger">-</span>DoctNo<span className="text-danger">-</span>RegYear<span className="text-danger">-</span>ScheduleNo]</span></h6>
                                                                                    {linkResult?.map((item, index) => (
                                                                                        <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                            <div className="d-flex align-items-center">
                                                                                                <input
                                                                                                    type="checkbox"
                                                                                                    id={`link-${item.GROUP_VALUE}`}
                                                                                                    name={`link-${item.GROUP_VALUE}`}
                                                                                                    value={item.GROUP_VALUE}
                                                                                                    checked={linkFields.some(field =>
                                                                                                        `${field.L_SRCD}-${field.L_BNO}-${field.L_DOCTNO}-${field.L_REGYEAR}-${field.L_SCHNO}` === item.GROUP_VALUE
                                                                                                    )}
                                                                                                    onChange={(e) => handleCheckboxLink(e, item.GROUP_VALUE)}
                                                                                                />
                                                                                                <label htmlFor={`link-${item.GROUP_VALUE}`} className="ms-2">
                                                                                                    {item.GROUP_VALUE}
                                                                                                </label>
                                                                                            </div>
                                                                                        </Col>
                                                                                    ))}
                                                                                </>
                                                                            </div>
                                                                        )}
                                                                    </>
                                                                )}

                                                                {/* Adding Mode - Show Table Inputs Parties and Properties*/}
                                                                {selectedService === "2" && (
                                                                    <>
                                                                        {(selectedServiceP === "1" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "6") && (
                                                                            <div className="EditIndexSubHeadParty">
                                                                                <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Add Party Details</span></h6>

                                                                                <div>
                                                                                    <Row>
                                                                                        {/* Party Type Dropdown */}
                                                                                        <Col lg={3} md={4} sm={6} xs={12} className="mb-2">
                                                                                            <TableDropDown
                                                                                                options={partyTypeOptions}
                                                                                                name="partyType"
                                                                                                keyName="label"
                                                                                                keyValue="value"
                                                                                                label="Select Party Type"
                                                                                                value={selectedPartyType}
                                                                                                onChange={(e) => handlePartyTypeChange(e.target.value)}
                                                                                                required={false}
                                                                                                errorMessage={""} />
                                                                                        </Col>

                                                                                        {/* Render dynamic input fields */}
                                                                                        {(selectedPartyType === "BOTH"
                                                                                            ? partyTypeOptions.filter(pt => pt.value !== "BOTH")
                                                                                            : partyTypeOptions.filter(pt => pt.value === selectedPartyType)
                                                                                        ).map((party) => (
                                                                                            <Col key={party.value} lg={3} md={4} sm={6} xs={12} className="mb-2">
                                                                                                <TableInputText
                                                                                                    type="number"
                                                                                                    name={`num_${party.value}`}
                                                                                                    value={partyCounts[party.value]}
                                                                                                    label={`Number of ${party.label} Parties`}
                                                                                                    errorMessage={""}
                                                                                                    required={true}
                                                                                                    disabled={false}
                                                                                                    onChange={(e) => handlePartyCountChange(party.value, e.target.value)}
                                                                                                    dot={false}
                                                                                                />
                                                                                            </Col>
                                                                                        ))}
                                                                                    </Row>

                                                                                </div>
                                                                            </div>)}

                                                                        {(selectedServiceP === "2" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "7") && renderPropertyDetailsForm(numProperties, propertyType)}
                                                                        {(selectedServiceP === "4" || selectedServiceP === "3" || selectedServiceP === "6" || selectedServiceP === "7") && (
                                                                            <div className="EditIndexSubHead">
                                                                                <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Add Link Document Details</span></h6>
                                                                                <Row>
                                                                                    {/* Number of Properties Input */}
                                                                                    <Col lg={3} md={4} sm={6} xs={12} className="mb-2">
                                                                                        <TableInputText
                                                                                            type="number"
                                                                                            name="numLinkDoct"
                                                                                            value={numLinkDocts}
                                                                                            label="Number of Link Documents"
                                                                                            errorMessage=""
                                                                                            required={true}
                                                                                            disabled={false}
                                                                                            onChange={(e) => handleLinkDoctAddingNumberChange(e.target.value)}
                                                                                            dot={false}
                                                                                        />
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>)}
                                                                        {(selectedServiceP === "8" || selectedServiceP === "3") && (
                                                                            <div className="EditIndexSubHeadParty">
                                                                                <h6 className="crop-image-text ms-1">
                                                                                    <span className="subHeadInEditIndex">
                                                                                        Add Representative for Existing Parties
                                                                                    </span>
                                                                                    <span className="text-danger"> Note: </span>
                                                                                    <span className="text-primary">
                                                                                        Select Parties to Add Representatives - Format [EcNumber-EX/CL-PartyName]
                                                                                    </span>
                                                                                </h6>

                                                                                <Row>
                                                                                    {partiesResult
                                                                                        ?.filter((item) => item.PARTY_TYPE !== 'R')
                                                                                        .map((item, index) => {
                                                                                            const [EC_NUMBER, CODE, CODEDESC, ...P_NAME] = item.GROUPCOLUMN.split("-");
                                                                                            const isChecked = selectedRepresentativeFields.some(
                                                                                                (field) =>
                                                                                                    field.EC_NUMBER === EC_NUMBER &&
                                                                                                    field.CODE === CODE &&
                                                                                                    field.CODEDESC === CODEDESC &&
                                                                                                    field.P_NAME === P_NAME.join("-")
                                                                                            );

                                                                                            return (
                                                                                                <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                                    <div className="d-flex align-items-center">
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            id={`party-${item.GROUPCOLUMN}`}
                                                                                                            name={`party-${item.GROUPCOLUMN}`}
                                                                                                            value={item.GROUPCOLUMN}
                                                                                                            checked={isChecked}
                                                                                                            onChange={(e) => handleCheckboxChangeRepresentative(e, item)}
                                                                                                        />
                                                                                                        <label htmlFor={`party-${item.GROUPCOLUMN}`} className="ms-2">
                                                                                                            {item.GROUPCOLUMN}
                                                                                                        </label>
                                                                                                    </div>
                                                                                                </Col>
                                                                                            );
                                                                                        })}
                                                                                </Row>
                                                                            </div>
                                                                        )}

                                                                    </>
                                                                )}
                                                                {/* Delete Mode - Show Table Inputs Parties and Properties*/}
                                                                {selectedService === "3" && (
                                                                    <>
                                                                        {(selectedServiceP === "1" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "6") && (
                                                                            <div className="EditIndexSubHeadParty">
                                                                                <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">
                                                                                    Delete Party Details</span>
                                                                                    <span className="text-danger"> Note: </span>
                                                                                    <span className="text-primary">
                                                                                        Format of the Values [EcNumber-EX/CL-PartyName]
                                                                                    </span>
                                                                                </h6>

                                                                                <Row>
                                                                                    {partiesResult
                                                                                        ?.filter((item) => item.PARTY_TYPE !== 'R')
                                                                                        .map((item, index) => (
                                                                                            <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                                <div className="d-flex align-items-center">
                                                                                                    <input
                                                                                                        type="checkbox"
                                                                                                        id={`party-${item.GROUPCOLUMN}`}
                                                                                                        name={`party-${item.GROUPCOLUMN}`}
                                                                                                        value={item.GROUPCOLUMN}
                                                                                                        checked={selectedDeleteFields.some(
                                                                                                            (field) =>
                                                                                                                `${field.EC_NUMBER}-${field.CODE}-${field.CODEDESC}-${field.P_NAME}` ===
                                                                                                                item.GROUPCOLUMN
                                                                                                        )}
                                                                                                        onChange={(e) => handleCheckboxChangeDelete(e, item.GROUPCOLUMN)}
                                                                                                    />
                                                                                                    <label htmlFor={`party-${item.GROUPCOLUMN}`} className="ms-2">
                                                                                                        {item.GROUPCOLUMN}
                                                                                                    </label>
                                                                                                </div>
                                                                                            </Col>
                                                                                        ))}
                                                                                </Row>
                                                                            </div>
                                                                        )}
                                                                        {(selectedServiceP === "2" || selectedServiceP === "3" || selectedServiceP === "5" || selectedServiceP === "7") && (
                                                                            <div className="EditIndexSubHeadParty">
                                                                                <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Delete Property</span>

                                                                                    <span className="text-danger"> Note: <span className="text-primary">Select the Schedule No which you want to Delete.</span></span>
                                                                                </h6>
                                                                                <Row>
                                                                                    {schedulesResult?.map((item, index) => {
                                                                                        const isChecked = selectedScheduleFields.includes(item.SCHEDULE_NO);

                                                                                        return (
                                                                                            <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                                <div className="d-flex align-items-center">
                                                                                                    <input
                                                                                                        type="checkbox"
                                                                                                        id={`ScheduleNo-${item.SCHEDULE_NO}`}
                                                                                                        name={`ScheduleNo-${item.SCHEDULE_NO}`}
                                                                                                        value={item.SCHEDULE_NO}
                                                                                                        checked={isChecked}
                                                                                                        onChange={(e) => handleCheckboxChangeScheduleSelect(e, item.SCHEDULE_NO)}
                                                                                                    />
                                                                                                    <label htmlFor={`ScheduleNo-${item.SCHEDULE_NO}`} className="ms-2">
                                                                                                        {item.SCHEDULE_NO}
                                                                                                    </label>
                                                                                                </div>
                                                                                            </Col>
                                                                                        );
                                                                                    })}
                                                                                </Row>



                                                                            </div>
                                                                        )}
                                                                        {(selectedServiceP === "4" || selectedServiceP === "3" || selectedServiceP === "6" || selectedServiceP === "7") && (
                                                                            <div className="EditIndexSubHead">

                                                                                <>
                                                                                    <h6 className="crop-image-text ms-1"><span className="subHeadInEditIndex">Delete Link Document Details</span>- <span className="text-danger">Note:</span><span className="text-primary">Format of the Link Document Details [SroCode<span className="text-danger">-</span>BookNo<span className="text-danger">-</span>DoctNo<span className="text-danger">-</span>RegYear<span className="text-danger">-</span>ScheduleNo]</span></h6>
                                                                                    {linkResult.length > 0 && linkResult?.map((item, index) => (
                                                                                        <Col lg={3} md={4} sm={6} xs={12} key={index} className="mb-2">
                                                                                            <div className="d-flex align-items-center">
                                                                                                <input
                                                                                                    type="checkbox"
                                                                                                    id={`link-${item.GROUP_VALUE}`}
                                                                                                    name={`link-${item.GROUP_VALUE}`}
                                                                                                    value={item.GROUP_VALUE}
                                                                                                    checked={deleteLinkFields.some(field =>
                                                                                                        `${field.L_SRCD}-${field.L_BNO}-${field.L_DOCTNO}-${field.L_REGYEAR}-${field.L_SCHNO}` === item.GROUP_VALUE
                                                                                                    )}
                                                                                                    onChange={(e) => handleCheckboxLinkDelete(e, item)}
                                                                                                />
                                                                                                <label htmlFor={`link-${item.GROUP_VALUE}`} className="ms-2">
                                                                                                    {item.GROUP_VALUE}
                                                                                                </label>
                                                                                            </div>
                                                                                        </Col>
                                                                                    ))}
                                                                                </>
                                                                            </div>
                                                                        )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>

                                                        {/* // New service code endend-------------------------------------------------------------------------------------------------------------------------------------//                                                     */}
                                                        {selectRescan.showdata && selectRescan.showImageAndDownload && selectRescan.imageUrl && (
                                                            <div className='text-center text-primary'>
                                                                {/* <img src={`data:image/tiff;base64,${formState.imageUrl}`} alt="Fetched img" style={{ maxWidth: '30%' }} onError={(e) => console.error('Image load error:', e)} /> */}
                                                                <h6 className='my-3'> <a href={`data:image/tiff;base64,${selectRescan.imageUrl}`} className='text-decoration-underline'
                                                                    download={`${selectRescan.SR_CODE}_${selectRescan.BOOK_NO}_${selectRescan.REG_YEAR}_${selectRescan.RDOCT_NO}.tiff`}
                                                                > Click here to Download Image</a></h6>
                                                            </div>
                                                        )}
                                                        {selectRescan.pdfUrl && selectRescan.showImageAndDownload && selectRescan.pdfUrl && (
                                                            <div>
                                                                <div className='font-weight-900'><a className="rounded  mt-2" href={selectRescan.pdfUrl} target="_blank" rel="noopener noreferrer">
                                                                    <h6 className='my-3 text-center text-primary text-decoration-underline'>Click here to Open PDF</h6>
                                                                </a></div>
                                                            </div>
                                                        )}

                                                    </div>
                                                    <Row className="justify-content-center mt-2">
                                                        <Col lg={12} md={6} sm={6} >
                                                            <div className="uploadeditInputCon mb-3 col-lg-3">
                                                            <label className="form-label fw-bold">
                                                                Upload Document(s) <span className="text-danger">*</span>
                                                            </label>
                                                            <input
                                                                type="file"
                                                                className="form-control"
                                                                ref={fileInputRef}
                                                                onChange={handleFileSelect}
                                                                accept=".pdf"
                                                                style={{ backgroundColor: "#f0f5f5", color: "#000" }}
                                                            /> </div>
                                                            {selectedFile && (
                                                                <div className="mt-2">
                                                                    <span className="badge bg-info text-dark">📄 {selectedFile.name}</span>
                                                                </div>
                                                            )}

                                                            <button onClick={handleUpload} disabled={!selectedFile} className="btn btn-primary mt-2">
                                                                Upload Selected File
                                                            </button>

                                                            {uploadedFiles.length > 0 && (
                                                                <div
                                                                    className="d-flex flex-row gap-3 p-2 bg-light rounded border mt-3"
                                                                    style={{
                                                                        overflowX: "auto",
                                                                        whiteSpace: "nowrap",
                                                                        minHeight: "60px",
                                                                    }}
                                                                >
                                                                    {uploadedFiles.map((fileWrapper, index) => (
                                                                        <div
                                                                            key={index}
                                                                            className="d-inline-flex align-items-center bg-white p-2 rounded shadow-sm"
                                                                            style={{ minWidth: "250px", flex: "0 0 auto" }} // 
                                                                        >
                                                                            <span className="me-2 text-truncate" style={{ maxWidth: "110px" }}>
                                                                                📄 {fileWrapper.name}
                                                                            </span>
                                                                            <button
                                                                                onClick={() => handlePreview(fileWrapper)}
                                                                                className="btn btn-sm btn-outline-primary me-2"
                                                                            >
                                                                                👁️
                                                                            </button>
                                                                            <button
                                                                                onClick={() => handleRemove(index)}
                                                                                className="btn btn-sm btn-outline-danger"
                                                                            >
                                                                                ❌
                                                                            </button>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}

                                                            {showPreview && previewURL && (
                                                                <div className="mt-4 border p-2 position-relative" style={{ backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
                                                                    <button onClick={handleClosePreview} className="btn-close position-absolute top-0 end-0 m-2"></button>
                                                                    <h6 className="mb-2">PDF Preview:</h6>
                                                                    <iframe src={previewURL} width="100%" height="500px" style={{ border: "1px solid #ccc", borderRadius: "4px" }} title="PDF Preview"></iframe>
                                                                </div>
                                                            )}

                                                        </Col>
                                                        <Col lg={6} md={6} xs={6}>
                                                            <Form.Floating>
                                                                <TableInputLongText
                                                                    required={true}
                                                                    name="REQUEST_REASONS"
                                                                    onChange={Onchange}
                                                                    label="Reason for Edit Reg Doc No."
                                                                    value={selectRescan.REQUEST_REASONS}
                                                                    placeholder="Comments"
                                                                />
                                                            </Form.Floating>
                                                        </Col>
                                                    </Row>
                                                    <Row className="justify-content-center mb-3">
                                                        <Col lg={4} md={4} xs={12}>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="pageNextBtn d-flex justify-content-center">
                                                            <Button className='clear' onClick={() => { setshowdata(false); cleardata() }}>Cancel </Button>
                                                            <Button className='next' onClick={() => { if (selectRescan.REQUEST_REASONS.trim() != "") { saverequestdetailsnew('P') } else { ShowAlert(false, "Please Enter Request Reasons For Edit", "") } }}>Submit Request</Button>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12}>  </Col>
                                                    </Row>
                                                </div>
                                            </div>
                                        </Modal>
                                        <Modal show={checkslipshow} onHide={checkslipshowdata} className='documentModal modal-xl' style={{ zIndex: 9999 }}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Check Slip</Modal.Title>
                                            </Modal.Header>
                                            {
                                                showReport ? <div className={styles.pdfContainer} ref={modalRef}>
                                                    {!showDetails && <>
                                                        <div className="imgandhead">
                                                            <div className={styles.apHeader}>
                                                                <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                                                                <div>
                                                                    <h3 className="heading">REGISTRATION & STAMPS DEPARTMENT</h3>
                                                                    <h5 className="heading">GOVERNMENT OF ANDHRA PRADESH</h5>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* <div className={styles.docHead}><span>CHECKSLIP</span></div>
                                                        <div className={styles.DandT}>
                                                            <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                                            <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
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
                                                                return <div className={styles.pair} key={`doc_${index}`} style={{ display: 'flex' }}>
                                                                    <div>{o.label}:</div>
                                                                    <div>{value}</div>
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
                                                                            <th>SL NO.</th>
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
                                                                            <th>SL NO.</th>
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
                                                                            <th>SL NO.</th>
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
                                                                <div className={`${styles.heading} heading`} key='6'>Property Details:</div>
                                                                <Table striped bordered hover className={styles.tabStyle}>
                                                                    <thead>
                                                                        <tr>
                                                                            <th>SL NO.</th>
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
                                                                                                            <span className="textOverFlow">{get(s, `${ob.value}`, '--')}</span>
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
                                                                            <th>SL NO.</th>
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
            </div>
        </>
    );
}
export default EditIndex;