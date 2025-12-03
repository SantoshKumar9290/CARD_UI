
import React, { useState, useEffect, ChangeEvent } from 'react';
import { Table, Button, Modal, Form, Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { CallingAxios, ShowAlert, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, getAuditDeatils, getAuditRemarkDeatls, updateAuditRemarks, updateDIGAuditRemarksDetails, getMiscashdetails, getAuditPdfreceipt, getAuditDIGFinalOrderPdfreceipt, updateDIGAuditcashdetails } from '../../axios';
import Head from "next/head";
import Image from "next/image";


const DigauditRemar = () => {

    const [srolist, setSrolist] = useState([]);
    const [auditdata, setAuditdata] = useState([]);
    const [subRegister, setSubRegister] = useState('');
    const [drcode, setDrcode] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [showPopup2, setShowPopup2] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [popupContent, setPopupContent] = useState();
    const [filteredAuditData, setFilteredAuditData] = useState([]);
    const [auditdetails, setAuditdetails] = useState([]);
    const [showTabs, setShowTabs] = useState(false);
    const [auditFileNo, setAuditFileNo] = useState('');
    const [fileDescription, setFileDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAuditRow, setSelectedAuditRow] = useState(null);
    const [digcashdetails, setDigcashdetails] = useState('')
    const [textArearemark, setTextArearemark] = useState('');
    const [subRegisterDetails, setSubRegisterDetails] = useState('');
    const [selectedSrocode, setSelectedSrocode] = useState('');
    const [cashdetails, setCashdetails] = useState('');
    const [cashdetailsdata, setcashdetailsdata] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(null); // To track the current index
    const [selectedIndex, setSelectedIndex] = useState(null);
    // const [digcashdetails, setDigcashdetails] = useState("");


    const [buttondisplay, setButtondispaly] = useState(true)
    const [remarksAdded, setRemarksAdded] = useState(false);
    const [digcode, setDigcode] = useState('');
    const [key, setKey] = useState('withRemarks');
    const withRemarks = auditdetails.filter(item => item.DIG_STATUS === "Y" && !item.DIG_REMARKS);
    const withoutRemarks = auditdetails.filter(item => item.DIG_REMARKS);
    const micCheck = auditdetails.filter(item => item.DIG_REMARKS);

    const viewPdf = async (selectedAuditRow) => {
        try {
            const pdfData = selectedAuditRow.AUDIT_FILE;

            if (pdfData) {

                const binaryData = atob(pdfData);

                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);

                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const [auditid, setAuditid] = useState('');
    useEffect(() => {
        setSubRegisterDetails('');
        if (auditFileNo) {
            const selectedAuditItem = auditdata.find(item => item.IAR_NUMBER === auditFileNo);

            setAuditid(selectedAuditItem.IAR_NUMBER);
            setSubRegisterDetails(selectedAuditItem.SR_NAME)

            setSelectedSrocode(selectedAuditItem.SR_CODE)
            if (selectedAuditItem && selectedAuditItem.SR_CD) {
                const relatedSRO = srolist.find(sro => sro.SR_CD === selectedAuditItem.SR_CD);

                if (relatedSRO) {
                    setSubRegisterDetails(`${relatedSRO.SR_NAME} (${relatedSRO.SR_CD})`);
                }
            }
        }
    }, [auditFileNo, auditdata, srolist]);

    const fetchAuditParaRemarks = (item) => {

        setSelectedAuditRow(item);
        setPopupTitle('EXPLANATION FROM DR(MV & A) & SRO');
        setAuditFileNo(item.IAR_NUMBER);
        setSubRegister(item.SR_NAME);
        setShowPopup(true);
        setRemarksAdded(true);



    };
    const fetchAuditCashRemarks = (index) => {
        setSelectedIndex(index);
        setDigcashdetails(cashdetailsdata[index].DIG_MIS_REMARK || ""); // Pre-fill if there is an existing comment
        setShowPopup2(true);
    };
    const [srName, srCode] = subRegister ? subRegister.split(/(\d+)/) : ["", ""];

    const handleClosePopup = () => {

        setShowPopup(false);

    };
    const handleClosePopup2 = () => {

        setShowPopup2(false);

    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!auditFileNo || !subRegisterDetails) {
            alert('Please select Audit File and Sub Registrar.');
            return;
        }

        const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo && item.SR_NAME === srName);
        setFilteredAuditData(filteredData);

        try {


            const posteddata = {
                SR_CODE: selectedSrocode,
                IAR_NUMBER: auditFileNo
            };

            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));
            const detailData = response.data;
            console.log(detailData.DIG_MIS_REMARK, "detailData");


            if (response.status) {
                setAuditdetails(response.data);
                const filteredAuditDetails = response.data.filter(item => item.DOCT_NO !== null && item.REG_YEAR !== null);
                const posteddata = {
                    SR_CODE: auditdetails[0].SR_CODE,
                    DOCT_NO: filteredAuditDetails.map(item => JSON.stringify(item.DOCT_NO).replace(/"/g, "'")).join(','),
                    BOOK_NO: 1,
                    REG_YEAR: filteredAuditDetails.map(item => JSON.stringify(item.REG_YEAR).replace(/"/g, "'")).join(','),
                };

                const response1 = await CallingAxios(getMiscashdetails(posteddata));

                if (response1.status) {

                    setcashdetailsdata(response1.data);

                    // setcashdetailsdata({
                    //     ...cashdetailsdata,
                    //     DIG_MIS_REMARK : detailData.DIG_MIS_REMARK || "",

                    // })


                } else {
                    console.error('Error fetching data:', response1.error);
                }

            } else {
                console.error('Error fetching data:', response.error);

            }
        } catch (error) {
            console.error('Error fetching data:', error);

        }
        // try {

        // } catch (error) {
        //     console.error('Error fetching data:', error);
        // }
        setSubmitted(true);
    }
    const viewPdfsroside = async (selectedAuditRow) => {
        try {

            const pdfData = selectedAuditRow.SR_AUDIT_FILE;

            if (pdfData) {

                const binaryData = atob(pdfData);
                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewDIGCashfile = async (selectedAuditRow: any) => {
        try {
            const posteddata = {
                SR_CODE: selectedAuditRow.SR_CODE,
                C_RECEIPT_NO: selectedAuditRow.RECEIPT_NO,
                BOOK_NO: selectedAuditRow.BOOK_NO,
                REG_YEAR: selectedAuditRow.REG_YEAR
            };

            const response = await CallingAxios(getAuditPdfreceipt(posteddata));

            if (response.status) {
                const pdfData = response.data.pdf;

                if (pdfData) {

                    const binaryData = atob(pdfData);
                    const byteArray = new Uint8Array(binaryData.length);
                    for (let i = 0; i < binaryData.length; i++) {
                        byteArray[i] = binaryData.charCodeAt(i);
                    }
                    const blob = new Blob([byteArray], { type: 'application/pdf' });
                    const blobUrl = URL.createObjectURL(blob);
                    window.open(blobUrl, '_blank')
                }
                else {
                    console.error('No valid PDF data found in the response');
                }
            } else {
                console.error('Error fetching PDF data:', response.error);
            }
        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };


    const viewPdfDR2 = async (selectedAuditRow) => {
        try {
            // const posteddata = {
            //     SR_CODE: selectedAuditRow.SR_CODE,
            //     IAR_NUMBER: selectedAuditRow.IAR_NUMBER
            // };

            // const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            // if (response.status && response.data && response.data.length > 0) {AUDIT_FILE_2SR_AUDIT_FILE
            const pdfData = selectedAuditRow.AUDIT_FILE_2;

            if (pdfData) {

                const binaryData = atob(pdfData);
                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }
            // } else {
            //     console.error('Error fetching PDF data:', response.error);
            // }
        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewDIGfile = async (selectedAuditRow) => {
        try {
            // const posteddata = {
            //     SR_CODE: selectedAuditRow.SR_CODE,
            //     IAR_NUMBER: selectedAuditRow.IAR_NUMBER
            // };

            // const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            // if (response.status && response.data && response.data.length > 0) {
            const pdfData = selectedAuditRow.DIG_AUDIT_FILE;

            if (pdfData) {

                const binaryData = atob(pdfData);
                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }
            // } else {
            //     console.error('Error fetching PDF data:', response.error);
            // }
        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };


    useEffect(() => {
        const drcode = localStorage.getItem("loginDetails");

        setDrcode(JSON.parse(drcode));
        const data = JSON.parse(drcode)

        setDigcode(data.DIG_CD);
        callgetsrlist(data.DR_CD);
        getAuditDetailsdata(data.DIG_CD);


    }, []);

    const callgetsrlist = async (drCode) => {
        try {
            const response = await CallingAxios(UseGetSROListbyDR(drCode));

            if (response.status) {
                setSrolist(Sort(response.data, ""));
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const getAuditDetailsdata = async (digcode: any) => {
        try {

            const response = await CallingAxios(getAuditDeatils('', '', digcode));

            if (response.data) {
                setAuditdata(response.data);
            }

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const handleFileDescriptionChange = (e: any) => {
        setFileDescription(e.target.value);

    };
    const handletextarea = (e: any) => {
        setTextArearemark(e.target.value);
    }
    // const handledigcashdetails = (e: any) => {
    //     setDigcashdetails(e.target.value)
    // }
    const handledigcashdetails = (e: any) => {
        const inputValue = e.target.value;
        if (inputValue.length <= 2000) {
            setDigcashdetails(inputValue);
        } else {
            ShowAlert(false, "please add 2000 chars only", '')
            setDigcashdetails(inputValue.slice(0, 2000));
        }
    };
    useEffect(() => {
        setSubRegisterDetails('');
        if (auditFileNo) {
            const selectedAuditItem = auditdata.find(item => item.IAR_NUMBER === auditFileNo);

            setSubRegisterDetails(selectedAuditItem.SR_NAME);


            setSelectedSrocode(selectedAuditItem.SR_CODE);


        }
    }, [auditFileNo, auditdata]);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = (event: ProgressEvent<FileReader>) => {
                const base64String = event.target.result as string;
                const base64WithoutType = base64String.split(',')[1];
                setSelectedFile(base64WithoutType);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleUpload2 = () => {
        const updatedData = [...cashdetailsdata];
        updatedData[selectedIndex].DIG_MIS_REMARK = digcashdetails;

        setcashdetailsdata(updatedData);
        const finaldata = {
            SR_CODE: cashdetailsdata[0].SR_CODE,
            IAR_NUMBER: auditFileNo,
            DOCT_NO: cashdetailsdata[0].DOCT_NO,
            REG_YEAR: cashdetailsdata[0].REG_YEAR,
            DIG_MIS_REMARK: digcashdetails
        }

        const response = CallingAxios(updateDIGAuditcashdetails(finaldata));

        ShowAlert(true, "Final Order Comments successfully ", "")
        handleClosePopup2();

    }
    const handleUpload = async (item: any) => {
        // if (!fileDescription) {
        //     alert('Please enter file description.');
        //     return;
        // }
        // if (!selectedFile) {
        //     alert('Please select a file.');
        //     return;
        // }

        const finaldata = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: selectedSrocode,
            BOOK_NO: selectedAuditRow.BOOK_NO,
            REG_YEAR: selectedAuditRow.REG_YEAR,
            DOCT_NO: selectedAuditRow.DOCT_NO,
            SR_REMARKS: '',
            DR_REMARKS_2_BY: '',
            SR_REMARKS_BY: '',
            auditFile2: '',
            DR_REMARKS_2: '',
            DIG_REMARKS: textArearemark,
            SR_FILE_DESCRIPTION: '',
            DR_FILE_DESCRIPTION: '',
            sr_audit_file: '',
            DIG_FINAL_ORDER: '',
            DIG_REMARKS_BY: '',
            DIG_AUDIT_FILE: selectedFile,
            DR_FILE_DESCRIPTION_2: '',
            PARA_NO: selectedAuditRow.REMARK_ID
        }


        const response = await CallingAxios(updateDIGAuditRemarksDetails(finaldata));

        ShowAlert(true, "Comments Added successfully", "")

        if (response) {
            ShowAlert(true, "Comments Added successfully", "")

            const posteddata = {
                IAR_NUMBER: auditFileNo,
                SR_CODE: selectedSrocode,
            };
            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));
            if (response.status) {
                setAuditdetails(response.data);
            } else {
                console.error('Error fetching data:', response.error);
            }
            // setAuditdetails(prevDetails => {
            //     return prevDetails.map(detail => {
            //         if (detail.REMARK_ID === selectedAuditRow.REMARK_ID) {
            //             return { ...detail, DIG_REMARKS: textArearemark, DIG_AUDIT_FILE: fileDescription };
            //         }
            //         return detail;
            //     });
            // });

            setKey('withRemarks');
            setShowPopup(false);
        }

        setTextArearemark('');
        setFileDescription('');
        setSelectedFile(null);

    };

    const handlefileopen = () => {

    }
    const handleAuditFileNoChange = (e) => {
        const selectedAuditFileNo = e.target.value;
        setAuditFileNo(selectedAuditFileNo);
        fetchAuditRemarks(selectedAuditFileNo);
    };
    const handleCommentsChange = (e) => {
        const details = e.target.value;
        setCashdetails(details);


    }
    const fetchAuditRemarks = async (selectedAuditFileNo) => {
        try {
            const posteddata = {
                SR_CODE: selectedSrocode,
                IAR_NUMBER: selectedAuditFileNo
            };
            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            if (response.status) {
                setAuditdetails(response.data);
            } else {
                console.error('Error fetching data:', response.error);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }


    };


    useEffect(() => {

        const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo);
        setFilteredAuditData(filteredData);


        fetchAuditRemarks(auditFileNo);

        setSubmitted(true);
        setRemarksAdded(true);
        // handlecashdetails();


    }, [subRegisterDetails]);
    const handleFinalSubmitDIG = async () => {
        try {

            const postedData = {
                SR_CODE: selectedSrocode,
                IAR_NUMBER: auditid
            };
            const response = await CallingAxios(getAuditDIGFinalOrderPdfreceipt(postedData));


            if (response.status && response.data && response.data.length > 0) {
                const pdfData = response.data;

                if (pdfData) {

                    const binaryData = atob(pdfData);
                    const byteArray = new Uint8Array(binaryData.length);
                    for (let i = 0; i < binaryData.length; i++) {
                        byteArray[i] = binaryData.charCodeAt(i);
                    }
                    const blob = new Blob([byteArray], { type: 'application/pdf' });
                    const blobUrl = URL.createObjectURL(blob);
                    window.open(blobUrl, '_blank')
                }
                else {
                    console.error('No valid PDF data found in the response');
                }
            } else {
                console.error('Error fetching PDF data:', response.error);
            }
        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
        setButtondispaly(false);
    }
    const hadleApprove = async () => {

    }

    withoutRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });

    withRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });






    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>DIG Audit Remarks</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-2 mx-2">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>SHOW AUDIT REMARKS</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">

                            <Form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="row">
                                        <div className="col-md-5">
                                            <label className="form-label">
                                                AUDIT FILE NO<span className="text-danger fs-6 fw-bold">*</span>
                                            </label>
                                            <select
                                                name="districtCode"
                                                id="districtCode"
                                                className="form-select form-control"
                                                autoComplete="off"
                                                value={auditFileNo}
                                                onChange={handleAuditFileNoChange}
                                                style={{ height: '40px' }}
                                            >
                                                <option value="">Select Audit File Number</option>
                                                {auditdata.map(item => (
                                                    <option key={item.id} value={item.IAR_NUMBER}>{item.IAR_NUMBER}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-5">
                                            <label className="form-label">
                                                SR OFFICE<span className="text-danger fs-6 fw-bold">*</span>
                                            </label>
                                            <input
                                                style={{ height: '40px' }}
                                                type="text"
                                                className="form-control"
                                                value={subRegisterDetails}
                                                readOnly
                                            />
                                        </div>
                                        <div className='col-md-2 mt-2 pt-4'>
                                            <Button type="submit" className="btn btn-primary">Fetch Details</Button>
                                        </div>
                                    </div>
                                </div>
                            </Form>


                            <Tabs
                                id="controlled-tab-example"
                                activeKey={key}
                                onSelect={(k) => setKey(k)}
                                className="mb-3"
                            >
                                <Tab eventKey="withRemarks" title="DR&SRO REMARKS">
                                    <div className="row text-dark pb-3">
                                        <div className="table-responsive">
                                            <Table bordered>
                                                <thead className="text-white text-nowrap" style={{ backgroundColor: '#274c77' }}>
                                                    <tr>
                                                        <th>Para no</th>
                                                        <th>SRO code</th>
                                                        <th>Audit File no</th>
                                                        <th>Remark item</th>
                                                        <th>Sub Remark item</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {withRemarks.map((item, index) => (
                                                        <tr key={index}>
                                                            <td>{item.REMARK_ID}</td>
                                                            <td>{item.SR_CODE}</td>
                                                            <td>{item.IAR_NUMBER}</td>
                                                            <td>{item.REMARK_ITEM}</td>
                                                            <td>{item.REMARK_SUB_ITEM ? item.REMARK_SUB_ITEM : '-'}</td>
                                                            <td>
                                                                <Button variant="primary" onClick={() => fetchAuditParaRemarks(item)}>
                                                                    Comments by DR&SRO
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </div>
                                    </div>
                                </Tab>
                                <Tab eventKey="withoutRemarks" title="COMMENTS">
                                    <div className="row text-dark pb-3">
                                        <div className="table-responsive">
                                            <Table bordered>
                                                <thead className="text-white text-nowrap" style={{ backgroundColor: '#274c77' }}>
                                                    <tr>
                                                        <th>Para no</th>
                                                        <th>SRO Code</th>
                                                        <th>Audit File no</th>
                                                        <th>DIG Comments</th>
                                                        <th>DIG Comments File</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {withoutRemarks.length === 0 ? (
                                                        <tr><td colSpan={6}>No data found.</td></tr>
                                                    ) : (
                                                        withoutRemarks.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{item.REMARK_ID}</td>
                                                                <td>{item.SR_CODE}</td>
                                                                <td>{item.IAR_NUMBER}</td>
                                                                {/* <td>{item.DIG_REMARKS}</td> */}
                                                                <td>   {item.DIG_REMARKS.match(/.{1,70}/g)?.map((chunk, i) => (
                                                                    <div key={i}>{chunk}</div>
                                                                ))}</td>
                                                                <td className="d-flex justify-content-center">
                                                                    <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewDIGfile(item)} />
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </Table>
                                        </div>
                                        {withRemarks.length === 0 && buttondisplay && (
                                            <div className="d-flex justify-content-end">
                                                <Button variant="success" onClick={handleFinalSubmitDIG}>Final Submit</Button>
                                            </div>
                                        )}
                                    </div>
                                </Tab>
                                <Tab eventKey="micCheck" title="MISC">
                                    <div className="row text-dark mt-4 pb-3">
                                        <div className="table-responsive">
                                            <Table bordered>
                                                <thead className="text-white text-nowrap" style={{ backgroundColor: '#274c77' }}>
                                                    <tr>
                                                        <th>SRO code</th>
                                                        <th>Audit Type</th>
                                                        <th>Document No</th>
                                                        <th>Receipt No</th>
                                                        <th>Receipt File</th>
                                                        <th>DIG Misc Remarks</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                {/* <tbody>
                                                    {cashdetailsdata.length === 0 ? (
                                                        <tr><td colSpan={6}>No data found</td></tr>
                                                    ) : (
                                                        cashdetailsdata.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{item.SR_CODE}</td>
                                                                <td>{item.AUDIT_TYPE}</td>
                                                                <td>{item.DOCT_NO}</td>
                                                                <td>{item.RECEIPT_NO}</td>
                                                                <td className="d-flex justify-content-center">
                                                                    <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewDIGCashfile(item)} />
                                                                </td>
                                                                <td>{withoutRemarks.map((item, index) => item.DIG_MIS_REMARK)}</td>
                                                                <td>
                                                                    {item.DIG_MIS_REMARK || withoutRemarks.some(remarkItem => remarkItem.DIG_MIS_REMARK) ? (
                                                                        <span className="text-success mt-5">COMMENTED</span>
                                                                    ) : (
                                                                        <Button
                                                                            // disabled={!!withoutRemarks.map((item, index) => item.DIG_MIS_REMARK)}
                                                                            onClick={() => fetchAuditCashRemarks(item)}
                                                                        >
                                                                            Add Comment
                                                                        </Button>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody> */}
                                                <tbody>
                                                    {cashdetailsdata.length === 0 ? (
                                                        <tr><td colSpan={6}>No data found</td></tr>
                                                    ) : (
                                                        cashdetailsdata.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{item.SR_CODE}</td>
                                                                <td>{item.AUDIT_TYPE}</td>
                                                                <td>{item.DOCT_NO}</td>
                                                                <td>{item.RECEIPT_NO}</td>
                                                                <td className="d-flex justify-content-center">
                                                                    <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewDIGCashfile(item)} />
                                                                </td>
                                                              
                                                                <td>
                                                                    {(item.DIG_MIS_REMARK || "No Remarks")
                                                                        .match(/.{1,100}/g)
                                                                        ?.map((chunk, i) => (
                                                                            <div key={i}>{chunk}</div>
                                                                        ))}
                                                                </td>
                                                                <td>
                                                                    {item.DIG_MIS_REMARK ? (
                                                                        <span className="text-success mt-5">COMMENTED</span>
                                                                    ) : (
                                                                        <Button onClick={() => fetchAuditCashRemarks(index)}>
                                                                            Add Comment
                                                                        </Button>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>

                                            </Table>
                                        </div>

                                    </div>

                                </Tab>
                            </Tabs>


                            <Modal
                                show={showPopup}
                                onHide={handleClosePopup}
                                size="lg"
                                aria-labelledby="contained-modal-title-vcenter"
                                centered

                            >
                                <Modal.Header closeButton>
                                    <Modal.Title id="contained-modal-title-vcenter">{popupTitle}</Modal.Title>
                                </Modal.Header>
                                <Modal.Body className="popup-content">


                                    {selectedAuditRow && (

                                        <div className="row text-dark mt-1 border border-1 rounded border-dark pb-3">
                                            <h6 className=" w-auto text-white text-center" style={{ backgroundColor: "#274c77", color: "white" }}>Detail Observation</h6>

                                            <Container>
                                                <Row className='bg-primary-subtle' style={{ backgroundColor: "#274c77", color: "white" }}>
                                                    <Col>Audit File No:{selectedAuditRow.IAR_NUMBER}</Col>
                                                </Row>
                                                <Row className='bg-body-secondary'>
                                                    <Col>Remark for: {selectedAuditRow.REMARK_ID} {!selectedAuditRow.REMARK_ID.includes('/ND') && <span>Doc no: {selectedAuditRow.DOCT_NO} Book no: {selectedAuditRow.BOOK_NO} Year: {selectedAuditRow.REG_YEAR}</span>}</Col>
                                                </Row>
                                                <Table bordered>
                                                    <thead>
                                                        <tr>
                                                            <th className='text-danger'>DR(MV & A) REMARKS :{selectedAuditRow.DR_REMARKS_2_BY}</th>
                                                            <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>FILE UPLOADED BY DR (MV & A)</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            {/* <td>DESCRIPTION: {selectedAuditRow.DR_REMARKS_1}</td> */}
                                                            <td>   {selectedAuditRow.DR_REMARKS_1.match(/.{1,70}/g)?.map((chunk, i) => (
                                                                <div key={i}>{chunk}</div>
                                                            ))}</td>
                                                            <td className='d-flex justify-content-center'><Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdf(selectedAuditRow)} /></td>
                                                        </tr>
                                                    </tbody>
                                                </Table>
                                                <Table bordered>
                                                    <thead>
                                                        <tr>
                                                            <th className='text-danger'>SUB REGISTRAR REMARKS:</th>
                                                            <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>FILE UPLOADED BY SUB REGISTRAR</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            {/* <td>DESCRIPTION: {selectedAuditRow.SR_REMARKS}</td> */}
                                                            <td>   {selectedAuditRow.SR_REMARKS.match(/.{1,70}/g)?.map((chunk, i) => (
                                                                <div key={i}>{chunk}</div>
                                                            ))}</td>

                                                            <td className='d-flex justify-content-center'><Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfsroside(selectedAuditRow)} /></td>
                                                        </tr>
                                                    </tbody>
                                                </Table>
                                                <Table bordered>
                                                    <thead>
                                                        <tr>
                                                            <th className='text-danger'>DR(MV & A) FURTHER REMARKS:</th>
                                                            <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>DR(MV & A) FURTHER REMARKS FILE</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            {/* <td>DESCRIPTION: {selectedAuditRow.DR_REMARKS_2}</td> */}
                                                            <td>   {selectedAuditRow.DR_REMARKS_2.match(/.{1,70}/g)?.map((chunk, i) => (
                                                                <div key={i}>{chunk}</div>
                                                            ))}</td>
                                                            <td className='d-flex justify-content-center'><Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfDR2(selectedAuditRow)} /></td>
                                                        </tr>
                                                    </tbody>
                                                </Table>



                                                <h6 className='w-100 text-center mt-3' style={{ backgroundColor: "#274c77", color: "white" }}>DIG COMMENTS</h6>
                                                <Row>
                                                    <Col lg={12} className='mt-3'>
                                                        <textarea
                                                            placeholder='Write comment here'
                                                            value={textArearemark}
                                                            onChange={handletextarea}
                                                            style={{ width: '100%' }}
                                                        ></textarea>
                                                    </Col>
                                                </Row>
                                                <Row className="mt-2">
                                                    <Col lg={6}>
                                                        File Description:
                                                        <input
                                                            type="text"
                                                            value={fileDescription}
                                                            onChange={handleFileDescriptionChange}
                                                            className="form-control mt-3"
                                                        />
                                                    </Col>
                                                    <Col lg={6} className="mb-4 ps-lg-4 mt-4">
                                                        <input
                                                            type="file"
                                                            className="form-control mt-3"
                                                            onChange={handleFileChange}
                                                            style={{ backgroundColor: "#274c77", color: "white" }}
                                                            accept=".pdf"
                                                        />
                                                    </Col>
                                                    <Col className="d-flex justify-content-center">
                                                        <Button
                                                            className="mt-3 mx-2 w-25 d-flex justify-content-center"
                                                            onClick={handleUpload}
                                                        >
                                                            Save
                                                        </Button>
                                                    </Col>
                                                </Row>



                                            </Container>

                                        </div>

                                    )}

                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="danger" onClick={handleClosePopup}>
                                        Close
                                    </Button>
                                </Modal.Footer>
                            </Modal>


                            <Modal
                                show={showPopup2}
                                onHide={handleClosePopup2}
                                size="lg"
                                aria-labelledby="contained-modal-title-vcenter"
                                centered

                            >
                                <Modal.Header closeButton>
                                    <Modal.Title id="contained-modal-title-vcenter">{popupTitle}</Modal.Title>
                                </Modal.Header>
                                <Modal.Body className="popup-content">

                                    <Row>
                                        <Col lg={12} className='mt-3'>
                                            <textarea
                                                placeholder='Write comment here'
                                                value={digcashdetails}
                                                onChange={handledigcashdetails}
                                                style={{ width: '100%' }}
                                            ></textarea>
                                        </Col>
                                    </Row>
                                    <Col className="d-flex justify-content-center">
                                        <Button
                                            className="mt-3 mx-2 w-25 d-flex justify-content-center"
                                            onClick={handleUpload2}
                                        >
                                            Save
                                        </Button>
                                    </Col>


                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="danger" onClick={handleClosePopup2}>
                                        Close
                                    </Button>
                                </Modal.Footer>
                            </Modal>
                        </div>
                    </div>
                </div>

            </div>
        </div>


    );

};

export default DigauditRemar;