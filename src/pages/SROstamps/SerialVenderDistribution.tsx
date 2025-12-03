import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { UseUnblockStamps, UsegetCheckdate, UseupdateIndentStatus, getBlockedStampsLists, getStampDetails, getbalancestampsforwithserail, getcategoryDetails, getdenominationDetails, sendStampDistributionwithSerialno, usegetBoxandMaindeatils, usegetIndentFormVENDER, usegetStampsFromdataTo, usegetVenderlist, usegetmaindeatils } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { useReactToPrint } from 'react-to-print';
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { current } from "@reduxjs/toolkit";


function SerialVenderDistribution() {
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
        boxNos: [],
        mainTos: [],
        demos: [],
        mainFroms: [],
        mainTofromto: [],
        employees: [],
        empl: [],
        emplid: [],
        unfreeze: ''
    };
    const [empid, setempid] = useState();
    const [rows, setRows] = useState<any>([initialRowState]);
    const addRow = () => {
        // if (rows.length === 0) {
        //     popupMessage();
        // } else {
            let isValidRows = true;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if (!row.office || !row.category || !row.date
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

        // }

    };
    const [bundle, setBundle] = useState([]);
    const [vendor, setvendor] = useState([]);
    const catsByApi: any = async (value: any) => {
        let resp: any = await getcategoryDetails(value);
        return resp.data;
    }
    const [stamppname, setstamppname] = useState([]);
    const handleInputChange = async (index, event) => {
        const { name, value } = event.target;
        let newRows = [...rows];
        let currentRow = { ...newRows[index] };
        const validMainFromRegex = /^[0-9]*$/;
        if ((name === 'mainFrom' || name === 'mainTo') && (value === '0' || !validMainFromRegex.test(value))) {
            if (value === '0') {
                ShowAlert(false, `Zero is not allowed.`, "");
            } else {
                ShowAlert(false, `Only numeric values are allowed in this field.`, "");
            }
            return;
        }

        currentRow[name] = value;
        let usedRanges = newRows.reduce((acc, row, idx) => {
            if (idx !== index && row.mainFrom && row.mainTo) {
                acc.push([Number(row.mainFrom), Number(row.mainTo)]);
            }
            return acc;
        }, []);

        const isRangeUsed = (from, to) => {
            return usedRanges.some(range =>
                (from >= range[0] && from <= range[1]) ||
                (to >= range[0] && to <= range[1]) ||
                (from <= range[0] && to >= range[1])
            );
        };

        if (name === 'mainFrom' || name === 'mainTo' || name === 'deno') {
            const mainFromNum = Number(currentRow.mainFrom) || 0;
            const mainToNum = Number(currentRow.mainTo) || 0;
            if (isRangeUsed(mainFromNum, mainToNum)) {

                ShowAlert(false, "This range has already used in another row.", "")
                return;
            }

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

        if (name === "office") {

            currentRow.person = '';

        } else if (name === 'person') {

            let empObj = currentRow.empl.find(e => e.VEN_NAME === value);
            currentRow.person = value;
            currentRow.emplid = empObj ? empObj.EMPL_ID : null;
        } else if (name === "stampName") {
            currentRow.category = '';
            currentRow.type = '';
            currentRow.deno = '';
            const selectedStampCode = value;
            const selectedStampText = event.target.options[event.target.selectedIndex].text;
            currentRow.stampNameCode = selectedStampCode;
            currentRow.stampNameText = selectedStampText;
            setstamppname(selectedStampText)
            let resp = await getcategoryDetails(value);
            let resp2 = await getdenominationDetails(value);
            currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
            currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
            currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
        } else if (name === 'deno') {
            currentRow.boxNo = '';
            currentRow.main = '';
            setBundle([])
            const posteddata = {
                FROM_OFFICE: srcode,
                DENOMINATION: value,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
            };
            let resp = await usegetBoxandMaindeatils(posteddata);

            currentRow.boxNos = resp.data.map(x => ({ BUNDLE_NO: x.BUNDLE_NO }));
            // currentRow.mainTos = resp.data.map(x => ({ SNO_MAIN: x.SNO_MAIN }));
        } else if (name === "main") {
            if (!currentRow.boxNo) {

                ShowAlert(false, "plaese select the Box number", "")
                return;
            }
            const posteddata = {
                FROM_OFFICE: srcode,
                DENOMINATION: currentRow.deno,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                BUNDLE_NO: currentRow.boxNo,
                SNO_MAIN: value
            };
            let resp = await usegetStampsFromdataTo(posteddata);
            let result = await getbalancestampsforwithserail(posteddata);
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
            setBundle([])

            const maindata = {
                FROM_OFFICE: srcode,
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
                FROM_OFFICE: srcode,
                DENOMINATION: currentRow.deno,

                BUNDLE_NO: currentRow.boxNo,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
            };

            let resp = await CallingAxios(UsegetCheckdate(posteddata));
            if (resp.status) {

            } else {
                ShowAlert(false, resp.message, "");
            }
        }

        newRows[index] = currentRow;
        setRows([...newRows]);
    };
    useEffect(() => {
        const summary = rows.reduce((acc, row) => {
            const deno = row.deno;
            const stamps = Number(row.totalStampsno) || 0;
    
            if (deno) {
                acc[deno] = (acc[deno] || 0) + stamps;
            }
    
            return acc;
        }, {});
    
        const formattedSummary = Object.entries(summary).map(([deno, totalStampsno]) => ({
            deno,
            totalStampsno
        }));
    
        setStampSummary(formattedSummary);
    }, [rows]);
    
    
    const habdleBack = () => {
        setshowData(false);
        setapplicationData(true)
    }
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
    const getTooltip = (content) => (
        <Tooltip id="tooltip">
            {content}
        </Tooltip>
    );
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
    const [venderlistdetails, setvenderlistdetails] = useState([]);
    const [vendershow, setvendershow] = useState(false);
    const [emplist, setemplist] = useState([]);
    const [srcode, setsrcode] = useState();
    const [drname, setdrname] = useState();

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

        setdrname(data.EMPL_ID);
        setsrcode(data.SR_CODE);
        CallVenderList(data.SR_CODE);
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setsrcode(dataa.SR_CODE);
                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        callgetVenderdetails(dataa.SR_CODE);
                        callgetblockedstamps(dataa.SR_CODE);

                    }
                }, 2000);
            }
        };

        fetchData();
        let cDate: any = new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2, "0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0');
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy + '-' + mm + '-' + dd)
    }, []);
    const callgetblockedstamps = async (srcode) => {
        const resultdata = {
            FROM_OFFICE: srcode,
        }
        let result = await CallingAxios(getBlockedStampsLists(resultdata));
        if(result && result.data && result.data !== ''){
            setfreezedtable(result.data);
        }else{
            ShowAlert(false, result.message, "");
        }
        
    }
    const callgetVenderdetails = async (srcode) => {
        const resultdata = {
            FROM_OFFICE: srcode,
            RECEIPT_NO: ''

        }
        let result = await CallingAxios(usegetIndentFormVENDER(resultdata));
        if(result && result.data && result.data !== ''){
            setvendor(result.data);
            setOfficeList(result.data);
        }else{
            ShowAlert(false, result.message, "");
        }
      
    }

    const GetDetails = async (item) => {
        setRows([initialRowState]);
        const resultdata = {
            FROM_OFFICE: srcode,
            RECEIPT_NO: item.RECEIPT_NO

        }
        let result = await CallingAxios(usegetIndentFormVENDER(resultdata));
        console.log(result,"result92429492");
        
        if(result.data && result.data !== ''){
           setvenderlistdetails(result.data);
        setvendershow(true)
        setshowData(true)
        setapplicationData(false)
        }else{
            ShowAlert(false, result.message, "")
        }
      

    }

    const [officeList, setOfficeList] = useState([]);
    const CallVenderList = async (srcode: any) => {
        let result = await CallingAxios(usegetVenderlist(srcode));

        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            // setOfficeList(result.data);
            setemplist(result.data)

        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}-${month}-${year}`;
    };

    const CallSendStampsData = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            const resultdata = {

                stamps: rows.map((item) => ({
                    NUMBER: item.totalStampsno,
                    FROM_OFFICE: srcode,
                    STAMP_CODE: item.stampName,
                    DENOMINATION: item.deno,
                    CATEGORY: item.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: item.type === "ADHESIVE" ? "1" : "2"

                }))
            }
            

            let data = {
                stamps: rows.map((row) => ({
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: row.office,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    BUNDLE_NO: row.boxNo,
                    SNO_MAIN: row.main,
                    SERIAL_NO_FROM: row.mainFrom,
                    SERIAL_NO_TO: row.mainTo,
                    STAMP_CODE: row.stampName,
                    FROM_OFFICE: srcode,
                    TO_OFFICE: row.office,
                    DELIVERED_BY: drname,
                    INDENT_NO:venderlistdetails[0].MIS_RECEIPT_NO
                }))
            };
            let data1 = {
                FROM_OFFICE: srcode,
                RECEIPT_NO: venderlistdetails[0].MIS_RECEIPT_NO

            }
            const result = await  CallingAxios(sendStampDistributionwithSerialno(data));
            if (result.status) {
                const [result, result1] = await Promise.all([
                    CallingAxios(UseUnblockStamps(resultdata)),
                CallingAxios(UseupdateIndentStatus(data1))
                ]);
                ShowAlert(true, "Stamps have been successfully sold.", "");
                setRows([]);
                handleClose();
                setBundle([]);
                setapplicationData(true)
                setshowData(false)
                CallingAxios(callgetVenderdetails(srcode))
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [showAll, setShowAll] = useState(false);


    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const popupMessage = () => {
        ShowAlert(false, "Please add a row to distribute the data", "");
    }
    const handleSave = () => {
        previewclose()
        handleShow();

    };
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

    const [previewData, setPreviewData] = useState([]);
    const [stampSummary, setStampSummary] = useState([]);
    const [showPreview, setShowPreview] = useState(false);
    const [applicationData, setapplicationData] = useState(true);
    const [freezedtable, setfreezedtable] = useState([]);
    const [indentdata, setindentdata] = useState([]);
    const [showData, setshowData] = useState(false);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);
    const handlePreview = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            let totalStamps = 0;
            const stampsByDeno = {};
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];

                if (!row.office || !row.category || !row.date
                    || !row.type || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
                totalStamps += Number(row.totalStampsno);
                const deno = row.deno;
                stampsByDeno[deno] = (stampsByDeno[deno] || 0) + Number(row.totalStampsno);
            }
            //  const totalRowsAmount = rows.reduce((sum, row) => sum + Number(row.value), 0);
            //   const totalvenderindentAmount = venderlistdetails.reduce((sum, vender) => sum + Number(vender.AMOUNT), 0);
            // const isTotalMatch = totalRowsAmount === totalvenderindentAmount;

            //   if(!isTotalMatch){
            //     ShowAlert(false, `Please check the total amount`, '');
            //     return;
            //   }
            console.log(stampSummary,'totalStampsno');
            
           
              
              const isAllstampDenoMatch = stampSummary.every(({ deno, totalStampsno }) =>
                venderlistdetails.some(vendor =>
                    String(deno) === String(vendor.DENOMINATION) &&
                    String(totalStampsno) === String(vendor.NO_STAMPS)
                )
            );
              console.log(venderlistdetails,'venderlistdetails');

              if(!isAllstampDenoMatch){
                ShowAlert(false, `Please enter the same stamps in indent data`, '');
                return;

              }
              
             
            const noStamps = venderlistdetails.reduce((acc, detail) => acc + (detail.NO_STAMPS || 0), 0);
            
            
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



    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>Serialnodistribution</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="">

                    {applicationData && (
                        <>
                            <div className="mainWrapper mt-5 mx-3">
                                <h5 className="text-center "><b>Stamps With Serial Number Vendor Distribution </b></h5>

                                <div className="wrapperInner">

                                    <div className="AccountDetalis">
                                        <h4>Vendor Distribution </h4>
                                    </div>
                                    <div className="documentsTable pageTableMain pageTableContainer me-3 ms-4">
                                        <div className=" accounttableInfo w-100">
                                            <div>
                                                <div className="table-responsive mt-2 ">
                                                    <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center p-1" rowSpan={2}>Request ID</th>
                                                                <th className="text-center p-1" rowSpan={2}>Vendor ID</th>
                                                                <th className="text-center p-1" rowSpan={2}>Vendor Name</th>

                                                                <th className="text-center p-1" rowSpan={2}>Payment Type</th>
                                                                <th className="text-center p-1" rowSpan={2}>Action</th>
                                                            </tr>

                                                        </thead>
                                                        <tbody>
                                                            {vendor.length > 0 ? (
                                                                vendor.map((item, index) => (
                                                                    <tr key={index}>
                                                                        <td>{item.RECEIPT_NO}</td>
                                                                        <td>{item.PURCHASER_NAME}
                                                                        </td>
                                                                        <td>{item.NAME}
                                                                        </td>
                                                                        <td>{item.CHALLAN_0R_CASH}
                                                                        </td>
                                                                        <td className="text-center">
                                                                            <div className="d-flex justify-content-center p-1 text-white">
                                                                                <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                                    {/* <Button btnName='view' type="submit" onClick={() => GetDetails(item)} /> */}
                                                                                    <button className="stampviewBtn" type="submit" onClick={() => GetDetails(item)} >View</button>


                                                                                </OverlayTrigger>
                                                                            </div>
                                                                        </td>

                                                                        {/* <td><Button btnName={"Details"} type={"submit"} onClick={GetDetails} /></td> */}
                                                                    </tr>
                                                                ))) : (
                                                                <tr>
                                                                    <td></td>
                                                                    <td></td>
                                                                    <td className="text-center" colSpan={1}>no data found.</td>
                                                                    <td></td>

                                                                </tr>
                                                            )}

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
                        <div className="mainWrapper mt-1 mx-3">
                            <div className="wrapperInner">
                                <div className="AccountDetalis">
                                    <h4>Serial No. Distribution</h4>
                                </div>
                                <Row className='mb-3 ms-2'>

                                    <Col lg={6} md={6} xs={6} className="mt-4">
                                        <div className="accounttableInfo ">
                                            <h5>Indent form Details</h5>
                                            <table className="TT1 table-striped table-bordered my-3 accountTable ">
                                                <thead>
                                                    <tr>
                                                        <th>Vendor Name</th>
                                                        <th className="text-center p-2">Receipt No</th>
                                                        <th className="text-center p-2">No of Stamps</th>
                                                        <th className="text-center p-2">Denomination </th>
                                                        <th className="text-center p-2">Amount</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {venderlistdetails.length > 0 ? (
                                                        venderlistdetails.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{item.NAME}</td>
                                                                <td>{item.MIS_RECEIPT_NO}</td>
                                                                <td>{item.NO_STAMPS}
                                                                </td>
                                                                <td>{item.DENOMINATION}
                                                                </td>
                                                                <td>
                                                                    {item.AMOUNT}
                                                                </td>


                                                            </tr>
                                                        ))) : (
                                                        <tr>
                                                            <td></td>
                                                            <td></td>
                                                            <td className="text-center" colSpan={1}>no data found.</td>
                                                            <td></td>

                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>


                                    </Col>
                                    <Col lg={6} md={6} xs={6}>
                                        <div className="scrollable-table me-4 mt-4 mb-3">
                                            <h5>Balance Stamps</h5>
                                            <div className="accounttableInfo ">
                                                <table className="TT1 table-striped table-bordered my-3 accountTable">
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
                                                                    <td>{item.SNO_MAIN}
                                                                    </td>
                                                                    <td>{item.SERIAL_NO_FROM}
                                                                    </td>
                                                                    <td>{item.SERIAL_NO_TO}
                                                                    </td>
                                                                    <td>{item.SERIAL_NO_TO - item.SERIAL_NO_FROM + 1}</td>
                                                                </tr>
                                                            ))) : (
                                                            <tr>
                                                                <td></td>
                                                                <td></td>
                                                                <td className="text-center" colSpan={1}>No data found.</td>
                                                                <td></td>
                                                                <td></td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div className="scrollable-table" >
                                            <h5 className="fs-5">Freezed Balance Stamps</h5>
                                            <div className="scale" style={{fontSize:"x-small",width:"96%"}}>
                                                <div className="accounttableInfo">
                                                    <table className="table-striped table-bordered accountTable ">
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
                                        </div>
                                    </Col>
                                </Row>
                                <div className="documentsTable pageTableMain pageTableContainer">
                                    <div className=" accounttableInfo w-100">
                                        <div className="">

                                            <div className="table-responsive">
                                                <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-1" colSpan={2}> Received</th>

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
                                                            <th className="text-center p-1" rowSpan={1}>Person</th>
                                                            <th className="text-center p-1" rowSpan={1}>ID</th>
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
                                                                        options={officeList}
                                                                        name={'office'}
                                                                        value={row.office}
                                                                        keyName={'NAME'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'PURCHASER_NAME'} />
                                                                </td>


                                                                <OverlayTrigger overlay={getTooltip(row.office)} placement="bottom">

                                                                    <td>
                                                                        <TableInputText
                                                                            type="text"
                                                                            name="person"
                                                                            value={row.office}
                                                                            label={"id"}
                                                                            disabled={false}
                                                                            onChange={(e) => handleInputChange(index, e)}
                                                                            errorMessage={""}
                                                                            required={false} />
                                                                    </td>
                                                                </OverlayTrigger>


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
                                                                    <TableInputText required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        type="number"
                                                                        name="mainFrom"
                                                                        value={row.mainFrom}
                                                                        label={"From"}
                                                                        maxLength={7}
                                                                        dot={false}
                                                                        errorMessage={''}
                                                                        disabled={row.isMainFromDisabled}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <TableInputText required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        type="number"
                                                                        maxLength={7}
                                                                        name="mainTo"
                                                                        value={row.mainTo}
                                                                        label={"To"}
                                                                        dot={false}
                                                                        errorMessage={''}
                                                                        disabled={row.isMainFromDisabled}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    {/* <TableSelectDate name={"date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={row.date} onChange={(e) => handleInputChange(index, e)}
                                                                        placeholder={''} required={true} errorMessage={""} label={""} /> */}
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
                                        </div>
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
                                        {/* Preview Modal */}
                                        <Modal show={showPreview} onHide={() => previewclose()} dialogClassName="custom-modal" >
                                            <Modal.Header closeButton>
                                                <Modal.Title>Preview Data</Modal.Title>
                                            </Modal.Header>
                                            <Modal.Body className="p-0 ">
                                                <div className="accounttableInfo" ref={PDF}>
                                                    <h5 className="text-center"> Stamps with Serial Number Vendor Distribution</h5>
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
                                                                {/* <th className="text-center p-1" rowSpan={1}>Person</th> */}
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
                                                                    {/* <td>{row.office.VEN_NAME}</td>                                                          */}
                                                                    <td>{formatDate(row.date)}</td>
                                                                   
                                                                   <td> {StampDetails.find((item) => item.CODE === Number(row.stampName))?.NAME || row.stampName }</td>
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
                                    </div>
                                </div>

                            </div>
                        </div>)}
                </div>
            </div >

        </div >

    );
}

export default SerialVenderDistribution;

