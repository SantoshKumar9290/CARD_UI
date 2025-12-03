
//import React, { useState, useMemo, useRef } from "react";
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseDistributionDatelist, UseDistributionDatewithoutserial, UseDistributionserialDelete, UseDistributionserialPartialDelete,UseDistributionserialPartialDeletecheck, UseDistributionserialPartialDeleteforonlyvendor, getDeno, getNodalDistri, getNodalDistrifromdate, getSroToVenderDistri, getnodalDistributionRegisterS, useGetDRList, usegetSrosAsperdiststamps, usegetsroVenderlist } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import TableInputRadio from "../../components/TableInputRadio";

function SerialVenderDistributionDeletion() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '',vendorlist:'' });
    const [showTable, setShowTable] = useState(false);
    const onChange = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const [nodalcode, setnodalcode] = useState<any>();
    const [drcode, setdrcode] = useState();
    console.log(drcode, "drcode");



    useEffect(() => {
        const loginDetails = localStorage.getItem("loginDetails");
        const data1 = JSON.parse(loginDetails);

        setdrcode(data1.SR_CODE);
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setnodalcode(dataa.SR_CODE);

                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        Datedropdowndata(dataa.SR_CODE);
                    }
                }, 2000);
            }
        };

        fetchData();


    }, []);

    const [date, setDate] = useState()

    const Datedropdowndata = async (nodalcode) => {
        try {
            let data = {
                FROM_OFFICE: nodalcode,
            };
            let result = await CallingAxios(UseDistributionDatelist(data));
            setDate(result.data);
        } catch (error) {
            console.error("Error in Datedropdowndata:", error);
            ShowAlert(false, "Error fetching data", "");
        }
    };

    const [showDist, setshowDist] = useState(false);
    const [emplist, setemplist] = useState([]);

    const onChange1 = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;

        setemplist([]); 
        setShowData({ data: [] });
        setFormData({ 
            ...formData, 
            vendorlist: '',
            BoxNo: '', 
            Denomination: '', 
            MainNo: '', 
            District: '', 
            [addName]: addValue 
        });
    
        let data={
            FROM_OFFICE:nodalcode,
            RECEIVED_DATE:e.target.value
        }
        const result = await CallingAxios(usegetsroVenderlist(data));

        if (result && result.status) {
            setemplist([]);
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            setemplist(result.data)
        }
        else {
            ShowAlert(false, result.message, "")
        }

        // setFormData({ ...formData, District: '' })
        // setFormData({
        //     ...formData,
        //     [addName]: addValue
        // });
    };

    
    
    const [logindata, setLoginData] = useState([]);
    const initialRowState = { person: '', office: '', date: '', stampName: '', category: '', type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '', value: '', deliveredBy: '' };
    const [rows, setRows] = useState([initialRowState]);
    const [showData, setShowData] = useState({ data: [] });
    const [showdeletedData, setShowdeletedData] = useState([]);
    const ShowDistrictdetails = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            if (!formData.ReceivedDate || !formData.vendorlist) {
                ShowAlert(false, "please fill the required field", "")
            }
            else {
                let data: any = {
                    RECEIVED_DATE: formData.ReceivedDate,
                    TO_OFFICE: formData.vendorlist,
                    FROM_OFFICE: drcode,
                    DENOMINATION: formData.Denomination,
                    BUNDLE_NO: formData.BoxNo,
                    SNO_MAIN: formData.MainNo,
                };
                console.log(data, "data1");

                let result = await CallingAxios(getSroToVenderDistri(data));
                console.log(result, 'resultt')
                if (result.status) {
                    setShowTable(true)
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
    const [deleteType, setdeleteType] = useState({ logintype: "Partial" });

    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...deleteType }
        setdeleteType({ ...tempDetails, [addName]: addValue });

    }
    const [partialdata, setpartialdata] = useState([])
    const [deleteitem, setdeleteitem] = useState([])
    const [deleteIndex, setDeleteIndex] = useState(Number)
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1=() => setShow1(true);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = (items, index) => {
        const partialData1 = getPartialDataForRow(index);
        if (deleteType.logintype === 'Full') {
            setdeleteitem(items)
            // setDeleteIndex(index)
            setShow(true)
        }
        if (deleteType.logintype === 'Partial') {
            if (partialData1.partialfrom === "") {
                ShowAlert(false, "Please fill 'Partial From' fields", "");
                return;
            }
            else if (partialData1.partialTo === "") {
                ShowAlert(false, "Please fill 'Partial To' fields", "");
                return;
            }
            // else if (partialData1.partialfrom > partialData1.partialTo) {
            //     ShowAlert(false, "'Partial From' value should be less than 'Partial To' value", "");
            //     return;
            // }
            else if ((partialData1.partialfrom < items.SERIAL_NO_FROM) || (partialData1.partialfrom > items.SERIAL_NO_TO)) {
                ShowAlert(false, "Please check the previous 'From' number", "");
                return;
            } else if ((partialData1.partialTo > items.SERIAL_NO_TO) || (partialData1.partialTo < items.SERIAL_NO_FROM)) {
                ShowAlert(false, "Please check the previous 'To' number", "");
                return;
            }
            else {
                setdeleteitem(items)
                setDeleteIndex(index)
                setShow(true)
            }
        }

    }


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
                TO_OFFICE: formData.vendorlist,
                FROM_OFFICE: drcode,
                STAMP_CODE: data.STAMP_CODE,
            };
            let result = await CallingAxios(UseDistributionserialDelete(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowDistrictdetails();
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

    const tooltip1 = (
        <Tooltip>
            <Form.Floating>
                <>Surrender</>
            </Form.Floating>
        </Tooltip>
    );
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
                TO_OFFICE:  formData.vendorlist,
                FROM_OFFICE: drcode,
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
            let result = await CallingAxios(UseDistributionserialPartialDeleteforonlyvendor(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowDistrictdetails();
                handleClose();
                handleClose1()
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
    
    const handlePartialDeletecheck = async (data, index: any) => {
        try {
            const partialData1 = getPartialDataForRow(index);
            let deletedata = {
                RECEIVED_DATE: formData.ReceivedDate,
                DENOMINATION: data.DENOMINATION,
                BUNDLE_NO: data.BUNDLE_NO,
                SNO_MAIN: data.SNO_MAIN,
                TO_OFFICE:  formData.vendorlist,
                FROM_OFFICE: drcode,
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
            let result = await CallingAxios(UseDistributionserialPartialDeletecheck(deletedata));
            if (result.data[0].FINAL_STATUS==='Y') {
                handlePartialDelete(data, index)
                // setShowdeletedData(result)
                // ShowAlert(true, `Data Deleted successfully`, "");
                // ShowDistrictdetails();
                handleClose();
                //  setpartialdata([]);
                


            }
            else {
                handleShow1()
                handleClose()
            }

        } catch (error) {
            console.error("Error in UsemainstockserialDelete:", error);
            ShowAlert(false, error.message, "");
        }
    };


    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>  Stamp </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">

                        <div className="AccountDetalis">
                            <h4>  Stamp Distribution</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div>
                                    <div>
                                        <Col lg={12} md={12} xs={12}>
                                            <h5 className="text-center pt-4"><b>Stamps With Serial Number Distribution Deletion of IGRS AP Office</b></h5>
                                        </Col>
                                    </div>
                                    <div className='d-flex '>
                                       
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
                                                required={true}
                                                onChange={onChange}
                                                options={emplist} 
                                                name={'vendorlist'}
                                                value={formData.vendorlist} 
                                            
                                                keyName={'VEN_NAME'}
                                                label={'Vendor List'}
                                                errorMessage={''}
                                                keyValue={'LICENSE_NO'}
                                            />                   
                                        </Col>

                                        <Col lg={2} md={2} xs={2} className='me-2'>
                                            <TableInputText type="number" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} />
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
                                          <Col lg={12} md={2} xs={2} className="mb-2 mt-2">
                                                <TableInputRadio required={true} options={[{ 'label': "Partial" }]} name={"logintype"} onChange={RadioTypeOnchange} keyName={"label"} keyValue={"label"} defaultValue={deleteType.logintype} ></TableInputRadio>
                                            </Col>

                                            <div className="table-responsive">
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center" colSpan={2}> Received</th>
                                                            <th className="text-center" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center" rowSpan={2}>Category</th>
                                                            <th className="text-center" rowSpan={2}>Type</th>
                                                            <th className="text-center" rowSpan={2}>Denomination</th>
                                                            <th className="text-center" rowSpan={2}>Box No.</th>
                                                            <th className="text-center" colSpan={3}>Series</th>
                                                            <th className="text-center" colSpan={2}>Total Stamps</th>
                                                            {/* <th className="text-center" rowSpan={2}>Delivered By</th> */}
                                                            {deleteType.logintype === 'Partial' &&
                                                                <th className="text-center p-2" colSpan={2}>Partial</th>
                                                            }
                                                            <th className="text-center" rowSpan={2}>Action</th>
                                                        </tr>
                                                        <tr>
                                                            {/* <th rowSpan={1}>Person</th> */}
                                                            <th rowSpan={1}>Office</th>
                                                            <th rowSpan={1}>Date</th>
                                                            <th rowSpan={1}>Main</th>
                                                            <th rowSpan={1}>From</th>
                                                            <th rowSpan={1}>To</th>
                                                            <th rowSpan={1}>Number</th>
                                                            <th rowSpan={1}>Value(Rs)</th>
                                                            {deleteType.logintype === 'Partial' &&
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
                                                                        {/* <td>{items.EMPL_NAME}</td> */}
                                                                        <td>{items.SR_NAME}</td>
                                                                        <td>{new Date(items.RECEIVED_DATE).toLocaleDateString()}</td>
                                                                        <td>{items.NAME}</td>
                                                                        <td>{items.CATEGORY === 2 ? "NON JUDICIAL STAMPS" : items.CATEGORY === 1 ? "JUDICIAL STAMPS" : items.CATEGORY}</td>
                                                                        <td>{items.TYPE === 2 ? "IMPRESSIVE" : items.TYPE === 1 ? "ADASIVE" : items.TYPE}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        <td>{items.BUNDLE_NO}</td>
                                                                        <td>{items.SNO_MAIN}</td>
                                                                        <td>{items.SERIAL_NO_FROM}</td>
                                                                        <td>{items.SERIAL_NO_TO}</td>
                                                                        {/* <td>{(items.SERIAL_NO_TO) - (items.SERIAL_NO_FROM)+ 1}</td> */}
                                                                        <td>{items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1}</td>
                                                                        <td>{items.DENOMINATION * (items.SERIAL_NO_TO - items.SERIAL_NO_FROM + 1)}</td>
                                                                        {deleteType.logintype === 'Partial' &&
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
                                                                                    <Image onClick={() => { handleShow(items,index) }} width={25} height={28} alt="Image" src="/card/images/Surrender.svg" />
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
                                            <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center">Are you sure, want to Surrender the data
                                            </Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    {/* <Button onClick={() => handleDelete(deleteitem)} btnName={"Yes"} type={"submit"}></Button> */}
                                                    {deleteType.logintype === 'Full' &&
                                                        <Button onClick={() => handleDelete(deleteitem)} btnName={"Yes"} type={"submit"}></Button>
                                                    }
                                                    {deleteType.logintype === 'Partial' &&
                                                        <Button onClick={() => handlePartialDeletecheck(deleteitem, deleteIndex)} btnName={"Yes"} type={"submit"}></Button>
                                                    }
                                                    <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                </Modal.Footer>
                                            </Modal>
                                            <Modal show={show1} onHide={handleClose1} className="modal-path-assigning">
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Confirmation Message</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="justify-content-center text-center"><span className="text-danger">Requested stamp details are not available, Do you want to proceed</span>
                                            </Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                   
                                                    {deleteType.logintype === 'Partial' &&
                                                        <Button onClick={() => handlePartialDelete(deleteitem, deleteIndex)} btnName={"Yes"} type={"submit"}></Button>
                                                    }
                                                    <Button onClick={handleClose1} btnName={"No"} type={"submit"}></Button>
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

export default SerialVenderDistributionDeletion;
