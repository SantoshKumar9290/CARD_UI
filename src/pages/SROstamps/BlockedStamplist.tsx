import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";

import { getBlockedStampsList, getStampDetails, getbalancestampsforwithserail, getcategoryDetails, getdenominationDetails, sendStampDistributionwithSerialno, usegetBoxandMaindeatils, usegetStampsFromdataTo, usegetVenderlist } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { useReactToPrint } from 'react-to-print';
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";



function BlockedStamplist() {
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
        emplid: []
    };
    const [empid, setempid] = useState();
    const [rows, setRows] = useState<any>([initialRowState]);
    const addRow = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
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

        }

    };



    const [bundle, setBundle] = useState([]);
    const catsByApi: any = async (value: any) => {
        let resp: any = await getcategoryDetails(value);
        return resp.data;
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
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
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

    const [StampDetails, setStampDetails] = useState([]);
    const [emplist, setemplist] = useState([]);
    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();
    useEffect(() => {
        // getStampDetails()
        //     .then((response) => {
        //         setStampDetails(response.data);
        //     })
        //     .catch((error) => {
        //         console.error("Error fetching Stamp Names:", error);
        //     });
        const loginDetails = localStorage.getItem("loginDetails");

        const data = JSON.parse(loginDetails);

        setdrname(data.EMPL_ID);
        setdrcode(data.SR_CODE);
        CallVenderList(data.SR_CODE);
    }, []);
    const [officeList, setOfficeList] = useState([]);
    const CallVenderList = async (srcode: any) => {
        let result = await CallingAxios(getBlockedStampsList(srcode));
        console.log(result);
        

        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            setOfficeList(result.data);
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
            let data = {
                stamps: rows.map((row) => ({
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: row.office,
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
                    DELIVERED_BY: drname
                }))
            };
            let result = await CallingAxios(sendStampDistributionwithSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                setRows([]);
                handleClose();
                setBundle([]);


            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };

    const [showAll, setShowAll] = useState(false);

    const toggleShowAll = () => {
        setShowAll(!showAll);
    };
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
        console.log(rows, '1234 ');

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

    const [showPreview, setShowPreview] = useState(false);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);
    const handlePreview = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];

                if (!row.office || !row.category || !row.date
                    || !row.type || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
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
                <div className="mainWrapper mt-5 mx-3">

                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Blocked Stamps List</h4>
                        </div>
                        <Row className='mb-3'>

                            <Col lg={12} md={6} xs={12}>
                                <div className="scrollable-table me-4">

                                    <div className="accounttableInfo">
                                        <table className="TT1 table-striped table-bordered my-3 accountTable">
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-2">Box No.</th>
                                                    <th className="text-center p-2"> Main Serial No.</th>
                                                    <th className="text-center p-2">Serial From</th>
                                                    <th className="text-center p-2">Serial To</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {bundle.length > 0 ? (
                                                    bundle.map((item, index) => (
                                                        <tr key={index}>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Fromdate"
                                                                    value={item.BUNDLE_NO}
                                                                    label={""}
                                                                    disabled={true}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Todate"
                                                                    value={item.SNO_MAIN}
                                                                    label={""}
                                                                    disabled={true}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name=""
                                                                    value={item.SERIAL_NO_FROM}
                                                                    label={""}
                                                                    disabled={true}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name=""
                                                                    value={item.SERIAL_NO_TO}
                                                                    label={""}
                                                                    disabled={true}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                        </tr>
                                                    ))) : (
                                                    <tr>
                                                        <td></td>
                                                        <td className="text-center" colSpan={1}>no data found.</td>
                                                        <td></td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </Col>
                        </Row>


                    </div>
                </div>
            </div >

        </div >

    );
}

export default BlockedStamplist;

