import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { getStampDetails, getStampDetailswithout, getcategoryDetails, getdenominationDetails, sendStampDatawithoutSerialno } from "../../axios";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';


function GSOWithoutSerialEntry() {

    const [rows, setRows] = useState([]);
    const addRow = () => {
        let rInputs: any = {
            sNo: rows.length + 1, person: '', office: '', date: '', stampName: "", category: '',
            type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
            rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
        }
        setRows([...rows, rInputs]);
    };
    const[stamppname,setstamppname]=useState([])

    const handleInputChange = async (index, event) => {
        const { name, value } = event.target;
        let newRows: any = [...rows];
        newRows[index][name] = value;

        if (name === 'totalStampsno' || name === 'deno') {
            const totalStampsno = Number(newRows[index].totalStampsno) || 0;
            const denomination = Number(newRows[index].deno) || 0;
            const totalValue = totalStampsno * denomination;
            newRows[index].value = totalValue.toString();
        }

        let currentRow: any = newRows.filter((x: any) => { return x.sNo == index + 1 })
        newRows.map((x: any) => {
            if (x.sNo == currentRow[0].sNo) {
                x[name] = value;
            }
        })

        if (name === "stampName") {
            currentRow.category = '';
            currentRow.type = '';
            currentRow.deno = '';
            const selectedStampCode = value;
            const selectedStampText = event.target.options[event.target.selectedIndex].text;
            currentRow.stampNameCode = selectedStampCode;
            currentRow.stampNameText = selectedStampText;
            setstamppname(selectedStampText)
            let resp: any = await getcategoryDetails(value);
            let resp2 = await getdenominationDetails(value);
            currentRow[0].cats = [];
            currentRow[0].types = [];
            currentRow[0].demos = [];
            resp.data.map((x: any) => {
                let Obj: any = {};
                Obj.CATEGORY = x.CATEGORY;
                Obj.TYPE = x.TYPE;
                currentRow[0].cats.push(Obj);
                currentRow[0].types.push(Obj)
            })
            resp2.data.map((x: any) => {
                let Obj: any = {};
                Obj.DENOMINATION = x.DENOMINATION;
                currentRow[0].demos.push(Obj)
            })

            newRows.map((y: any) => {
                if (y.sNo === currentRow[0].sNo) {
                    y = currentRow[0];
                }
            })
        }
        setRows(newRows);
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
        const data = JSON.parse(loginData)


        getStampDetailswithout()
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
   
    const StampsDatawithoutserialno = async () => {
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
                    SERIAL_NO_TO: row.totalStampsno,
                    STAMP_CODE: row.stampName
                }))
            };
            let result = await CallingAxios(sendStampDatawithoutSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                handleClose();
                setRows([]);
            }
            else {
                ShowAlert(true, result.message, "");
            }
        } catch (error) {
            console.error("Error in StampsDatawithoutserialno:", error);
            ShowAlert(false, error.message, "");
        }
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
                if (!row.date || !nodalcode.EMPL_ID || !row.category || !row.type || !row.deno || !row.totalStampsno || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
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
                            <h5 className="text-center "><b>GSO Stamps Without Serial Number Register Entry</b></h5>
                        </Col>
                    </Row>
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4> GSO Stamp Register</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100">
                                <div>
                                    <div className="table-responsive">
                                        <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-1" rowSpan={2}>Row No.</th>
                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                    <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                    <th className="text-center p-1" rowSpan={2}>Category</th>
                                                    <th className="text-center p-1" rowSpan={2}>Type</th>
                                                    <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                    <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                    <th className="text-center p-1" rowSpan={2}>Action</th>
                                                </tr>
                                                <tr>
                                                    <th className='text-center p-1' rowSpan={1}>Person</th>
                                                    <th className='text-center p-1' rowSpan={1}>Date</th>
                                                    <th className='text-center p-1' rowSpan={1}>Number</th>
                                                    <th className='text-center p-1' rowSpan={1}>Value(Rs)</th>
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
                                                                    keyValue={'TYPE'} />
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
                                                                maxLength={7}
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
                                            <Button onClick={StampsDatawithoutserialno} btnName={"Yes"} type={"submit"}></Button>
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
                                            <h5 className="text-center">GSO Stamps Without Serial Number Register Entry</h5>
                                                <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-1" rowSpan={2}>Row No.</th>
                                                            <th className="text-center p-1" colSpan={2}> Received</th>
                                                            <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-1" rowSpan={2}>Category</th>
                                                            <th className="text-center p-1" rowSpan={2}>Type</th>
                                                            <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                            <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                        </tr>
                                                        <tr>
                                                            <th className='text-center p-1' rowSpan={1}>Person</th>
                                                            <th className='text-center p-1' rowSpan={1}>Date</th>
                                                            <th className='text-center p-1' rowSpan={1}>Number</th>
                                                            <th className='text-center p-1' rowSpan={1}>Value(Rs)</th>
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
                    </div>
                </div>
            </div >
        </div >
    );
}

export default GSOWithoutSerialEntry;
