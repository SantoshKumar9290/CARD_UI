import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseDistributionDateserial, UseDistributionserialDelete, UseDistributionserialPartialDelete, closeDistributedIndent, getNodalDistri, getNodalDistrifromdate, getdistributionstampIndentRequest, getnodalDistributionRegisterS, useGetDRList } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios } from "../../GenericFunctions";
import Button from '../../components/Button';
import { ShowAlert } from "../../GenericFunctions";
import TableInputRadio from "../../components/TableInputRadio";

function StampWithSerialDistributionDeletion() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', partialfrom: '', partialTo: '' });
    const [showTable, setShowTable] = useState(false);
    const [partialdata, setpartialdata] = useState({})
    const onChange = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const [nodalcode, setnodalcode] = useState<any>();
    const [date, setDate] = useState([]);

    // useEffect(() => {
    //     const fetchData = async () => {
    //         const loginData = localStorage.getItem("loginDetails");
    //         if (loginData) {
    //             const dataa = JSON.parse(loginData);
    //             setnodalcode(dataa);                
    //             setTimeout(() => {
    //                 if (dataa && dataa.SR_CODE) {
    //                     Datedropdowndata(dataa.SR_CODE);
    //                     let Indentdata = {
    //                         FROM_OFFICE:dataa.SR_CODE,
    //                         INDENT_FOR:'SURRENDER',
    //                         REQUEST_ID: ''
    //                     };
    //                     let result = await CallingAxios(getdistributionstampIndentRequest(Indentdata));
    //                     if (result.status) {
    //                         setindentdata(result.Indentdata);
    //                     } else {
    //                         ShowAlert(false, "ERROR in submitIndent", "");
    //                     }

    //                 }
    //             }, 2000);
    //         }
    //     };

    //     fetchData();
    // }, []);

    const fetchData = async () => {
        try {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setnodalcode(dataa);

                if (dataa && dataa.SR_CODE) {
                    Datedropdowndata(dataa.SR_CODE);

                    const Indentdata = {
                        FROM_OFFICE: dataa.SR_CODE,
                        INDENT_FOR: 'SURRENDER',
                        REQUEST_ID: ''
                    };


                    await new Promise(resolve => setTimeout(resolve, 2000));

                    const result = await CallingAxios(getdistributionstampIndentRequest(Indentdata));
                    if (result.status) {
                        setindentdata(result.data);
                    } else {
                        ShowAlert(false, "ERROR in submitIndent", "");
                    }
                }
            }
        } catch (error) {
            console.error("An error occurred during fetchData:", error);
            ShowAlert(false, "An error occurred during fetchData", error.message);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const Datedropdowndata = async (SR_CODE) => {
        try {
            let data = {
                FROM_OFFICE: SR_CODE,
            };
            let result = await CallingAxios(UseDistributionDateserial(data));
            setDate(result.data);
        } catch (error) {
            console.error("Error in Datedropdowndata:", error);
            ShowAlert(false, "Error fetching data", "");
        }
    };


    const [showDist, setshowDist] = useState(false);
    const [OfficeList, setOfficeList] = useState([]);

    const onChange1 = async (e: any) => {

        let addName = e.target.name;
        let addValue = e.target.value;
        let data: any = {
            RECEIVED_DATE: e.target.value,
            FROM_OFFICE: nodalcode.SR_CODE,
        };
        let result = await CallingAxios(getNodalDistrifromdate(data));
        if (result.status) {
            setOfficeList([]);
            setFormData({ ...formData, District: '' })
            setOfficeList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }

        setFormData({ ...formData, District: '' })
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };

    const [logindata, setLoginData] = useState([]);
    const initialRowState = { person: '', office: '', date: '', stampName: '', category: '', type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '', value: '', deliveredBy: '' };
    const [rows, setRows] = useState([initialRowState]);
    const [showData, setShowData] = useState({ data: [] });
    const [showdeletedData, setShowdeletedData] = useState([]);
    const ShowDistrictdetails = async (index) => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            if (!formData.ReceivedDate) {
                ShowAlert(false, "please fill the required field", "")
            }
            else {

                let data: any = {
                    RECEIVED_DATE: formData.ReceivedDate,
                    TO_OFFICE: formData.District,
                    FROM_OFFICE: nodalcode.SR_CODE,
                    DENOMINATION: formData.Denomination,
                    BUNDLE_NO: formData.BoxNo,
                    SNO_MAIN: formData.MainNo,
                };
                let result = await CallingAxios(getNodalDistri(data));
                if (result.status) {
                    setShowTable(true)
                    setShowData(result);
                    setpartialdata([]);
                }

                else {
                    ShowAlert(false, result.message, "");
                }
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [deleteitem, setdeleteitem] = useState([])
    const [deleteIndex, setDeleteIndex] = useState(Number)
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    // const handleShow = (items, index) => {
    //     const partialData1 = getPartialDataForRow(index);
    //     if (deleteType.logintype === 'Partial/Full') {
    //         setdeleteitem(items)
    //         setShow(true)
    //     }
    //     if (deleteType.logintype === 'Partial/Full') {
    //         if (partialData1.partialfrom === "") {
    //             ShowAlert(false, "Please fill 'Partial From' fields", "");
    //             handleClose()
    //             return;


    //         }
    //         else if (partialData1.partialTo === "") {
    //             ShowAlert(false, "Please fill 'Partial To' fields", "");
    //             handleClose()
    //             return;


    //         }
    //         else if ((partialData1.partialfrom < items.SERIAL_NO_FROM) || (partialData1.partialfrom > items.SERIAL_NO_TO)) {
    //             ShowAlert(false, "Please check the 'From' number", "");
    //             return;
    //         } else if ((partialData1.partialTo > items.SERIAL_NO_TO) || (partialData1.partialTo < items.SERIAL_NO_FROM)) {
    //             ShowAlert(false, "Please check the 'To' number", "");
    //             return;
    //         }
    //         else {
    //             setdeleteitem(items)
    //             setDeleteIndex(index)
    //             setShow(true)
    //         }
    //     }

    // }
    const handleShow = (items, index) => {
        const partialData1 = getPartialDataForRow(index);
        if (deleteType.logintype === 'Partial/Full') {
            setdeleteitem(items);
        }
        if (deleteType.logintype === 'Partial/Full') {
            if (partialData1.partialfrom === "") {
                ShowAlert(false, "Please fill 'Partial From' fields", "");
                handleClose();
                return;
            }
            if (partialData1.partialTo === "") {
                ShowAlert(false, "Please fill 'Partial To' fields", "");
                handleClose();
                return;
            }
            if (partialData1.partialfrom < items.SERIAL_NO_FROM || partialData1.partialfrom > items.SERIAL_NO_TO) {
                ShowAlert(false, "Please check the 'From' number", "");
                return;
            }
            if (partialData1.partialTo > items.SERIAL_NO_TO || partialData1.partialTo < items.SERIAL_NO_FROM) {
                ShowAlert(false, "Please check the 'To' number", "");
                return;
            }

            let hasError = false;

            for (let i = 0; i < indentviewdata.length; i++) {
                const indentRow = indentviewdata[i];
                if (indentRow) {
                    const noStamps = Number(indentRow.NO_STAMPS);
                    const totalStampsno = Number(getPartialDataForRow(index).partialTo - getPartialDataForRow(index).partialfrom + 1);
                    const denomination = Number(indentRow.DENOMINATION);
                    const Denomination = Number(items.DENOMINATION);
                    const Stampname1 = String(indentRow.NAME);
                    const getstampname = String(items.NAME);

                    console.log(noStamps, 'noStamps');
                    console.log(totalStampsno, 'totalStampsno');
                    console.log(denomination, 'denomination');
                    console.log(Denomination, 'Denomination');
                    console.log(Stampname1, 'Stampname1');
                    console.log(getstampname, 'getstampname');

                    if (denomination !== Denomination) {
                        ShowAlert(false, `Mismatch in requested Indent form Denomination.`, '');
                        hasError = true;
                        break;
                    }

                    if (Stampname1 !== getstampname) {
                        ShowAlert(false, `Mismatch in Stamp Name.`, '');
                        hasError = true;
                        break;
                    }

                    if (noStamps !== totalStampsno) {
                        ShowAlert(false, `Total stamps don't match with distributed stamps. `, '');
                        hasError = true;
                        break;
                    }
                }
            }

            if (!hasError) {
                setdeleteitem(items);
                setDeleteIndex(index);
                setShow(true);  // Show modal only if there's no error
            } else {
                setShow(false);  // Ensure modal is not shown if there's an error
            }
        }
    };

    const handleInputChange = (index, e) => {
        const { name, value } = e.target;
        setpartialdata(prevData => ({
            ...prevData,
            [index]: {
                ...prevData[index],
                [name]: value
            }
        }));

    };
    const getPartialDataForRow = (index) => {
        return partialdata[index] != undefined ? partialdata[index] : { partialfrom: '', partialTo: '' };
    };

    const handlePartialDelete = async (data, index: any) => {
        try {
            const partialData1 = getPartialDataForRow(index);
            let deletedata = {
                RECEIVED_DATE: formData.ReceivedDate,
                DENOMINATION: data.DENOMINATION,
                BUNDLE_NO: data.BUNDLE_NO,
                SNO_MAIN: data.SNO_MAIN,
                TO_OFFICE: data.TO_OFFICE,
                FROM_OFFICE: nodalcode.SR_CODE,
                STAMP_CODE: data.STAMP_CODE,
                CATEGORY: data.CATEGORY,
                TYPE: data.TYPE,
                SERIAL_NO_FROM: data.SERIAL_NO_FROM,
                SERIAL_NO_TO: data.SERIAL_NO_TO,
                SERIAL_NO_FROM_P: partialData1.partialfrom,
                SERIAL_NO_TO_P: partialData1.partialTo,
                RECEIVED_BY: data.DR_NAME,
                DELIVERED_BY: data.DELIVERED_BY,
                SERIAL_NO: data.SERIAL_NO,
                INDENT_NO: data.INDENT_NO
            };
            let result = await CallingAxios(UseDistributionserialPartialDelete(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowDistrictdetails(index);
                handleClose();
                setpartialdata([]);
            }
            else {
                ShowAlert(false, result.message, "");
            }

        } catch (error) {
            console.error("Error in UsemainstockserialDelete:", error);
            ShowAlert(false, error.message, "");
        }

    };

    const handleDelete = async (data, index) => {
        try {
            let deletedata = {
                RECEIVED_DATE: formData.ReceivedDate,
                DENOMINATION: data.DENOMINATION,
                BUNDLE_NO: data.BUNDLE_NO,
                SNO_MAIN: data.SNO_MAIN,
                TO_OFFICE: data.TO_OFFICE,
                FROM_OFFICE: nodalcode.SR_CODE,
                STAMP_CODE: data.STAMP_CODE,
                SERIAL_NO_FROM: data.SERIAL_NO_FROM,
                SERIAL_NO_TO: data.SERIAL_NO_TO,
            };
            let result = await CallingAxios(UseDistributionserialDelete(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowDistrictdetails(index);
                handleClose();
                setpartialdata([]);
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in UsemainstockserialDelete:", error);
            ShowAlert(false, error.message, "");
        }
    };

    const tooltip1 = (
        <Tooltip>
            <Form.Floating>
                <>Surrender</>
            </Form.Floating>
        </Tooltip>
    );

    const [deleteType, setdeleteType] = useState({ logintype: "Partial/Full" });

    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...deleteType }
        setdeleteType({ ...tempDetails, [addName]: addValue });

    }
    const [indentviewdata, setindentviewdata] = useState([]);
    const [showindentData, setshowindentData] = useState(false);
    const [defaultshowData, setdefaultshowData] = useState(true);
    const [indentdata, setindentdata] = useState([]);
    const tooltip3 = (
        <Tooltip>
            <Form.Floating>
                View
            </Form.Floating>
        </Tooltip>
    )
    const [currentRequestId, setCurrentRequestId] = useState(null);

    const handleindentform = async (row) => {
        setshowindentData(true);
        setdefaultshowData(false);
        setCurrentRequestId(row.REQUEST_ID);
        let data = {
            FROM_OFFICE: nodalcode.SR_CODE,
            INDENT_FOR: 'SURRENDER',
            REQUEST_ID: row.REQUEST_ID
        };
        let result = await CallingAxios(getdistributionstampIndentRequest(data));
        if (result.status) {
            setindentviewdata(result.data);
            setshowindentData(true);
            setdefaultshowData(false);
        } else {
            ShowAlert(false, "ERROR in submitIndent", "");
        }
    }
    const handleback = (index) => {
        setdefaultshowData(true);
        setshowindentData(false);
        setpartialdata([]);
        setFormData({
            ReceivedDate: '',
            BoxNo: '',
            Denomination: '',
            MainNo: '',
            District: '',
            partialfrom: '',
            partialTo: ''
        });
    }
    const callcloseDistributedIndent = async () => {
        const data = {
            FROM_OFFICE: nodalcode.SR_CODE,
            REQUEST_ID: currentRequestId
        };
        try {
            let result = await CallingAxios(closeDistributedIndent(data));
            if (result.status) {
                setindentdata([])
                fetchData()
                setdefaultshowData(true)
                setshowindentData(false)
                setShowTable(false)
                // setShowData({})
                setFormData({
                    ReceivedDate: '',
                    BoxNo: '',
                    Denomination: '',
                    MainNo: '',
                    District: '',
                    partialfrom: '',
                    partialTo: ''
                });
                setShowData({ data: [] });

            } else {
                ShowAlert(false, "ERROR in closeDistributedIndent", "");
            }
        }
        catch {
        }
    }

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>  Stamp </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mx-3">
                    <div className="wrapperInner">

                        <div className="AccountDetalis">
                            <h4>Serial Stamp Resurrender</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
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
                                {showindentData && (
                                    <>
                                        <div>
                                            <div>
                                                <Col lg={12} md={12} xs={12} className="mb-2">
                                                    <h5 className="text-center "><b>Requested stamps for surrender</b></h5>

                                                    <div>
                                                        <div className="table-responsive mt-2">
                                                            <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                                <thead>
                                                                    <tr>
                                                                        <th className="text-center p-1" rowSpan={2}>S.No.</th>
                                                                        <th className="text-center p-1" rowSpan={2}>REQUEST DR</th>
                                                                        <th className="text-center p-1" rowSpan={2}>STAMP NAME</th>
                                                                        <th className="text-center p-1" rowSpan={2}>REQUEST ID</th>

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
                                                                            <td>{row.REQUEST_ID}</td>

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

                                                    <h5 className="text-center "><b>Stamps With Serial Number Distribution Deletion</b></h5>

                                                </Col>
                                            </div>
                                            <div className='d-flex'>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableDropDown
                                                        required={true}
                                                        onChange={onChange1}
                                                        options={date}
                                                        name={'ReceivedDate'}
                                                        value={formData.ReceivedDate}
                                                        keyName={'DATE_LIST'}
                                                        label={'Date'}
                                                        errorMessage={''}
                                                        keyValue={'DATE_LIST'}
                                                    />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableDropDown
                                                        required={false}
                                                        onChange={onChange}
                                                        options={OfficeList} name={'District'}
                                                        value={formData.District}
                                                        keyName={'DR_NAME'}
                                                        label={'District'}
                                                        errorMessage={''}
                                                        keyValue={'TO_OFFICE'} />
                                                    {/* </TableDropDown> */}
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableInputText type="text" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableInputText type="text" name="BoxNo" value={formData.BoxNo} label={"Box No."} disabled={false} onChange={onChange} errorMessage={""} required={false} />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableInputText type="text" name="MainNo" value={formData.MainNo} label={"Main No."} disabled={false} onChange={onChange} errorMessage={""} required={false} />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='justify-content-center '>
                                                    <Button btnName={"Show Data"} type={"submit"} onClick={ShowDistrictdetails} />
                                                </Col>

                                            </div>
                                            {showTable && (
                                                <>
                                                    <Row>
                                                        <Col lg={2}>
                                                            <div className=" mt-2">
                                                                <button className="stampviewBtn" type="submit" onClick={handleback}>Back</button>
                                                            </div>
                                                        </Col>
                                                        <Col lg={4}></Col>
                                                        <Col lg={6}>
                                                            <div className="text-end mt-2">
                                                                <span><span className="text-danger">Note *</span>Click the Finish button after all the above surrenders are completed.</span>
                                                                <button className="stampviewBtn" type="submit" onClick={callcloseDistributedIndent}>Finish</button>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </>
                                            )}
                                            {showTable && (
                                                <>
                                                    <Col lg={12} md={2} xs={2} className="mb-2 mt-2">
                                                        <TableInputRadio required={true} options={[{ 'label': "Partial/Full" }]} name={"logintype"} onChange={RadioTypeOnchange} keyName={"label"} keyValue={"label"} defaultValue={deleteType.logintype} ></TableInputRadio>
                                                    </Col>
                                                    <div className="table-responsive">
                                                        <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-2" colSpan={2}> Received</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Box No.</th>
                                                                    <th className="text-center p-2" colSpan={3}>Series</th>
                                                                    <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                                    {deleteType.logintype === 'Partial/Full' &&
                                                                        <th className="text-center p-2" colSpan={2}>Partial</th>
                                                                    }
                                                                    <th className="text-center p-2" rowSpan={2}>Action</th>
                                                                </tr>
                                                                <tr>
                                                                    <th className="text-center p-2" rowSpan={1}>Office</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Date</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Main</th>
                                                                    <th className="text-center p-2" rowSpan={1}>From</th>
                                                                    <th className="text-center p-2" rowSpan={1}>To</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                                    {deleteType.logintype === 'Partial/Full' &&
                                                                        <>
                                                                            <th className="text-center p-2" rowSpan={1}>From</th>
                                                                            <th className="text-center p-2" rowSpan={1}>To</th>
                                                                        </>
                                                                    }
                                                                </tr>
                                                            </thead>


                                                            <tbody>
                                                                {showData.data.length > 0 ? (
                                                                    showData?.data?.map((items, index) => {
                                                                        return (
                                                                            <tr key={index}>
                                                                                <td>{items.DR_NAME}</td>
                                                                                <td>{new Date(items.RECEIVED_DATE).toLocaleDateString()}</td>
                                                                                <td>{items.NAME}</td>
                                                                                {/* <td>{items.CATEGORY}</td>
                                                                        <td>{items.TYPE}</td> */}
                                                                                <td>{items.CATEGORY == "1" ? "JUDICIAL STAMPS" : "NON_JUDICIAL STAMPS"}</td>
                                                                                <td>{items.TYPE == "1" ? "ADHESIVE" : "IMPRESSIVE"}</td>
                                                                                <td>{items.DENOMINATION}</td>
                                                                                <td>{items.BUNDLE_NO}</td>
                                                                                <td>{items.SNO_MAIN}</td>
                                                                                <td>{items.SERIAL_NO_FROM}</td>
                                                                                <td>{items.SERIAL_NO_TO}</td>
                                                                                <td>{items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1}</td>
                                                                                <td>{items.DENOMINATION * (items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1)}</td>
                                                                                {deleteType.logintype === 'Partial/Full' &&
                                                                                    <>
                                                                                        <td>
                                                                                            <TableInputText
                                                                                                type="text"
                                                                                                name="partialfrom"
                                                                                                value={getPartialDataForRow(index).partialfrom}
                                                                                                label={"From"}
                                                                                                onChange={(e) => handleInputChange(index, e)}
                                                                                                errorMessage={""}
                                                                                                required={true}
                                                                                            />
                                                                                        </td>
                                                                                        <td>
                                                                                            <TableInputText
                                                                                                type="text"
                                                                                                name="partialTo"
                                                                                                value={getPartialDataForRow(index).partialTo}
                                                                                                label={"To"}
                                                                                                onChange={(e) => handleInputChange(index, e)}
                                                                                                errorMessage={""}
                                                                                                required={true}
                                                                                            />
                                                                                        </td>
                                                                                    </>
                                                                                }
                                                                                <td className="text-center">
                                                                                    <OverlayTrigger overlay={tooltip1} placement="bottom">
                                                                                        <h1>
                                                                                            <Image onClick={() => { handleShow(items, index) }} width={25} height={28} alt="Image" src="/card/images/Surrender.svg" />
                                                                                        </h1>
                                                                                    </OverlayTrigger>
                                                                                </td>
                                                                            </tr>
                                                                        );
                                                                    })) : (
                                                                    <tr>
                                                                        <td colSpan={15} className="text-center">No Data found</td>
                                                                    </tr>
                                                                )
                                                                }
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    {/* } */}
                                                    <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Confirmation Message</Modal.Title>
                                                        </Modal.Header>
                                                        <Modal.Body className="justify-content-center text-center">Are you sure, want to Surrender the data
                                                        </Modal.Body>
                                                        <Modal.Footer className="justify-content-center ">
                                                            {deleteType.logintype === 'Full' &&
                                                                <Button onClick={() => handleDelete(deleteitem, deleteIndex)} btnName={"Yes"} type={"submit"}></Button>
                                                            }
                                                            {deleteType.logintype === 'Partial/Full' &&
                                                                <Button onClick={() => handlePartialDelete(deleteitem, deleteIndex)} btnName={"Yes"} type={"submit"}></Button>
                                                            }
                                                            <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                        </Modal.Footer>
                                                    </Modal>
                                                </>
                                            )}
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

export default StampWithSerialDistributionDeletion;
