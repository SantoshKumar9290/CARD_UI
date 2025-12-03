
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { getYears } from "../../util/CommonFunctions";
import { UseGetSROEmployeeId, UseGetSROListbyDR, UsegetCheckdate, closeDistributedIndent, getStampDetails, getbalancestampsforwithserail, getcategoryDetails, getdenominationDetails, getdistributionstampIndentRequest, sendStampData, sendStampDistributionwithSerialno, usegetBoxandMaindeatils, usegetStampsFromdataTo, usegetmaindeatils } from "../../axios";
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
import moment from "moment";



function DrserialDistribution() {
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
        employees: [],
        mainFroms: [],
        mainTofromto: [],
        empl: [],
        emplid: [],
        errors: {

        }
    };


    const [showData, setshowData] = useState(false);
    const [rows, setRows] = useState<any>([initialRowState]);
    const addRow = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if (!row.office || !row.person || !row.category || !row.date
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

        }

    };

    const [bundle, setBundle] = useState([]);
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


        if (name === "office") {
            currentRow.person = '';
            let resp1 = await CallingAxios(CallEmplist(value));
            currentRow.empl = resp1.map(x => ({ EMPL_NAME: x.OFFICE_NAME, EMPL_ID: x.CODE }));
            currentRow.emplid = resp1.map(x => ({ EMPL_ID: x.CODE }));
        } else if (name === 'person') {
            let empObj = currentRow.empl.find(e => e.EMPL_NAME === value);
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

            let resp = await CallingAxios(getcategoryDetails(value));
            let resp2 = await CallingAxios(getdenominationDetails(value));
            currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
            currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
            currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
        } else if (name === 'deno') {
            currentRow.boxNo = '';
            currentRow.main = [];
            currentRow.mainFrom = '';
            currentRow.mainTo = '';
            setBundle([])
            const posteddata = {
                FROM_OFFICE: drcode,
                DENOMINATION: value,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
            };
            let resp = await CallingAxios(usegetBoxandMaindeatils(posteddata));

            currentRow.boxNos = resp.data.map(x => ({ BUNDLE_NO: x.BUNDLE_NO }));
        }
        //  else if (name === "boxNo") {
        //     currentRow.main = '';
        //     currentRow.mainFrom = '';
        //     currentRow.mainTo = '';
        //     currentRow.mainFroms = [];
        //     currentRow.mainTofromto = [];
        // } 
        else if (name === 'boxNo') {
            currentRow.main = '';
            currentRow.mainFrom = '';
            currentRow.mainTo = '';
            currentRow.mainFroms = [];
            currentRow.mainTofromto = [];
            currentRow.date = '';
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

        else if (name === "main") {
            if (!currentRow.boxNo) {
                ShowAlert(false, "Please select the Box number", "");
                return;
            }
            const posteddata = {
                FROM_OFFICE: drcode,
                DENOMINATION: currentRow.deno,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                BUNDLE_NO: currentRow.boxNo,
                SNO_MAIN: value
            };
            let resp = await CallingAxios(usegetStampsFromdataTo(posteddata));
            let result = await CallingAxios(getbalancestampsforwithserail(posteddata));
            setBundle(result.data);

            let mainFroms = [];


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
        setRows([...newRows]);
    };
    const clearRecord = (index) => {
        setRows(prevRows =>
            prevRows.map((row, i) =>
                i === index ? {
                    ...row,
                    person: '', office: '', date: '', stampName: "", category: '',
                    type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
                    value: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
                } : row
            )
        );
    };
    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
    };
    const tooltip = (
        <Tooltip>
            <Form.Floating>
                Clear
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
    const tooltip3 = (
        <Tooltip>
            <Form.Floating>
                View
            </Form.Floating>
        </Tooltip>
    )
    const [StampDetails, setStampDetails] = useState([]);
    const [emplist, setemplist] = useState([]);

    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();
    let [maxD, setMaxD] = useState<any>(Date)


    useEffect(() => {

        fetchInitialData();
        let cDate: any = new Date();

        let dd = String(new Date(cDate).getDate()).padStart(2, "0")

        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!

        let yyyy = new Date(cDate).getFullYear();

        setMaxD(yyyy + '-' + mm + '-' + dd)
        // if (drcode) {
        //     callgetdistributionstampIndentRequest();
        // }

    }, []);
    const fetchInitialData = async () => {
        try {
            let stampDetailsResponse = await getStampDetails();
            setStampDetails(stampDetailsResponse.data);
            const loginDetails = localStorage.getItem("loginDetails");
            const data = JSON.parse(loginDetails);

            setdrname(data.EMPL_ID);
            setdrcode(data.DR_CD);

            await CallDRList(data.DR_CD);

            callgetdistributionstampIndentRequest(data.DR_CD);
        } catch (error) {
            console.error("Error fetching initial data:", error);
        }
    };


    const [officeList, setOfficeList] = useState([]);
    const CallDRList = async (drcode) => {
        let result = await CallingAxios(UseGetSROListbyDR(drcode));
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.SR_NAME;
                x.CODE = x.SR_CD;
            })
            setOfficeList(result.data);
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const CallEmplist = async (srcode) => {
        let result = await CallingAxios(UseGetSROEmployeeId(srcode));
        if (result && result.status) {
            const filteredData = result.data.filter(x => x.DESIGNATION === 'Sub-Registrar');
            const modifiedData = filteredData.map(x => {
                return {
                    ...x,
                    OFFICE_NAME: x.EMPL_NAME,
                    CODE: x.EMPL_ID
                };
            });
            setemplist(modifiedData);
            return modifiedData
        }

    };
    
    const CallcloseDistributedIndent = async () => {
       
        const storedRequest = JSON.parse(sessionStorage.getItem("Request"));       
        const requestId = storedRequest[0].REQUEST_ID;
         const data = {
            FROM_OFFICE:drcode,
            REQUEST_ID:requestId

        };
        try{
        let result = await CallingAxios(closeDistributedIndent(data));
        if (result.status) {
            sessionStorage.JSON.parse(sessionStorage.removeItem("Request"));
            setdefaultshowData(true)
            fetchInitialData()
          
        } else {
            ShowAlert(false, "ERROR in closeDistributedIndent", "");
            sessionStorage.JSON.parse(sessionStorage.removeItem("Request"));
        }
    }
    catch{
        setshowData(false)
        setdefaultshowData(true)
        fetchInitialData()
        
    }
    }
    const CallSendStampsData = async () => {

        try {

            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            let data = {

                stamps: rows.map((row) => ({
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: row.person,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : " 2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    BUNDLE_NO: row.boxNo,
                    SNO_MAIN: row.main,
                    SERIAL_NO_FROM: row.mainFrom,
                    SERIAL_NO_TO: row.mainTo,
                    STAMP_CODE: row.stampName,
                    FROM_OFFICE: drcode,
                    TO_OFFICE: row.office,
                    DELIVERED_BY: drname,
                    INDENT_NO: ''


                }))
            };
            // sessionStorage.setItem("Request",JSON.stringify(indentviewdata))
            // CallcloseDistributedIndent();
            let result = await CallingAxios(sendStampDistributionwithSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                setRows([initialRowState]);
                await fetchInitialData();
                handleClose();
                previewclose();
                setBundle([]);
                sessionStorage.setItem("Request",JSON.stringify(indentviewdata))
                CallcloseDistributedIndent();

            }
            else {
                ShowAlert(false, "Data already existed", "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, "Please fill all fields", '');
        }
    };


    const handleButtonClick = async () => {
        previewclose();
        await CallSendStampsData();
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

    const [previewData, setPreviewData] = useState([]);
    const [details, setDetails] = useState<any>([]);
    const [indentdata, setindentdata] = useState([]);
    const [indentviewdata, setindentviewdata] = useState([]);
    const [defaultshowData, setdefaultshowData] = useState(true);
    const [showPreview, setShowPreview] = useState(false);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);

    const validateRows = (rows, bundle) => {
        const usedRanges = new Map();


        for (let row of rows) {
            const boxNo = row.boxNo;
            const mainFromNum = Number(row.mainFrom) || 0;
            const mainToNum = Number(row.mainTo) || 0;
            const mainNo = row.main;
            if (mainToNum < mainFromNum) {
                ShowAlert(false, "From value should be less than To value", "");
                return false;
            }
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
                    ShowAlert(false, "To must fall within the same bundle range as mainFrom", "");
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
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                console.log(`Checking row ${i + 1}:`, row);
                if (!row.office || !row.person || !row.category || !row.date
                    || !row.types || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
                const indentRow = indentviewdata[i];
    
                if (indentRow) {
                    const noStamps = Number(indentRow.NO_STAMPS);
                    const totalStampsno = Number(row.totalStampsno); 
                    const denomination = Number(indentRow.DENOMINATION); 
                    const Denomination = Number(row.deno); 
                    const Stampname1 = String(indentRow.SR_CODE); 
                    const getstampname = String(row.office); 
                    
                    if (denomination !== Denomination) {
                        ShowAlert(false, `Mismatch in requested Indent form in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
                    if (Stampname1 !== getstampname) {
                        ShowAlert(false, `Mismatch in Office name in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
        
                    if (noStamps !== totalStampsno) {
                        ShowAlert(false, `Total stamps doesn't match with distributed stamps in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return; 
                    }
                }         

            }

            if (validateRows(rows, bundle)) {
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
    const handleindentform = async (row) => {
        setshowData(true);
        setdefaultshowData(false);
        let data = {
            FROM_OFFICE: drcode,
            INDENT_FOR:'STOCK',
            REQUEST_ID: row.REQUEST_ID

        };
        let result = await CallingAxios(getdistributionstampIndentRequest(data));
        if (result.status) {
            setindentviewdata(result.data);
            setshowData(true);  // Show the data after successful API call
            setdefaultshowData(false);
        } else {
            ShowAlert(false, "ERROR in submitIndent", "");
        }
    }



    const callgetdistributionstampIndentRequest = async (drcodeParam) => {
        try {
            let data = {
                FROM_OFFICE: drcodeParam,
                INDENT_FOR:'STOCK',
                REQUEST_ID: ''
            };
            let result = await CallingAxios(getdistributionstampIndentRequest(data));
            if (result.status) {
                // ShowAlert(true, "Data Added Successfully", "");
                setindentdata(result.data);
            } else {
                ShowAlert(false, "ERROR in submitIndent", "");
            }
        } catch (error) {
            console.error("Error in getdistributionstampIndentRequest:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const handleback = () => {
        setdefaultshowData(true);
        setshowData(false);
    }

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '2%' }}>
                <Head>
                    <title>Serialnodistribution</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Serial No. Distribution</h4>
                        </div>
                        {defaultshowData && (
                            <Row>
                                <div className="documentsTable pageTableMain pageTableContainer float-end">
                                    <div className="table-responsive mt-4 ">
                                        <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-1" rowSpan={2}>Request ID</th>
                                                    <th className="text-center p-1" rowSpan={2}>Requested Office</th>
                                                    <th className="text-center p-1" rowSpan={2}>Requested Date</th>
                                                    <th className="text-center p-1" rowSpan={2}>Requested Person</th>
                                                    <th className="text-center p-1" rowSpan={2}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-center">
                                                {indentdata.map((row, index) => (
                                                    <tr key={index}>
                                                        <td>{row.REQUEST_ID}</td>
                                                        <td>{row.SR_NAME} ({row.SR_CODE})</td>
                                                        <td>{row.RAISED_DATE}</td>
                                                        <td>{row.NAME}</td>
                                                        <td className="d-flex justify-content-center">
                                                            <OverlayTrigger overlay={tooltip3} placement="bottom" >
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
                            </Row>
                        )}
                        {showData && (
                            <>
                                <Row className='accounttableInfo'>
                                    <Col lg={8} md={8} xs={8}>
                                        <h5 className="text-center "><b>Stamps With Serial Number Distribution </b></h5>
                                        <div className="documentsTable pageTableMain pageTableContainer float-end">
                                            <div className="table-responsive mt-1 ">
                                                <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                        <th className="text-center">S.No.</th>
                                                        <th className="text-center">REQUESTED SR</th>
                                                            <th className="text-center p-1" rowSpan={2}>STAMP NAME</th>
                                                            <th className="text-center p-1" rowSpan={2}>CATEGORY</th>
                                                            <th className="text-center p-1" rowSpan={2}>TYPE</th>
                                                            <th className="text-center p-1" rowSpan={2}>DENOMINATION</th>
                                                            <th className="text-center p-1" rowSpan={2}>NO_STAMPS</th>
                                                            <th className="text-center p-1" rowSpan={2}>AMOUNT</th>
                                                        </tr>

                                                    </thead>
                                                    <tbody className="text-center">
                                                        {indentviewdata.map((row, index) => (
                                                            <tr key={index}>
                                                                <td>{index+1}</td>
                                                                  <td>{row.SR_NAME}</td>
                                                                <td>{row.NAME}</td>
                                                                <td>{row.CATEGORY}</td>
                                                                <td>{row.TYPE}</td>
                                                                <td>{row.DENOMINATION}</td>
                                                                <td>{row.NO_STAMPS}</td>
                                                                <td>{row.AMOUNT} </td>

                                                            </tr>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col lg={4} md={4} xs={4} className="">
                                        <div className="scrollable-table me-4">
                                            <h4>Balance Stamps</h4>
                                            <table >
                                                <thead>
                                                    <tr>
                                                        <th className="text-center p-2">Bundle No.</th>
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
                                                            <td className="text-center" colSpan={3}>no data found.</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </Col>
                                </Row>
                                <div className="  pageTableContainer">
                                    <div className=" accounttableInfo w-100">
                                        <div>

                                            <div className="table-responsive mt-4 ">
                                                <table className=" table-striped table-bordered my-3 accountTable w-100" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                        <th className="text-center p-1" rowSpan={2}>S.No.</th>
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
                                                            <th className="text-center p-1" rowSpan={1}>SR Office</th>
                                                            <th className="text-center p-1" rowSpan={1}>Person</th>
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
                                                                <td>{index + 1}</td>
                                                                <td>
                                                                    <TableDropDown
                                                                        required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={officeList}
                                                                        name={'office'}
                                                                        value={row.office}
                                                                        keyName={'SR_NAME'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'SR_CD'} />
                                                                </td>
                                                                <td>
                                                                    <TableDropDown required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        options={row.empl}
                                                                        name={'person'}
                                                                        value={row.person}
                                                                        keyName={'EMPL_NAME'}
                                                                        label={''}
                                                                        errorMessage={''}
                                                                        keyValue={'EMPL_ID'} />
                                                                </td>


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
                                                                        maxLength={7}
                                                                        name="mainFrom"
                                                                        value={row.mainFrom}
                                                                        label={"From"}
                                                                        dot={false}
                                                                        errorMessage={''}
                                                                        disabled={row.isMainFromDisabled}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <TableInputText required={false}
                                                                        onChange={(e) => handleInputChange(index, e)}
                                                                        type="number"
                                                                        name="mainTo"
                                                                        value={row.mainTo}
                                                                        label={"To"}
                                                                        errorMessage={''}
                                                                        maxLength={7}
                                                                        dot={false}
                                                                        disabled={row.isMainFromDisabled}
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
                                                                    label={"value"}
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
                                                        {/* <tr>
                                                    <td colSpan={30} className="noDataTextStamps ">No Data Available</td>
                                                    </tr> */}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className='mb-5'>
                                                <div className="d-flex justify-content-center">
                                                <div className="ms-2">
                                                        <Button btnName={"Back"} type={"submit"} onClick={handleback} />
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
                                            <Modal.Body className="justify-content-center text-center">Are you sure, want to save the data,
                                                once saved cannot be Edited</Modal.Body>
                                            <Modal.Footer className="justify-content-center ">
                                                <Button onClick={handleButtonClick} btnName={"Yes"} type={"submit"}></Button>
                                                <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                            </Modal.Footer>
                                        </Modal>
                                        {/* Preview Modal */}
                                        <Modal show={showPreview} onHide={() => previewclose()} dialogClassName="custom-modal">
                                            <Modal.Header closeButton>
                                                <Modal.Title>Preview Data</Modal.Title>
                                            </Modal.Header>
                                            <Modal.Body className="p-0 ms-1 me-1">
                                                <div className="accounttableInfo" ref={PDF}>
                                                    <h5 className="text-center"> Stamps with Serial Number Distribution</h5>
                                                    <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0" >
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center p-1" rowSpan={2}>Row No.</th>

                                                                <th className="text-center p-1" colSpan={2}> Received</th>
                                                                <th className="text-center p-1" rowSpan={2}>Date</th>
                                                                <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                                <th className="text-center p-1" rowSpan={2}>Category</th>
                                                                <th className="text-center p-1" rowSpan={2}>Type</th>
                                                                <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                                <th className="text-center p-1" rowSpan={2}>Box No.</th>
                                                                <th className="text-center p-1" colSpan={3}>Series</th>
                                                                <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                            </tr>
                                                            <tr>
                                                                <th className="text-center p-1" rowSpan={1}>Office</th>
                                                                <th className="text-center p-1" rowSpan={1}>Person</th>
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
                                                                    <td>{row.person}</td>
                                                                    <td>{row.date}</td>
                                                                    <td>{stamppname}</td>
                                                                    <td>{row.category}</td>
                                                                    <td>{row.type}</td>
                                                                    <td>{row.deno}</td>
                                                                    <td>{row.boxNo}</td>
                                                                    <td>{row.main}</td>
                                                                    <td>{row.mainFrom}</td>
                                                                    <td>{row.mainTo}</td>
                                                                    <td>{row.totalStampsno}</td>
                                                                    <td>{row.value}</td>
                                                                    {/* <td>{row.deliveredBy}</td> */}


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
                            </>
                        )}

                    </div>

                </div>
            </div >

        </div >

    );
}

export default DrserialDistribution;

