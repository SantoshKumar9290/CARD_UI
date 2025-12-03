

import React, { useState, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Modal, Table } from "react-bootstrap";
import { UpdateVendorIndentVerifyStatus, getStampDetails, usegetverifyvendorIndentForm, updateverifyvendorsave } from "../../axios";
import TableInputText from "../../components/TableInputText";
import { CallingAxios } from "../../GenericFunctions";
import Button from '../../components/Button';
import Image from 'next/image';
import { ShowAlert } from "../../GenericFunctions";


function VerifyvendorIndentform() {
    const [vendor, setvendor] = useState([]);
    const [StampDetails, setStampDetails] = useState([]);
    const [venderlistdetails, setvenderlistdetails] = useState([]);
    const [vendershow, setvendershow] = useState(false);
    const [srcode, setsrcode] = useState();
    const [drname, setdrname] = useState();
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
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setsrcode(dataa.SR_CODE);
                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        callgetVenderdetails(dataa.SR_CODE);
                    }
                }, 2000);
            }
        };

        fetchData();
    }, []);

    const [officeList, setOfficeList] = useState([]);
    const [applicationData, setapplicationData] = useState(true);
    const [showData, setshowData] = useState(false);
    const initialRowState = {
        totalStamps: '',
    };
    const [formData, setFormData] = useState<any>([initialRowState]);
    const [reason, setreason] = useState<any>("");
    const [rejectreason, setrejectreason] = useState<any>([]);
    const reasononChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setreason(addValue)

    }
    const reasononChange1 = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setrejectreason(addValue)
    }

    const onChange = (e: any, index: number) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let newRows = [...formData];
        let currentRow = { ...newRows[index] };
        currentRow[addName] = addValue;
        const updatedVenderList = [...venderlistdetails];
        updatedVenderList[index][addName] = addValue;
        if (addName === "NO_STAMPS") {
            setFormData({ ...formData, totalStamps: addValue })
            updatedVenderList[index].AMOUNT = (updatedVenderList[index].DENOMINATION * addValue * 0.95).toFixed(2);
        }
        newRows[index] = currentRow;
        setFormData([...newRows]);
    };

    const [acceptdata, setacceptdata] = useState([]);
    const [rejectdata, setrejectdata] = useState([]);
    const [editdata, seteditdata] = useState([]);
    const [edititem, setedititem] = useState([])
    const [rejectitem, setrejectitem] = useState([])
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = (item) => {
        if (!item.NO_STAMPS) {
            ShowAlert(false, "Please select Number of stamps field", "")
        }
        else {
            setedititem(item);
            setShow(true)
        }
    }
    const handleBack = () => {
        setapplicationData(true)
        setshowData(false)
        setreason('')
        setrejectreason([])

    }

    const callgetVenderdetails = async (srcode) => {
        const resultdata = {
            FROM_OFFICE: srcode,
            REQUEST_ID: ''
        }
        let result = await CallingAxios(usegetverifyvendorIndentForm(resultdata));
        setvendor(result.data);
        setOfficeList(result.data);
    }

    const GetDetails = async (item) => {
        const resultdata = {
            FROM_OFFICE: srcode,
            REQUEST_ID: item.REQUEST_ID
        }
        setvenderlistdetails([]);
        let result = await CallingAxios(usegetverifyvendorIndentForm(resultdata));
        setvenderlistdetails(result.data);
        setvendershow(true)
        localStorage.setItem("venderlistdetails", JSON.stringify(result.data));
        if (Array.isArray(result.data) && result.data.length > 0) {
            setshowData(true);
            setapplicationData(false);
            callgetVenderdetails(srcode);
        } else {
            setvenderlistdetails([]);
            setshowData(false);
            setapplicationData(true);
        }
        handleClose()
        handlerejectClose()
    }

    const OnclickEdit = async (item) => {
        if (reason === "") {
            ShowAlert(false, 'Please fill the Reason', "")
        }
        else {
            const resultdata = {
                FROM_OFFICE: srcode,
                REQUEST_ID: item.REQUEST_ID,
                NO_STAMPS: item.NO_STAMPS,
                AMOUNT: item.AMOUNT,
                STATUS: "N",
                REJECT_REASON: reason,
                DENOMINATION: item.DENOMINATION
            };

            try {
                const reqID = JSON.parse(localStorage.getItem("venderlistdetails"));
                const srCodes = reqID.map(item => item.SR_CODE);
                let result = await CallingAxios(UpdateVendorIndentVerifyStatus(resultdata));
                ShowAlert(true, 'Indent Modified Successfully', '');
                seteditdata(result.data);
                await GetDetails(item);
                const resultdata1 = {
                    FROM_OFFICE: srCodes[0],
                    REQUEST_ID: '',
                }
                let result1 = await CallingAxios(usegetverifyvendorIndentForm(resultdata1));
                setvendor(result1.data);
                setreason('')
                setrejectreason([])
            } catch (error) {
                console.error('Error:', error);
            }
        }
    };


    const OnclickAccept = async (item) => {
        const resultdata1 = {
            FROM_OFFICE: srcode,
            REQUEST_ID: item.REQUEST_ID,
            STATUS: "N",
            DENOMINATION: item.DENOMINATION
        };
        try {
            const reqID = JSON.parse(localStorage.getItem("venderlistdetails"));
            const srCodes = reqID.map(item => item.SR_CODE);
            let result = await CallingAxios(UpdateVendorIndentVerifyStatus(resultdata1));
            ShowAlert(true, 'Indent Accepted Successfully', '');
            setacceptdata(result.data);
            await GetDetails(item);
            const data2 = {
                FROM_OFFICE: srCodes[0],
                REQUEST_ID: '',
            }
            let result1 = await CallingAxios(usegetverifyvendorIndentForm(data2));
            setvendor(result1.data);

        } catch (error) {
            console.error('Error:', error);
        }
    };

    const [rejectshow, setrejectshow] = useState(false);
    const handlerejectClose = () => setrejectshow(false);
    const handlerejectShow = (item) => {
        setrejectitem(item);
        setrejectshow(true)
    }
    const OnclickReject = async (item) => {
        const resultdata2 = {
            FROM_OFFICE: srcode,
            REQUEST_ID: item.REQUEST_ID,
            STATUS: "R",
            REJECT_REASON: rejectreason,
            DENOMINATION: item.DENOMINATION
        };
        try {
            const reqID = JSON.parse(localStorage.getItem("venderlistdetails"));
            const srCodes = reqID.map(item => item.SR_CODE);
            let result = await CallingAxios(UpdateVendorIndentVerifyStatus(resultdata2));
            ShowAlert(true, 'Indent Rejected Successfully', '');
            setrejectdata(result.data);
            await GetDetails(item);
            const data2 = {
                FROM_OFFICE: srCodes[0],
                REQUEST_ID: '',
            }
            let result1 = await CallingAxios(usegetverifyvendorIndentForm(data2));
            setvendor(result1.data);
            setrejectreason([])
            setreason('')
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const [savedata, setsavedata] = useState([]);
    const [saveshow, setsaveshow] = useState(false);
    const handlesaveClose = () => setsaveshow(false);
    const handlesaveShow = (item) => {
        setsaveshow(true)
    }

    const handlesave = async (venderlistdetails) => {
        for (let item of venderlistdetails) {
            let data: any = {
                FROM_OFFICE: srcode,
                REQUEST_ID: item.REQUEST_ID,
                MAIN_STATUS: 'Y'
            };
            let result = await CallingAxios(updateverifyvendorsave(data));
            if (result.status) {      
                setsavedata(result)
                ShowAlert(true, 'Data saved sucessfully', '')
                handlesaveClose()
                setshowData(false);
                setapplicationData(true);
                callgetVenderdetails(srcode)
            }
            else {
                handlesaveClose()
                ShowAlert(false, result.message || 'Failed to save data.', '');
                return;
            }
        }
    }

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
                                <h5 className="text-center "><b>Verify Vendor Indent Form </b></h5>
                                <div className="wrapperInner">
                                    <div className="AccountDetalis">
                                        <h4>Verify Vendor Indent Form</h4>
                                    </div>
                                    <div className="documentsTable pageTableMain pageTableContainer me-3 ms-4">
                                        <div className=" accounttableInfo w-100">
                                            <div>
                                                <div className="table-responsive mt-4 ">
                                                    <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center p-1" rowSpan={2}>Request ID</th>
                                                                <th className="text-center p-1" rowSpan={2}>Stamp Type</th>
                                                                <th className="text-center p-1" rowSpan={2}>Vendor Name</th>
                                                                <th className="text-center p-1" rowSpan={2}>Action</th>
                                                            </tr>

                                                        </thead>
                                                        <tbody>
                                                            {vendor.length > 0 ? (
                                                                vendor.map((item, index) => (
                                                                    <tr key={index}>
                                                                        <td>{item.REQUEST_ID}</td>
                                                                        <td>{item.STAMP_TYPE}</td>
                                                                        <td>{item.VENDOR_NAME}</td>
                                                                        <td className="text-center">
                                                                            <div className="d-flex justify-content-center p-1 text-white">
                                                                                <button className="stampviewBtn" type="submit" onClick={() => GetDetails(item)} >View</button>
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                ))) : (
                                                                <tr>
                                                                    <td className="text-center" colSpan={4}>no data found.</td>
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
                        <>

                            <div className="mainWrapper mt-5 mx-3">
                                <div className="wrapperInner">
                                    <div className="AccountDetalis">
                                        <h4>Verify Vendor Indent Form</h4>
                                    </div>

                                    <Row className='mb-3 ms-1 me-1'>
                                        <Col lg={12} md={12} xs={12} className="mt-4">
                                            <div className="accounttableInfo ">
                                                <table className="TT1 table-striped table-bordered my-3 accountTable ">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-1">Stamp Type</th>
                                                            <th className="text-center p-1">Denomination</th>
                                                            <th className="text-center p-1">No. of Stamps</th>
                                                            <th className="text-center p-1">Amount</th>
                                                            <th className="text-center p-1">Vendor Name</th>
                                                            <th className="text-center p-1">Vendor ID</th>
                                                            <th className="text-center p-1">Request ID</th>
                                                            <th className="text-center p-1">Status</th>
                                                            <th className="text-center p-1">Action</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {venderlistdetails.length > 0 ? (
                                                            venderlistdetails.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td>{item.STAMP_TYPE}</td>
                                                                    <td>{item.DENOMINATION}</td>
                                                                    <td><TableInputText
                                                                        type="text"
                                                                        name="NO_STAMPS"
                                                                        // value={formData.totalStamps}
                                                                        value={item.NO_STAMPS}
                                                                        label={"Number"}
                                                                        disabled={false}
                                                                        onChange={(e) => onChange(e, index)}
                                                                        errorMessage={""}
                                                                        required={false} />
                                                                    </td>
                                                                    <td>{item.AMOUNT}</td>
                                                                    <td>{item.VENDOR_NAME}</td>
                                                                    <td>{item.PURCHASER_NAME}</td>
                                                                    <td>{item.REQUEST_ID}</td>
                                                                    <td>
                                                                        {item.PAYMENT_STATUS === 'P' && <span style={{ color: 'orange' }}>Pending</span>}
                                                                        {item.PAYMENT_STATUS === 'R' && <span style={{ color: 'red' }}>Rejected</span>}
                                                                        {item.PAYMENT_STATUS === 'N' && <span style={{ color: 'green' }}>Accepted</span>}
                                                                    </td>
                                                                    <td className="d-flex">
                                                                        <div className="ms-1"><button className="stampviewBtn" type="submit" onClick={() => handleShow(item)} >Edit</button></div>
                                                                        <div className="ms-1"><button className="greenbuttonclass" type="submit" onClick={() => OnclickAccept(item)} >Accept</button></div>
                                                                        <div className="ms-1"><button className="redbuttonclass1" type="submit" onClick={() => handlerejectShow(item)} >Reject</button></div>
                                                                    </td>
                                                                </tr>
                                                            ))) : (
                                                            <tr>
                                                                <td className="text-center" colSpan={7}>no data found.</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="text-center ">
                                                <Row className="align-item-center">
                                                    <Col lg={5} md={5} sm={5}></Col>
                                                    <Col lg={2} md={2} sm={2} className="d-flex">
                                                        <div className="me-2">
                                                            <button className="stampviewBtn" type="submit" onClick={handleBack} >Back</button>
                                                        </div>
                                                        <div>
                                                            <button className="stampviewBtn" type="submit" onClick={handlesaveShow}  >Save</button>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="documentsTable pageTableMain pageTableContainer">
                                        <div className=" accounttableInfo w-100">
                                            <>
                                                <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                    <Modal.Header closeButton>
                                                        <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                    </Modal.Header>
                                                    <Modal.Body className="justify-content-center text-center">
                                                        <div>
                                                            <TableInputText
                                                                type="text"
                                                                name="reason"
                                                                value={reason}
                                                                label={"Reason to modify"}
                                                                disabled={false}
                                                                maxLength={1000}
                                                                onChange={(e) => reasononChange(e)}
                                                                errorMessage={""}
                                                                required={false} />
                                                        </div>
                                                    </Modal.Body>
                                                    <Modal.Footer className="justify-content-center ">
                                                        <Button onClick={() => OnclickEdit(edititem)} btnName={"Yes"} type={"submit"}></Button>
                                                        <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                    </Modal.Footer>
                                                </Modal>
                                                <Modal show={rejectshow} onHide={handlerejectClose} className="modal-path-assigning">
                                                    <Modal.Header closeButton>
                                                        <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                    </Modal.Header>
                                                    <Modal.Body className="justify-content-center text-center">
                                                        <div>
                                                            <TableInputText
                                                                type="text"
                                                                name="rejectreason"
                                                                value={rejectreason}
                                                                label={"Reason to Reject"}
                                                                disabled={false}
                                                                maxLength={1000}
                                                                onChange={(e) => reasononChange1(e)}
                                                                errorMessage={""}
                                                                required={false} />
                                                        </div>
                                                    </Modal.Body>
                                                    <Modal.Footer className="justify-content-center ">
                                                        <Button onClick={() => OnclickReject(rejectitem)} btnName={"Yes"} type={"submit"}></Button>
                                                        <Button onClick={handlerejectClose} btnName={"No"} type={"submit"}></Button>
                                                    </Modal.Footer>
                                                </Modal>
                                                <Modal show={saveshow} onHide={handlesaveClose} className="modal-path-assigning">
                                                    <Modal.Header closeButton>
                                                        <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                    </Modal.Header>
                                                    <Modal.Body className="justify-content-center text-center">Are you sure, want to save the changes?</Modal.Body>
                                                    <Modal.Footer className="justify-content-center ">
                                                        <Button onClick={() => handlesave(venderlistdetails)} btnName={"Yes"} type={"submit"}></Button>
                                                        <Button onClick={handlesaveClose} btnName={"No"} type={"submit"}></Button>
                                                    </Modal.Footer>
                                                </Modal>
                                            </>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default VerifyvendorIndentform;

