import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { getYears } from "../../util/CommonFunctions";
import { UseGetSROEmployeeId, UseGetSROListbyDR, UseUnblockStamps, UsegetCheckdate, UsegetIndentFormFromPde, UseupdateIndentStatus, getBlockedStampsLists, getIndentPDF, getStampDetails, getbalancestampsforwithOutserail, getbalancestampsforwithserail, getcategoryDetails, getdenominationDetails, sendStampData, sendStampDistributionwithSerialno, sendStampDistributionwithoutSerialno, usegetBoxandMaindeatils, usegetStampsFromdataTo, usegetmaindeatils, usepostCitizenSerialNuberDis } from "../../axios";
import { useReactToPrint } from 'react-to-print';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { useAppSelector } from "../../redux/hooks";
import { Router, useRouter } from "next/router";
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import TableInputLongText from "../../components/TableInputLongText";
import moment from "moment";



const options = [
    { label: 'Cash', value: 'CA' },
    { label: 'DD', value: 'DD' },
    { label: 'Challan', value: 'CH' }
];
const options1 = [
    { label: 'Self', value: 'Self' },
    { label: 'Others', value: 'Others' },
]



function SerialCitizenDistribution() {
    const initialRowState = {
        sNo: 1,
        person: '',
        office: '',
        date: '',
        stampName: "",
        category: '',
        type: '',
        deno: '',
        boxNo: '',
        mainFrom: '',
        mainTo: '',
        totalStampsno: '',
        value: '',
        deliveredBy: '',
        main: '',
        cats: [],
        types: [],
        demos: [],
        boxNos: [],
        mainTos: [],
        mainTofromto: [],
        mainFroms: [],
        employees: [],
        empl: [],
        emplid: [],
        unfreeze: ''
    };
    const [empid, setempid] = useState()
    const [rows, setRows] = useState<any>([initialRowState]);
    const [selectedYear, setSelectedYear] = useState("");
    const [YearList, setYearList] = useState([{ label: "", value: "" }])
    const addRow = () => {
        // const newRow = {
        //     ...initialRowState,
        //     sNo: rows.length + 1
        // };
        // setRows([...rows, newRow]);
         let isValidRows = true;
                    for (let i = 0; i < rows.length; i++) {
                        let row = rows[i];
                        if ( !row.category || !row.date
                            || !row.types || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                            ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                            isValidRows = false;
                            return;
                        }
        
                    }
                    if (isValidRows && validateRows(rows, bundle)) {
                        const updatedRows = rows.map(row => ({
                            ...row,
                            isMainFromDisabled: true
                        }));
                        const newRow = {
                            ...initialRowState,
                            sNo: updatedRows.length + 1,
                            isMainFromDisabled: false
                        };
        
                        setRows([...updatedRows, newRow]);
                    }
    };
    const [bundle, setBundle] = useState([]);
    const [freezedtable, setfreezedtable] = useState([]);
    const handleInputChange = async (index, event) => {
        const { name, value } = event.target;
        let newRows = [...rows];
        let currentRow = { ...newRows[index] };
        const validMainFromRegex = /^[0-9]*$/;

        // if ((name === 'mainFrom' || name === 'mainTo') && !validMainFromRegex.test(value)) {
        //     ShowAlert(false, `Invalid input. Only numeric values are allowed in '${name}' field.`, "");
        //     return;
        // }
        if ((name === 'mainFrom' || name === 'mainTo') && (value === '0' || !validMainFromRegex.test(value))) {
            if (value === '0') {
                ShowAlert(false, `Zero is not allowed.`, "");
            } else {
                ShowAlert(false, `Only numeric values are allowed in this field.`, "");
            }
            return;
        }
        currentRow[name] = value;
        if (name === 'mainFrom' || name === 'mainTo' || name === 'deno') {
            const mainFromNum = Number(currentRow.mainFrom) || 0;
            const mainToNum = Number(currentRow.mainTo) || 0;
            if (mainFromNum > 0 && mainToNum > 0) {
                const totalStamps = (mainToNum - mainFromNum) + 1;
                currentRow.totalStampsno = totalStamps.toString();
                const denomination = Number(currentRow.deno) || 0;
                const totalValue = totalStamps * denomination;
                currentRow.value = totalValue.toString();
            } else {
                currentRow.totalStampsno = '0';
                currentRow.value = '0';
            }
        }
        if (name === "stampName") {
            currentRow.category = '';
            currentRow.type = '';
            currentRow.deno = '';
            let resp = await CallingAxios(getcategoryDetails(value));
            let resp2 = await CallingAxios(getdenominationDetails(value));
            currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
            currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
            currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
        } else if (name === 'deno') {
            currentRow.main = '';
            currentRow.mainFrom = '';
            currentRow.mainTo = '';
            currentRow.boxNo = '';
            currentRow.mainFroms = [];
            currentRow.mainTofromto = [];
            setBundle([])
            const posteddata = {
                FROM_OFFICE: drcode,
                DENOMINATION: value,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
            };
            let resp = await CallingAxios(usegetBoxandMaindeatils(posteddata));
            currentRow.boxNos = resp.data.map(x => ({ BUNDLE_NO: x.BUNDLE_NO }));
            // currentRow.mainTos = resp.data.map(x => ({ SNO_MAIN: x.SNO_MAIN }));
        } else if (name === "main") {
            const posteddata = {
                FROM_OFFICE: drcode,
                DENOMINATION: currentRow.deno,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                BUNDLE_NO: currentRow.boxNo,
                SNO_MAIN: value
            };
            let resp = await CallingAxios(usegetStampsFromdataTo(posteddata));
            let result = await CallingAxios(getbalancestampsforwithserail(posteddata))
            setBundle(result.data);
            let mainFroms = [];
            let mainTofromto = [];
            resp.data.forEach(data => {
                const serialNoFrom = data.SERIAL_NO_FROM;
                const serialNoTo = data.SERIAL_NO_TO;
                const currentMainFroms = Array.from({ length: serialNoTo - serialNoFrom + 1 }, (_, i) => serialNoFrom + i);
                mainFroms = [...mainFroms, ...currentMainFroms];
            });
            currentRow.responseData = resp.data;
            currentRow.mainFroms = mainFroms.map(val => ({ SERIAL_NO_FROM: val }));
            const selectedFrom = Number(value);
            const selectedIndex = mainFroms.findIndex(num => num === selectedFrom);

            if (selectedIndex !== -1) {

                currentRow.mainTofromto = mainFroms.slice(selectedIndex).map(val => ({ SERIAL_NO_TO: val }));
            } else {
                currentRow.mainTofromto = [];
            }
        }
        else if (name === 'boxNo') {
            currentRow.main = '';
            currentRow.mainFrom = '';
            currentRow.mainTo = '';
            currentRow.mainFroms = [];
            currentRow.mainTofromto = [];
            currentRow.totalStampsno = ''
            setBundle([])
            const maindata = {
                FROM_OFFICE: drcode,
                DENOMINATION: currentRow.deno,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                BUNDLE_NO: currentRow.boxNo,
            };
            try {
                let resp = await CallingAxios(usegetmaindeatils(maindata));
                if (resp && Array.isArray(resp.data)) {
                    currentRow.mainTos = resp.data.map(x => ({ SNO_MAIN: x.SNO_MAIN }));
                } else {
                    currentRow.mainTos = [];
                }
            } catch (error) {
                console.error("Error fetching main details:", error);
                currentRow.mainTos = [];
            }
        }
        else if (name === "date") {

            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };

            const posteddata = {
                RECEIVED_DATE: formatDate(event.target.value),
                FROM_OFFICE: drcode,
                DENOMINATION: currentRow.deno,

                BUNDLE_NO: currentRow.boxNo,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
            };

            let resp = await CallingAxios(UsegetCheckdate(posteddata));
            if (resp.status) {

            } else {
                ShowAlert(false, resp.message, "");
                currentRow.date = ''
            }
        }


        newRows[index] = currentRow;
        setRows(newRows);
    };
    const [formData, setFormData] = useState<any>({
        partyName: "",
        forWhom: "",
        partyRelationName: "",
        salePartyRelation: "",
        address1: "",
        address2: "",
        modeOfPayment: "",
        ddNumber: '',
        stampname: '',
        ddchallan: '',
        stampcategary: '',
        NoOfstamps: '',
        denomination: '',
        challancash: '',
        reciptnumber: '',
        receiptno: '',
        date: '',
    });

    const handleInputChange1 = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const popupMessage = () => {
        ShowAlert(false, "Please add a row to distribute the data", "");
    }
    const [showData, setshowData] = useState(false);
    const handleSave = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];

                if (!row.category
                    || !row.type || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
                else if (!formData.forWhom || !formData.partyName || !formData.address1) {
                    ShowAlert(false, "Please fill Party Details form", "");
                    isValidRows = false;
                    return;

                }
            }
            if (isValidRows)
                setShowPreview(false)
            handleShow();
        }
    };
    const clearRecord = (index) => {
        setRows(prevRows =>
            prevRows.map((row, i) =>
                i === index ? {
                    ...row,
                    person: '', office: '', date: '', stampName: "", category: '',
                    type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
                    rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
                } : row
            )
        );
    };
    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index).map((row, idx) => ({ ...row, sNo: idx + 1 }))
        setRows(newRows);
    };
    const exit = () => {
        alert('Exit function is not implemented yet.');
    };
    const tooltip = (
        <Tooltip>
            <Form.Floating>
                View
            </Form.Floating>
        </Tooltip>
    );
    const tooltip1 = (
        <Tooltip>
            <Form.Floating>
                <>Delete</>
            </Form.Floating>
        </Tooltip>
    );
    const [StampDetails, setStampDetails] = useState([]);
    const [emplist, setemplist] = useState([]);
    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();
    const [indentdata, setindentdata] = useState([]);
    const [stamppname, setstamppname] = useState([]);
    let [maxD, setMaxD] = useState<any>(Date)
    useEffect(() => {
        getStampDetails()
            .then((response) => {
                setStampDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
        const loginDetails = localStorage.getItem("loginDetails");
        const data = JSON.parse(loginDetails);
        setdrname(data.EMPL_ID)
        setdrcode(data.SR_CODE)
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setdrcode(dataa.SR_CODE);
                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        callgetindentfrom(dataa.SR_CODE);
                        callgetblockedstamps(dataa.SR_CODE);
                    }
                }, 2000);
            }
        };
        fetchData();
        // YearListCreater();
        let cDate: any = new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2, "0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0');
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy + '-' + mm + '-' + dd)
    }, []);
    const callgetindentfrom = async (drcode) => {
        const resultdata = {
            FROM_OFFICE: drcode,
            RECEIPT_NO: ''
        }
        let result = await CallingAxios(UsegetIndentFormFromPde(resultdata));
        if(result && result.data){
            setindentdata(result.data || []);
        }else{
            ShowAlert(false, result.data.message, "");
        }
       
        
        
    }
    const callgetblockedstamps = async (drcode) => {
        const resultdata = {
            FROM_OFFICE: drcode,
        }
        let result = await CallingAxios(getBlockedStampsLists(resultdata));
        if(result.data && result.data !== ''){
            setfreezedtable(result.data || []);
        }
        
    }
    const CallSendStampsData = async () => {
        try {

            // const handleunfreeze = async (item: any) => {
            //     const resultdata = {
            //         NUMBER: rows.map((row) => row.unfreeze),
            //         FROM_OFFICE: drcode,
            //         STAMP_CODE: item.STAMP_CODE,
            //         DENOMINATION: item.DENOMINATION,
            //         CATEGORY: item.CATEGORY,
            //         TYPE: item.TYPE
            //     }
            //     let result = await CallingAxios(UseUnblockStamps(resultdata));
            //     setvendor(result.data);

            // }


            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            const resultdata = {
                stamps: rows.map((item) => ({
                    NUMBER: item.totalStampsno,
                    FROM_OFFICE: drcode,
                    STAMP_CODE: item.stampName,
                    DENOMINATION: item.deno,
                    CATEGORY: item.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: item.type === "ADHESIVE" ? "1" : "2"
                }))
                // NUMBER: rows[0].totalStampsno,
                // FROM_OFFICE: drcode,
                // STAMP_CODE: rows[0].stampName,
                // DENOMINATION: rows[0].deno,
                // CATEGORY: rows[0].category === "JUDICIAL STAMPS" ? "1" : " 2",
                // TYPE: rows[0].type === "ADHESIVE" ? "1" : "2"
            }
            console.log(resultdata, "resultdata");

            let data = {
                stamps: rows.map((row) => ({
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: formData.partyName,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : " 2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    BUNDLE_NO: row.boxNo,
                    SERIAL_NO_FROM: row.mainFrom,
                    SERIAL_NO_TO: row.mainTo,
                    SNO_MAIN: row.main,
                    STAMP_CODE: row.stampName,
                    FROM_OFFICE: drcode,
                    TO_OFFICE: "CCCC",
                    DELIVERED_BY: drname,
                    INDENT_NO: formData.reciptnumber,
                }))
            };
            let data1 = {
                stampsCitizen: rows.map((row) => ({
                    SDATE: '',
                    INDENT_NO: formData.reciptnumber,
                    PARTY_NAME: formData.partyName,
                    PARTY_RELATION: formData.salePartyRelation,
                    ADDRESS_1: formData.address1,
                    ADDRESS_2: formData.address2,
                    FOR_WHOM: formData.forWhom,
                    SALE_PARTY_RELATION: formData.partyRelationName,
                    ADDRESS_3: '',
                    ADDRESS_4: '',
                    MODE_OF_PAYMENT: formData.modeOfPayment === "CASH" ? "CA" : "CH",
                    DD_CHALLAN_NO: formData.modeOfPayment,
                    DDDATE: detailsdata,
                    BCODE: '',
                    SR_CODE: drcode
                }))
            }
            let data2 = {
                FROM_OFFICE: drcode,
                RECEIPT_NO: details[0].MIS_RECEIPT_NO

            }
            const result = await  CallingAxios(sendStampDistributionwithSerialno(data));
           
           
            if (result.status && result.data && result.data !== "") {
                const [result, result1] = await Promise.all([
                    CallingAxios(UseUnblockStamps(resultdata)),
                    CallingAxios(usepostCitizenSerialNuberDis(data1)),
                    CallingAxios(UseupdateIndentStatus(data2))
                ]);
                handleClose();
                ShowAlert(true, "Stamps have been successfully sold.", "");
                handleClose();
                setRows([]);
                setBundle([]);
                setapplicationData(true)
                setshowData(false)
                CallingAxios(callgetindentfrom(drcode))
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in StampsDistributionDatawithoutserial:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [showPreview, setShowPreview] = useState(false);
    const [applicationData, setapplicationData] = useState(true);
    const [details, setDetails] = useState<any>([]);
    const [detailsdata, setdetailsdata] = useState('');
    const [previewData, setPreviewData] = useState([]);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);
    const handleindentform = async (row) => {
        
        setapplicationData(false)
        setshowData(true);
        setRows([initialRowState]);
        const resultdata = {
            FROM_OFFICE: drcode,
            RECEIPT_NO: row.RECEIPT_NO

        }
        let result = await CallingAxios(UsegetIndentFormFromPde(resultdata));
        if(result && result.data && result.data !== ''){
            const detailData = result.data[0];
            setdetailsdata(result.data[0].DDDATE);
            // console.log(detailData,"detailData");
            const tempdata = result.data;
            setDetails(result.data);
        
       

        // setFormData(detailData)
        setFormData({
            ...formData,
            partyName: detailData.PURCHASER_NAME || "",
            forWhom: detailData.RM_NAME || "",
            partyRelationName: detailData.RM_RELATION || "",
            salePartyRelation: detailData.PUR_RELATION || "",
            address1: detailData.PUR_ADDRESS || "",
            address2: detailData.RM_ADDRESS || "",
            modeOfPayment: detailData.CHALLAN_0R_CASH || "",
            ddNumber: detailData.AMOUNT || '',
            stampname: detailData.STAMP_TYPE || '',
            ddchallan: detailData.AMOUNT || '',
            stampcategary: detailData.STAMP_CATEGORY || '',
            NoOfstamps: detailData.NO_STAMPS || '',
            denomination: detailData.DENOMINATION || '',
            challancash: detailData.CHALLAN_0R_CASH || '',
            reciptnumber: detailData.MIS_RECEIPT_NO || ''
        });
        const updatedRows = rows.map((r, index) => {
            if (index === 0) {
                return {
                    ...r,


                };
            }
            return r;
        });
        setRows(updatedRows);
     }
    }

    console.log(details, "formData");

    const validateRows = (rows, bundle) => {
        const usedRanges = new Map();
        for (let row of rows) {
            const boxNo = row.boxNo;
            const mainFromNum = Number(row.mainFrom) || 0;
            const mainToNum = Number(row.mainTo) || 0;
            const mainNo = row.main;
            if (boxNo === bundle[0].BUNDLE_NO && mainNo === bundle[0].SNO_MAIN) {
                const key = `${boxNo}-${mainNo}`;
                if (!usedRanges.has(key)) {
                    usedRanges.set(key, []);
                }
                const ranges = usedRanges.get(key);
                for (let range of ranges) {
                    if (mainFromNum >= range.mainFrom && mainFromNum <= range.mainTo) {
                        ShowAlert(false, "From Field value has already been used in another row for the same boxNo and mainNo", "");
                        return false;
                    }
                }
                const mainFromRange = bundle.find(b => mainFromNum >= b.SERIAL_NO_FROM && mainFromNum <= b.SERIAL_NO_TO);
                if (!mainFromRange) {
                    ShowAlert(false, "From Field must fall within one of the bundle ranges", "");
                    return false;
                }
                if (mainToNum < mainFromRange.SERIAL_NO_FROM || mainToNum > mainFromRange.SERIAL_NO_TO) {
                    ShowAlert(false, "To Field must fall within the same bundle range as mainFrom", "");
                    return false;
                }
                ranges.push({ mainFrom: mainFromNum, mainTo: mainToNum });
            }
        }

        return true;
    };
    const handlePreview = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            let totalStamps = 0;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if (!row.category || !row.date
                    || !row.type || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
                totalStamps += Number(row.totalStampsno);
            }
            const noStamps = details.reduce((acc, detail) => acc + (detail.NO_STAMPS || 0), 0);

                let citizenindentdata = details

                const totalRowsAmount = rows.reduce((sum, row) => sum + Number(row.value), 0);
                const totalvenderindentAmount = citizenindentdata.reduce((sum, vender) => sum + Number(vender.AMOUNT), 0);
                const isTotalMatch = totalRowsAmount === totalvenderindentAmount;
                const summedRows = rows.reduce((acc, row) => {
                    const key = row.deno;
                    const amount = Number(row.value);
                    acc[key] = (acc[key] || 0) + amount;
                    return acc;
                }, {});

                const isAllstampDenoMatch = Object.entries(summedRows).every(([deno, totalAmount]) =>
                    citizenindentdata.some(citizen =>
                        String(deno) === String(citizen.DENOMINATION) &&
                        String(totalAmount) === String(citizen.AMOUNT)
                    )
                );

                if (!isAllstampDenoMatch) {
                    ShowAlert(false, `Mismatch in requested Indent form: denomination or amount mismatch `, '');
                    return;

                }
                if (!isTotalMatch) {
                    ShowAlert(false, `Please check the total amount`, '');
                    return;
                }

            if (totalStamps !== noStamps) {
                ShowAlert(false, `Total number of stamps (${totalStamps}) does not match the required ${noStamps} stamps.`, "");
                return;
            }

            if (validateRows(rows, bundle)) {

                if (isValidRows)
                    setPreviewData(rows);
                previewopen();
            }
        }


    };
    const PDF = useRef();
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });
    const habdleBack = () => {
        setshowData(false);
        setapplicationData(true)
    }

    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const totalPages = Math.ceil(indentdata.length / PageSize);
    const fetcheddata = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return indentdata.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, indentdata]);
    const [vendor, setvendor] = useState([]);


    
    const [IndentpdfDetails, setIndentpdfDetails] = useState([]);

    const CallGetIndentPDF = async () => {
        try {
            let data = {
                FROM_OFFICE: drcode,
                RECEIPT_NO: formData.receiptno,
                DATE: formData.date ? moment(formData.date).format("DD-MM-YYYY") : ''
            };
            if(!data.RECEIPT_NO || !data.DATE) {
                ShowAlert(false, "Please fill all the fields", "");
        } else  {
            let response = await CallingAxios(getIndentPDF(data));
            // if (result.status) {
            //     ShowAlert(true, "Data Added Successfully", "");
            //     setIndentpdfDetails([])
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
                ShowAlert(true, "Printed Successfully", "");
                setFormData({
                    ...formData,
                    receiptno: '',
                    date: ''
                });
                // Open the PDF in a new tab
                window.open(url);
            }
            else  {
                ShowAlert(false,response.message, "");
            }
        }
        } catch (error) {
            console.error("Error in GetIndentPDF:", error);
            ShowAlert(false, error.message, "");

        }
    };

    // const YearListCreater = () => {
    //     let FinalList: any = [];
    //     let CurrentYear = new Date().getFullYear()
    //     for (let i = Number(CurrentYear); i >= 2024; i--) {
    //       FinalList.push({ label: String(i) })
    //     }
    //     setYearList(FinalList);
    //   }
    //   const onYearChange = (event) => {
    //     setSelectedYear(event.target.value);
    //   }
    

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>sale Serialno with distribution</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                {applicationData && (<>
                    <div className="mainWrapper mt-5 mx-3">
                        <div className="wrapperInner">
                            <div className="AccountDetalis">
                                <h4>Citizen Indent Form Details</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer me-3 ms-4">
                                <div className=" accounttableInfo w-100">
                                    <div>
                                        <div className="table-responsive mt-4 ">

                                            <div><span className="text-danger">Note *</span>Only sold stamp papers can be printed.</div>
                                            <Row>
                                                <Col lg={2} className="mb-2 mt-2">
                                                    <TableInputText
                                                        type="number"
                                                        name="receiptno"
                                                        value={formData.receiptno}
                                                        label={"Enter Receipt No."}
                                                        disabled={false}
                                                        onChange={handleInputChange1}
                                                        errorMessage={""}
                                                        required={false} />
                                                </Col>
                                                 <Col lg={2} className="mb-2 mt-2"><TableSelectDate name="date" label={"Stamp Purchased Date"} max={(moment(moment().toDate())).format("DD-MM-YYYY")} errorMessage={""} value={formData.date}  disabled={false} onChange={handleInputChange1} placeholder={''} required={true}/>
                                                 </Col>
                                                <Col lg={2} className="mb-2 mt-2">
                                                {/* <TableDropDown required={false} onChange={onYearChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={selectedYear} keyValue={"label"} /> */}

                                                </Col>
                                                <Col className="mb-2 mt-2">
                                                    <button className="stampviewBtn" type="submit" onClick={CallGetIndentPDF} >Print</button>
                                                </Col>
                                            </Row>
                                            <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                <thead>
                                                    <tr>
                                                        <th className="text-center p-1" rowSpan={2}>Request ID</th>
                                                        <th className="text-center p-1" rowSpan={2}>Request Name</th>

                                                        <th className="text-center p-1" rowSpan={2}>Payment Type</th>
                                                        <th className="text-center p-1" rowSpan={2}>Action</th>
                                                    </tr>

                                                </thead>
                                                <tbody>
                                                    {indentdata.map((row, index) => (
                                                        <tr key={index}>
                                                            <td>{row.RECEIPT_NO}</td>
                                                            <td>{row.PURCHASER_NAME}</td>
                                                            <td>
                                                                {row.CHALLAN_0R_CASH}
                                                            </td>
                                                            <td className="d-flex justify-content-center">
                                                                <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                    <button className="stampviewBtn" type="submit" onClick={() => handleindentform(row)} >View</button>
                                                                </OverlayTrigger>
                                                            </td>

                                                            <td> </td>

                                                        </tr>
                                                    ))}

                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>

                            </div>



                        </div>

                    </div>
                </>)}

                {showData && (
                    <>
                        <div className="mainWrapper mt-2 ">

                            <div className="wrapperInner">
                                <div className="AccountDetalis">
                                    <h4> Sale Serial No. Citizen Distribution</h4>
                                </div>
                                <Row className='mb-3'>
                                    <Col lg={7} md={8} xs={8}>
                                        <h5 className="text-center "><b>Stamps With Serial Number Citizen Distribution</b></h5>
                                        <div>
                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                <div className="pageTabsMain mx-4">
                                                    <Row className="">
                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            <TableInputText type="text" name='partyName' onChange={handleInputChange1} value={formData.partyName} label="Party Name" required={true} errorMessage="" disabled={true} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            {/* <TableDropDown name='forWhom' onChange={handleInputChange1} required={true} value={formData.forWhom} keyName="label" keyValue="value" errorMessage="" label='for whom' options={} /> */}
                                                            <TableInputText type="text" name='forWhom' onChange={handleInputChange1} required={true} value={formData.forWhom} errorMessage="" label='For Whom' disabled={true} />
                                                        </Col>
                                                    </Row>

                                                    <Row className="">
                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            <TableInputText type="text" name='partyRelationName' onChange={handleInputChange1} value={formData.salePartyRelation} label="Party Relation Name" required={true} errorMessage="" disabled={true} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            <TableInputText type="text" name='salePartyRelation' onChange={handleInputChange1} required={true} value={formData.partyRelationName} errorMessage="" label='Sale Party Relation' disabled={true} />
                                                        </Col>
                                                    </Row>
                                                    <Row className="">
                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            <TableInputLongText label={"Address 1"} placeholder={""} required={true} value={formData.address1} onChange={handleInputChange1} name={"address1"} disabled={true} />
                                                        </Col>

                                                        <Col lg={6} md={6} xs={12} className="mt-4">
                                                            <TableInputLongText label={"Address 2"} placeholder={""} required={true} value={formData.address2} onChange={handleInputChange1} name={"address2"} disabled={true} />
                                                        </Col>
                                                    </Row>


                                                    <Row>
                                                        <div className="documentsTable pageTableMain pageTableContainer float-end">
                                                            <div className=" accounttableInfo scrollable-table w-100 mb-3">
                                                                <table className="table-striped table-bordered accountTable ">
                                                                    <thead>
                                                                        <tr>
                                                                            <th className="text-center p-2">Receipt No</th>
                                                                            <th className="text-center p-2">Stamp Name</th>
                                                                            <th className="text-center p-2">Denomination</th>

                                                                            <th className="text-center p-2">Category</th>
                                                                            <th className="text-center p-2">No of Stamps</th>
                                                                            <th className="text-center p-2">Amount</th>
                                                                        </tr>

                                                                    </thead>

                                                                    <tbody>
                                                                        {details.length > 0 ? (
                                                                            details.map((item, index) => (
                                                                                <tr key={index}>
                                                                                    <td>{item.MIS_RECEIPT_NO}</td>
                                                                                    <td>{item.STAMP_TYPE}</td>
                                                                                    <td>{item.DENOMINATION}</td>
                                                                                    <td>{item.STAMP_CATEGORY}</td>
                                                                                    <td>{item.NO_STAMPS}</td>
                                                                                    <td>{item.AMOUNT}</td>

                                                                                </tr>
                                                                            ))) : (
                                                                            <tr>
                                                                                <td className="text-center" colSpan={3}>no data found.</td>
                                                                            </tr>
                                                                        )}

                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </Row>
                                                </div>

                                            </div>

                                        </div>
                                    </Col>
                                    <Col lg={4} md={4} xs={4}>

                                        <div className="documentsTable pageTableMain pageTableContainer float-end">
                                            <div className=" accounttableInfo scrollable-table w-100">
                                                <h5>Balance Stamps</h5>
                                                <table className="TT1 accountTable mb-3 table-striped table-bordered accountTable ">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2">Box No.</th>
                                                            <th className="text-center p-2"> Main Serial No.</th>
                                                            <th className="text-center p-2">Serial From</th>
                                                            <th className="text-center p-2">Serial To</th>
                                                            <th className="text-center p-2">Count</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {bundle.length > 0 ? (
                                                            bundle.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td>{item.BUNDLE_NO}

                                                                    </td>
                                                                    <td>
                                                                        {item.SNO_MAIN}

                                                                    </td>
                                                                    <td>
                                                                        {item.SERIAL_NO_FROM}

                                                                    </td>
                                                                    <td>
                                                                        {item.SERIAL_NO_TO}

                                                                    </td>
                                                                    <td>{item.SERIAL_NO_TO - item.SERIAL_NO_FROM + 1}</td>
                                                                </tr>
                                                            ))) : (
                                                            <tr>
                                                                <td className="text-center" colSpan={3}>no data found.</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="documentsTable pageTableMain pageTableContainer  float-end">
                                            <div className=" accounttableInfo scrollable-table w-100">

                                                <h5>Freezed Balance Stamps</h5>
                                                <table className="TT1 accountTable table-striped table-bordered accountTable ">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2">Stampname</th>
                                                            <th className="text-center p-2">Denomination</th>
                                                            <th className="text-center p-2">Balance</th>
                                                            {/* <th className="text-center p-2">Unfreeze</th>
                                                            <th className="text-center p-2">Action</th> */}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {freezedtable.length > 0 ? (
                                                            freezedtable.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td>{item.NAME}</td>
                                                                    <td>{item.DENOMINATION}</td>
                                                                    <td>{item.BALANCE}</td>
                                                                    {/* <td> <TableInputText
                                                                        type="text"
                                                                        name="unfreeze"
                                                                        value={rows.unfreeze}
                                                                        label={"Unfreeze"}
                                                                        disabled={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        errorMessage={""}
                                                                        required={false} /></td> */}

                                                                    {/* <td>
                                                                        <button className="stampviewBtn" type="submit" onClick={() => handleunfreeze(item)}>UnFreeze</button>
                                                                    </td> */}
                                                                </tr>
                                                            ))) : (
                                                            <tr>
                                                                <td className="text-center" colSpan={3}>no data found.</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </Col>

                                </Row>
                                <div className="documentsTable pageTableMain pageTableContainer me-3 ms-4">
                                    <div className=" accounttableInfo w-100">
                                        <div>


                                            <div className="table-responsive mt-4 ">
                                                <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            {/* <th className="text-center p-1" colSpan={2}> Received</th> */}

                                                            <th className="text-center p-1" rowSpan={2}>Stamp Name</th>

                                                            <th className="text-center p-1" rowSpan={2}>Category</th>
                                                            <th className="text-center p-1" rowSpan={2}>Type</th>
                                                            <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                            <th className="text-center p-1" rowSpan={2}>Box No.</th>
                                                            <th className="text-center p-1" colSpan={3}>Series</th>
                                                            <th className="text-center p-1" rowSpan={2}>Date</th>
                                                            <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                            <th className="text-center p-1" rowSpan={2}>Action</th>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center p-1" rowSpan={1}>Main</th>
                                                            <th className="text-center p-1" rowSpan={1}>From</th>
                                                            <th className="text-center p-1" rowSpan={1}>To</th>
                                                            <th className="text-center p-1" rowSpan={1}>Number</th>
                                                            <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {rows.map((row, index) => (
                                                            <tr key={index}>


                                                                <td>
                                                                    <TableDropDown
                                                                        required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={StampDetails}
                                                                        name={'stampName'}
                                                                        value={row.stampName}
                                                                        keyName={'NAME'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'CODE'}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <TableDropDown required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.cats}
                                                                        name={'category'}
                                                                        value={row.category}
                                                                        keyName={'CATEGORY'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'CATEGORY'} />
                                                                </td>
                                                                <td>
                                                                    <TableDropDown
                                                                        required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.types}
                                                                        name={'type'}
                                                                        value={row.type}
                                                                        keyName={'TYPE'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'CODE'} />
                                                                </td>
                                                                <td>
                                                                    <TableDropDown required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.demos}
                                                                        name={'deno'}
                                                                        value={row.deno}
                                                                        keyName={'DENOMINATION'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'DENOMINATION'} />
                                                                </td>
                                                                <td>

                                                                    <TableDropDown required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.boxNos}
                                                                        name={'boxNo'}
                                                                        value={row.boxNo}
                                                                        keyName={'BUNDLE_NO'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'BUNDLE_NO'} />
                                                                </td>
                                                                <td>

                                                                    <TableDropDown required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.mainTos}
                                                                        name={'main'}
                                                                        value={row.main}
                                                                        keyName={'SNO_MAIN'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'SNO_MAIN'} />
                                                                </td>
                                                                <td>
                                                                    <TableInputText type="number"
                                                                        name="mainFrom"
                                                                        value={row.mainFrom}
                                                                        label={"From"}
                                                                        dot={true}
                                                                        maxLength={7}
                                                                        disabled={row.isMainFromDisabled}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        errorMessage={""}
                                                                        required={false}  />
                                                                       

                                                                </td>
                                                                <td>
                                                                    <TableInputText
                                                                        type="number"
                                                                        name="mainTo"
                                                                        value={row.mainTo}
                                                                        label={"To"}
                                                                        maxLength={7}
                                                                        disabled={row.isMainFromDisabled}
                                                                        dot={true}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        errorMessage={""}
                                                                        required={false}
                                                                        />

                                                                </td>
                                                                <td>

                                                                    <TableSelectDate name={"date"} max={maxD} value={row.date} onChange={(e) => handleInputChange(index, e)}
                                                                        placeholder={''} required={true} errorMessage={""} label={""} />
                                                                </td>
                                                                <td><TableInputText
                                                                    type="text"
                                                                    name="totalStampsno"
                                                                    value={row.totalStampsno}
                                                                    label={"Number"}
                                                                    disabled={true}
                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                    errorMessage={""}
                                                                    required={false} />
                                                                </td>
                                                                <td><TableInputText
                                                                    type="text"
                                                                    name="value"
                                                                    value={row.value}
                                                                    label={"Value"}
                                                                    disabled={true}
                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                    errorMessage={""}
                                                                    required={false} />
                                                                </td>
                                                                <td className="text-center d-flex p-1 ">
                                                                    <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                        <h1 className='me-1 '>
                                                                            <Image onClick={() => clearRecord(index)} width={25} height={28} alt="Image" src="/card/images/clear-icon.svg" />
                                                                        </h1>
                                                                    </OverlayTrigger>
                                                                    <OverlayTrigger overlay={tooltip1} placement="bottom">
                                                                        <h1>
                                                                            <Image onClick={() => deleteRow(index)} width={25} height={28} alt="Image" src="/card/images/delete-red.svg" />
                                                                        </h1>
                                                                    </OverlayTrigger>
                                                                </td>
                                                            </tr>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className='mb-5'>
                                                <div className="d-flex justify-content-center">
                                                    <div className="ms-2">
                                                        <Button btnName={"Back"} type={"submit"} onClick={habdleBack} />
                                                    </div>

                                                    <div className="ms-2">
                                                        <Button btnName={"Add Row"} type={"submit"} onClick={addRow} />
                                                    </div>

                                                    <div className="ms-2" >
                                                        <Button btnName={"Preview"} type={"submit"} onClick={handlePreview} />
                                                    </div>

                                                </div>


                                            </div>
                                            <Modal show={showPreview} onHide={() => previewclose()} dialogClassName="custom-modal" >
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Preview Data</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="p-0 ">
                                                    <div className="accounttableInfo" ref={PDF}>
                                                        <h5 className="text-center"> Stamps with Serial Number Citizen Distribution</h5>
                                                        <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0">
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-1" rowSpan={2}>Row No.</th>
                                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Box No.</th>
                                                                    <th className="text-center p-1" colSpan={3}>Series</th>
                                                                    <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                                </tr>
                                                                <tr>
                                                                    <th className="text-center p-1" rowSpan={1}>ID</th>

                                                                    <th className="text-center p-1" rowSpan={1}>Date</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Main</th>
                                                                    <th className="text-center p-1" rowSpan={1}>From</th>
                                                                    <th className="text-center p-1" rowSpan={1}>To</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {previewData.map((row, index) => (
                                                                    <tr key={index}>
                                                                        <td>{row.sNo}</td>
                                                                        <td>{row.office}</td>

                                                                        <td>{(row.date)}</td>
                                                                        <td>{ StampDetails.find((item) => item.CODE === Number(row.stampName))?.NAME || row.stampName }</td>
                                                                         
                                                                        <td>{row.category}</td>
                                                                        <td>{row.type}</td>
                                                                        <td>{row.deno}</td>
                                                                        <td>{row.boxNo}</td>
                                                                        <td>{row.main}</td>
                                                                        <td>{row.mainFrom}</td>
                                                                        <td>{row.mainTo}</td>
                                                                        <td>{row.totalStampsno}</td>
                                                                        <td>{row.value}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </Table>
                                                    </div>
                                                </Modal.Body>
                                                <Modal.Footer >
                                                    <Button btnName={"Print"} type={"submit"} onClick={generatePDF} />
                                                    <div className="ms-2">
                                                        <Button btnName={"Save"} type={"submit"} onClick={handleSave} />
                                                    </div>
                                                </Modal.Footer>
                                            </Modal>
                                            <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure you want to proceed with the sale of the selected stamps?</Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={CallSendStampsData} btnName={"Yes"} type={"submit"}></Button>
                                                    <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                </Modal.Footer>
                                            </Modal>
                                        </div>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </>
                )}

            </div >
        </div >

    );
}

export default SerialCitizenDistribution;