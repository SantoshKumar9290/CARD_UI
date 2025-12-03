

import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { getYears } from "../../util/CommonFunctions";
import { UseGetSROEmployeeId, UseGetSROListbyDR, closeDistributedIndent, getStampDetails, getStampDetailswithout, getbalancestampsforwithOutserail, getcategoryDetails, getdenominationDetails, getnoSdistributionstampIndentRequest, sendStampData, sendStampDistributionwithSerialno, sendStampDistributionwithoutSerialno } from "../../axios";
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
import { log } from "console";


function DrwithoutserialDistribution() {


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
        employees: [],
        empl: [],
        emplid: []
    };
    const [empid, setempid] = useState()
    const [rows, setRows] = useState([initialRowState]);


    const addRow = () => {
        const newRow = {
            ...initialRowState,
            sNo: rows.length + 1
        };
        setRows([...rows, newRow]);
    };

    const [bundle, setBundle] = useState([]);

    const [stamppname, setstamppname] = useState([])


    const handleInputChange = async (index, event) => {
        const { name, value } = event.target;
        let newRows = [...rows];
        let currentRow = { ...newRows[index] };
        currentRow[name] = value;

        if (name === 'totalStampsno' || name === 'deno') {
            const totalStampsno = Number(currentRow.totalStampsno) || 0;
            const denomination = Number(currentRow.deno) || 0;
            const totalValue = totalStampsno * denomination;
            currentRow.value = totalValue.toString();
        }

        if (name === "office") {
            currentRow.person = '';
            let resp1 = await CallEmplist(value);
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

            let resp = await getcategoryDetails(value);
            let resp2 = await getdenominationDetails(value);
            currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
            currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
            currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
        } else if (name === 'deno') {
            const posteddata = {
                FROM_OFFICE: drcode,
                DENOMINATION: value,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                STAMP_CODE:currentRow.stampName
            };
            let resp = await getbalancestampsforwithOutserail(posteddata);

            setBundle(resp.data);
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

                if (!row.office || !row.person || !row.category || !row.date
                    || !row.type || !row.deno || !row.stampName) {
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
                    const DROFFICE = String(indentRow.SR_CODE);
                    const getDROFFICE = String(row.office);
                    const Stampname1 = String(indentRow.STAMP_CODE);
                    const getStampname = String(row.stampName);
                
                    if (denomination !== Denomination) {
                        ShowAlert(false, `Mismatch in requested Indent form in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
                    if (DROFFICE !== getDROFFICE) {
                        ShowAlert(false, `Mismatch in Office name in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
                    if (Stampname1 !== getStampname) {
                        ShowAlert(false, `Mismatch in Stamp name in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }

                    if (noStamps !== totalStampsno) {
                        ShowAlert(false, `Total stamps doesn't match with distributed stamps in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
                    // const correspondingBalance = bundle[i].BALANCE; 
                    // console.log(correspondingBalance,"correspondingBalance");
                    // console.log(totalStampsno,'totalStampsno');                    
                    
                    // if (totalStampsno > correspondingBalance) {
                    //     ShowAlert(false, `Total stamps (${totalStampsno}) cannot exceed balance (${correspondingBalance}).`, '');
                    //     isValidRows = false;
                    //     return;
                    // }
                }
            }
            if (isValidRows)
                setPreviewData(rows);
            previewopen();
        }


    };
    const PDF = useRef();
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });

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
    }, []);
    const fetchInitialData = async () => {
        try {
            let stampDetailsResponse = await getStampDetailswithout()
            // let stampDetailsWithNames = stampDetailsResponse.data.map(item => ({
            //     ...item,
            //     STAMP_NAME: stampCodeNameMap[item.STAMP_CODE] || item.STAMP_CODE // Fallback to STAMP_CODE if no match found
            // }));
            // setStampDetails(stampDetailsWithNames);
            setStampDetails(stampDetailsResponse.data);
            const loginDetails = localStorage.getItem("loginDetails");
            const data = JSON.parse(loginDetails);

            setdrname(data.EMPL_ID)
            setdrcode(data.DR_CD)
            CallDRList(data.DR_CD)

            let dataa = {
                FROM_OFFICE: data.DR_CD,
                INDENT_FOR: 'STOCK',
                REQUEST_ID: ''
            };
            let result = await CallingAxios(getnoSdistributionstampIndentRequest(dataa));
            if (result.status) {
                setindentdata(result.data);
            } else {
                ShowAlert(false, "ERROR in submitIndent", "");
            }

        } catch (error) {

        }
    }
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
            FROM_OFFICE: drcode,
            REQUEST_ID: requestId

        };
        try {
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
        catch {
            setshowData(false)
            setdefaultshowData(true)
            fetchInitialData()

        }
    }

    const validateFields = () => {
        let isValid = true;
        let validationErrors = [];
        rows.forEach((row, index) => {
            if (!row.office) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Office is required.`);
            }
            if (!row.person) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Person is required.`);
            }
            if (!row.date) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Date is required.`);
            }
            if (!row.stampName) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Stamp Name is required.`);
            }
            if (!row.category) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Category is required.`);
            }
            if (!row.type) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Type is required.`);
            }
            if (!row.deno) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Denomination is required.`);
            }
            if (!row.totalStampsno) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Total Stamps Number is required.`);
            }
            if (!row.value) {
                isValid = false;
                validationErrors.push(`Row ${index + 1}: Value is required.`);
            }
        });
        if (!isValid) {
            alert(validationErrors.join('\n'));
        }
        return isValid;
    };
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}-${month}-${year}`;
    };
    const CallSendStampsData = async () => {
        if (!validateFields()) {
            return;
        }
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
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    SERIAL_NO_TO: row.totalStampsno,
                    STAMP_CODE: row.stampName,
                    FROM_OFFICE: drcode,
                    TO_OFFICE: row.office,
                    DELIVERED_BY: drname,
                    INDENT_NO:""


                }))
            };
            let result = await CallingAxios(sendStampDistributionwithoutSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                setRows([initialRowState]);
                await fetchInitialData();
                handleClose();
                setBundle([]);
                sessionStorage.setItem("Request", JSON.stringify(indentviewdata))
                CallcloseDistributedIndent();

            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [showData, setshowData] = useState(false);
    const [indentdata, setindentdata] = useState([]);
    const [indentviewdata, setindentviewdata] = useState([]);
    const [defaultshowData, setdefaultshowData] = useState(true);
    const tooltip3 = (
        <Tooltip>
            <Form.Floating>
                View
            </Form.Floating>
        </Tooltip>
    )

    const handleindentform = async (row) => {
        setshowData(true);
        setdefaultshowData(false);
        let data = {
            FROM_OFFICE: drcode,
            INDENT_FOR: 'STOCK',
            REQUEST_ID: row.REQUEST_ID

        };
        let result = await CallingAxios(getnoSdistributionstampIndentRequest(data));
        if (result.status) {
            setindentviewdata(result.data);
            setshowData(true);  // Show the data after successful API call
            setdefaultshowData(false);
        } else {
            ShowAlert(false, "ERROR in submitIndent", "");
        }
    }

    const handleback = () => {
        setdefaultshowData(true);
        setshowData(false);
    }
    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>Non Serialnodistribution</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">

                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4> Non Serial No. Distribution</h4>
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
                                    <Col lg={9} md={9} xs={9}>
                                        <h5 className="text-center "><b>Stamps Without Serial Number Distribution</b></h5>
                                        <div className="documentsTable pageTableMain pageTableContainer float-end">
                                            <div className="table-responsive mt-1">
                                                <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-1" rowSpan={2}>S.No.</th>
                                                            <th className="text-center p-1" rowSpan={2}>REQUESTED SR</th>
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
                                                                <td>{index + 1}</td>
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
                                    <Col lg={3} md={3} xs={3}>
                                        <div className="scrollable-table float-end me-4">
                                            <h4>Balance Stamps </h4>
                                            <div className="table-responsive">
                                                <table className=" table-bordered">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2">Balance Stamps</th>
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
                                                                            value={item.BALANCE}
                                                                            label={""}
                                                                            disabled={false}
                                                                            onChange={''}
                                                                            errorMessage={""}
                                                                            required={false}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                            ))) : (
                                                            <tr>
                                                                <td className="text-center" colSpan={2}>no data found.</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                                <div className="documentsTable pageTableMain pageTableContainer">
                                    <div className=" accounttableInfo w-100">
                                        <div>
                                            <div className="table-responsive mt-1">
                                                <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                        <th className="text-center p-1" rowSpan={2}>S.No.</th>
                                                            <th className="text-center p-1" colSpan={2}> Received</th>
                                                            <th className="text-center p-1" rowSpan={2}>Date</th>
                                                            <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-1" rowSpan={2}>Category</th>
                                                            <th className="text-center p-1" rowSpan={2}>Type</th>
                                                            <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                            <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                            <th className="text-center p-1" rowSpan={2}>Action</th>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center p-1" rowSpan={1}>Office</th>
                                                            <th className="text-center p-1" rowSpan={1}>Person</th>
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
                                                                    <TableSelectDate name={"date"} max={maxD} value={row.date} onChange={(e) => handleInputChange(index, e)}
                                                                        placeholder={''} required={true} errorMessage={""} label={""} />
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

                                                                <td><TableInputText
                                                                    type="number"
                                                                    name="totalStampsno"
                                                                    value={row.totalStampsno}
                                                                    label={"Number"}
                                                                    disabled={false}
                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                    errorMessage={""}
                                                                    required={false} />
                                                                </td>
                                                                <td><TableInputText
                                                                    type="number"
                                                                    name="value"
                                                                    value={row.value}
                                                                    label={"value"}
                                                                    disabled={false}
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
                                                        <Button btnName={"Back"} type={"submit"} onClick={handleback} />
                                                    </div>
                                                    <div className="ms-2">
                                                        <Button btnName={"Add Row"} type={"submit"} onClick={addRow} />
                                                    </div>
                                                    {/* <div className="ms-2">
                                                <Button btnName={"Save"} type={"submit"} onClick={handleSave} />
                                            </div> */}
                                                    <div className="ms-2" >
                                                        <Button btnName={"Preview"} type={"submit"} onClick={handlePreview} />
                                                    </div>

                                                </div>
                                            </div>
                                            <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure, you want to save the data,
                                                    Once saved cannot be Edited</Modal.Body>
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
                                                        <h5 className="text-center"> Stamps without Serial Number Distribution</h5>

                                                        <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0">
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-2" rowSpan={2}>Row No.</th>
                                                                    <th className="text-center p-2" colSpan={3}> Issue to</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                                </tr>
                                                                <tr>
                                                                    <th className="text-center p-2" rowSpan={1}>Office</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Person</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Date</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {previewData.map((row, index) => (
                                                                    <tr key={index}>
                                                                        <td>{row.sNo}</td>
                                                                        <td>{row.office}</td>
                                                                        <td>{row.person}</td>
                                                                        <td>{formatDate(row.date)}</td>
                                                                        <td>{row.stampName}</td>
                                                                        <td>{row.category}</td>
                                                                        <td>{row.type}</td>
                                                                        <td>{row.deno}</td>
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
                            </>
                        )}

                    </div>
                </div>
            </div >

        </div >

    );
}

export default DrwithoutserialDistribution;

