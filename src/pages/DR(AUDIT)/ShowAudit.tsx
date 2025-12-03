
// import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Container, Row, Col, Tab, Tabs, Card } from 'react-bootstrap';
import { CallingAxios, ShowAlert, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, getAuditDeatils, getAuditRemarkDeatls, updateAuditRemarks1, updateAuditplanstatus, updateFinalSubmit } from '../../axios';
import Head from "next/head";
import Image from "next/image";
import { ChangeEvent, useEffect, useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print'
import Item from 'antd/es/list/Item';


const ShowAudit = () => {
    const [srolist, setSrolist] = useState([]);
    const [auditdata, setAuditdata] = useState([]);
    const [subRegister, setSubRegister] = useState('');
    const [drcode, setDrcode] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [filteredAuditData, setFilteredAuditData] = useState([]);
    const [auditdetails, setAuditdetails] = useState([]);
    const [auditFileNo, setAuditFileNo] = useState('');
    const [fileDescription, setFileDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAuditRow, setSelectedAuditRow] = useState(null);
    const [textArearemark, setTextArearemark] = useState('');
    const [remarksAdded, setRemarksAdded] = useState(false);
    const [subRegisterDetails, setSubRegisterDetails] = useState('');
    const [selectedSrocode, setSelectedSrocode] = useState('');
    const [isFinalSubmitClicked, setIsFinalSubmitClicked] = useState(false);
    const PDF = useRef();
    const [allCommentsAdded, setAllCommentsAdded] = useState(false);
    const [key, setKey] = useState('withoutRemarks');
    const withRemarks = auditdetails.filter(item => item.SR_STATUS === "Y");
    const withoutRemarks = auditdetails.filter(item => item.DR_STATUS === "P" && (!item.SR_REMARKS || item.SR_REMARKS === ""));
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
    const generatePDE = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "MIS Report",
        // onAfterPrint: () => alert("data saved in pdf")
    })
    const viewPdfDR2 = async (selectedAuditRow) => {
        try {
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

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewPDFDIG = async (selectedAuditRow) => {
        try {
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

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    useEffect(() => {
        setSubRegisterDetails('');
        if (auditFileNo) {
            const selectedAuditItem = auditdata.find(item => item.IAR_NUMBER === auditFileNo);
            setSubRegisterDetails(selectedAuditItem.SR_NAME)
            setSelectedSrocode(selectedAuditItem.SR_CODE)
            if (selectedAuditItem && selectedAuditItem.SR_CD) {
                const relatedSRO = srolist.find(sro => sro.SR_CD === selectedAuditItem.SR_CD);
                if (relatedSRO) {
                    setSubRegisterDetails(`${relatedSRO.SR_NAME} (${relatedSRO.SR_CD})`);
                }
            }
        }
        const allAdded = withRemarks.every(item => item.DR_REMARKS_2);
        setAllCommentsAdded(allAdded);
    }, [auditFileNo, auditdata, srolist]);

    const [remarksData, setRemarksData] = useState(withRemarks);
    const fetchAuditParaRemarks = (item: any, index) => {
        setSelectedAuditRow(item);
        setPopupTitle('EXPLANATION FROM DR FURTHER REMARKS');
        setAuditFileNo(item.IAR_NUMBER);
        setSubRegister(item.SR_NAME);
        setShowPopup(true);
        setRemarksAdded(true);

        // const updatedData = [...remarksData];
        // updatedData[index].DR_REMARKS_2 = "New Remark";  // Replace this with actual updated data
        // setRemarksData(updatedData);
    };
    const [srName, srCode] = subRegister ? subRegister.split(/(\d+)/) : ["", ""];
    const handleClosePopup = () => {
        setShowPopup(false);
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

            if (response.status) {
                setAuditdetails(response.data);
            } else {
                console.error('Error fetching data:', response.error);

            }
        } catch (error) {
            console.error('Error fetching data:', error);

        }
        setSubmitted(true);
    }
    const viewPdfsroside = async (selectedAuditRow) => {
        try {
            //     const posteddata = {
            //         SR_CODE: selectedAuditRow.SR_CODE,
            //         IAR_NUMBER: selectedAuditRow.IAR_NUMBER
            //     };

            //     const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            //     if (response.status && response.data && response.data.length > 0) {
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
        callgetsrlist(data.DR_CD);
        getAuditDetailsdata(data.DR_CD);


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
    const getAuditDetailsdata = async (drCode: any) => {
        try {
            const response = await CallingAxios(getAuditDeatils(drCode, '', ''));

            if (response.status) {
                setAuditdata(response.data);
            }

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const handleFileDescriptionChange = (e) => {
        setFileDescription(e.target.value);

    };
    const handletextarea = (e) => {
        setTextArearemark(e.target.value);
    }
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
    const handleUpload = async (item) => {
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

            DR_REMARKS_2_BY: '',
            auditFile2: selectedFile,
            DR_REMARKS_2: textArearemark,
            DR_FILE_DESCRIPTION_2: fileDescription,
            PARA_NO: selectedAuditRow.REMARK_ID
        }

        const response = await CallingAxios(updateAuditRemarks1(finaldata));
        console.log(response)

        if (response.status) {
            ShowAlert(true, "Audit Remarks Updated", '')

            const posteddata1 = {
                IAR_NUMBER: auditFileNo,
                SR_CODE: selectedSrocode,
            };
            const response1 = await CallingAxios(getAuditRemarkDeatls(posteddata1));

            if (response1.status) {
                console.log('test');

                setAuditdetails(response1.data);
            } else {
                console.error('Error fetching data:', response1.error);

            }


            // setAuditdetails(prevDetails => {
            //     return prevDetails.map(detail => {
            //         if (detail.REMARK_ID === selectedAuditRow.REMARK_ID) {
            //             return { ...detail, DR_REMARKS_2: textArearemark, auditFile2: selectedFile };
            //         }
            //         return detail;
            //     });
            // });

            setKey('withRemarks');
            setShowPopup(false);
        }

        try {

            let posteddata = [];
            const updatedResponse = await CallingAxios(getAuditRemarkDeatls(posteddata));

            if (updatedResponse.status && updatedResponse.data && updatedResponse.data.length > 0) {

                setAuditdetails(updatedResponse.data);
            } else {
                console.error('No valid data found in the response after adding comments');
            }
        } catch (error) {
            console.error('Error fetching updated audit details after adding comments:', error);
        }
        setShowPopup(false)

        setTextArearemark('');
        setFileDescription('');
        setSelectedFile(null);
    };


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

    const handleAuditFileNoChange = (e) => {
        const selectedAuditFileNo = e.target.value;
        setAuditFileNo(selectedAuditFileNo);
        const filteredData = auditdata.filter(item => item.IAR_NUMBER === selectedAuditFileNo);
        setFilteredAuditData(filteredData);
        fetchAuditRemarks(selectedAuditFileNo);
    };
    useEffect(() => {
        const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo);
        setFilteredAuditData(filteredData);
        fetchAuditRemarks(auditFileNo);
        setSubmitted(true);
        setRemarksAdded(true);
    }, [subRegisterDetails]);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleSave = () => {

        handleShow();

    };

    const handleFinalSubmit = async (item) => {
        // let [result, result1] = await Promise.all([
        //     CallingAxios(sendStampDistributionwithSerialno(data)),
        //     CallingAxios(UseupdateIndentStatus(data1))

        // ]);
        const finaldata = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: selectedSrocode,
            DR_STATUS: 'Y',
        }
        const data = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: selectedSrocode

        }

        let [result] = await Promise.all([
            CallingAxios(updateFinalSubmit(finaldata)),
            CallingAxios(updateAuditplanstatus(data))
        ])
        const response = CallingAxios(updateFinalSubmit(finaldata));
        ShowAlert(true, "Submitted Successfully", '');
        setShowPopup(false);
        handleClose();
    };

    useEffect(() => {
        // Check localStorage on component mount
        const finalSubmitStatus = localStorage.getItem('isFinalSubmitClicked');
        if (finalSubmitStatus === 'true') {
            setIsFinalSubmitClicked(true);
        }
    }, []);

    const handleFinalSubmitStatus = () => {
        const finaldata = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: selectedSrocode,
            DIG_STATUS: 'Y',
        }



        const response = CallingAxios(updateFinalSubmit(finaldata));

        ShowAlert(true, "Submitted Successfully", '')
        setShowPopup(false)
        setIsFinalSubmitClicked(true);
        localStorage.setItem('isFinalSubmitClicked', 'true');

    }

    withoutRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });

    withRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });


    return (
        <div>
            <div className="pageMainWrap innerpage" >
                <Head>
                    <title>SHOW AUDIT REMARKS</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper  mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>SHOW AUDIT REMARKS</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Form onSubmit={handleSubmit}>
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
                                            SRO<span className="text-danger fs-7 ">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={subRegisterDetails}
                                            readOnly
                                            style={{ height: '40px' }}
                                        />
                                    </div>
                                </div>
                            </Form>
                        </div>

                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Tabs
                                id="controlled-tab-example"
                                activeKey={key}
                                onSelect={(k) => setKey(k)}
                                className="mb-3"
                            >
                                <Tab eventKey="withoutRemarks" title="AUDIT REMARKS">
                                    <div ref={PDF}>
                                        <div className="row text-dark  pb-3">
                                            <div className="table-responsive">
                                                <Table bordered className="table table-bordered">
                                                    {/* <thead style={{ backgroundColor: "#274c77", color: "white" }}> */}
                                                    <thead className=" text-white text-nowrap border-bottom" style={{ backgroundColor: "#274c77", color: "white" }}>

                                                        <tr>
                                                            <th>S.no</th>
                                                            <th>Para no</th>
                                                            <th>SRO Code</th>
                                                            <th>Audit File no</th>
                                                            <th>DR (MV & A) Remarks</th>
                                                            <th>DR (MV & A) Remarks File</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {withoutRemarks.length === 0 ? (
                                                            <tr className='text-center'><td colSpan={6}>No data found.</td></tr>
                                                        ) : (
                                                            withoutRemarks.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td>{index + 1}</td>
                                                                    <td>{item.REMARK_ID}</td>
                                                                    <td>{item.SR_CODE}</td>
                                                                    <td>{item.IAR_NUMBER}</td>
                                                                    {/* <td>{item.DR_REMARKS_1}</td> */}
                                                                    <td>   {item.DR_REMARKS_1.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                        <div key={i}>{chunk}</div>
                                                                    ))}</td>

                                                                    <td className='d-flex justify-content-center'>
                                                                        {item.AUDIT_FILE ? (
                                                                            <Image
                                                                                width={20}
                                                                                height={23}
                                                                                src="/card/images/Viewdetails.svg"
                                                                                alt="img"
                                                                                onClick={() => viewPdf(item)}
                                                                            />) : ("-")}
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        )}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        </div>
                                    </div>
                                    {withoutRemarks.length > 0 && (
                                        <div className="d-flex justify-content-end mt-3">
                                            {/* <Button onClick={generatePDE} className="printBtn">Print PDF</Button> */}
                                            <Button type="submit" className="btn btn-primary w-15" onClick={handleSave}>Final Submit</Button>
                                        </div>
                                    )}
                                </Tab>
                                <Tab eventKey="withRemarks" title="SRO COMMENTS">
                                    <div className="row text-dark border-dark pb-3">
                                        <div className="table-responsive">
                                            <Table bordered className="table table-bordered">
                                                <thead className="text-white text-nowrap" style={{ backgroundColor: '#274c77' }}>
                                                    <tr>
                                                        <th>Para No</th>
                                                        <th>SRO Code</th>
                                                        <th>Audit File No</th>
                                                        <th>DR (MV & A) Remarks</th>
                                                        <th>DR (MV & A) Remarks File</th>
                                                        <th>SRO Explanation</th>
                                                        <th>SRO Explanation File</th>
                                                        <th>DR Remarks 2</th>
                                                        <th>DR Remarks 2 File</th>
                                                        {withRemarks.some(item => item.DIG_REMARKS) && <th>DIG Remarks</th>}
                                                        {withRemarks.some(item => item.DIG_REMARKS) && <th>DIG Remarks File</th>}
                                                        <th>DIG MIS Remarks</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {withRemarks.length === 0 ? (
                                                        <tr><td colSpan={13}>No data found.</td></tr>
                                                    ) : (
                                                        withRemarks.map((item, index) => (
                                                            <tr key={index}>
                                                                <td style={{ fontSize: '0.875rem' }}>{item.REMARK_ID}</td>
                                                                <td style={{ fontSize: '0.875rem' }}>{item.SR_CODE}</td>
                                                                <td style={{ fontSize: '0.875rem' }}>{item.IAR_NUMBER}</td>
                                                                <td style={{ fontSize: '0.875rem' }}>{item.DR_REMARKS_1.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                    <div key={i}>{chunk}</div>
                                                                ))}</td>
                                                                <td style={{ fontSize: '0.875rem' }} className="d-flex justify-content-center">
                                                                    {item.AUDIT_FILE ? (
                                                                        <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdf(item)} />
                                                                    ) : ("-")}
                                                                </td>
                                                                <td style={{ fontSize: '0.875rem' }}>{item.SR_REMARKS.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                    <div key={i}>{chunk}</div>
                                                                ))}</td>
                                                                <td style={{ fontSize: '0.875rem' }} className="d-flex justify-content-center">
                                                                    {item.SR_AUDIT_FILE ? (
                                                                        <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfsroside(item)} />
                                                                    ) : ("-")}
                                                                </td>
                                                                <td style={{ fontSize: '0.875rem' }}>{(item.DR_REMARKS_2 || '').match(/.{1,100}/g)?.map((chunk, i) => (
                                                                    <div key={i}>{chunk}</div>
                                                                ))
                                                                }</td>
                                                                {/* <td style={{ fontSize: '0.875rem' }}>{item.DR_REMARKS_2.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                    <div key={i}>{chunk}</div>
                                                                ))}</td> */}
                                                                <td style={{ fontSize: '0.875rem' }} className="d-flex justify-content-center">
                                                                    {item.DR_REMARKS_2 && (
                                                                        item.AUDIT_FILE_2 ? (
                                                                            <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfDR2(item)} />
                                                                        ) : (
                                                                            "-"
                                                                        )
                                                                    )}

                                                                </td>
                                                                {item.DIG_REMARKS && <td style={{ fontSize: '0.875rem' }}>{item.DIG_REMARKS}</td>}
                                                                {item.DIG_REMARKS && (
                                                                    <td style={{ fontSize: '0.875rem' }} className="d-flex justify-content-center">
                                                                        <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPDFDIG(item)} />
                                                                    </td>
                                                                )}
                                                                <td style={{ fontSize: '0.875rem' }}>{item.DIG_MIS_REMARK || ''}</td>
                                                                <td style={{ fontSize: '0.875rem' }}>
                                                                    {item.DR_REMARKS_2 ? (
                                                                        <span className="text-success mt-5">COMMENTED</span>
                                                                    ) : (
                                                                        <Button variant="primary" disabled={item.DR_REMARKS_2} onClick={() => fetchAuditParaRemarks(item, index)}>Add Further Remarks</Button>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </Table>
                                        </div>
                                    </div>
                                    {remarksAdded && withoutRemarks.length === 0 && withRemarks.every(item => item.DR_REMARKS_2) && (
                                        <div className="d-flex justify-content-end mb-2">
                                            <Button
                                                type="submit"
                                                className="btn btn-primary w-15"
                                                onClick={handleFinalSubmitStatus}
                                                disabled={isFinalSubmitClicked}
                                            >
                                                Final Submit
                                            </Button>
                                        </div>
                                    )}

                                </Tab>



                            </Tabs>
                        </div>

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
                                    <div className="row text-dark border border-1 rounded border-dark pb-3">
                                        <h6 className="w-auto text-white text-center" style={{ backgroundColor: "#274c77", color: "white" }}>Detail Observation</h6>
                                        <Container>
                                            <Row className='bg-primary-subtle'>
                                                <Col>Audit File No: {selectedAuditRow.IAR_NUMBER}</Col>
                                            </Row>
                                            <Row className='bg-body-secondary'>
                                                <Col>Remark for: {selectedAuditRow.REMARK_ID} {!selectedAuditRow.REMARK_ID.includes('/ND') && <span>Doc no: {selectedAuditRow.DOCT_NO} Book no: {selectedAuditRow.BOOK_NO} Year: {selectedAuditRow.REG_YEAR}</span>}</Col>
                                            </Row>
                                            <Table bordered>
                                                <thead>
                                                    <tr>
                                                        <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>DR (MV&A) REMARKS :{selectedAuditRow.DR_REMARKS_2_BY}</th>
                                                        <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>FILE UPLOADED BY DR (MV & A)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        {/* <td>Description: {selectedAuditRow.DR_REMARKS_1}</td> */}
                                                        <td>   {selectedAuditRow.DR_REMARKS_1.match(/.{1,70}/g)?.map((chunk, i) => (
                                                            <div key={i}>{chunk}</div>
                                                        ))}</td>

                                                        <td className='d-flex justify-content-center'>
                                                            {selectedAuditRow.AUDIT_FILE ? (
                                                                <Image
                                                                    width={20}
                                                                    height={23}
                                                                    src="/card/images/Viewdetails.svg"
                                                                    alt="img"
                                                                    onClick={() => viewPdf(selectedAuditRow)}
                                                                />

                                                            ) : ("-")}

                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </Table>
                                            <Table bordered>
                                                <thead>
                                                    <tr>
                                                        <th className='text-danger'>SUB REGISTRAR REMARKS :</th>
                                                        <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>FILE UPLOADED BY SUB REGISTRAR</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        {/* <td>Description: {selectedAuditRow.SR_REMARKS}</td> */}
                                                        <td>   {selectedAuditRow.SR_REMARKS.match(/.{1,70}/g)?.map((chunk, i) => (
                                                            <div key={i}>{chunk}</div>
                                                        ))}</td>
                                                        <td className='d-flex justify-content-center'>
                                                            {selectedAuditRow.SR_AUDIT_FILE ? (
                                                                <Image
                                                                    width={20}
                                                                    height={23}
                                                                    src="/card/images/Viewdetails.svg"
                                                                    alt="img"
                                                                    onClick={() => viewPdfsroside(selectedAuditRow)}
                                                                />

                                                            ) : ("-")}

                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </Table>
                                            <h6 className='w-100 text-center mt-3 p-1' style={{ backgroundColor: "#274c77", color: "white" }}>DR(MV & A) FURTHER COMMENTS</h6>
                                            <Row>
                                                <Col lg={12} className=''>
                                                    <textarea
                                                        placeholder='Write comment here'
                                                        value={textArearemark}
                                                        onChange={handletextarea}
                                                        style={{ width: '100%' }}
                                                    ></textarea>
                                                </Col>
                                            </Row>
                                            <Row className="">
                                                <Col lg={6}>
                                                    File Description:
                                                    <input
                                                        type="text"
                                                        value={fileDescription}
                                                        onChange={handleFileDescriptionChange}
                                                        className="form-control mt-2"
                                                    />
                                                </Col>
                                                <Col lg={6} className="mb-4 ps-lg-4 mt-3">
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
                                                        className="mx-2 w-25 d-flex justify-content-center"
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
                        <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                            <Modal.Header closeButton>
                                <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                            </Modal.Header>
                            <Modal.Body className="justify-content-center text-center">Are you sure, want to submit the Remarks
                            </Modal.Body>
                            <Modal.Footer className="justify-content-center ">
                                <Button onClick={handleFinalSubmit} type={"submit"}>Yes</Button>
                                <Button onClick={handleClose} type={"submit"}>No</Button>
                            </Modal.Footer>
                        </Modal>
                    </div>
                </div>
            </div>
        </div>


    );

};

export default ShowAudit;