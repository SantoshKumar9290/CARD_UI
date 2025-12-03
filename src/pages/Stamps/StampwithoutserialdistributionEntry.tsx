import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { UseGetDREmployeeId, closeDistributedIndent, getStampDetails, getStampDetailswithout, getbalancestampsforwithOutserail, getcategoryDetails, getdenominationDetails, getnoSdistributionstampIndentRequest, sendStampDistributionwithoutSerialno, useGetDRList } from "../../axios";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, ShowAlert, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import moment from "moment";
import { useReactToPrint } from 'react-to-print';

function StampwithoutserialdistributionEntry() {
    const [rows, setRows] = useState([]);
    const [bundle, setBundle] = useState([]);
    const [StampDetails, setStampDetails] = useState([]);
    const [OfficeList, setOfficeList] = useState([]);
    const [person, setPerson] = useState([])
    const [officee, setOfficee] = useState([])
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
            currentRow.empData = [];
            currentRow.person = '';
            const selectedOfficeName = event.target.options[event.target.selectedIndex].text;
            currentRow.officeName = selectedOfficeName;
            setOfficee(selectedOfficeName);
            try {
                let result = await CallGetDREmployeeId(value);
                currentRow.empData = result;
            } catch (error) {
                console.error("Error fetching employee data:", error);
            }
        }

        if (name === "Person") {
            const selectedPersonName = event.target.options[event.target.selectedIndex].text;
            const selectedPersonId = value;
            currentRow.person = selectedPersonId;
            currentRow.personName = selectedPersonName;
            setPerson(selectedPersonName);
          }

        else if (name === "stampName") {
            currentRow.category = '';
            currentRow.type = '';
            currentRow.deno = '';
            const selectedStampCode = value;
            const selectedStampText = event.target.options[event.target.selectedIndex].text;
            currentRow.stampNameCode = selectedStampCode;
            currentRow.stampNameText = selectedStampText;
            setstamppname(selectedStampText)

            try {
                let resp = await getcategoryDetails(value);
                let resp2 = await getdenominationDetails(value);
                if (resp && Array.isArray(resp.data)) {
                    currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
                    currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
                } else {
                    currentRow.cats = [];
                    currentRow.types = [];
                }
                if (resp2 && Array.isArray(resp2.data)) {
                    currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
                } else {
                    currentRow.demos = [];
                }
            } catch (error) {
                console.error("Error fetching category/denomination details:", error);
                currentRow.cats = [];
                currentRow.types = [];
                currentRow.demos = [];
            }
        } else if (name === 'deno') {
            const posteddata = {
                FROM_OFFICE: nodalcode.SR_CODE,
                DENOMINATION: value,
                CATEGORY: currentRow.category === "JUDICIAL STAMPS" ? "1" : "2",
                TYPE: currentRow.type === "ADHESIVE" ? "1" : "2",
                STAMP_CODE:currentRow.stampName
            };
            try {
                let resp = await getbalancestampsforwithOutserail(posteddata);
                setBundle(resp.data);
            } catch (error) {
                console.error("Error fetching balance stamps:", error);
            }
        }

        newRows[index] = currentRow;

        setRows([...newRows]);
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
    const [nodalcode, setnodalcode] = useState<any>();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const loginData = localStorage.getItem("loginDetails");
                const parsedLoginData = JSON.parse(loginData);
                setnodalcode(parsedLoginData);

                let data = {
                    FROM_OFFICE: parsedLoginData.SR_CODE,
                    INDENT_FOR: 'STOCK',
                    REQUEST_ID: ''
                };

                let result = await CallingAxios(getnoSdistributionstampIndentRequest(data));
                if (result.status) {
                    setindentdata(result.data);
                } else {
                    ShowAlert(false, "ERROR in submitIndent", "");
                }

                CallDRList();

                let stampDetailsResponse = await getStampDetailswithout();
                setStampDetails(stampDetailsResponse.data);

            } catch (error) {
                console.error("Error in fetchData:", error);
                ShowAlert(false, error.message, "");
            }
        };

        fetchData();
    }, []);
    const refreshapi=async()=>{
        const loginData = localStorage.getItem("loginDetails");
    const parsedLoginData = JSON.parse(loginData);
    setnodalcode(parsedLoginData);
        let Indentdata = {
            FROM_OFFICE: parsedLoginData.SR_CODE,
            INDENT_FOR: 'STOCK',
            REQUEST_ID: ''
        };

        let result = await CallingAxios(getnoSdistributionstampIndentRequest(Indentdata));
        if (result.status) {
            setindentdata(result.data);
        } else {
            ShowAlert(false, "ERROR in submitIndent", "");
        }
    }


    // useEffect(() => {
    //     const loginData = localStorage.getItem("loginDetails");
    //     setnodalcode(JSON.parse(loginData));
    //     const data = JSON.parse(loginData);
    //     CallDRList()
    //     getStampDetailswithout()
    //         .then((response) => {
    //             setStampDetails(response.data);
    //         })
    //         .catch((error) => {
    //             console.error("Error fetching Stamp Names:", error);
    //         });
    // }, []);
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}-${month}-${year}`;
    };

    const StampsDistributionDatawithoutserial = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            let data = {
                stamps: rows.map((row) => ({
                    FROM_OFFICE: nodalcode.SR_CODE,
                    TO_OFFICE: row.office,
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: row.person,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    SERIAL_NO_TO: row.totalStampsno,
                    DELIVERED_BY: nodalcode.EMPL_ID,
                    STAMP_CODE: row.stampName,
                    INDENT_NO:""

                }))
            };
            let result = await CallingAxios(sendStampDistributionwithoutSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                handleClose();
                setRows([]);
                sessionStorage.setItem("Request", JSON.stringify(indentviewdata))
                CallcloseDistributedIndent()
            }
            else {
                ShowAlert(false, result.message, "");
            }
        }  catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [EmployeeList, setEmployeeList] = useState([]);
    const CallDRList = async () => {
        let result = await CallingAxios(useGetDRList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DR_NAME;
                x.CODE = x.DR_CD;
            })
            setOfficeList(Sort(result.data, "DR_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const CallGetDREmployeeId = async (DR_CD) => {
        let result = await CallingAxios(UseGetDREmployeeId(DR_CD));
        if (result && result.status) {
            result.data.map(x => {
                x.EMPL_NAME = x.EMPL_NAME;
                x.CODE = x.EMPL_ID;
            })
            setEmployeeList(result.data);
            return result.data
        }
        else {
            return [];
        }
    }

    const addRow = () => {
        let rInputs: any = {
            sNo: rows.length + 1, person: '', office: '', date: '', stampName: "", category: '',
            type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
            rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: [], officeData: [...OfficeList], empData: []
        }
        setRows([...rows, rInputs]);
    };
    const clearRecord = (index) => {
        setRows(prevRows =>
            prevRows.map((row, i) =>
                i === index ? {
                    ...row,
                    person: '', office: '', date: '', stampName: "", category: '',
                    type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
                    rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: [], value: ''
                } : row
            )
        );
    };
    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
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
                if (!row.office || !row.person || !row.date || !nodalcode.EMPL_ID || !row.category || !row.types || !row.deno || !row.totalStampsno || !row.stampName) {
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
                    const Stampname1 = String(indentRow.NAME);
                    const getStampname = String(stamppname);
                    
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
                    
                    
                    // if (Stampname1 !== getStampname) {
                    //     ShowAlert(false, `Mismatch in Stamp name in Row ${i + 1}.`, '');
                    //     isValidRows = false;
                    //     return;
                    // }

                    if (noStamps !== totalStampsno) {
                        ShowAlert(false, `Total stamps doesn't match with distributed stamps in Row ${i + 1}.`, '');
                        isValidRows = false;
                        return;
                    }
                    // const correspondingBalance = bundle[i].BALANCE; 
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
    const [showData, setshowData] = useState(false);
    const [indentdata, setindentdata] = useState([]);

    const [defaultshowData, setdefaultshowData] = useState(true);
    const [indentviewdata, setindentviewdata] = useState([]);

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
            FROM_OFFICE: nodalcode.SR_CODE,
            INDENT_FOR: 'STOCK',
            REQUEST_ID: row.REQUEST_ID

        };
        let result = await CallingAxios(getnoSdistributionstampIndentRequest(data));
        if (result.status) {
            // ShowAlert(true, "Data Added Successfully", "");
            setindentviewdata(result.data);
            setshowData(true);
            setdefaultshowData(false);
        } else {
            ShowAlert(false, "ERROR in submitIndent", "");
        }
    }


    const handleback = () => {
        setdefaultshowData(true);
        setshowData(false);
    }

    const CallcloseDistributedIndent = async () => {

        const storedRequest = JSON.parse(sessionStorage.getItem("Request"));
        const requestId = storedRequest[0].REQUEST_ID;
        const data = {
            FROM_OFFICE: nodalcode.SR_CODE,
            REQUEST_ID: requestId

        };
        try {
            let result = await CallingAxios(closeDistributedIndent(data));
            if (result.status) {
                sessionStorage.JSON.parse(sessionStorage.removeItem("Request"));
                ShowAlert(true, "Indent closed successfully", "");
                
                setdefaultshowData(true)
                refreshapi()
                
            } else {
                ShowAlert(false, "ERROR in closeDistributedIndent", "");
                sessionStorage.JSON.parse(sessionStorage.removeItem("Request"));
            }
        }
        catch (error) {
            setshowData(false)
            setdefaultshowData(true)
            refreshapi()
            // console.error("Error in CallcloseDistributedIndent:", error);
            // ShowAlert(false, error.message, "");

        }
    }
    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title> GSO Stamp Register</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Stamp Distribution</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100">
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
                                        <div className="ms-3 me-3">
                                            <div className="container-fulid">
                                                <div className="row ">
                                                    <Col lg={10} md={10} xs={10}>
                                                        <h5 className="text-center pt-4"><b>GSO Stamps Without Serial Number Distribution</b></h5>
                                                        <div className="">
                                                        <div className="table-responsive">
                                                        <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                                    <thead>
                                                                        <tr>
                                                                            <th className="text-center p-1">S.No.</th>
                                                                            <th className="text-center p-1">REQUESTED DR</th>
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
                                                    <Col lg={2} md={2} xs={2} className="mt-3" >
                                                        <div className="scrollable-table mt-3">
                                                            <h4>Balance Stamps</h4>
                                                            <table >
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
                                                                                        name="balance"
                                                                                        value={item.BALANCE}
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
                                                                            <td className="text-center" colSpan={3}>no data found.</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </Col>
                                                </div>
                                            </div>
                                            <Row>
                                                <Col lg={12} md={12} sm={12}>
                                                    <div className="table-responsive">
                                                        <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-2" rowSpan={2}>S.No.</th>
                                                                    <th className="text-center p-2" colSpan={3}> Issue to</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                                    {/* <th className="text-center  p-2" rowSpan={2}>Delivered By</th> */}
                                                                    <th className="text-center p-2" rowSpan={2}>Action</th>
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
                                                                {rows.length > 0 ? (
                                                                    rows.map((row, index) => (
                                                                        <tr key={index}>
                                                                            <td>{index + 1}</td>
                                                                            <td>
                                                                                <TableDropDown
                                                                                    required={false}
                                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                                    options={row.officeData}
                                                                                    name={'office'}
                                                                                    value={row.office}
                                                                                    keyName={'OFFICE_NAME'}
                                                                                    label={''}
                                                                                    errorMessage={''}
                                                                                    keyValue={'CODE'} />
                                                                            </td>
                                                                            <td>
                                                                                <TableDropDown
                                                                                    required={false}
                                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                                    options={row.empData}
                                                                                    name={'Person'}
                                                                                    value={row.person}
                                                                                    keyName={'EMPL_NAME'}
                                                                                    label={''}
                                                                                    errorMessage={''}
                                                                                    keyValue={'EMPL_ID'} />
                                                                            </td>

                                                                            <td>
                                                                                <TableSelectDate name={"date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={row.date} onChange={(e) => handleInputChange(index, e)}
                                                                                    placeholder={''} required={true} errorMessage={""} label={""} />
                                                                            </td>
                                                                            <td><TableDropDown
                                                                                required={false}
                                                                                onChange={(e) => handleInputChange(index, e)}
                                                                                options={StampDetails}
                                                                                name={'stampName'}
                                                                                value={row.stampName}
                                                                                keyName={'NAME'}
                                                                                label={''}
                                                                                errorMessage={''}
                                                                                keyValue={'CODE'} />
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
                                                                                type="text"
                                                                                name="totalStampsno"
                                                                                value={row.totalStampsno}
                                                                                maxLength={7}
                                                                                label={"Number"}
                                                                                disabled={false}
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
                                                                    )))
                                                                    : (
                                                                        <tr>
                                                                            <td colSpan={14} className="text-center">
                                                                                Please add a row to Distribute the data.
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </Col>
                                            </Row>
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
                                            <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure, want to save the data,
                                                    once saved cannot be Edited</Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={StampsDistributionDatawithoutserial} btnName={"Yes"} type={"submit"}></Button>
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
                                                        <h5 className="text-center">GSO Stamps Without Serial Number Distribution</h5>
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
                                                                        <td>{officee}</td>
                                                                        <td>{person}</td>
                                                                        <td>{formatDate(row.date)}</td>
                                                                        <td>{stamppname}</td>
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
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}

export default StampwithoutserialdistributionEntry;
