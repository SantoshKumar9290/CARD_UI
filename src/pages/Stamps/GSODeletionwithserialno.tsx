import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UsemainstockserialDelete, getmainDate, getnodalEntryRegisterS } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, ShowAlert, ShowConfirmAlert } from "../../GenericFunctions";
import Button from '../../components/Button';
import Image from 'next/image';

function GSOWithSerialDeletion() {
    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '' });
    const [showTable, setShowTable] = useState(false);
    const [showData, setShowData] = useState({ data: [] });
    const [showdeletedData, setShowdeletedData] = useState([]);
    const onChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };



    const initialRowState = { person: '', office: '', date: '', stampName: '', category: '', type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '', value: '', deliveredBy: '', main: '' };
    const [rows, setRows] = useState([initialRowState]);
    const [data, setdata] = useState([]);
    const tooltip1 = (
        <Tooltip>
            <Form.Floating>
                <>Delete Row</>
            </Form.Floating>
        </Tooltip>
    );
    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
    };

    const ShowTabledetails = async () => {
        try {
            if (!formData.ReceivedDate || !formData.Denomination || !formData.BoxNo || !formData.MainNo) {
                ShowAlert(false, "Please enter the required data", "");
                return;
            }
            else {
                let data: any = {
                    RECEIVED_DATE: formData.ReceivedDate,
                    DENOMINATION: formData.Denomination,
                    BUNDLE_NO: formData.BoxNo,
                    SNO_MAIN: formData.MainNo,
                };
                let result = await CallingAxios(getnodalEntryRegisterS(data));
                if (result.status) {
                    setShowTable(true);
                    setShowData(result);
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
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = (items) => {
        setdeleteitem(items)
        setShow(true)
    };


    const handleDelete = async (data) => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            let deletedata = {
                RECEIVED_DATE: formData.ReceivedDate,
                DENOMINATION: data.DENOMINATION,
                BUNDLE_NO: data.BUNDLE_NO,
                SNO_MAIN: data.SNO_MAIN,
                SERIAL_NO_FROM: data.SERIAL_NO_FROM,
                SERIAL_NO_TO: data.SERIAL_NO_TO,
                CATEGORY: data.CATEGORY,
                TYPE: data.TYPE,
                FROM_OFFICE:nodalcode.SR_CODE
            };

            let result = await CallingAxios(UsemainstockserialDelete(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowTabledetails();
                handleClose();
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in UsemainstockserialDelete:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [date, setDate] = useState([]);
    const [nodalcode, setnodalcode] = useState<any>();

    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        getmainDate()
            .then((response) => {
                setDate(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
    }, []);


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
                            <h4> GSO Stamp Register</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100">
                                <div className="ms-2 me-2">
                                    <div>
                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                            <h5 className="text-center pt-4"><b> GSO Stamps With Serial Number Register Deletion</b></h5>
                                        </Col>
                                    </div>
                                    <div className='d-flex '>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableDropDown
                                                required={true}
                                                onChange={onChange}
                                                options={date}
                                                name={'ReceivedDate'}
                                                value={formData.ReceivedDate}
                                                keyName={'FORMATTED_RECEIVED_DATE'}
                                                label={'Date'}
                                                errorMessage={''}
                                                keyValue={'FORMATTED_RECEIVED_DATE'}
                                            />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableInputText type="number" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={true} maxLength={4} />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableInputText type="number" name="BoxNo" value={formData.BoxNo} label={"Box No."} disabled={false} onChange={onChange} errorMessage={""} required={true} maxLength={4} />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableInputText type="text" name="MainNo" value={formData.MainNo} label={"Main No."} disabled={false} onChange={onChange} errorMessage={""} required={true} maxLength={4} />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} className='justify-content-center '>
                                            <Button btnName={"Show Data"} type={"submit"} onClick={ShowTabledetails} />
                                        </Col>
                                    </div>
                                    {showTable && (
                                        <>
                                            <div className="table-responsive">
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2" colSpan={1}> Received</th>
                                                            <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-2" rowSpan={2}>Category</th>
                                                            <th className="text-center p-2" rowSpan={2}>Type</th>
                                                            <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                            <th className="text-center p-2" rowSpan={2}>Box No.</th>
                                                            <th className="text-center p-2" colSpan={3}>Series</th>
                                                            <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                            <th className="text-center p-2" rowSpan={2}>Action</th>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center p-2" rowSpan={1}>Date</th>
                                                            <th className="text-center p-2" rowSpan={1}>Main</th>
                                                            <th className="text-center p-2" rowSpan={1}>From</th>
                                                            <th className="text-center p-2" rowSpan={1}>To</th>
                                                            <th className="text-center p-2" rowSpan={1}>Number</th>
                                                            <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                const receivedDateFormatted = new Date(items.RECEIVED_DATE).toLocaleDateString('en-GB', {
                                                                    day: '2-digit',
                                                                    month: '2-digit',
                                                                    year: 'numeric'
                                                                });
                                                                return (
                                                                    <tr key={index}>
                                                                        <td>{receivedDateFormatted}</td>
                                                                        <td>{items.NAME}</td>
                                                                        {/* <td>{items.CATEGORY}</td> */}
                                                                        {/* <td>{items.TYPE}</td> */}
                                                                        <td>{items.CATEGORY == "1" ? "JUDICIAL STAMPS" : "NON_JUDICIAL STAMPS"}</td>
                                                                        <td>{items.TYPE == "1" ? "ADHESIVE" : "IMPRESSIVE"}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        <td>{items.BUNDLE_NO}</td>
                                                                        <td>{items.SNO_MAIN}</td>
                                                                        <td>{items.SERIAL_NO_FROM}</td>
                                                                        <td>{items.SERIAL_NO_TO}</td>
                                                                        <td>{items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1}</td>
                                                                        <td>{items.DENOMINATION * (items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1)}</td>
                                                                        <td className="text-center">
                                                                            <OverlayTrigger overlay={tooltip1} placement="bottom">
                                                                                <h1>
                                                                                    <Image onClick={() => { handleShow(items) }} width={25} height={28} alt="Image" src="/card/images/delete-red.svg" />
                                                                                </h1>
                                                                            </OverlayTrigger>
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })) : (
                                                            <tr>
                                                                <td colSpan={14} className="text-center">No Data found</td>
                                                            </tr>
                                                        )
                                                        }
                                                    </tbody>
                                                </table>
                                            </div>
                                            <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure,  want to Delete the data,
                                                    Once deleted cannot be returned</Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={() => handleDelete(deleteitem)} btnName={"Yes"} type={"submit"}></Button>
                                                    <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                </Modal.Footer>
                                            </Modal>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}

export default GSOWithSerialDeletion;
