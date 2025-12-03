
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Tabs, Tab } from "react-bootstrap";
import { getYears } from "../../util/CommonFunctions";
import { UseGetSROEmployeeId, UseGetSROListbyDR, UseVenderBlock, UsemainstockserialDelete, getStampDetails, getcategoryDetails, getnodalEntryRegisterS, usegetVenderlistforDr } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { useAppSelector } from "../../redux/hooks";
import { Router, useRouter } from "next/router";
import { CallingAxios, ShowAlert, ShowConfirmAlert } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
import moment from "moment";
const options1 = [
    { label: 'Expiry', value: 'Expairy' },
    { label: 'Suspension', value: 'Suspension' },
    { label: 'Non-Renewal', value: 'Non-Renewal' }
];


function Vendormanagement() {
    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', sro: "", reason: "" });
    console.log(formData, "formData");
    const [key, setKey] = useState('withoutRemarks');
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
    const tooltip = (
        <Tooltip>
            <Form.Floating>
                <>Block</>
            </Form.Floating>
        </Tooltip>
    );

    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
    };
    const [emplist, setemplist] = useState([]);

    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();

    const [deleteitem, setdeleteitem] = useState([])
    const [unblockitem, setunblockitem] = useState([])
   
    const [showunblock, setshowunblock] = useState(false)
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleCloseunblock = () => setshowunblock(false);
    const handleShow = (items: any) => {
        setdeleteitem(items)
        setShow(true)
    };
    const handleUnBlock = (items: any) => {
        setunblockitem(items)
        setshowunblock(true)
    }
    const ShowTabledetails = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            if ('') {
                ShowAlert(false, "Please select the sro", "");
                return;
            }
            else {
                let data: any = {
                    DR_CD: drcode,
                    SR_CD: formData.sro,


                };
                let result = await CallingAxios(usegetVenderlistforDr(data));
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
    const handleunBlock = async (items) => {
        try {
            // let deletedata = {
            //     DR_CD: unblockitem.DR_CD,
            //     SR_CD: unblockitem.SR_CD,
            //     LICENSE_NO: unblockitem.LICENSE_NO
            // }; 
            // let result = await CallingAxios(UseVenderBlock(deletedata));
        } catch (error) {
            console.error("Error in UsemainstockserialDelete:", error);
            ShowAlert(false, error.message, "");
        }
    }

    const handleDelete = async (items) => {
        try {
            if (!formData.reason || formData.reason.trim() === "") {
                ShowAlert(false, "Reason is required to Blocked the vendor", "");
                return;
            }
            let deletedata = {
                DR_CD: items.DR_CD,
                SR_CD: items.SR_CD,
                LICENSE_NO: items.LICENSE_NO,
                REASON: formData.reason
            };
            console.log(deletedata, "deletedata");


            let result = await CallingAxios(UseVenderBlock(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Vendor Blocked successfully`, "");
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
    const [officeList, setOfficeList] = useState([]);
    useEffect(() => {
        const loginDetails = localStorage.getItem("loginDetails");
        const data = JSON.parse(loginDetails);

        setdrcode(data.DR_CD);

        setdrname(data.OFFICE_NAME);
        CallDRList(data.DR_CD);
    }, []);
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
                            <h4>Vendor Access </h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100">
                                <div>



                                    <div className='d-flex '>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableInputText
                                                type="text"
                                                name=""
                                                value={drname}
                                                label={"District"}
                                                disabled={false}
                                                onChange={''}
                                                errorMessage={""}
                                                required={false}
                                            />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableDropDown
                                                required={false}
                                                onChange={onChange}
                                                options={officeList}
                                                name={'sro'}
                                                value={formData.sro}
                                                keyName={'SR_NAME'}
                                                label={''}
                                                errorMessage={''}
                                                keyValue={'SR_CD'} />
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
                                                            <th className="text-center" rowSpan={2}>SRO Name</th>
                                                            <th className="text-center" rowSpan={2}>Vendor Name</th>
                                                            <th className="text-center" rowSpan={2}>Vendor ID</th>
                                                            <th className="text-center" rowSpan={2}>Renewal ID</th>
                                                            <th className="text-center" rowSpan={2}>Renewal Date</th>

                                                            <th className="text-center" rowSpan={2}>Action</th>
                                                        </tr>

                                                    </thead>
                                                    <tbody>
                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index}>
                                                                        <td>{items.SR_CD}</td>
                                                                        <td>{items.VEN_NAME}</td>
                                                                        <td>{items.VEN_ID}</td>
                                                                        <td>{items.RENEWAL_NO}</td>
                                                                        <td>{items.RENEWAL_DATE}</td>
                                                                        <td className="text-center">
                                                                            <div>
                                                                                <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                                    <h1 className='me-1 '>
                                                                                        <Image onClick={() => { handleShow(items) }} width={25} height={28} alt="Image" src="/card/images/icon-block.svg" />
                                                                                    </h1>
                                                                                </OverlayTrigger>
                                                                            </div>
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
                                                    <Modal.Title>Confirmation</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure,  want to Block the VENDOR
                                                    <TableDropDown
                                                        required={false}
                                                        onChange={onChange}
                                                        options={options1}
                                                        name={'reason'}
                                                        value={formData.reason}
                                                        keyName={'label'}
                                                        label={''}
                                                        errorMessage={''}
                                                        keyValue={'value'} />
                                                </Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={() => handleDelete(deleteitem)} btnName={"Yes"} type={"submit"}></Button>
                                                    <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                </Modal.Footer>
                                            </Modal>
                                            <Modal show={showunblock} onHide={handleCloseunblock} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Confirmation</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure,  want to UnBlock the VENDOR
                                                  
                                                </Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={() => handleunBlock(deleteitem)} btnName={"Yes"} type={"submit"}></Button>
                                                    <Button onClick={handleCloseunblock} btnName={"No"} type={"submit"}></Button>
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

export default Vendormanagement;
