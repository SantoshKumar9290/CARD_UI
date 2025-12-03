import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table } from "react-bootstrap";
import { UseGetDREmployeeId, UseUnblockStamps, UsegetIndentFormFromPdeNONSerial1, usegetIndentFormVENDER, UseupdateIndentStatus, getBlockedStampsList, getBlockedStampsLists, getStampDetails, getStampDetailswithoutvendor, getbalancestampsforwithOutserail, getcategoryDetails, getdenominationDetails, sendStampDistributionwithoutSerialnoVendor, useGetDRList, usepostCitizenSerialNuberDis } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, ShowAlert, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { useReactToPrint } from 'react-to-print';
import Image from 'next/image';
import moment from "moment";

import TableInputLongText from "../../components/TableInputLongText";

const options = [
    { label: 'Cash', value: 'CA' },
    { label: 'DD', value: 'DD' },
    { label: 'Challan', value: 'CH' }
];

function WithoutserialVendordiDIstribution() {
    const [rows, setRows] = useState([]);
    const [bundle, setBundle] = useState([]);
    const [StampDetails, setStampDetails] = useState([]);
    const [OfficeList, setOfficeList] = useState([]);
    const [applicationData, setapplicationData] = useState(true)
    const [showData, setshowData] = useState(false);
    const [indentdata, setindentdata] = useState([]);
    const [vendor, setvendor] = useState([]);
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
        if (name === "stampName") {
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
                STAMP_CODE: currentRow.stampName,
            };
            let resp = await getbalancestampsforwithOutserail(posteddata);

            setBundle(resp.data);
        }
        newRows[index] = currentRow;
        setRows([...newRows]);
    };

    const tooltip = (
        <Tooltip>
            <Form.Floating>
                View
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
    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();
    const [stampSummary, setStampSummary] = useState([]);
    const [detailsdata, setdetailsdata] = useState('');
    let [maxD, setMaxD] = useState<any>(Date)

    useEffect(() => {
        const loginDetails = localStorage.getItem("loginDetails");
        const data = JSON.parse(loginDetails);
        setdrname(data.EMPL_ID)
        setdrcode(data.SR_CODE)
        CallDRList()
        getStampDetailswithoutvendor()
            .then((response) => {
                setStampDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setdrcode(dataa.SR_CODE);
                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        callgetIndentFormFromPdeNONSerial(dataa.SR_CODE);
                        callgetblockedstamps(dataa.SR_CODE)

                    }
                }, 2000);
            }
        };
        fetchData();
        let cDate: any = new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2, "0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0');
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy + '-' + mm + '-' + dd)

    }, []);
     useEffect(() => {
            const summary = rows.reduce((acc, row) => {
                const deno = row.deno;
                const stamps = Number(row.totalStampsno) || 0;
        
                if (deno) {
                    acc[deno] = (acc[deno] || 0) + stamps;
                }
        
                return acc;
            }, {});
        
            const formattedSummary = Object.entries(summary).map(([deno, totalStampsno]) => ({
                deno,
                totalStampsno
            }));
        
            setStampSummary(formattedSummary);
        }, [rows]);

    const callgetIndentFormFromPdeNONSerial = async (drcode) => {
        const resultdata = {
            FROM_OFFICE: drcode,
            RECEIPT_NO: ''

        }
        let result = await CallingAxios(UsegetIndentFormFromPdeNONSerial1(resultdata));
        if(result && result.data && result.data !== '' ){
            setindentdata(result.data || []);
        }else{
            ShowAlert(false, result.message, "");
        }
       
    }
    const callgetblockedstamps = async (drcode) => {
        const resultdata = {
            FROM_OFFICE: drcode,
        }
        let result = await CallingAxios(getBlockedStampsList(resultdata));
        setfreezedtable(result.data || []);
    }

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

            const resultdata = {
                stamps: rows.map((item) => ({
                    NUMBER: item.totalStampsno,
                    FROM_OFFICE: drcode,
                    STAMP_CODE: item.stampName,
                    DENOMINATION: item.deno,
                    CATEGORY: item.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: item.type === "ADHESIVE" ? "1" : "2"
                }))
            }
            let data = {
                stamps: rows.map((row) => ({
                    INDENT_NO: formData.reciptnumber,
                    FROM_OFFICE: drcode,
                    TO_OFFICE: formData.partyName,
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: formData.partyName,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : "2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    SERIAL_NO_TO: row.totalStampsno,
                    DELIVERED_BY: drname,
                    STAMP_CODE: row.stampName
                }))
            };
            let data1 = {
                stampsCitizen: rows.map((row) => ({
                    SDATE: '',
                    INDENT_NO: formData.reciptnumber,
                    PARTY_NAME: formData.partyName,
                    PARTY_RELATION: formData.partyRelationName,
                    ADDRESS_1: formData.address1,
                    ADDRESS_2: formData.address2,
                    FOR_WHOM: formData.forWhom,
                    SALE_PARTY_RELATION: formData.salePartyRelation,
                    ADDRESS_3: '',
                    MODE_OF_PAYMENT: formData.modeOfPayment,
                    DD_CHALLAN_NO: '',
                    DDDATE: detailsdata,
                    BCODE: '',
                    SR_CODE: drcode
                }))
            }
            let data2 = {
                FROM_OFFICE: drcode,
                RECEIPT_NO: details[0].MIS_RECEIPT_NO

            }
            const result = await CallingAxios(sendStampDistributionwithoutSerialnoVendor(data));
            if (result.status && result.data && result.data !== '') {
                const [result1, result2] = await Promise.all([
                    CallingAxios(UseUnblockStamps(resultdata)),
                    CallingAxios(UseupdateIndentStatus(data2))
                ]);
                ShowAlert(true, "Data Added Successfully", "");
                handleClose();
                setRows([]);
                setapplicationData(true);
                setshowData(false);
                CallingAxios(callgetIndentFormFromPdeNONSerial(drcode));
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in StampsDistributionDatawithoutserial:", error);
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
                    rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
                } : row
            )
        );
    };
    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index).map((row, idx) => ({ ...row, sNo: idx + 1 }))
        setRows(newRows);
    };
    const [show, setShow] = useState(false);
    const [details, setDetails] = useState<any>([]);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const popupMessage = () => {
        ShowAlert(false, "Please add a row to distribute the data", "");
    }
    const [formData, setFormData] = useState({
        partyName: "",
        forWhom: "",
        partyRelationName: "",
        salePartyRelation: "",
        address1: "",
        address2: "",
        modeOfPayment: "",
        ddNumber: "",
        bankName: "",
        datechallan: "",
        ddchallan: '',
        challanDate: '',
        NoOfstamps: '',
        denomination: '',
        reciptnumber: '',
        stampcategary: '',
        stampname: '',
        unfreeze: ''
    });
    const handleInputChange1 = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const handleindentform = async (row) => {
        setapplicationData(false)
        setshowData(true);
        const resultdata = {
            FROM_OFFICE: drcode,
            RECEIPT_NO: row.RECEIPT_NO

        }
        let result = await CallingAxios(UsegetIndentFormFromPdeNONSerial1(resultdata));
        const detailData = result.data[0];
        setdetailsdata(result.data[0].DDDATE);
        setDetails(result.data);
        setFormData(prevFormData => ({
            ...prevFormData,
            partyName: detailData.PURCHASER_NAME || "",
            forWhom: detailData.RM_NAME || "",
            partyRelationName: detailData.RM_RELATION || "",
            salePartyRelation: detailData.PUR_RELATION || "",
            address1: detailData.PUR_ADDRESS || "",
            address2: detailData.RM_ADDRESS || "",
            modeOfPayment: detailData.modeOfPayment || "",
            ddNumber: detailData.AMOUNT || '',
            stampcategary: detailData.STAMP_CATEGORY || '',
            ddchallan: detailData.AMOUNT || '',
            stampname: detailData.STAMP_TYPE || '',
            NoOfstamps: detailData.NO_STAMPS || '',
            denomination: detailData.DENOMINATION || '',
            reciptnumber: detailData.MIS_RECEIPT_NO || ''
        }));

        const updatedRows = rows.map((r, index) => {
            if (index === 0) {
                return {
                    ...r,


                };
            }
            return r;
        });
        setRows(updatedRows);
    }
    const habdleBack = () => {
        setshowData(false);
        setapplicationData(true)
    }
    const [freezedtable, setfreezedtable] = useState([]);
    const [previewData, setPreviewData] = useState([]);
    const handlePreview = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            let totalStamps = 0;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if (!row.category || !row.date
                    || !row.types || !row.deno || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;

                }
                totalStamps += Number(row.totalStampsno);
            }
            // const totalRowsAmount = rows.reduce((sum, row) => sum + Number(row.value), 0);
            // const totalvenderindentAmount = details.reduce((sum, vender) => sum + Number(vender.AMOUNT), 0);
            // const isTotalMatch = totalRowsAmount === totalvenderindentAmount;

            // if (!isTotalMatch) {
            //     ShowAlert(false, `Please check the total amount `, '');
            //     return;
            // }


            // const summedRows = rows.reduce((acc, row) => {
            //     const key = row.deno;
            //     const amount = Number(row.value);
            //     acc[key] = (acc[key] || 0) + amount;
            //     return acc;
            // }, {});
              
            const isAllstampDenoMatch = stampSummary.every(({ deno, totalStampsno }) =>
                details.some(vendor =>
                    String(deno) === String(vendor.DENOMINATION) &&
                    String(totalStampsno) === String(vendor.NO_STAMPS)
                )
            );

         
            const checkedallstmapcode = rows.reduce((acc, row) => {
                const key = Number(row.stampName);
                const amount = Number(row.value);
                acc[key] = (acc[key] || 0) + amount;
            
                return  acc;
            }, {});
            const EntryCheckedallstmapcode = details.reduce((acc, citizen) => {
                const key = Number(citizen.STAMP_CODE);
                const amount = Number(citizen.AMOUNT);
                acc[key] = (acc[key] || 0) + amount;
            
                return  acc;
            }, {});

            const isAllStampNamesMatch = Object.entries(checkedallstmapcode).every(([stampName, totalAmount]) => 
                String(EntryCheckedallstmapcode[stampName])
            );

            if(!isAllStampNamesMatch){
                 ShowAlert(false, `Please select indent stamps only`, '');
                 return;
            }
                        
            if (!isAllstampDenoMatch) {
                ShowAlert(false, `please select indent stamps only`, '');
                return;

            }

            const noStamps = details.reduce((acc, detail) => acc + (detail.NO_STAMPS || 0), 0);
            if (totalStamps !== noStamps) {
                ShowAlert(false, `Total number of stamps (${totalStamps}) does not match the required ${noStamps} stamps.`, "");
                return;
            }
            if (isValidRows)
                setPreviewData(rows);
            previewopen();
        }
    };
    const [showPreview, setShowPreview] = useState(false);
    const previewclose = () => setShowPreview(false);
    const previewopen = () => setShowPreview(true);
    const handleSave = () => {
        previewclose()
        handleShow();
    };
    const PDF = useRef();
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });
    const getTooltip = (content) => (
        <Tooltip id="tooltip">
            {content}
        </Tooltip>
    );
    const callgetVenderdetails = async (srcode) => {
        const resultdata = {
            FROM_OFFICE: srcode,
            RECEIPT_NO: ''

        }
        let result = await CallingAxios(usegetIndentFormVENDER(resultdata));
        setvendor(result.data);
        setOfficeList(result.data);
    }

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>stamps</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                {applicationData && (<>
                    <div className="mainWrapper mt-5 mx-3">
                        <div className="wrapperInner">
                            <div className="AccountDetalis">
                                <h4>Vendor-Indent Form Details</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer me-3 ms-4">
                                <div className=" accounttableInfo w-100">
                                    <div>
                                        <div className="table-responsive mt-4 ">
                                            <table className="tableData listData tableheadBg table" style={{ fontSize: "14px" }}>
                                                <thead>
                                                    <tr>
                                                        <th className="text-center p-1" rowSpan={2}>Request ID</th>
                                                        <th className="text-center p-1" rowSpan={2}>Request Name</th>
                                                        <th className="text-center p-1" rowSpan={2}>Payment Type</th>
                                                        <th className="text-center p-1" rowSpan={2}>Action</th>
                                                    </tr>

                                                </thead>
                                                <tbody>
                                                    {indentdata.map((row, index) => (
                                                        <tr key={index}>
                                                            <td>{row.RECEIPT_NO}

                                                            </td>
                                                            <td>{row.PURCHASER_NAME}</td>
                                                            <td>
                                                                {row.CHALLAN_0R_CASH}
                                                            </td>

                                                            <td className="d-flex justify-content-center">
                                                                <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                    {/* <Button btnName='view' type="submit" onClick={() => handleindentform(row)} /> */}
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
                                    <h4>Non Serial Distribution</h4>
                                </div>
                                <div className="documentsTable pageTableMain pageTableContainer">
                                    <div className=" accounttableInfo w-100">
                                        <div>
                                            <div className="container-fulid">
                                                <div className="row ">
                                                    <Col lg={8} md={10} xs={10} className="ms-4" style={{width:'52%'}}>
                                                        <h5 className="text-center pt-4"><b>Stamps Without Serial Number Vendor Distribution</b></h5>
                                                        <div>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className="pageTabsMain">
                                                                    <Row className="">
                                                                        <Col lg={6} md={6} xs={12} className="mt-1">
                                                                            <TableInputText type="text" name='partyName' onChange={handleInputChange1} value={formData.partyName} label="Party Id" required={true} errorMessage="" disabled={true} />
                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mt-1">
                                                                            <TableInputText type="text" name='forWhom' onChange={handleInputChange1} required={true} value={formData.forWhom} errorMessage="" label='For Whom' disabled={true} />
                                                                        </Col>
                                                                    </Row>
                                                                    <Row className="">
                                                                        <Col lg={6} md={6} xs={12} className="mt-2">
                                                                            <TableInputText type="text" name='partyRelationName' onChange={handleInputChange1} value={formData.partyRelationName} label="Party Relation Name" required={true} errorMessage="" disabled={true} />
                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mt-2">
                                                                            <TableInputText type="text" name='salePartyRelation' onChange={handleInputChange1} required={true} value={formData.salePartyRelation} errorMessage="" label='Sale Party Relation' disabled={true} />
                                                                        </Col>
                                                                    </Row>
                                                                    <Row className="">
                                                                        <Col lg={6} md={6} xs={12} className="mt-2">
                                                                            <TableInputLongText label={"Address"} placeholder={""} required={true} value={formData.address1} onChange={handleInputChange1} name={"address1"} />
                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mt-2">
                                                                            <TableInputLongText label={"Address"} placeholder={""} required={true} value={formData.address2} onChange={handleInputChange1} name={"address2"} />
                                                                        </Col>
                                                                    </Row>

                                                                    <Row>
                                                                        <div className="documentsTable pageTableMain pageTableContainer float-end">
                                                                            <div className=" accounttableInfo scrollable-table w-100 mb-3">
                                                                                <table className="table-striped table-bordered accountTable ">
                                                                                    <thead>
                                                                                        <tr>
                                                                                            <th className="text-center p-2">Receipt No</th>
                                                                                            <th className="text-center p-2">Stamp Name</th>
                                                                                            <th className="text-center p-2">Denomination</th>
                                                                                            <th className="text-center p-2">Category</th>
                                                                                            <th className="text-center p-2">No of Stamps</th>
                                                                                            <th className="text-center p-2">Amount</th>
                                                                                        </tr>

                                                                                    </thead>

                                                                                    <tbody>
                                                                                        {details.length > 0 ? (
                                                                                            details.map((item, index) => (
                                                                                                <tr key={index}>
                                                                                                    <td>{item.MIS_RECEIPT_NO}</td>
                                                                                                    <td>{item.STAMP_TYPE}</td>
                                                                                                    <td>{item.DENOMINATION}</td>
                                                                                                    <td>{item.STAMP_CATEGORY}</td>
                                                                                                    <td>{item.NO_STAMPS}</td>
                                                                                                    <td>{item.AMOUNT}</td>
                                                                                                </tr>
                                                                                            ))) : (
                                                                                            <tr>
                                                                                                <td className="text-center" colSpan={3}>no data found.</td>
                                                                                            </tr>
                                                                                        )}
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        </div>
                                                                    </Row>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                    <Col lg={5} md={2} xs={2}>
                                                        <div className="scrollable-table me-2 mx-3">
                                                            <h4 className="fs-5">Balance Stamps</h4>
                                                            <table className="table-striped table-bordered accountTable ">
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
                                                                                        disabled={false}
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
                                                        <div className="documentsTable pageTableMain pageTableContainer  float-end">
                                                            <div className=" accounttableInfo scrollable-table w-100">
                                                                <h4>Freezed Balance Stamps</h4>
                                                                <table className="table-striped table-bordered accountTable ">
                                                                    <thead>
                                                                        <tr>
                                                                            <th className="text-center p-2">Stampname</th>
                                                                            <th className="text-center p-2">Denomination</th>
                                                                            <th className="text-center p-2">Balance</th>

                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {freezedtable.length > 0 ? (
                                                                            freezedtable.map((item, index) => (
                                                                                <tr key={index}>
                                                                                    <td>{item.NAME}</td>
                                                                                    <td>{item.DENOMINATION}</td>
                                                                                    <td>{item.BALANCE}</td>
                                                                                </tr>
                                                                            ))) : (
                                                                            <tr>
                                                                                <td className="text-center" colSpan={3}>no data found.</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </div>
                                            </div>
                                            <Row className="ms-3 me-3">
                                                <Col lg={12} md={12} sm={12}>
                                                    <div className="table-responsive mt-1">
                                                        <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                            <thead>
                                                                <tr>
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
                                                                    <th className="text-center p-1" rowSpan={1}>Person</th>
                                                                    <th className="text-center p-1" rowSpan={1}>ID</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {rows.map((row, index) => (
                                                                    <tr key={index}>
                                                                        <td>
                                                                            <TableInputText
                                                                                required={false}
                                                                                onChange={handleInputChange1}
                                                                                name={'office'}
                                                                                value={formData.forWhom}
                                                                                // keyName={'NAME'}
                                                                                label={''}
                                                                                errorMessage={''} type={""} />
                                                                        </td>
                                                                        <OverlayTrigger overlay={getTooltip(row.office)} placement="bottom">
                                                                            <td>
                                                                                <TableInputText
                                                                                    type="text"
                                                                                    name="person"
                                                                                    value={formData.partyName}
                                                                                    label={"id"}
                                                                                    disabled={false}
                                                                                    // onChange={(e) => handleInputChange1(index, e)}
                                                                                    errorMessage={""}
                                                                                    required={false} onChange={handleInputChange1} />
                                                                            </td>
                                                                        </OverlayTrigger>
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
                                                </Col>
                                            </Row>
                                            <div className='mb-5'>
                                                <div className="d-flex justify-content-center">
                                                    <div className="ms-2">
                                                        <Button btnName={"Back"} type={"submit"} onClick={habdleBack} />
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
                                                <Modal.Body className="justify-content-center text-center">Are you sure you want to proceed with the sale of the selected stamps?</Modal.Body>
                                                <Modal.Footer className="justify-content-center ">
                                                    <Button onClick={StampsDistributionDatawithoutserial} btnName={"Yes"} type={"submit"}></Button>
                                                    <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                                </Modal.Footer>
                                            </Modal>
                                            <Modal show={showPreview} onHide={() => previewclose()} dialogClassName="custom-modal" >
                                                <Modal.Header closeButton>
                                                    <Modal.Title>Preview Data</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body className="p-0 ">
                                                    <div className="accounttableInfo" ref={PDF}>
                                                        <h5 className="text-center"> Stamps without Serial Number Vendor Distribution</h5>

                                                        <Table striped bordered hover id=" TT1 table-striped table-bordered my-3 accountTable p-0">
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                                    <th className="text-center p-2" rowSpan={2}> Date</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Stamp Code</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Category</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Type</th>
                                                                    <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                    <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                                </tr>
                                                                <tr>
                                                                    <th className="text-center p-1" rowSpan={1}>Person</th>
                                                                    <th className="text-center p-1" rowSpan={1}> Vendor ID</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Number</th>
                                                                    <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {previewData.map((row, index) => (
                                                                    <tr key={index}>
                                                                        <td>{formData.forWhom}</td>
                                                                        <td>{formData.partyName}</td>
                                                                        <td>{formatDate(row.date)}</td>
                                                                        <td> {
                                                                                StampDetails.find((item) => item.CODE === Number(row.stampName))?.NAME || row.stampName
                                                                            }

                                                                        </td>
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
                    </>
                )}
            </div >
        </div >
    );
}

export default WithoutserialVendordiDIstribution;