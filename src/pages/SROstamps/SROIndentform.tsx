import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal, Table, Button } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, ShowAlert } from "../../GenericFunctions";
import { deleteIndent, generateDocumentId, getcategoryDetails, getdenominationDetails, getDRcodefromsr, getstampavailablelist, getStampDetails, getStampDetailsinIndent, getstampindentdetailsinDR, poststampindentdata, submitIndent } from "../../axios";
import { useRouter } from 'next/router';
import Image from 'next/image';
import TableInputRadio from "../../components/TableInputRadio";

function DRIndentform() {
    const router = useRouter();
    const [catdetails, setcatdetails] = useState([]);
    const [typedetails, settypedetails] = useState([]);
    const [denodetails, setdenodetails] = useState([]);
    const [balancelist, setbalancelist] = useState([]);
    const [srname, setsrname] = useState();
    const [srvalue, setSrvalue] = useState('');
    // const [reqID, setReqID] = useState<any>()
    const [reqID, setReqID] = useState<string>('');
    const [stampdetails, setStampdetails] = useState([]);
    const [logincode, setlogincode] = useState<any>();
    const [EMPLID, setEMPLID] = useState<any>();
    const [drCode, setdrCode] = useState('');
    const [Indentradiodata, setIndentradiodata] = useState({ radiotype: "STOCK" });
    const [formData, setFormData] = useState({ Category: '', Type: '', Denomination: '', stampsno: '', District: '', Totalamount: '', fromDate: '', stampName: '', Raisedby: '' });
    const onChange = async (e: any, index: number) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let newRows = { ...formData };
        let currentRow = { ...newRows[index] };
        currentRow[addName] = addValue;
        if (addName === "stampName") {
            currentRow.category = '';
            currentRow.type = '';
            currentRow.deno = '';
            formData.Type = '',
                formData.Denomination = '',
                formData.Category = '',
                formData.stampsno = ''
            const selectedStampCode = addValue;
            currentRow.stampNameCode = selectedStampCode;
            const parsedValue = parseInt(addValue);
            balancelist.forEach(item =>
                console.log("Item STAMP_CODE:", item.STAMP_CODE, "Type:", typeof item.STAMP_CODE)
            );
            const availableStampItem = balancelist.find(item => item.STAMP_CODE === parsedValue);
            if (!availableStampItem) {
                ShowAlert(false, 'Selected stamp code is not available in the balance table.', '');
                return;
            }
            try {
                let resp = await CallingAxios(getcategoryDetails(addValue));
                let resp2 = await CallingAxios(getdenominationDetails(addValue));
                if (resp && Array.isArray(resp.data)) {
                    currentRow.cats = resp.data.map(x => ({ CATEGORY: x.CATEGORY, TYPE: x.TYPE }));
                    currentRow.types = resp.data.map(x => ({ TYPE: x.TYPE }));
                    setcatdetails(currentRow.cats);
                    settypedetails(currentRow.types)
                } else {
                    currentRow.cats = [];
                    currentRow.types = [];
                }
                if (resp2 && Array.isArray(resp2.data)) {
                    currentRow.demos = resp2.data.map(x => ({ DENOMINATION: x.DENOMINATION }));
                    setdenodetails(currentRow.demos)
                } else {
                    currentRow.demos = [];
                }
            } catch (error) {
                console.error("Error fetching category/denomination details:", error);
                currentRow.cats = [];
                currentRow.types = [];
                currentRow.demos = [];
            }
        }
        let updatedFormData = {
            ...formData,
            [addName]: addValue
        };
        // if (addName === 'Denomination' || addName === 'stampsno') {
        //     const selectedDenomination = addName === 'Denomination' ? addValue : formData.Denomination;
        //     const selectedStampsno = addName === 'stampsno' ? addValue : formData.stampsno;
        //     const denomination = parseFloat(selectedDenomination) || 0;
        //     const stampsno = parseInt(selectedStampsno, 10) || 0;
        //     const balanceItem = balancelist.find(item => item.DENOMINATION === denomination);
        //     if (!balanceItem) {
        //         ShowAlert(false, 'Selected denomination is not available in the balance table.', '')
        //         return;
        //     }
        //     if (stampsno > balanceItem.BALANCE) {
        //         ShowAlert(false, 'Number of stamps cannot exceed the available balance stamps.', '')
        //         return;
        //     }

        //     updatedFormData.Totalamount = (denomination * stampsno).toString();
        // }

        if (addName === 'Denomination' || addName === 'stampsno' || addName === 'stampName') {
            const selectedStampName = formData.stampName || addValue;
            const selectedDenomination = addName === 'Denomination' ? addValue : formData.Denomination;
            const selectedStampsno = addName === 'stampsno' ? addValue : formData.stampsno;
    
            if (selectedStampName && selectedDenomination && selectedStampsno) {
                const denomination = parseFloat(selectedDenomination) || 0;
                const stampsno = parseInt(selectedStampsno, 10) || 0;
                const balanceItem = balancelist.find(item => item.DENOMINATION === denomination && item.STAMP_CODE === parseInt(selectedStampName));
    
                if (!balanceItem) {
                    ShowAlert(false, 'Selected stamp and denomination combination is not available in the balance table.', '');
                    return;
                }
    
                if (stampsno > balanceItem.BALANCE) {
                    ShowAlert(false, 'Number of stamps cannot exceed the available balance stamps.', '');
                    return;
                }
    
                updatedFormData.Totalamount = (denomination * stampsno).toString();
            }
        }
    

        setFormData(updatedFormData);
    };

    const [StampcodeDetails, setStampcodeDetails] = useState([]);

    // useEffect(() => {
    //     const loginData = localStorage.getItem("loginDetails");
    //     if (loginData) {
    //         const data = JSON.parse(loginData);
    //         const logincode = data.SR_CODE;
    //         const EMPLID = data.CFMS_ID;
    //         setCfmsID(EMPLID);
    //         setlogincode(logincode);
    //         getbalancelistfunc(logincode)
    //     }
    //     getStampDetailsinIndent()
    //         .then((response) => {
    //             setStampcodeDetails(response.data);
    //         })
    //         .catch((error) => {
    //             console.error("Error fetching Stamp Names:", error);
    //         });
    //     const CallGetDRcodefromSR = async () => {
    //         let result = await CallingAxios(getDRcodefromsr(logincode));
    //         setdrCode(result);
    //     };

    //     CallGetDRcodefromSR();


    // }, []);
    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        if (loginData) {
            const data = JSON.parse(loginData);
            const logincode = data.SR_CODE;
            const EMPLID = data.EMPL_ID;
            const DRCD = data.DR_CD;
    
            // Set the state values for EMPLID, drCode, and logincode
            setEMPLID(EMPLID);
            setdrCode(DRCD);
            setlogincode(logincode);
    
            // Call getbalancelistfunc based on radiotype
            if (Indentradiodata.radiotype === "STOCK") {
                getbalancelistfunc(DRCD);  // Call with logincode if radiotype is STOCK
            } else {
                getbalancelistfunc(logincode);  // Call with DRCD if radiotype is not STOCK
            }
        }
    
        // Fetch Stamp Details in Indent
        getStampDetailsinIndent()
            .then((response) => {
                setStampcodeDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
    }, [Indentradiodata]);  // Re-run effect when Indentradiodata changes
    

    useEffect(() => {
        if (logincode) {
            const CallGetDRcodefromSR = async () => {
                try {
                    let result = await CallingAxios(getDRcodefromsr(logincode));
                    if (result && result.data && result.data.length > 0) {
                        setdrCode(result.data[0].DR_CD);
                    } else {
                        setdrCode('');
                    }
                } catch (error) {
                    console.error("Error fetching DR code:", error);
                    setdrCode('');
                }
            };
            CallGetDRcodefromSR();
        }
    }, [logincode]);

    const generateDocumentIdcall = async (logincode) => {
        let response: any;
        if(reqID == ''){
            response = await generateDocumentId(logincode);
            ShowAlert(true, "Stamp indent has been generated with Req ID:  " + response.data, "");
            setReqID(response.data);
        }
        if (formData.stampName == '' || formData.Category == '' || formData.Type == '' || formData.Denomination == '' || formData.stampsno == '' || formData.Totalamount == '') {
            ShowAlert(false, 'Please fill the required fields', "")
        }
        else {
            let data = {
                INDENT_RAISED_DATE: new Date().toLocaleDateString('en-GB'),
                FROM_OFFICE: logincode,
                TO_OFFICE: drCode,
                CATEGORY: formData.Category,
                TYPE: formData.Type,
                DENOMINATION: formData.Denomination,
                NUMBER: formData.stampsno,
                AMOUNT: formData.Totalamount,
                REQUEST_ID: response?.data || reqID,
                RAISED_BY: EMPLID,
                STAMP_CODE: formData.stampName,
            }
            let dataposted = await CallingAxios(poststampindentdata(data));
            const getdata = {
                REQUEST_ID: response?.data || reqID,
                FROM_OFFICE: logincode,
            }
            let stampdetail = await CallingAxios(getstampindentdetailsinDR(getdata))
            setStampdetails(stampdetail.data)
        }
    }

    const handleIndentSave = async () => {
        try {
            let data = {
                FROM_OFFICE: logincode,
                REQUEST_ID: reqID,
                TYPE: Indentradiodata.radiotype
            };

            let result = await CallingAxios(submitIndent(data));
            if (result.status) {
                ShowAlert(true, "Indent submitted Successfully", "");
                setStampdetails([])
                handleClose()
                setFormData({
                    Category: '',
                    Type: '',
                    Denomination: '',
                    stampsno: '',
                    District: '',
                    Totalamount: '',
                    fromDate: '',
                    stampName: '',
                    Raisedby: ''
                });
                setReqID('');
            }
            else {
                ShowAlert(false, "ERROR in submitIndent", "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");

        }
    };

    const deletestampdetail = async (item: any) => {
        const deleteData = {
            REQUEST_ID: reqID,
            FROM_OFFICE: logincode,
            ROWID: item.ROWID
        };
        const deletestamp: any = await CallingAxios(deleteIndent(deleteData));

        const getdata = {
            REQUEST_ID: reqID,
            FROM_OFFICE: logincode
        }


        let stampdetail = await CallingAxios(getstampindentdetailsinDR(getdata))
        setStampdetails(stampdetail.data);
        handledeleteClose();
    }
    const getbalancelistfunc = async (value) => {
        let balanceresult: any = await CallingAxios(getstampavailablelist(value))

        if (balanceresult.status) {
            let ballist = balanceresult.data;
            setbalancelist(ballist)
        }
        else {
            // setstampstypelist([])
        }
    }

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => {
        setShow(true);
    }
    const [deleteitem, setdeleteitem] = useState([])
    const [deleteshow, setDeleteshow] = useState(false);
    const handledeleteClose = () => setDeleteshow(false);
    const handledeleteShow = (item, index) => {
        setdeleteitem(item);
        setDeleteshow(true);
    }

    const RadioIndentOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...Indentradiodata }
        setIndentradiodata({ ...tempDetails, [addName]: addValue });
    }

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '2%' }}>
                <Head>
                    <title>SR Indent form</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>SR Indent form</h4>
                        </div>
                        <div className="  pageTableContainer">
                            <div className=" accounttableInfo w-100">
                                <Row>
                                    <Col lg={8} md={8} xs={8} className='border border-2 p-2' >
                                        <Row className="mb-2">
                                            <Col lg={4} md={4} xs={4}>
                                                <TableInputRadio disabled={undefined} required={true} options={[{ 'label': "STOCK" }, { 'label': "SURRENDER" }]} name={"radiotype"} onChange={RadioIndentOnchange} keyName={"label"} keyValue={"label"} defaultValue={Indentradiodata.radiotype}></TableInputRadio>

                                            </Col>
                                        </Row>
                                        <Row className="mb-2">
                                            {/* <Col lg={4} md={4} xs={4}>
                                                <TableInputText
                                                    required={true} disabled={true}
                                                    name={"District"}
                                                    value={drCode}
                                                    onChange={onChange}
                                                    type={'text'}
                                                    label={'District'}
                                                    errorMessage={''} />
                                            </Col> */}
                                            <Col lg={4} md={4} xs={4}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    options={StampcodeDetails}
                                                    name={'stampName'}
                                                    value={formData.stampName}
                                                    keyName={'NAME'}
                                                    label={'Stamp Name'}
                                                    errorMessage={''}
                                                    keyValue={'CODE'} />
                                            </Col>
                                            <Col lg={4} md={4} xs={4}>
                                                <TableDropDown required={true}
                                                    onChange={onChange}
                                                    options={catdetails}
                                                    name={'Category'}
                                                    value={formData.Category}
                                                    keyName={'CATEGORY'}
                                                    label={'Category'}
                                                    errorMessage={''}
                                                    keyValue={'CATEGORY'} />
                                            </Col>

                                            <Col lg={4} md={4} xs={12}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    options={typedetails}
                                                    name={'Type'}
                                                    value={formData.Type}
                                                    keyName={'TYPE'}
                                                    label={'Type'}
                                                    errorMessage={''}
                                                    keyValue={'TYPE'} />
                                            </Col>
                                        </Row>
                                        <Row className="mb-2">
                                            <Col lg={4} md={4} xs={12}>
                                                <TableDropDown required={true}
                                                    onChange={onChange}
                                                    options={denodetails}
                                                    name={'Denomination'}
                                                    value={formData.Denomination}
                                                    keyName={'DENOMINATION'}
                                                    label={'Denomination'}
                                                    errorMessage={''}
                                                    keyValue={'DENOMINATION'} />
                                            </Col>
                                            <Col lg={4} md={4} xs={12}>
                                                <TableInputText
                                                    required={true} disabled={false}
                                                    name={"stampsno"}
                                                    value={formData.stampsno}
                                                    onChange={onChange}
                                                    type={'number'} label={'Number of stamps'} errorMessage={''} />
                                            </Col>

                                            <Col lg={4} md={4} xs={4}>
                                                <TableInputText
                                                    required={true} disabled={true}
                                                    name={"Totalamount"}
                                                    value={formData.Totalamount}
                                                    onChange={onChange}
                                                    type={'number'} label={'Total Amount'} errorMessage={''} />
                                            </Col>
                                        </Row>
                                        <Row className="mb-2">
                                            <Col lg={5}></Col>
                                            <Col lg={2} className="text-center mt-2">
                                                <button
                                                    className="stampviewBtn"
                                                    type="submit"
                                                    onClick={() => generateDocumentIdcall(logincode)}>
                                                    Add
                                                </button>
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col lg={4} md={4} xs={4} className='border border-2 p-2' >
                                        <div className="table-responsive scrollable-table">
                                            <table className="TT1 table-responsive table-striped table-bordered  accountTable">
                                                <thead style={{ backgroundColor: '#274c77', position: 'sticky', top: 0 }} className='text-nowrap'>
                                                    <tr>
                                                        <th className='p-2' colSpan={3}>{Indentradiodata.radiotype === "STOCK" ? "Available Stamps at DR office" : `Available Stamps at SRO office`}</th>
                                                        <th className='p-2'>
                                                            {new Date().toLocaleDateString('en-US', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })}
                                                        </th>
                                                    </tr>
                                                    {/* <tr>
                                                        <th className='p-2'>{srname && srvalue ? `${srname} - ${srvalue}` : ''}</th>
                                                        <th className='p-2' colSpan={2}></th>
                                                        
                                                    </tr> */}
                                                    <tr>
                                                        <th className='p-2'>S.No</th>
                                                        <th className='p-2'>Stamp_Name</th>
                                                        <th className='p-2'>Denomination</th>
                                                        <th className='p-2'>Balance</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {balancelist.length > 0 ? balancelist.map((item, index) => (
                                                        <tr key={index}>
                                                            <td>{index + 1}</td>
                                                            <td>{item.NAME}</td>
                                                            <td>{item.DENOMINATION}</td>
                                                            <td>{item.BALANCE !== 0 ? item.BALANCE : <span className='text-danger'>Stamps not available</span>}</td>
                                                        </tr>
                                                    )) :
                                                        <tr>
                                                            {srname ? <td className='text-center text-danger' colSpan={4}>No data Available</td> : <td className='text-center text-danger' colSpan={4}>Please select SRO</td>}
                                                        </tr>
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </Col>
                                </Row>

                                {stampdetails.length > 0 &&
                                    <>
                                        <Row className='d-flex justify-content-center my-3'>
                                            <Col lg={12} md={12} xs={12}>
                                                <div style={{ maxHeight: '500px', overflowY: 'auto' }} className='Table-responsive'>
                                                    <table className="TT1 table-responsive table-striped table-bordered  accountTable">
                                                        <thead style={{ backgroundColor: '#274c77', position: 'sticky', top: 0 }} className='text-nowrap'>
                                                            <tr>
                                                                <th className='p-2' colSpan={10}>Selected Stamps for Purchase</th>
                                                            </tr>
                                                            <tr>
                                                                <th className='text-center p-2'>S.No.</th>
                                                                <th className='text-center p-2'>Request ID</th>
                                                                <th className='text-center p-2'>Stamp Name</th>
                                                                <th className='text-center p-2'>Category</th>
                                                                <th className='text-center p-2'>Stamp Type</th>
                                                                <th className='text-center p-2'>Denomination</th>
                                                                <th className='text-center p-2'>No. of Stamps</th>
                                                                <th className='text-center p-2'>Amount</th>
                                                                <th className='text-center p-2'>Action</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {stampdetails.length > 0 && stampdetails.map((item, index) => {
                                                                const discountedAmount = item.AMOUNT * 0.95;
                                                                return (
                                                                    <tr key={index}>
                                                                        <td>{index + 1}</td>
                                                                        <td>{item.REQUEST_ID}</td>
                                                                        <td>{item.NAME}</td>
                                                                        <td>{item.CATEGORY}</td>
                                                                        <td>{item.TYPE}</td>
                                                                        <td>{item.DENOMINATION}</td>
                                                                        <td>{item.NO_STAMPS}</td>
                                                                        <td>{item.AMOUNT}</td>
                                                                        <td
                                                                            // onClick={() => deletestampdetail(item)}>
                                                                            onClick={() => handledeleteShow(item, index)}>
                                                                            <Image alt="Image" height={28} width={24} src="/card/images/delete-red.svg" className='tableactionImg' />
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                            <Modal show={deleteshow} onHide={handledeleteClose} className="modal-path-assigning">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Confirmation Message</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body className="justify-content-center text-center">Are you sure, want to Delete the data
                                                                </Modal.Body>
                                                                <Modal.Footer className="justify-content-center ">
                                                                    <Row>
                                                                        <Col className="">
                                                                            <button
                                                                                className="stampviewBtn"
                                                                                type="submit"
                                                                                onClick={() => deletestampdetail(deleteitem)}
                                                                            >
                                                                                Yes
                                                                            </button>
                                                                        </Col>
                                                                        <Col>
                                                                            <button
                                                                                className="stampviewBtn"
                                                                                type="submit"
                                                                                onClick={handledeleteClose}>
                                                                                No
                                                                            </button>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Footer>
                                                            </Modal>
                                                            {stampdetails.length > 0 && (
                                                                <>
                                                                    <tr>
                                                                        <td colSpan={7} className='text-end'>Grand Total:</td>
                                                                        <td className='text-end'>{stampdetails.reduce((total, item) => total + item.AMOUNT, 0).toFixed(2)}</td>
                                                                    </tr>
                                                                </>
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col lg={5}></Col>
                                            <Col lg={2} className="mb-2">
                                                {reqID && (
                                                    <button
                                                        disabled={false}
                                                        className="stampviewBtn"
                                                        type="submit"
                                                        onClick={handleShow}>
                                                        Save
                                                    </button>
                                                )}
                                            </Col>
                                        </Row>
                                    </>
                                }
                                <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                    <Modal.Header closeButton>
                                        <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body className="justify-content-center text-center">Are you sure, want to save the data,
                                        Once saved cannot be Edited</Modal.Body>
                                    <Modal.Footer className="justify-content-center ">
                                        <Row>
                                            <Col lg={2}>
                                                <button
                                                    className="stampviewBtn"
                                                    type="submit"
                                                    onClick={handleIndentSave}>
                                                    Yes
                                                </button>
                                            </Col>
                                            <Col lg={2} className="ms-4">
                                                <button
                                                    className="stampviewBtn"
                                                    type="submit"
                                                    onClick={handleClose}>
                                                    No
                                                </button>
                                            </Col>
                                        </Row>
                                    </Modal.Footer>
                                </Modal>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DRIndentform;


