import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { getStampDetails, getcategoryDetails, getdenominationDetails, sendStampData } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';




function GSOWithSerialEntry() {

    const [rows, setRows] = useState([]);
    const addRow = () => {
        let rInputs: any = {
            sNo: rows.length + 1, person: '', office: '', date: '', stampName: "", category: '',
            type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
            rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
        }
        setRows([...rows, rInputs]);
    };
    const [stamppname, setstamppname] = useState([])
    const handleInputChange = async (index, event) => {
        const { name, value } = event.target;
        let newRows = [...rows];
        let currentRow = { ...newRows[index] };

        currentRow[name] = value;
        const validMainFromRegex = /^[0-9]*$/;

        // if ((name === 'mainFrom' || name === 'mainTo') && !validMainFromRegex.test(value)) {
        //     ShowAlert(false, `Only numeric values are allowed in this field.`, "");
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
        }
        // if (name === "mainFrom") {
        //     currentRow.mainTo=[]
        // }

        newRows[index] = currentRow;
        setRows(newRows);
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
    const [nodalcode, setnodalcode] = useState<any>();

    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        const data = JSON.parse(loginData);

        getStampDetails()
            .then((response) => {
                setStampDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
    }, []);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const popupMessage = () => {
        ShowAlert(false, "Please add a row to enter the data", "");
    }
    const handleSave = () => {
        previewclose()
        handleShow();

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
                    // RECEIVED_BY: 1111111,
                    RECEIVED_BY: nodalcode.EMPL_ID,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    BUNDLE_NO: row.boxNo,
                    SNO_MAIN: row.main,
                    SERIAL_NO_FROM: row.mainFrom,
                    SERIAL_NO_TO: row.mainTo,
                    STAMP_CODE: row.stampName
                }))
            };

            let result = await CallingAxios(sendStampData(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                handleClose();
                setRows([]);
            }
            else {
                ShowAlert(false, "Data already existed", "");
                handleClose();
            }

        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [previewData, setPreviewData] = useState([]);

    const [showPreview, setShowPreview] = useState(false);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);
    const handlePreview = (index) => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;

            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];

                // Check for missing fields
                if (
                    !row.date || !nodalcode.EMPL_ID || !row.category || !row.type ||
                    !row.deno || !row.boxNo || !row.main || !row.mainFrom ||
                    !row.mainTo || !row.stampName
                ) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    break;  // Exit the loop if validation fails
                }

                // // Check if mainFrom is greater than mainTo
                // if (row.mainFrom > row.mainTo) {
                //     ShowAlert(false, `'From' field should be less than 'To' field in Row ${i + 1}`, "");
                //     setRows(prevRows =>
                //         prevRows.map((row, rowIndex) =>
                //             rowIndex === i ? {
                //                 ...row,
                //                 mainFrom: '',
                //                 mainTo: '',
                //                 totalStampsno: ''
                //             } : row
                //         )
                //     );
                //     isValidRows = false;
                //     break;  // Exit the loop if validation fails
                // }
                if (row.totalStampsno < 0) {
                    ShowAlert(false, "'From' field should be less than 'To' field in Row" + (i + 1), "");
                    // setRows(prevRows =>
                    //     prevRows.map((row, rowIndex) =>
                    //         rowIndex === i ? {
                    //             ...row,
                    //             totalnostamps: ''  // Resetting to default or desired value
                    //         } : row
                    //     )
                    // );
                    isValidRows = false;
                    break;  // Exit the loop if validation fails
                }
            }

            if (isValidRows) {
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
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}-${month}-${year}`;
    };

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title> GSO Stamp Register</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <Row className='mb-3'>
                        <Col lg={12} md={12} xs={12}>
                            <h5 className="text-center "><b>GSO Stamps With Serial Number Register Entry</b></h5>
                        </Col>
                    </Row>
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4> GSO Stamp Register</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className="accounttableInfo w-100">
                                <div className="ms-3 me-3">

                                    <div className="table-responsive mt-4 ">
                                        <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-1" rowSpan={2}> Row No.</th>
                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                    <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                    <th className="text-center p-1" rowSpan={2}>Category</th>
                                                    <th className="text-center p-1" rowSpan={2}>Type</th>
                                                    <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                    <th className="text-center p-1" rowSpan={2}>Box No.</th>
                                                    <th className="text-center p-1" colSpan={3}>Series</th>
                                                    <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                    <th className="text-center p-1" rowSpan={2}>Action</th>
                                                </tr>
                                                <tr>
                                                    <th className="text-center p-1" rowSpan={1}>Person</th>
                                                    <th className="text-center p-1" rowSpan={1}>Date</th>
                                                    <th className="text-center p-1" rowSpan={1}>Main</th>
                                                    <th className="text-center p-1" rowSpan={1}>From</th>
                                                    <th className="text-center p-1" rowSpan={1}>To</th>
                                                    <th className="text-center p-1" rowSpan={1}>Number</th>
                                                    <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {rows.length > 0 ? (
                                                    rows.map((row, index) => (
                                                        <tr key={index}>
                                                            <td> {index + 1}</td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Person"
                                                                    value={nodalcode.EMPL_NAME}
                                                                    label={"Person"}
                                                                    disabled={true}
                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                    errorMessage={""}
                                                                    required={false} />
                                                            </td>
                                                            <td>
                                                                <TableSelectDate name={"date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={row.date} onChange={(e) => handleInputChange(index, e)}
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
                                                            <td>
                                                                <TableInputText
                                                                    type="number"
                                                                    name="boxNo"
                                                                    value={row.boxNo}
                                                                    label={"BoxNo"}
                                                                    disabled={false}
                                                                    onChange={(e) => handleInputChange(index, e)}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                    maxLength={4} /></td>
                                                            <td><TableInputText
                                                                type="text"
                                                                name="main"
                                                                value={row.main}
                                                                label={"Main"}
                                                                disabled={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                errorMessage={""}
                                                                required={false}
                                                                maxLength={4} />
                                                            </td>
                                                            <td><TableInputText type="number"
                                                                name="mainFrom"
                                                                value={row.mainFrom}
                                                                label={"From"}
                                                                disabled={false}
                                                                dot={false}
                                                                maxLength={7}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                errorMessage={""}
                                                                required={false} />
                                                            </td>
                                                            <td><TableInputText
                                                                type="number"
                                                                name="mainTo"
                                                                value={row.mainTo}
                                                                maxLength={7}
                                                                label={"To"}
                                                                disabled={false}
                                                                dot={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                errorMessage={""}
                                                                required={false} />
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
                                                    )))
                                                    : (
                                                        <tr>
                                                            <td colSpan={14} className="text-center">
                                                                Please add a row to insert the data.
                                                            </td>
                                                        </tr>
                                                    )}
                                            </tbody>
                                        </table>
                                    </div>


                                    <div className='mb-5'>
                                        <div className="d-flex justify-content-center">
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
                                        <Modal.Body className="justify-content-center text-center">Are you sure, want to save the data,
                                            Once saved cannot be Edited</Modal.Body>
                                        <Modal.Footer className="justify-content-center ">
                                            <Button onClick={CallSendStampsData} btnName={"Yes"} type={"button"}></Button>
                                            <Button onClick={handleClose} btnName={"No"} type={"button"}></Button>
                                        </Modal.Footer>
                                    </Modal>
                                    {/* Preview Modal */}
                                    <Modal show={showPreview} onHide={() => previewclose()} dialogClassName="custom-modal" >
                                        <Modal.Header closeButton>
                                            <Modal.Title>Preview Data</Modal.Title>
                                        </Modal.Header>
                                        <Modal.Body className="p-0 ">
                                            <div className="accounttableInfo" ref={PDF}>
                                                <h5 className="text-center">GSO Stamps With Serial Number Register Entry</h5>
                                                <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-1" rowSpan={2}> Row No.</th>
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
                                                            <th className="text-center p-1" rowSpan={1}>Person</th>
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
                                                                <td>{nodalcode.EMPL_NAME}</td>
                                                                <td>{formatDate(row.date)}</td>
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
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        </Modal.Body>

                                        <Modal.Footer >
                                            <Button btnName={"Print"} type={"submit"} onClick={generatePDF} />
                                            <div className="ms-2">
                                                {/* <Button btnName={"Save"} type={"submit"} onClick={handleSave} /> */}
                                                <Button btnName={"Save"} type={"submit"} onClick={handleSave} />
                                            </div>
                                        </Modal.Footer>
                                    </Modal>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

        </div >

    );


}

export default GSOWithSerialEntry;
