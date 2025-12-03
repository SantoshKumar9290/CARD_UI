
//import React, { useState, useMemo, useRef } from "react";
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import Image from 'next/image';
import { UseDistributionDatewithoutserial, UsedistributionwithoutserialDelete, closeDistributedIndent, getNodalDistrifromdatewithoutserial, getNodalwithoutDistri, getStampDetails,getStampDetailswithout, getdrnonserialnoDelitaion, getnoSdistributionstampIndentRequest, getnodaldistributionRegisterwithoutS, usegetWithoutSerialNuDeletion } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";

function DrwithoutserialDistributionDeletion() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BookNo: '', Denomination: '', MainNo: '', District: '', Stampname: '' });
    const [showTable, setShowTable] = useState(false);
    const [OfficeList, setOfficeList] = useState([]);
    const onChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const onChange1 = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;

        const formatDate = (dateStr) => {
            if (!dateStr) return '';
            const [year, month, day] = dateStr.split('-');
            return `${day}/${month}/${year}`;
        };
        let data: any = {
            RECEIVED_DATE: e.target.value,
            TO_OFFICE: formData.District,
            FROM_OFFICE: drcode,
            DENOMINATION: formData.Denomination,
            STAMP_CODE: formData.Stampname,
        };

        // let result = await CallingAxios(getnodaldistributionRegisterwithoutS(data));
        let result = await CallingAxios(usegetWithoutSerialNuDeletion(data));
        if (result.status) {
            setOfficeList([]);
            setFormData({ ...formData, District: '' })
            setOfficeList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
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

    const ShowTabledetails = async () => {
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
                    FROM_OFFICE: drcode,
                    DENOMINATION: formData.Denomination,
                    STAMP_CODE: formData.Stampname,
                };
                // let result = await CallingAxios(getnodaldistributionRegisterwithoutS(data));
                let result = await CallingAxios(getdrnonserialnoDelitaion(data));
                if (result.status) {
                    setShowTable(true);
                    setShowData(result);
                    // setOfficeList(result.data)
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
    const [partialdata, setpartialdata] = useState({})

    const getPartialDataForRow = (index) => {
        return partialdata[index] != undefined ? partialdata[index] : { partialfrom: '', partialTo: '' };
    };
    const [deleteitem, setdeleteitem] = useState([])
    const [deleteIndex, setDeleteIndex] = useState(null);
    const partialonChange = (e, index) => {
        const { name, value } = e.target;
        setpartialdata(prevData => ({
            ...prevData,
            [index]: {
                ...prevData[index],
                [name]: value
            }
        }));
    };
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = (items, index) => {
        if (getPartialDataForRow(index).partialfrom === '') {
            ShowAlert(false, "Please fill the partial number", "");
            return;
        }

        for (let i = 0; i < indentviewdata.length; i++) {
            const indentRow = indentviewdata[i];

            if (indentRow) {
                const noStamps = Number(indentRow.NO_STAMPS);
                const totalStampsno = Number(getPartialDataForRow(index).partialfrom);
                const denomination = Number(indentRow.DENOMINATION);
                const Denomination = Number(items.DENOMINATION);
                const Stampname1 = String(indentRow.NAME);
                const getstampname = String(items.NAME);

                // if (denomination !== Denomination) {
                //     ShowAlert(false, "Mismatch in requested Indent form.", '');
                //     return; 
                // }

                // if (Stampname1 !== getstampname) {
                //     ShowAlert(false, "Mismatch in Stamp Name.", '');
                //     return; 
                // }


                if (noStamps !== totalStampsno) {
                    ShowAlert(false, "Total stamps don't match with distributed stamps.", '');
                    return;
                }
            }
        }

        setdeleteitem(items);
        setDeleteIndex(index);
        setShow(true);
    };

    const handleDelete = async (data, index) => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            let deletedata = {
                RECEIVED_DATE: formData.ReceivedDate,
                TO_OFFICE: data.TO_OFFICE,
                FROM_OFFICE: nodalcode.DR_CD,
                STAMP_CODE: data.STAMP_CODE,
                DENOMINATION: data.DENOMINATION,
                TOTAL_NO: data.SERIAL_NO_TO,
                PARTIAL_NO: Number(data.SERIAL_NO_TO) - Number(getPartialDataForRow(index).partialfrom)

            };
            let result = await CallingAxios(UsedistributionwithoutserialDelete(deletedata));
            if (result.status) {
                setShowdeletedData(result)
                ShowAlert(true, `Data Deleted successfully`, "");
                ShowTabledetails();
                handleClose();
                setpartialdata((prevState) => ({
                    ...prevState,
                    [index]: { ...prevState[index], partialfrom: '' }
                }));
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in UsemainstockwithoutserialDelete:", error);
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

    const [StampDetails, setStampDetails] = useState([]);
    const [nodalcode, setnodalcode] = useState<any>();
    const [drcode, setdrcode] = useState('');
    const [date, setDate] = useState([]);

    // useEffect(() => {
    //     getStampDetails()
    //         .then((response) => {
    //             setStampDetails(response.data);
    //         })
    //         .catch((error) => {
    //             console.error("Error fetching Stamp Names:", error);
    //         });
    //     const fetchData = async () => {
    //         const loginData = localStorage.getItem("loginDetails");
    //         if (loginData) {
    //             const dataa = JSON.parse(loginData);
    //             setnodalcode(dataa);
    //             setdrcode(dataa.DR_CD);

    //             setTimeout(() => {
    //                 if (dataa && dataa.DR_CD) {
    //                     Datedropdowndata(dataa.DR_CD);

    //             const Indentdata = {
    //                 FROM_OFFICE: dataa.SR_CODE,
    //                 INDENT_FOR: 'SURRENDER',
    //                 REQUEST_ID: ''
    //             };
    //             await new Promise(resolve => setTimeout(resolve, 2000));
    //             try {
    //                 const result = await CallingAxios(getnoSdistributionstampIndentRequest(Indentdata));
    //                 if (result.status) {
    //                     setindentdata(result.data);
    //                 } else {
    //                     ShowAlert(false, "ERROR in submitIndent", "");
    //                 }
    //             } catch (error) {
    //                 ShowAlert(false, "An error occurred while fetching the data", error.message);
    //             }
    //                 }
    //             }, 2000);
    //         }
    //     };

    //     fetchData();
    // }, []);
    useEffect(() => {
        getStampDetailswithout()
            .then((response) => {
                setStampDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });

        fetchData();
    }, []);

    const fetchData = async () => {
        const loginData = localStorage.getItem("loginDetails");
        if (loginData) {
            const dataa = JSON.parse(loginData);
            setnodalcode(dataa);
            setdrcode(dataa.DR_CD);

            setTimeout(async () => {
                if (dataa && dataa.DR_CD) {
                    Datedropdowndata(dataa.DR_CD);

                    const Indentdata = {
                        FROM_OFFICE: dataa.DR_CD,
                        INDENT_FOR: 'SURRENDER',
                        REQUEST_ID: ''
                    };
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    try {
                        const result = await CallingAxios(getnoSdistributionstampIndentRequest(Indentdata));
                        if (result.status) {
                            setindentdata(result.data);
                        } else {
                            ShowAlert(false, "ERROR in submitIndent", "");
                        }
                    } catch (error) {
                        ShowAlert(false, "An error occurred while fetching the data", error.message);
                    }
                }
            }, 2000);
        }
    };
    const Datedropdowndata = async (DR_CD) => {
        try {
            let data = {
                FROM_OFFICE: DR_CD,
            };
            let result = await CallingAxios(UseDistributionDatewithoutserial(data));
            setDate(result.data);
        } catch (error) {
            console.error("Error in Datedropdowndata:", error);
            ShowAlert(false, "Error fetching data", "");
        }
    };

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
            FROM_OFFICE: drcode,
            INDENT_FOR: 'SURRENDER',
            REQUEST_ID: row.REQUEST_ID

        };
        let result = await CallingAxios(getnoSdistributionstampIndentRequest(data));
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
        setFormData({
            ReceivedDate: '',
            BookNo: '',
            Denomination: '',
            MainNo: '',
            District: '',
            Stampname: ''
        });
        setpartialdata([]);
    }
    const callcloseDistributedIndent = async () => {
        const data = {
            FROM_OFFICE: drcode,
            REQUEST_ID: currentRequestId
        };
        try {
            let result = await CallingAxios(closeDistributedIndent(data));
            if (result.status) {
                setindentdata([])
                await fetchData();
                setdefaultshowData(true)
                setshowindentData(false)
                setShowTable(false)
                // setShowData({})
                setFormData({
                    ReceivedDate: '',
                    BookNo: '',
                    Denomination: '',
                    MainNo: '',
                    District: '',
                    Stampname: ''
                });
                setShowData({ data: [] });

            } else {
                ShowAlert(false, "ERROR in closeDistributedIndent", "");
            }
        }
        catch {
        }
    }

    const getDistinctOfficeList = (list, key) => {
        return list.filter((item, index, self) => 
            index === self.findIndex((t) => t[key] === item[key])
        );
    };
    const distinctOfficeList = getDistinctOfficeList(OfficeList, 'SR_NAME');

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
                            <h4> No Serial Stamp Resurrender</h4>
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
                                                <Col lg={12} md={12} xs={12}>
                                                    <h5 className="text-center pt-4"><b>Stamps With Out Serial Number Distribution Deletion of IGRS AP Office</b></h5>
                                                    <div >
                                                        <div className="table-responsive">
                                                            <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                                <thead>
                                                                    <tr>
                                                                    <th className="text-center p-1" rowSpan={2}>S.No.</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Requested SR</th>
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
                                            </div>
                                            <Row>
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
                                                    {/* <TableSelectDate name={"ReceivedDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={formData.ReceivedDate} onChange={onChange1}
                                                placeholder={''} required={true} errorMessage={""} label={""} /> */}
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableDropDown
                                                        required={false}
                                                        onChange={onChange}
                                                        options={distinctOfficeList} name={'District'}
                                                        value={formData.District}
                                                        keyName={'SR_NAME'}
                                                        label={'SRO'}
                                                        errorMessage={''}
                                                        keyValue={'TO_OFFICE'} />
                                                    {/* </TableDropDown> */}
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableDropDown
                                                        required={false}
                                                        onChange={onChange}
                                                        options={StampDetails}
                                                        name={'Stampname'}
                                                        value={formData.Stampname}
                                                        keyName={'NAME'}
                                                        label={'Stamp Name'}
                                                        errorMessage={''}
                                                        keyValue={'CODE'}
                                                    />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='me-2'>
                                                    <TableInputText type="text" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} />
                                                </Col>
                                                <Col lg={2} md={2} xs={2} className='justify-content-center '>
                                                    <Button btnName={"Show Data"} type={"submit"} onClick={ShowTabledetails} />
                                                </Col>
                                            </Row>
                                         
                                                <>
                                                    <Row>
                                                        <Col lg={2}>
                                                            <div className=" mt-2">
                                                                <button className="stampviewBtn" type="submit" onClick={handleback}>Back</button>
                                                            </div>
                                                        </Col>
                                                        <Col lg={4}></Col>
                                                        {showTable && (
                                                        <Col lg={6}>
                                                            <div className="text-end mt-2">
                                                                <span><span className="text-danger">Note *</span>Click the Finish button after all the above surrenders are completed.</span>
                                                                <button className="stampviewBtn" type="submit" onClick={callcloseDistributedIndent}>Finish</button>
                                                            </div>
                                                        </Col>
                                                             )}
                                                    </Row>
                                                </>
                                       
                                            {showTable && (
                                                <>
                                                    <div className="table-responsive">
                                                        <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Stamp Name</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Partial No.</th>

                                                                    {/* <th className="text-center p-1" rowSpan={2}>Deliveried By</th> */}
                                                                    <th className="text-center p-1" rowSpan={2}>Action</th>
                                                                </tr>
                                                                <tr>
                                                                    {/* <th className="text-center p-1" rowSpan={1}>Person</th> */}
                                                                    <th className="text-center p-1" rowSpan={1}>Office</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Date</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                                </tr>
                                                            </thead>

                                                            <tbody >
                                                                {showData.data.length > 0 ? (
                                                                    showData?.data?.map((items, index) => {
                                                                        return (
                                                                            //  {rows.map((row, index) => (
                                                                            <tr key={index}>
                                                                                {/* <td>{items.EMPL_NAME}</td> */}
                                                                                <td>{items.SR_NAME}</td>
                                                                                <td>{new Date(items.RECEIVED_DATE).toLocaleDateString()}</td>
                                                                                <td>{items.NAME}</td>
                                                                                <td>{items.CATEGORY}</td>
                                                                                <td>{items.TYPE}</td>
                                                                                <td>{items.DENOMINATION}</td>
                                                                                <td>{items.SERIAL_NO_TO}</td>
                                                                                {/* <td>{items.SERIAL_NO_TO - items.SERIAL_NO_FROM}</td> */}
                                                                                <td>{items.DENOMINATION * items.SERIAL_NO_TO}</td>
                                                                                <td>
                                                                                    <TableInputText
                                                                                        type="text"
                                                                                        name="partialfrom"
                                                                                        value={getPartialDataForRow(index).partialfrom}
                                                                                        label={""}
                                                                                        onChange={(e) => partialonChange(e, index)}
                                                                                        errorMessage={""}
                                                                                        required={true}
                                                                                    />
                                                                                </td>
                                                                                {/* <td>{items.DELIVERED_BY}</td> */}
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
                                                    <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                                        <Modal.Header closeButton>
                                                            <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                                        </Modal.Header>
                                                        <Modal.Body className="justify-content-center text-center">Are you sure, want to Surrender the data
                                                        </Modal.Body>
                                                        <Modal.Footer className="justify-content-center ">
                                                            <Button onClick={() => handleDelete(deleteitem, deleteIndex)} btnName={"Yes"} type={"submit"}></Button>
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

export default DrwithoutserialDistributionDeletion;
