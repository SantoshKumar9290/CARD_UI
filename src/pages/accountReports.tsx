import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Button } from "react-bootstrap";
import { getYears } from "../util/CommonFunctions";
import { GetAccountADetailsA, GetAccountCDetails, GetAccountDDetails, getAReportsPDFA, getAReportsPDFB, getAReportsPDFC, getAReportsPDFD, getAReportsPDFG, getAReportsPDFH, getAReportsPDFMin } from "../axios";
import { GetAccountDetails } from "../axios";
import { GetminuteReport } from "../axios";
import { GetAccountBDetails } from "../axios";
import { GetAccountHDetails } from "../axios";
import { useReactToPrint } from 'react-to-print';
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown";
import { useAppSelector } from "../redux/hooks";
import { Router, useRouter } from "next/router";
import { CallingAxios } from "../GenericFunctions";
import TableSelectDate from "../components/TableSelectDate";
import moment from "moment";
import { ShowAlert, CheckStorageData } from "../GenericFunctions";
const accountNames = [
    { label: 'Account A', code: '1' },
    { label: 'Account B', code: '2' },
    { label: 'Account C', code: '3' },
    { label: 'Account D', code: '4' },
    { label: 'Account G', code: '5' },
    { label: 'Account H', code: '6' },
    { label: 'minute Book', code: '7' },
]
function AccountReports() {
    const router = useRouter();
    const yearsArr = useMemo(() => getYears(), []);
    const [formData, setFormData] = useState({ reg_year: "", sr_code: "", accountName: "", fromDate: "", toDate: "" });
    const [showTable, setShowTable] = useState(false);
    const [selectedOption, setSelectedOption] = useState("TRUNCATED_DATE");
    const [scannedReports, setScannedReports] = useState<any>()
    const PDF = useRef();
    const [subRegistrarOffice, setSubRegistrarOffice] = useState("");
    // const [month, setMonth] = useState("");
    const [accountName, setAccountName] = useState("");
    const [AcDetails, setAcDetails] = useState<any>()
    const [AccountReportsAList, setAccountReportsAList] = useState<any>(accountNames);
    const [InputDetails, setInputDetails] = useState<any>({})
    const [Onchange, setOnchange] = useState<any>({})
    let [maxD, setMaxD] = useState<any>(Date)
    let indexVal = 0
    const [values, setValues] = useState({
        first: '',
        second: '',
        third: '',
        input: ''
    });

    const [total, setTotal] = useState(0);
    const [combinedTotal, setCombinedTotal] = useState(0);
    const [inputValue1, setInputValue1] = useState({});
    const [inputValue2, setInputValue2] = useState({});
    const [inputValue3, setInputValue3] = useState({});
    const [inputValue4, setInputValue4] = useState({});
    const [errors, setErrors] = useState({});
    const [isProceedClicked, setIsProceedClicked] = useState(false);
    console.log(values);

    useEffect(() => {
        let cDate: any = new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2, "0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy + '-' + mm + '-' + dd)
    }, [])

    const maxDate = new Date().toLocaleDateString("sv-SE");
    const today = new Date().toISOString().split('T')[0];

    const Loading = useAppSelector((state) => state.common.Loading);
    const handleProceedClick = () => {
        setIsProceedClicked(true);
    };
    const handlePrintClick = () => {
        console.log('Print button clicked');
    };

    const handleChange = (e, index, field) => {
        let numericValue = e.target.value;
        if (Number(numericValue) > 10000000) {
            return;
        }

        if (/^\d*\.?\d*$/.test(numericValue)) {
            setValues(prevValues => {
                const newValues = {
                    ...prevValues,
                    [index]: {
                        ...prevValues[index],
                        [field]: numericValue
                    }
                };
                const first = parseFloat(newValues[index].first || 0);
                const second = parseFloat(newValues[index].second || 0);
                const third = parseFloat(newValues[index].third || 0);
                const input = parseFloat(newValues[index].input || 0);
                newValues[index].sum = (first + second + third).toFixed(2);
                newValues[index].combinedTotal = (parseFloat(newValues[index].sum) + input).toFixed(2);
                return newValues;
            });
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[field];
                return newErrors;
            });
        } else {
            setErrors(prevErrors => ({ ...prevErrors, [field]: 'Value must be numeric and cannot exceed 1 crore' }));
        }
    };
    const handleChanges = (e, index, field) => {
        let newValue = e.target.value;
        if (/^\d*\.?\d*$/.test(newValue)) {
            setValues(prevValues => {
                const newValues = {
                    ...prevValues,
                    [index]: {
                        ...prevValues[index],
                        [field]: newValue
                    }
                };
                const first = parseFloat(newValues[index].first || 0);
                const second = parseFloat(newValues[index].second || 0);
                const third = parseFloat(newValues[index].third || 0);
                const input = parseFloat(newValues[index].input || 0);
                newValues[index].sum = (first + second + third).toFixed(2);
                newValues[index].combinedTotal = (parseFloat(newValues[index].sum) + input).toFixed(2);
                return newValues;
            });
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[field];
                return newErrors;
            });
        } else {
            setErrors(prevErrors => ({ ...prevErrors, [field]: 'Value must be numeric and cannot exceed 1 crore' }));
        }
    };
    const onChange = (e: any) => {
        setShowTable(false)
        let addName = e.target.name;
        let addValue = e.target.value;
        if (addName === 'year') {
            setFormData({
                ...formData,
                [addName]: addValue,
                // month: ''
            });
        } else {
            setFormData({
                ...formData,
                [addName]: addValue

            });
        }
    };

    const handleSubmit = async (e: any) => {
        setIsProceedClicked(true);
        e.preventDefault();
        setValues({
            first: '',
            second: '',
            third: '',
            input: ''
        });
        // const FROM = new Date(formData.fromDate).toLocaleDateString()
        // const TO = new Date(formData.toDate).toLocaleDateString()
        // const FROMDATE = moment(FROM, 'MM/DD/YYYY').format('DD/MM/YYYY')
        // const TODATE = moment(TO, 'MM/DD/YYYY').format('DD/MM/YYYY')
        // const data = {
        //     SR_CODE: (logindata as any).SR_CODE,
        //     ACCOUNT: formData.accountName,
        //     FROM_DATE: FROMDATE,
        //     TO_DATE: TODATE,
        // }
        const data = {
            SR_CODE: (logindata as any).SR_CODE,
            ACCOUNT: formData.accountName,
            FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
            TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
        }

        const dataH = {
            SR_CODE: (logindata as any).SR_CODE,
            ACCOUNT: formData.accountName,
            FROM_DATE: formData.fromDate,
            TO_DATE: formData.toDate,
        }
        let result;
        if (formData.accountName === "1") {
            result = await CallingAxios(GetAccountADetailsA(data));
        }
        else if (formData.accountName === "2") {
            result = await CallingAxios(GetAccountBDetails(data));
        }
        else if (formData.accountName === "3") {
            result = await CallingAxios(GetAccountCDetails(data));
        }
        else if (formData.accountName === "4") {
            result = await CallingAxios(GetAccountDDetails(data));
        }
        else if (formData.accountName === "5") {
            result = await CallingAxios(GetAccountDetails(data));
        }
        else if (formData.accountName === "6") {
            result = await CallingAxios(GetAccountHDetails(dataH));
        }
        else if (formData.accountName === "7") {
            result = await CallingAxios(GetminuteReport(data));
        }
        else {
            console.error("Invalid account name:", formData.accountName);
            return;
        }
        if (result.status) {
            console.log("result", result);
            setScannedReports(result);
            indexVal=0;
            setShowTable(true);
            setSubRegistrarOffice(formData.sr_code);
        } else {
            console.error("API error:", result.error);
        }
    };
    const print = async () => {
        if (formData.accountName === "1") {
            await handlepdfA();
        }
        if (formData.accountName === "2") {
            await handlepdfB();
        }
        if (formData.accountName === "3") {
            await handlepdfC();
        }
        if (formData.accountName === "4") {
            await handlepdfD();
        }
        if (formData.accountName === "5") {
            await handlepdfG();
        }
        if (formData.accountName === "6") {
            await handlepdfH();
        }
        if (formData.accountName === "7") {
            await handlepdfMin();
        }
    }
    console.log("scannedReports", scannedReports);
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });
    const [accountsList, setAccountList] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const filterData = () => {

        if (Array.isArray(accountsList)) {

            return accountsList.filter((item) => {
                return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
            });
        } else {
            return [];
        }
    };
    const handleOptionChange = (event) => {
        setSelectedOption(event.target.value);
    }
    const [logindata, setLoginData] = useState([]);
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            setLoginData(Memory[0]);
            const data = Memory[0];
            setFormData({
                ...formData,
                sr_code: data.SR_CODE
            })
        }
        const sum =
            (parseFloat(values.first) || 0) +
            (parseFloat(values.second) || 0) +
            (parseFloat(values.third) || 0);
        setTotal(sum);
        const combined = total + (parseFloat(values.input) || 0);
        setCombinedTotal(combined);
    }, [values.first, values.second, values.third, total, values.input]);
    const handlepdfA = async () => {
        try {
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                arrayData: scannedReports.data,
                docType: "pdf"
            };
            let result = await CallingAxios(getAReportsPDFA(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfB = async () => {
        try {
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getAReportsPDFB(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfC = async () => {
        try {
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getAReportsPDFC(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfD = async () => {
        try {
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getAReportsPDFD(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfMin = async () => {
        try {
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getAReportsPDFMin(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfG = async () => {
        try {
            const labels = ["slNo", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth1", "slNo1", "second2", "third3", "fourth4", "fifth5", "sixth6", "seventh7", "eighth8", "ninth9", "tenth"];
            const dataArray = [];
            document.querySelectorAll(".accountTable tbody tr").forEach((row, rowIndex) => {
                const rowData = {};
                row.querySelectorAll("td").forEach((cell, cellIndex) => {
                    rowData[labels[cellIndex]] = cell.querySelector("input") ? cell.querySelector("input").value : cell.textContent.trim();
                });
                dataArray.push(rowData);
            });
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
                docType: "pdf",
                dataArray: JSON.stringify(dataArray),
            };
            let result = await CallingAxios(getAReportsPDFG(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handlepdfH = async () => {
        try {
            const labels = ["sno", "date", "SD", "RF", "UC", "accountB", "accountC", "fee", "uc", "HMR", "SMR", "NonJudicialStamps", "JudicialStamps", "CourtFeeStamps", "total", "TransferDuty", "NoofDocuments", "totalrevenue"];
            const dataArray = [];
            document.querySelectorAll(".accountTable tbody tr").forEach((row, rowIndex) => {
                const rowData = {};
                row.querySelectorAll("td").forEach((cell, cellIndex) => {
                    rowData[labels[cellIndex]] = cell.querySelector("input") ? cell.querySelector("input").value : cell.textContent.trim();
                });
                dataArray.push(rowData);
            });
            let data = {
                SR_CODE: (logindata as any).SR_CODE,
                ACCOUNT: formData.accountName,
                FROM_DATE: formData.fromDate,
                TO_DATE: formData.toDate,
                docType: "pdf",
                dataArray: JSON.stringify(dataArray),
            };
            let result = await CallingAxios(getAReportsPDFH(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Successful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }

    };

    const handleInput1 = (event, rowIndex, inputIndex) => {
        let value = event.target.value;
        let numericValue = value.replace(/[^0-9]/g, '');
        setInputValue1(prevState => ({
            ...prevState,
            [rowIndex]: {
                ...prevState[rowIndex],
                [inputIndex]: numericValue
            }
        }));
    };

    const handleInput2 = (event, rowIndex, inputIndex) => {
        let value = event.target.value;
        let numericValue = value.replace(/[^0-9]/g, '');
        setInputValue2(prevState => ({
            ...prevState,
            [rowIndex]: {
                ...prevState[rowIndex],
                [inputIndex]: numericValue
            }
        }));
    };

    const handleInput3 = (event, rowIndex, inputIndex) => {
        let value = event.target.value;
        value = value.replace(/[^a-zA-Z@/]/g, '');
        if (value.length > 100) {
            value = value.substring(0, 100);
        }
        setInputValue3(prevState => ({
            ...prevState,
            [rowIndex]: {
                ...prevState[rowIndex],
                [inputIndex]: value
            }
        }));
    };

    const handleInput4 = (event, rowIndex, inputIndex) => {
        let value = event.target.value;
        value = value.replace(/[^a-zA-Z@/]/g, '');
        if (value.length > 1000) {
            value = value.substring(0, 1000);
        }
        setInputValue4(prevState => ({
            ...prevState,
            [rowIndex]: {
                ...prevState[rowIndex],
                [inputIndex]: value
            }
        }));
    };

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title> Account Details</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Account Details</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className="pageTabsMain">
                                <Row>
                                    <Col lg={2} md={2} xs={12} className="mt-4">
                                        <TableInputText type="text" name="sr_code" value={`${(logindata as any).SR_CODE}`} label={"SRO Code"} errorMessage={""} required={true} disabled={true} onChange={onChange} dot={false} maxLength={4} />
                                    </Col>
                                    < Col lg={2} md={6} xs={12} className="fromDate mt-4">
                                        <TableSelectDate name="fromDate" label="FROM DATE" max={maxD} errorMessage="" value={formData.fromDate} disabled={false} onChange={onChange} placeholder="" required={true} />
                                    </Col>
                                    <Col lg={2} md={6} xs={12} className="fromDate mt-4">
                                        <TableSelectDate name="toDate" label="TO DATE" min={(moment((formData.fromDate)).format("YYYY-MM-DD"))} max={maxD} errorMessage="" value={formData.toDate} disabled={false} onChange={onChange} placeholder="" required={true} />
                                    </Col>
                                    <Col lg={2} md={2} xs={12} className="mt-4">
                                        <TableDropDown required={true} options={AccountReportsAList} name={"accountName"} value={formData.accountName} keyName={"label"} keyValue={"code"} label={"Account Type"} disabled={false} errorMessage={""} onChange={onChange} />
                                    </Col>
                                    <Col lg={2} md={2} sm={12} className="pageNextBtn mb-1 ">
                                        <Button className='next' disabled={formData.fromDate === "" || formData.sr_code === "" || formData.toDate === ""} onClick={handleSubmit}>Proceed</Button>
                                    </Col>
                                    {isProceedClicked && (
                                        <Col lg={2} md={2} sm={12}>
                                            <div className="text-end mt-3 ">
                                                <button onClick={print} className="printButton">Print PDF</button>
                                            </div>
                                        </Col>
                                    )}
                                </Row>
                            </div>

                            {showTable && formData.accountName == "1" && (
                                <div className="table-responsive accounttableInfo w-100" ref={PDF} >
                                    {showTable && (
                                        <div>
                                            <div className="container-fulid">
                                                <div className="row mt-3">
                                                    <Col lg={12} md={12} xs={12}></Col>
                                                    <Col lg={12} md={12} xs={12}>
                                                        <h5 className="text-center pt-4"><b>Account-A</b></h5>
                                                    </Col>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="accountTableInfo">
                                                    <table className="TT2 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={25} className="p-2 text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`}</th>
                                                            </tr>
                                                            <tr>
                                                                <th rowSpan={2} className="vertical-heading">S.No.</th>
                                                                <th rowSpan={2} className="vertical-heading">Date</th>
                                                                <th colSpan={4} className="text-center">Number Of Document</th>
                                                                <th rowSpan={2} className="text-center vertical-heading">Doct.No</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading ">Nature Of Document</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Ag.Land, House, Plot, Apatment.</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Name Of the Applicant</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Challan No/Stock <br />Holding Certificate No:</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Final Taxable Value</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Stamp Value</th>
                                                                <th rowSpan={2} className="text-center p-2 vertical-heading">Regn.Fee</th>
                                                                <th colSpan={1} className="text-center p-2"></th>
                                                                <th colSpan={4} className="text-center p-2">Date Of</th>
                                                                <th colSpan={4} className="text-center p-2">Transfer Duty</th>
                                                            </tr>
                                                            <tr>
                                                                <th className="vertical-heading">Book-1</th>
                                                                <th className="p-2 vertical-heading">Book-2</th>
                                                                <th className="p-2 vertical-heading">Book-3</th>
                                                                <th className="p-2 vertical-heading">Book-4</th>
                                                                <th className="p-2 vertical-heading">User Charges</th>
                                                                <th className="vertical-heading">Purchase of Stamp</th>
                                                                <th className="vertical-heading">Execution</th>
                                                                <th className="p-2 vertical-heading">Registration Of Refusal</th>
                                                                <th className="p-2 vertical-heading">Return</th>
                                                                <th className="p-2 vertical-heading">Value of the document<br /> Liable for Transfer Duty</th>
                                                                <th className="p-2 vertical-heading">Amount of transfer<br /> duty collected</th>
                                                                <th className="p-2 vertical-heading">Name of the <br />local authority</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {scannedReports?.data?.map((items, index) => {
                                                                let book1 = "-", book2 = "-", book3 = "-", book4 = "-";
                                                                switch (items.BOOK_NO) {
                                                                    case 1:
                                                                        book1 = items.BOOK_NO;
                                                                        break;
                                                                    case 2:
                                                                        book2 = items.BOOK_NO;
                                                                        break;
                                                                    case 3:
                                                                        book3 = items.BOOK_NO;
                                                                        break;
                                                                    case 4:
                                                                        book4 = items.BOOK_NO;
                                                                        break;
                                                                    default:
                                                                        break;
                                                                }
                                                                return (
                                                                    <tr key={items.TIME_STAMP}>
                                                                        <td>{index + 1}</td>
                                                                        <td style={{ width: '100px' }}>{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                        <td>{book1}</td>
                                                                        <td>{book2}</td>
                                                                        <td>{book3}</td>
                                                                        <td>{book4}</td>
                                                                        <td>{items.DOCT_NO}</td>
                                                                        <td>{items.TRAN_DESC}</td>
                                                                        <td>{items.CLASS_DESC}</td>
                                                                        <td>{items.P_NAME}</td>
                                                                        <td>{items.RECEIPT_NO}</td>
                                                                        <td>{items.FINAL_TAXABLE_VALUE}</td>
                                                                        <td>{items.SD_PAYABLE}</td>
                                                                        <td>{items.RF_PAYABLE}</td>
                                                                        <td>{500}</td>
                                                                        <td>{moment(items.DT_PURCH_STAMP).format('DD-MM-YYYY')}</td>
                                                                        <td>{moment(items.E_DATE).format('DD-MM-YYYY')}</td>
                                                                        <td>{0}</td>
                                                                        <td>{items.DOC_HANDOVER_TIME}</td>
                                                                        <td>{items.FINAL_TAXABLE_VALUE}</td>
                                                                        <td>{items.TD_PAYABLE}</td>
                                                                        <td>{items.LOCAL_BODY}</td>
                                                                    </tr>
                                                                );
                                                            })}
                                                            <tr>
                                                                <td colSpan={11} style={{ fontWeight: 'bold', textAlign: 'right' }}>Total:</td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.reduce((sum, item) => sum + (item.FINAL_TAXABLE_VALUE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.reduce((sum, item) => sum + (item.SD_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.reduce((sum, item) => sum + (item.RF_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.length * 500}
                                                                </td>
                                                                <td colSpan={4}></td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.reduce((sum, item) => sum + (item.FINAL_TAXABLE_VALUE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports?.data?.reduce((sum, item) => sum + (item.TD_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td colSpan={1}></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                    {scannedReports?.data?.length === 0 && (
                                                        <table className='noDataText6 '>
                                                            <thead>
                                                                <tr>
                                                                    <th colSpan={15}>No Data Available</th>
                                                                </tr>
                                                            </thead>
                                                        </table>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {showTable && formData.accountName == "2" && (
                                <div className="table-responsive accounttableInfo1 w-100" ref={PDF}>
                                    {showTable && (
                                        <div>
                                            <div className="container-fulid">
                                                <div className="row mt-3">
                                                    <Col lg={4} md={2} xs={12}></Col>
                                                    <Col lg={4} md={4} xs={12}>
                                                        <h5 className="text-center pt-4"><b>Account-B</b></h5>
                                                    </Col>
                                                </div>
                                            </div>
                                            <div className="accountTableInfo">
                                                <table className="TT table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th colSpan={13} className="p-2 text-center">
                                                                SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`}
                                                            </th>
                                                        </tr>
                                                        <tr>
                                                            <th rowSpan={2} className="">S.No.</th>
                                                            <th rowSpan={2} className="text-center">Date</th>
                                                            <th rowSpan={2} className="text-center">Book</th>
                                                            <th rowSpan={2} className="text-center">Year</th>
                                                            <th rowSpan={2} className="text-center">Document</th>
                                                            <th rowSpan={2} className="text-center">For the Purpose</th>
                                                            <th rowSpan={2} className="text-center">Amount</th>
                                                            <th rowSpan={2} className="text-center">Date of Completion</th>
                                                            <th rowSpan={2} className="text-center">Cross Reference</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {scannedReports?.data?.map((items, index) => (
                                                            <tr key={items.TIME_STAMP}>
                                                                <td>{index + 1}</td>
                                                                <td style={{ width: '100px' }}>{items.TIME_STAMP}</td>
                                                                <td>{items.DOCT_NO === 999999 ? "-" : items.BOOK_NO}</td>
                                                                <td>{items.DOCT_NO === 999999 ? "-" : items.REG_YEAR}</td>
                                                                <td>{items.DOCT_NO === 999999 ? "-" : items.DOCT_NO}</td>
                                                                <td>{items.ACC_DESC}</td>
                                                                <td>{items.AMOUNT}</td>
                                                                <td>{items.DOC_HANDOVER_TIME === null ? '-' : items.DOC_HANDOVER_TIME}</td>
                                                                <td></td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                                {scannedReports?.data?.length === 0 && (
                                                    <table className='noDataText1'>
                                                        <thead>
                                                            <tr>
                                                                <th colSpan={15}>No Data Available</th>
                                                            </tr>
                                                        </thead>
                                                    </table>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {showTable && formData.accountName == "3" && (
                                <div className="table-responsive accounttableInfo1 w-100" ref={PDF} >
                                    {showTable && (

                                        <div>
                                            <div className="container-fulid">
                                                <div className="row mt-3">
                                                    <Col lg={4} md={2} xs={12}></Col>
                                                    <Col lg={4} md={4} xs={12}>
                                                        <h5 className="text-center pt-4"><b>Account-C</b></h5>
                                                    </Col>
                                                </div>
                                            </div>
                                            <div className="accountTableInfo">
                                                <table className=" TT1 table-responsive table-striped table-bordered my-3 accountTable " style={{ fontSize: "14px" }}>
                                                    <thead >
                                                        <tr>
                                                            <th colSpan={10} className="p-2 text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`}</th>
                                                        </tr>
                                                        <tr>
                                                            <th colSpan={10} className="p-2">COLLECTIONS AND CASH BOOK DISBURSEMENTS</th>
                                                        </tr>
                                                        <tr>
                                                            <th rowSpan={2} className="vertical-heading">S.No.</th>
                                                            <th rowSpan={2} className="text-center" >Date</th>
                                                            <th rowSpan={2} className="text-center" >Particulars of Receipts Including No.of applications Document with year etc., </th>
                                                            <th rowSpan={2} className="text-center">Amount </th>
                                                            <th rowSpan={2} className="text-center">Others Receipts </th>
                                                            <th rowSpan={2} className="text-center">Cross Reference </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {scannedReports?.data?.map((items, index) => (
                                                            <tr key={items.TIME_STAMP}>
                                                                <td>{index + 1}</td>
                                                                <td style={{ width: '100px' }}>{items.TIME_STAMP}</td>
                                                                <td>{items.DOCT_NO} / {items.REG_YEAR}</td>
                                                                <td>{items.CHARGEABLE_VALUE}</td>
                                                                <td>{items.RCPTNO}</td>
                                                                <td>-</td>
                                                            </tr>
                                                        ))}
                                                        {scannedReports?.data?.length > 0 && (
                                                            <tr>
                                                                <td colSpan={3} style={{ fontWeight: 'bold', textAlign: 'right' }}>Total :</td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.CHARGEABLE_VALUE || 0), 0)}
                                                                </td>
                                                                <td colSpan={2}></td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                                {scannedReports?.data?.length === 0 && (
                                                    <table className='noDataText2'>
                                                        <thead>
                                                            <tr >
                                                                <th colSpan={15} >No Data Available</th>
                                                            </tr>
                                                        </thead>
                                                    </table>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {showTable && formData.accountName == "4" && (
                                <div className="table-responsive accounttableInfo w-100" ref={PDF}>
                                    {showTable && (
                                        <div>
                                            <div className="container-fulid">
                                                <div className="row mt-3">
                                                    <Col lg={4} md={2} xs={12}></Col>
                                                    <Col lg={4} md={4} xs={12}>
                                                        <h5 className="text-center pt-4"><b>Account-D</b></h5>
                                                    </Col>
                                                </div>
                                            </div>
                                            <div className="accountTableInfo">
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th colSpan={25} className="p-2 text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`}</th>
                                                        </tr>
                                                        <tr>
                                                            <th rowSpan={2} className="vertical-heading">S.No.</th>
                                                            <th rowSpan={2} className="vertical-heading">Date:</th>
                                                            <th colSpan={3} className="">Serial number of Application</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Year of which the records<br />are to be searched</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Particulars of regarding Application</th>
                                                            <th colSpan={2} className="text-center p-2">Fees paid for Application</th>
                                                            <th colSpan={2} className="text-center p-2">Fees paid for</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">User Charges</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Data of dispatch to<br />other Registration Officers</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Data of completion of search</th>
                                                            <th colSpan={4} className="text-center">Date</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Value of Stamp with<br />the original was Chargeable</th>
                                                            <th rowSpan={2} className="text-center p-2 vertical-heading">Value of Stamp Paper Produced</th>
                                                            <th colSpan={3} className="p-2 ">Date on which copy or<br />encumbrance certificate</th>
                                                            <th rowSpan={2} className="p-2 vertical-heading">Reference to Previous<br />or Subsequent Year</th>
                                                        </tr>
                                                        <tr>
                                                            <th rowSpan={1} className="p-2 vertical-heading">General search</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Single search</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Copy</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Involving searches</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Not involving searches</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Searches</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Copies</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Document book and year to<br />which to search of copy relates<br />or number of encumbrance certificate</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Official for stamp and paper or for<br />additional fees or for reconciliation<br />of discrepancy in ownership for<br />amendment of application</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Fixed for compliance with<br />the call in column (12)</th>
                                                            <th rowSpan={1} className="p-2 vertical-heading">Of production of stamp and paper<br />or payment of additional fees or<br />compliance or refusal to comply<br />which call in column (12)</th>
                                                            <tr>
                                                                <th colSpan={2} className="field">Made ready</th>
                                                            </tr>
                                                            <tr>
                                                                <th className="field1 vertical-heading">Office Copy</th>
                                                                <th className="field2 vertical-heading">Fair or Final Copy</th>
                                                            </tr>
                                                            <th rowSpan={1} colSpan={2} className="p-2 vertical-heading">Delivered or despatched by post</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {(scannedReports && scannedReports.data && (
                                                            (scannedReports.data.EC && scannedReports.data.EC.length > 0) ||
                                                            (scannedReports.data.CC && scannedReports.data.CC.length > 0) ||
                                                            (scannedReports.data.SS && scannedReports.data.SS.length > 0)
                                                        )) ? (
                                                            <>
                                                                {scannedReports?.data?.EC?.map((items, index) => {
                                                                    indexVal = indexVal + 1;
                                                                    return (
                                                                        <tr key={items.TIME_STAMP}>
                                                                            <td>{indexVal}</td>
                                                                            <td style={{ width: '100px' }}>{items.TIME_STAMP}</td>
                                                                            <td>{items.REQUEST_NO}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>{moment(items.STRT_DATE).format('YYYY')}</td>
                                                                            <td>{items.NAME}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>{items.BANKAMOUNT}</td>
                                                                            <td>-</td>
                                                                            <td>20/-</td>
                                                                            <td>-</td>
                                                                            <td>{items.TIME_STAMP}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>20/-</td>
                                                                            <tr>
                                                                                <td className="field1">{items.TIME_STAMP}</td>
                                                                                <td className="field2">{items.TIME_STAMP}</td>
                                                                            </tr>
                                                                            <td colSpan={2}>{items.TIME_STAMP}</td>
                                                                            <td>{items.TIME_STAMP}</td>
                                                                        </tr>
                                                                    )
                                                                })}
                                                                {scannedReports?.data?.CC?.map((items, index) => {
                                                                    indexVal = indexVal + 1;
                                                                    return (
                                                                        <tr key={moment(items.TIME_STAMP).format('DD-MM-YYYY')}>
                                                                            <td>{indexVal}</td>
                                                                            <td style={{ width: '100px' }}>{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>{items.APP_ID}</td>
                                                                            <td>{moment(items.TIME_STAMP).format('YYYY')}</td>
                                                                            <td>{items.REQUESTED_BY}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>200/-</td>
                                                                            <td>20/-</td>
                                                                            <td>-</td>
                                                                            <td>{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                            <td>{items.DOCT_NO}/{items.REG_YEAR}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>20/-</td>
                                                                            <tr>
                                                                                <td className="field1">{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                                <td className="field2">{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                            </tr>
                                                                            <td colSpan={2}>{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                            <td>{moment(items.TIME_STAMP).format('DD-MM-YYYY')}</td>
                                                                        </tr>
                                                                    )
                                                                })}
                                                                {scannedReports?.data?.SS?.map((items, index) => {
                                                                    indexVal = indexVal + 1; 
                                                                    return (
                                                                        <tr key={moment(items.TIME_STAMP).format('DD-MM-YYYY')}>
                                                                            <td>{indexVal}</td>
                                                                            <td style={{ width: '100px' }}>{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                            <td>-</td>
                                                                            <td>{items.C_RECEIPT_NO}</td>
                                                                            <td>-</td>
                                                                            <td>{moment(items.RECEIPT_DATE).format('YYYY')}</td>
                                                                            <td>{items.PARTY_NAME}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>{items.AMOUNT}</td>
                                                                            <td>-</td>
                                                                            <td>20/-</td>
                                                                            <td>-</td>
                                                                            <td>{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>-</td>
                                                                            <td>20/-</td>
                                                                            <tr>
                                                                                <td className="field1">{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                                <td className="field2">{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                            </tr>
                                                                            <td colSpan={2}>{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                            <td>{moment(items.RECEIPT_DATE).format('DD-MM-YYYY')}</td>
                                                                        </tr>
                                                                    )
                                                                })}
                                                                <tr style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                                                                    <td colSpan={7} className="text-right p-2">Total:</td>
                                                                    <td>-</td>
                                                                    <td>-</td>
                                                                    <td>
                                                                        {[
                                                                            ...scannedReports?.data?.EC?.map((item) => Number(item.BANKAMOUNT) || 0),
                                                                            ...scannedReports?.data?.CC?.map(() => 0),
                                                                            ...scannedReports?.data?.SS?.map((item) => Number(item.AMOUNT) || 0),
                                                                        ].reduce((acc, curr) => acc + curr, 0)}
                                                                    </td>
                                                                    <td>
                                                                        {[
                                                                            ...scannedReports?.data?.EC?.map(() => 0),
                                                                            ...scannedReports?.data?.CC?.map(() => 200),
                                                                            ...scannedReports?.data?.SS?.map(() => 0),
                                                                        ].reduce((acc, curr) => acc + curr, 0)}
                                                                    </td>
                                                                    <td>
                                                                        {[
                                                                            ...scannedReports?.data?.EC?.map(() => 20),
                                                                            ...scannedReports?.data?.CC?.map(() => 20),
                                                                            ...scannedReports?.data?.SS?.map(() => 20),
                                                                        ].reduce((acc, curr) => acc + curr, 0)}
                                                                    </td>

                                                                    <td colSpan={7}></td>
                                                                    <td>
                                                                        {[
                                                                            ...scannedReports?.data?.EC?.map(() => 20),
                                                                            ...scannedReports?.data?.CC?.map(() => 20),
                                                                            ...scannedReports?.data?.SS?.map(() => 20),
                                                                        ].reduce((acc, curr) => acc + curr, 0)}
                                                                    </td>
                                                                    <td colSpan={4}></td>
                                                                </tr>
                                                            </>
                                                        ) : (
                                                            <tr>
                                                                <td colSpan={30} className="noDataTextD text-white">No Data Available</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            {showTable && formData.accountName == "5" && (
                                <div>
                                    <div className="container-fulid">
                                        <div className="row mt-3">
                                            <Col lg={4} md={2} xs={12}></Col>
                                            <Col lg={4} md={4} xs={12}>
                                                <h5 className="text-center pt-4"><b>Account-G</b></h5>
                                            </Col>
                                        </div>
                                    </div>
                                    <div className="table-responsive accounttableInfo w-100" ref={PDF} style={{ overflowX: 'auto' }}>
                                        <div className="accountTableInfo">
                                            <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                <thead className="sticky-header-table">
                                                    <tr>
                                                        <th colSpan={20} className="text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`} </th>
                                                        {/* <th colSpan={10}></th> */}
                                                    </tr>
                                                    <tr>
                                                        <th rowSpan={2} className="text-center vertical-heading">S.No.</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Date</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Admitted to Registration</th>
                                                        <th colSpan={2} className="text-center">Scanned and made ready for return</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Un Scanned</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Returned</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Un Claimed</th>
                                                        <th rowSpan={2} className="text-center vertical-heading">Pending</th>

                                                        <th rowSpan={2} style={{ width: '100px', verticalAlign: 'middle' }} className="text-center vertical-heading">
                                                            Power of Attorney attested <br />
                                                            remaining unclaimed
                                                        </th>
                                                        <th colSpan={3} style={{ width: '190px ', }} className="text-center">Certified Copies</th>
                                                        <th colSpan={3} className="text-center">Encumbrance Certificates</th>
                                                        <th rowSpan={4} className="text-center vertical-heading">Record Holding</th>
                                                        <th rowSpan={4} className="text-center vertical-heading">Non Record Holding</th>
                                                        <th rowSpan={4} className="text-center vertical-heading">Initial of Registering Officer</th>
                                                        <th rowSpan={4} className="text-center vertical-heading">Remarks</th>
                                                    </tr>
                                                    <tr>
                                                        <th className="vertical-heading">Total</th>
                                                        <th className="vertical-heading">Scanned</th>
                                                        <th className="vertical-heading">To be Prepared</th>
                                                        <th className="vertical-heading">Prepared</th>
                                                        <th className="vertical-heading">Unclaimed</th>
                                                        <th className="vertical-heading">To be Prepared</th>
                                                        <th className="vertical-heading">Prepared</th>
                                                        <th className="vertical-heading">Unclaimed</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {scannedReports?.data?.map((items, rowIndex, arr) => (

                                                        <tr key={items.TIME_STAMP}>
                                                            <td>{rowIndex !== arr.length - 1 ? rowIndex + 1 : ''}</td>
                                                            <td style={{ width: '100px', verticalAlign: 'middle' }}>{items.ADMITTED_DATE}</td>
                                                            <td style={{ width: '100px', verticalAlign: 'middle' }}>{items.ADMITTEDTOREGISTRATION}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.TOTAL}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.SCANNED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.UNSCANNED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.RETURNED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.UNCCLAIMED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.PENDING}</td>
                                                            <td>
                                                                {rowIndex !== arr.length - 1 ? (
                                                                    <input
                                                                        className="textBox"
                                                                        value={inputValue1[rowIndex]?.[1] || ''}
                                                                        onInput={(e) => handleInput1(e, rowIndex, 1)} maxLength={5}
                                                                    />
                                                                ) : null}
                                                            </td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.TO_BE_PREPARED_CC}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.PREPARED_CC}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.CC_UNCLAIMED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.TO_BE_PREPARED_EC}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.PREPARED_EC}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{items.EC_UNCLAIMED}</td>
                                                            <td style={{ verticalAlign: 'middle' }}>{0}</td>
                                                            <td>
                                                                {rowIndex !== arr.length - 1 ? (
                                                                    <input
                                                                        className="textBox"
                                                                        value={inputValue2[rowIndex]?.[2] || ''}
                                                                        onInput={(e) => handleInput2(e, rowIndex, 2)} maxLength={5}
                                                                    />
                                                                ) : null}
                                                            </td>
                                                            <td>
                                                                {rowIndex !== arr.length - 1 ? (
                                                                    <input
                                                                        className="textBox"
                                                                        value={inputValue3[rowIndex]?.[3] || ''}
                                                                        onChange={(e) => handleInput3(e, rowIndex, 3)}
                                                                    />
                                                                ) : null}
                                                            </td>
                                                            <td>
                                                                {rowIndex !== arr.length - 1 ? (
                                                                    <input
                                                                        className="textBox"
                                                                        value={inputValue4[rowIndex]?.[4] || ''}
                                                                        onChange={(e) => handleInput4(e, rowIndex, 4)}
                                                                    />
                                                                ) : null}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            {scannedReports?.data?.length === 0 && (
                                                <table className="noDataText4">
                                                    <thead>
                                                        <tr>
                                                            <th colSpan={15}>No Data Available</th>
                                                        </tr>
                                                    </thead>
                                                </table>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                            {showTable && formData.accountName == "6" && (

                                <div className="table-responsive accounttableInfo w-100" ref={PDF}>

                                    {showTable && (

                                        <div>

                                            <div className="container-fulid">

                                                <div className="row mt-3">

                                                    <Col lg={4} md={2} xs={12}></Col>

                                                    <Col lg={4} md={4} xs={12}>

                                                        <h5 className="text-center pt-4"><b>Account-H</b></h5>

                                                    </Col>

                                                    {/* <Col lg={4} md={4} xs={12} className='text-end'>

                            <button onClick={handlepdfH} className="printBtn">Print PDF</button>

                          </Col> */}

                                                </div>

                                            </div>

                                            <div className="accountTableInfo">

                                                <table className="TT table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>

                                                    <thead className="sticky-header-table">

                                                        <tr>

                                                            <th colSpan={30} className="text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`} </th>

                                                        </tr>

                                                        <tr>

                                                            <th rowSpan={4} className="text-center">S.No.</th>

                                                            <th rowSpan={4} className="text-center">Date</th>

                                                            <th colSpan={3} className="text-center">Account A</th>

                                                            <th rowSpan={4} className="text-center">Account B</th>

                                                            <th rowSpan={4} className="text-center">Account C</th>

                                                            <th colSpan={2} className="text-center"> Account D</th>

                                                            <th rowSpan={4} className="text-center">HMR</th>

                                                            <th rowSpan={4} className="text-center">SMR</th>

                                                            <th rowSpan={4} className="text-center">Non-Judicial Stamps</th>

                                                            <th rowSpan={4} className="text-center">Judicial Stamps</th>

                                                            <th rowSpan={4} className="text-center">Court Fee Stamps</th>

                                                            <th rowSpan={4} className="text-center">Total</th>

                                                            <th rowSpan={4} className="text-center">Transfer Duty</th>

                                                            <th rowSpan={4} className="text-center">No.of Documents</th>

                                                            <th rowSpan={4} className="text-center">Total Revenue</th>

                                                        </tr>

                                                        <tr>

                                                            <th rowSpan={2} className="text-center">SD</th>

                                                            <th rowSpan={2} className="text-center">RF</th>

                                                            <th rowSpan={2} className="text-center">UC</th>

                                                            <th rowSpan={2} className="text-center">Fee</th>

                                                            <th rowSpan={2} className="text-center">UC</th>

                                                        </tr>

                                                    </thead>

                                                    <tbody>

                                                        {scannedReports?.data?.map((items, index) => (

                                                            <tr key={items.TIME_STAMP}>

                                                                <td>{index + 1}</td>

                                                                <td style={{ width: '100px' }}>{items.TIME_STAMP}</td>

                                                                <td>{items.SD_PAYABLE}</td>

                                                                <td>{items.RF_PAYABLE}</td>

                                                                <td>{items.COUNT * 500}</td>

                                                                <td>{items.TOTAL_AMOUNT}</td>

                                                                <td>{items.TOTAL_CHARGEABLE_VALUE}</td>

                                                                <td>{items.EC_AMOUNT + items.CC_AMOUNT + items.SINGLE_SEARCH}</td>

                                                                <td>{items.USER_CHARGE_EC + items.USER_CHARGE_CC + items.USER_CHARGE_SINGLE}</td>

                                                                <td>{items.HMR_AMOUNT}</td>

                                                                <td>{items.SMR_AMOUNT}</td>

                                                                <td><input className="textBox" name="first" value={values[index]?.first || ''} onChange={(e) => handleChange(e, index, 'first')} type="number" /></td>

                                                                <td><input className="textBox" name="second" value={values[index]?.second || ''} onChange={(e) => handleChange(e, index, 'second')} type="number" /></td>

                                                                <td><input className="textBox" name="third" value={values[index]?.third || ''} onChange={(e) => handleChange(e, index, 'third')} type="number" /></td>

                                                                <td>{parseInt((values[index]?.sum ? values[index]?.sum : 0)) + items.SD_PAYABLE + items.RF_PAYABLE + items.COUNT * 500 + items.TOTAL_AMOUNT + items.TOTAL_CHARGEABLE_VALUE + items.EC_AMOUNT + items.CC_AMOUNT + items.SINGLE_SEARCH + items.USER_CHARGE_EC + items.USER_CHARGE_CC + items.USER_CHARGE_SINGLE + items.HMR_AMOUNT + items.SMR_AMOUNT}</td>

                                                                <td>{items.TD_PAYABLE}</td>

                                                                <td><input className="textBox" value={values[index]?.anotherInput || ''} onChange={(e) => handleChanges(e, index, 'anotherInput')} type="text" maxLength={6} /></td>

                                                                <td>{parseInt((values[index]?.sum ? values[index]?.sum : 0)) + items.SD_PAYABLE + items.TD_PAYABLE + items.RF_PAYABLE + items.COUNT * 500 + items.TOTAL_AMOUNT + items.TOTAL_CHARGEABLE_VALUE + items.EC_AMOUNT + items.CC_AMOUNT + items.SINGLE_SEARCH + items.USER_CHARGE_EC + items.USER_CHARGE_CC + items.USER_CHARGE_SINGLE + items.HMR_AMOUNT + items.SMR_AMOUNT}</td>

                                                            </tr>

                                                        ))}
                                                        {scannedReports?.data?.length > 0 && (
                                                            <tr>
                                                                <td colSpan={1} style={{ fontWeight: 'bold', textAlign: 'right' }}>Total :</td>
                                                                <td colSpan={1}></td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.SD_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.RF_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.COUNT * 500 || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.TOTAL_AMOUNT || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.TOTAL_CHARGEABLE_VALUE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.EC_AMOUNT + item.CC_AMOUNT + item.SINGLE_SEARCH || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.USER_CHARGE_EC + item.USER_CHARGE_CC + item.USER_CHARGE_SINGLE || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.HMR_AMOUNT || 0), 0)}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.SMR_AMOUNT || 0), 0)}
                                                                </td>
                                                                <td colSpan={1}></td>
                                                                <td colSpan={1}></td>
                                                                <td colSpan={1}></td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce(
                                                                        (sum, item, index) =>
                                                                            sum +
                                                                            parseInt((values[index]?.sum ? values[index]?.sum : 0)) +
                                                                            item.SD_PAYABLE +
                                                                            item.RF_PAYABLE +
                                                                            item.COUNT * 500 +
                                                                            item.TOTAL_AMOUNT +
                                                                            item.TOTAL_CHARGEABLE_VALUE +
                                                                            item.EC_AMOUNT +
                                                                            item.CC_AMOUNT +
                                                                            item.SINGLE_SEARCH +
                                                                            item.USER_CHARGE_EC +
                                                                            item.USER_CHARGE_CC +
                                                                            item.USER_CHARGE_SINGLE +
                                                                            item.HMR_AMOUNT +
                                                                            item.SMR_AMOUNT,
                                                                        0
                                                                    )}
                                                                </td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce((sum, item) => sum + (item.TD_PAYABLE || 0), 0)}
                                                                </td>
                                                                <td colSpan={1}></td>
                                                                <td style={{ fontWeight: 'bold' }}>
                                                                    {scannedReports.data.reduce(
                                                                        (sum, item, index) =>
                                                                            sum +
                                                                            parseInt((values[index]?.sum ? values[index]?.sum : 0)) +
                                                                            item.SD_PAYABLE +
                                                                            item.TD_PAYABLE +
                                                                            item.RF_PAYABLE +
                                                                            item.COUNT * 500 +
                                                                            item.TOTAL_AMOUNT +
                                                                            item.TOTAL_CHARGEABLE_VALUE +
                                                                            item.EC_AMOUNT +
                                                                            item.CC_AMOUNT +
                                                                            item.SINGLE_SEARCH +
                                                                            item.USER_CHARGE_EC +
                                                                            item.USER_CHARGE_CC +
                                                                            item.USER_CHARGE_SINGLE +
                                                                            item.HMR_AMOUNT +
                                                                            item.SMR_AMOUNT,
                                                                        0
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        )}

                                                    </tbody>

                                                </table>

                                                {scannedReports?.data?.length === 0 && (

                                                    <table className="noDataTextH mb-3">

                                                        <thead>

                                                            <tr>

                                                                <th colSpan={25}>No Data Available</th>

                                                            </tr>

                                                        </thead>

                                                    </table>

                                                )}

                                            </div>

                                        </div>

                                    )}

                                </div>

                            )}

                            {showTable && formData.accountName === "7" && (

                                <div className="table-responsive accounttableInfo w-100" ref={PDF}>

                                    {showTable && (

                                        <div>

                                            <div className="container-fulid">

                                                <div className="row mt-3">

                                                    <Col lg={4} md={2} xs={12}></Col>

                                                    <Col lg={4} md={4} xs={12}>

                                                        <h5 className="text-center pt-4"><b>Minute Book</b></h5>

                                                    </Col>

                                                    {/* <Col lg={4} md={4} xs={12} className='text-end'>

                            <button onClick={handlepdfMin} className="printBtn">Print PDF</button>

                          </Col> */}

                                                </div>

                                            </div>

                                            <div className="contanier-fulid">

                                                <div className="accountTableInfo">

                                                    <table className="TT2 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>

                                                        <thead>

                                                            <tr>

                                                                <th colSpan={9} className="text-center">SUB-REGISTER OFFICE : {`${(logindata as any).SR_CODE} - ${(logindata as any).SR_NAME}`}</th>

                                                            </tr>

                                                            <tr>

                                                                <th rowSpan={2} className="text-center">S.No</th>

                                                                <th rowSpan={2} className="text-center">Date</th>

                                                                <th rowSpan={2} className="text-center">Number and <br />Date of presence<br /> Of Doct,</th>

                                                                <th rowSpan={2} className="text-center">Pending No</th>

                                                                <th rowSpan={2} className="text-center">Assigning No</th>

                                                                <th rowSpan={2} className="text-center">Reason for Pending</th>

                                                                <th rowSpan={2} className="text-center">Reference to<br />Final disposal</th>

                                                            </tr>

                                                        </thead>

                                                        <tbody>

                                                            {scannedReports?.data?.map((item, index) => (

                                                                <tr key={item.TIME_STAMP}>

                                                                    <td>{index + 1}</td>

                                                                    <td style={{ width: '100px' }}>{item.TIME_STAMP}</td>

                                                                    <td>{item.DOCT_NO}</td>

                                                                    <td>{item.P_NUMBER}</td>

                                                                    <td>{item.RDOCT_NO}</td>

                                                                    <td>{item.PENDING_REMARKS === null ? '-' : item.PENDING_REMARKS}</td>

                                                                    <td>{item.RELEASE_REMARKS === null ? '-' : item.RELEASE_REMARKS}</td>

                                                                </tr>

                                                            ))}

                                                        </tbody>

                                                    </table>

                                                    {scannedReports?.data?.length === 0 && (

                                                        <table className="noDataText5 mb-3">

                                                            <thead>

                                                                <tr>

                                                                    <th colSpan={15}>No Data Available</th>

                                                                </tr>

                                                            </thead>

                                                        </table>

                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                    )}

                                </div>

                            )}
                        </div>
                    </div>
                </div>
                
            </div >
        </div >
    );
}

export default AccountReports;