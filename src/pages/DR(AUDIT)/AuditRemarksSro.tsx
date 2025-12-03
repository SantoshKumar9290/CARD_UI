// import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { CallingAxios, ShowAlert, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, getAuditDeatils, getAuditRemarkDeatls, updateAuditRemarks, updateFinalSubmit } from '../../axios';
import Image from "next/image";
import { ChangeEvent, useEffect, useState } from 'react';
import Head from "next/head";

const AuditRemarksSro = () => {
    const [srolist, setSrolist] = useState([]);
    const [auditdata, setAuditdata] = useState([]);
    const [subRegister, setSubRegister] = useState('');
    const [drcode, setDrcode] = useState([]);
    const [srocode, setSrocode] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [filteredAuditData, setFilteredAuditData] = useState([]);
    const [auditdetails, setAuditdetails] = useState([]);
    const [auditFileNo, setAuditFileNo] = useState('');
    const [fileDescription, setFileDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAuditRow, setSelectedAuditRow] = useState(null);
    const [Sroremark, setSroremark] = useState('');
    const [buttondisplay, setButtondispaly] = useState(true)
    const [showTabs, setShowTabs] = useState(false);
    const [key, setKey] = useState('withoutRemarks');
    const [srodetails, setsrodetails] = useState('');
    const [textArearemark, setTextArearemark] = useState('');
    const withRemarks = auditdetails.filter(item => item.SR_REMARKS);
    console.log(withRemarks, "withRemarks");

    const withoutRemarks = auditdetails.filter(item => item.DR_STATUS === "Y" && (!item.SR_REMARKS || item.SR_REMARKS === ""));
    const fetchAuditParaRemarks = (item) => {
        setSelectedAuditRow(item);
        setPopupTitle('Explanation By Sub Registrar');
        setShowPopup(true);
    };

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
                console.log(blobUrl, 'blob');
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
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

            // if (response.status && response.data && response.data.length > 0) {
            const pdfData = selectedAuditRow.AUDIT_FILE_2;

            if (pdfData) {

                const binaryData = atob(pdfData);

                const byteArray = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    byteArray[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const blobUrl = URL.createObjectURL(blob);
                console.log(blobUrl, 'blob');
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
                console.log(blobUrl, 'blob');
                window.open(blobUrl, '_blank')
            }
            else {
                console.error('No valid PDF data found in the response');
            }

        } catch (error) {
            console.error('Error fetching PDF data:', error);
        }
    };
    const viewPdfsroside = async (selectedAuditRow) => {
        try {

            console.log(selectedAuditRow, "sroauditfile")

            const pdfData = selectedAuditRow.SR_AUDIT_FILE;
            console.log(pdfData, 'prempdf');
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

    const [srName, srCode] = subRegister.split(/(\d+)/);
    console.log(srCode, "srocode")

    const handleClosePopup = () => {

        setShowPopup(false);

    };
    const handletextarea = (e) => {
        setTextArearemark(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!auditFileNo) {
            alert('Please select Audit File and Sub Registrar.');
            return;
        }

        const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo && item.SR_NAME === srName);
        setFilteredAuditData(filteredData);
        try {
            const posteddata = {
                SR_CODE: srocode,
                IAR_NUMBER: auditFileNo
            };

            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            if (response.status) {
                console.log('inside');

                setAuditdetails(response.data);
            } else {
                console.error('Error fetching data:', response.error);

            }
        } catch (error) {
            console.error('Error fetching data:', error);

        }
        setSubmitted(true);
    }
    useEffect(() => {
        const drcode = localStorage.getItem("loginDetails");
        setDrcode(JSON.parse(drcode));
        const data = JSON.parse(drcode)
        console.log(data.SR_CODE, "srodata")
        setsrodetails(data.EMPL_ID);
        setSrocode(data.SR_CODE)
        callgetsrlist(data.DR_CD);
        getAuditDetailsdata(data.DR_CD, data.SR_CODE);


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
    const getAuditDetailsdata = async (drCode, srcd) => {
        console.log(srcd, 'prem')
        try {
            const response = await CallingAxios(getAuditDeatils('', srcd, ''));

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
    const handlesroremarks = (e) => {
        setSroremark(e.target.value);
    }
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = (event: ProgressEvent<FileReader>) => {
                const base64String = event.target?.result as string;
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
        console.log("File Description:", fileDescription);
        console.log("Selected File:", selectedFile);
        const finaldata = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: selectedAuditRow.SR_CODE,
            BOOK_NO: selectedAuditRow.BOOK_NO,
            REG_YEAR: selectedAuditRow.REG_YEAR,
            DOCT_NO: selectedAuditRow.DOCT_NO,
            SR_REMARKS: textArearemark,
            DR_REMARKS_2_BY: '',
            SR_REMARKS_BY: srodetails,
            auditFile2: '',
            DR_REMARKS_2: '',
            DIG_REMARKS: '',
            DIG_FINAL_ORDER: '',
            SR_FILE_DESCRIPTION: '',
            DR_FILE_DESCRIPTION: '',
            sr_audit_file: selectedFile || '',
            PARA_NO: selectedAuditRow.REMARK_ID,
            DIG_REMARKS_BY: ''

        }
        console.log(finaldata, "datasroside")
        const response = await CallingAxios(updateAuditRemarks(finaldata));
        console.log(response);
        // ShowAlert(true, "Audit Remarks Updated", '')
        if (response) {
            ShowAlert(true, "Audit Remarks Updated", '')

            const posteddata1 = {
                IAR_NUMBER: auditFileNo,
                SR_CODE: selectedAuditRow.SR_CODE,
            };
            const response1 = await CallingAxios(getAuditRemarkDeatls(posteddata1));

            if (response1.status) {
                console.log('test');

                setAuditdetails(response1.data);
            } else {
                console.error('Error fetching data:', response1.error);

            }
            //     setAuditdetails(prevDetails => {
            //         return prevDetails.map(detail => {
            //             if (detail.REMARK_ID === selectedAuditRow.REMARK_ID) {
            //                 return { ...detail, SR_REMARKS: textArearemark, sr_audit_file: selectedFile };
            //             }
            //             return detail;
            //         });
            //     }
            // );


            setKey('withRemarks');
            setShowPopup(false);
        }


        setTextArearemark('');
        setFileDescription('');
        setSelectedFile(null);


    };
    const handleFinalSubmitSro = () => {
        const finaldata = {
            IAR_NUMBER: auditFileNo,
            SR_CODE: auditdetails[0].SR_CODE,
            SR_STATUS: 'Y',
        }
        console.log(finaldata, "log4")
        const response = CallingAxios(updateFinalSubmit(finaldata));
        ShowAlert(true, "Submitted Successfully", '')
        setShowPopup(false)
        ShowAlert(true, "Comments Added Successfully", '')
        setButtondispaly(false)
    };

    withoutRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });

    withRemarks.sort((a, b) => {

        return a.REMARK_ID.localeCompare(b.REMARK_ID);

    });
    const [isExpanded, setIsExpanded] = useState(false);

    const handleToggle = () => {
        setIsExpanded(!isExpanded);
    };


    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title></title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Remarks</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">


                            <Form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-5">
                                        <label className="form-label">
                                            Audit File<span className="text-danger fs-6 fw-bold">*</span>

                                        </label>
                                        <select
                                            name="districtCode"
                                            id="districtCode"
                                            className="form-select"
                                            autoComplete="off"
                                            value={auditFileNo}
                                            onChange={(e) => setAuditFileNo(e.target.value)}
                                        >
                                            <option value="">Select Audit file Number</option>
                                            {auditdata.map((item) => (
                                                <option key={item.id} value={item.IAR_NUMBER}>{item.IAR_NUMBER}</option>
                                            ))}
                                        </select>

                                    </div>

                                    <div className='col-md-2 mt-3 pt-4'>
                                        <Button type="submit" className="btn btn-primary">Fetch Details</Button>
                                    </div>


                                </div>
                            </Form>



                            {

                                submitted && (
                                    <div className="row text-dark mt-2 pb-3">

                                        <Tabs
                                            id="controlled-tab-example"
                                            activeKey={key}
                                            onSelect={(k) => setKey(k)}
                                            className="mb-3"
                                        >

                                            <Tab eventKey="withoutRemarks" title="AUDIT REMARKS">
                                                <div className="row text-dark  pb-3">
                                                    <div className="table-responsive">
                                                        <Table bordered>
                                                            {/* <thead style={{ backgroundColor: "#274c77", color: "white", }}> */}
                                                            <thead className=" text-white text-nowrap " style={{ backgroundColor: '#274c77' }}>

                                                                <tr>
                                                                    <th>Para no</th>
                                                                    <th>SRO Code</th>
                                                                    <th>Audit file no</th>
                                                                    <th>DR(MV & A)  Remarks</th>
                                                                    <th>DR(MV & A)Remarks file</th>
                                                                    <th>Action</th>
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
                                                                            <td>   {item.DR_REMARKS_1.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                                <div key={i}>{chunk}</div>
                                                                            ))}</td>
                                                                            {/* <td>{item.DR_REMARKS_1}</td> */}
                                                                            <td className='d-flex justify-content-center'><Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdf(item)} /></td>
                                                                            <td>
                                                                                <Button variant="primary" onClick={() => fetchAuditParaRemarks(item)}>
                                                                                    Add Comment
                                                                                </Button>
                                                                            </td>
                                                                        </tr>
                                                                    ))
                                                                )}
                                                            </tbody>
                                                        </Table>
                                                    </div>
                                                </div>
                                            </Tab>


                                            <Tab eventKey="withRemarks" title="SRO COMMENTS">
                                                <div className="row text-dark pb-3">
                                                    <div className="table-responsive">
                                                        <Table bordered>
                                                            <thead className="text-white text-nowrap" style={{ backgroundColor: '#274c77' }}>
                                                                <tr>
                                                                    <th>Para no</th>
                                                                    <th>SRO Code</th>
                                                                    <th>Audit File no</th>
                                                                    <th>DR(MV & A) Remarks</th>
                                                                    <th>DR(MV & A) Remarks file</th>
                                                                    <th>SRO Remarks</th>
                                                                    <th>SRO Remarks file</th>
                                                                    {withRemarks.some(item => item.DR_REMARKS_2) && <th>DR(MV & A) Further Remarks</th>}
                                                                    {withRemarks.some(item => item.AUDIT_FILE_2) && <th>DR(MV & A) Further Remarks file</th>}
                                                                    {withRemarks.some(item => item.DIG_REMARKS) && <th>DIG Remarks</th>}
                                                                    {withRemarks.some(item => item.DIG_REMARKS) && <th>DIG Remarks file</th>}
                                                                    {withRemarks.some(item => item.DIG_REMARKS) && <th>DIG MIS Remarks</th>}
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {withRemarks.length === 0 ? (
                                                                    <tr><td colSpan={13}>No data found.</td></tr>
                                                                ) : (
                                                                    withRemarks.map((item, index) => (
                                                                        <tr key={index}>
                                                                            <td>{item.REMARK_ID}</td>
                                                                            <td>{item.SR_CODE}</td>
                                                                            <td>{item.IAR_NUMBER}</td>
                                                                            {/* <td>
                                                                                {item.DR_REMARKS_1.length > 100 ? (
                                                                                    <>
                                                                                        <span>{item.DR_REMARKS_1.substring(0, 70)}</span>
                                                                                        <br />
                                                                                        <span>{item.DR_REMARKS_1.substring(70, 140)}</span>
                                                                                        <br />
                                                                                        <span>{item.DR_REMARKS_1.substring(140, 210)}</span>
                                                                                        <br />
                                                                                        <span>{item.DR_REMARKS_1.substring(210, 280)}</span>
                                                                                    </>
                                                                                ) : (
                                                                                    <span>{item.DR_REMARKS_1}</span>
                                                                                )}
                                                                            </td> */}
                                                                            <td>
                                                                                {item.DR_REMARKS_1.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                                    <div key={i}>{chunk}</div>
                                                                                ))}</td>
                                                                            {/* <td>{item.DR_REMARKS_1}</td> */}
                                                                            <td className="d-flex justify-content-center">
                                                                                {item.AUDIT_FILE ? (
                                                                                    <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdf(item)} />
                                                                                ) : (
                                                                                    "-"
                                                                                )}


                                                                            </td>
                                                                            {/* <td>{item.SR_REMARKS}</td> */}
                                                                            <td>
                                                                                {item.SR_REMARKS.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                                    <div key={i}>{chunk}</div>
                                                                                ))}</td>
                                                                            <td className="d-flex justify-content-center">
                                                                                {
                                                                                    item.SR_AUDIT_FILE ? (
                                                                                        <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfsroside(item)} />


                                                                                    ) : (
                                                                                        "-"
                                                                                    )
                                                                                }
                                                                            </td>
                                                                            {item.DR_REMARKS_2 && (
                                                                                <>
                                                                                    <td>   {item.DR_REMARKS_2.match(/.{1,100}/g)?.map((chunk, i) => (
                                                                                        <div key={i}>{chunk}</div>
                                                                                    ))}</td>
                                                                                    <td className="d-flex justify-content-center">
                                                                                        <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPdfDR2(item)} />
                                                                                    </td>
                                                                                </>
                                                                            )}
                                                                            {item.DIG_REMARKS && (
                                                                                <>
                                                                                    <td>{item.DIG_REMARKS}</td>
                                                                                    <td className="d-flex justify-content-center">
                                                                                        <Image width={23} height={25} src="/card/images/Viewdetails.svg" alt="img" onClick={() => viewPDFDIG(item)} />
                                                                                    </td>
                                                                                </>
                                                                            )}
                                                                            {item.DIG_MIS_REMARK && (
                                                                                <>
                                                                                    <td>{item.DIG_MIS_REMARK}</td>
                                                                                </>
                                                                            )}
                                                                        </tr>
                                                                    ))
                                                                )}
                                                            </tbody>
                                                        </Table>
                                                    </div>

                                                    {withoutRemarks.length === 0 && buttondisplay && (
                                                        <div className="d-flex justify-content-end">
                                                            <Button type="submit" className="btn btn-primary w-15" onClick={handleFinalSubmitSro}>Final Submit</Button>
                                                        </div>
                                                    )}
                                                </div>
                                            </Tab>

                                        </Tabs>

                                    </div>
                                )
                            }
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
                                            <h6 className=" w-auto text-white text-center" style={{ backgroundColor: "#274c77", color: "white" }}>Detail Observation</h6>

                                            <Container>
                                                <Row className='bg-primary-subtle' style={{ backgroundColor: "#274c77", color: "white" }}>
                                                    <Col>Audit File No: {selectedAuditRow.IAR_NUMBER}</Col>
                                                </Row>
                                                <Row className='bg-body-secondary'>
                                                    <Col>
                                                        Remark for: {selectedAuditRow.REMARK_ID}
                                                        {!selectedAuditRow.REMARK_ID.includes('/ND') && (
                                                            <span>
                                                                Doc no: {selectedAuditRow.DOCT_NO} Book no: {selectedAuditRow.BOOK_NO} Year: {selectedAuditRow.REG_YEAR}
                                                            </span>
                                                        )}
                                                    </Col>
                                                </Row>
                                                <Table bordered className='me-4'>
                                                    <thead>
                                                        <tr>
                                                            <th className='text-danger'>DR(MV & A) Remarks:</th>
                                                            <th className='text-danger' style={{ wordWrap: 'break-word', whiteSpace: 'normal' }}>File upload by District Registrar (MV & A)</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            {/* <td>Description: {selectedAuditRow.DR_REMARKS_1}</td> */}
                                                            <td>   {selectedAuditRow.DR_REMARKS_1.match(/.{1,70}/g)?.map((chunk, i) => (
                                                                <div key={i}>{chunk}</div>
                                                            ))}</td>
                                                            <td className='d-flex justify-content-center'>
                                                                <Image
                                                                    width={23}
                                                                    height={25}
                                                                    src="/card/images/Viewdetails.svg"
                                                                    alt="img"
                                                                    onClick={() => viewPdf(selectedAuditRow)}
                                                                />
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </Table>

                                                <h6 className='w-100 text-center mt-3 p-1 ' style={{ backgroundColor: "#274c77", color: "white" }}>
                                                    SRO Explanation
                                                </h6>
                                                <Row>
                                                    <Col lg={12} className='mt-1 '>
                                                        <textarea
                                                            placeholder='Write comment here'
                                                            value={textArearemark}
                                                            onChange={handletextarea}
                                                            style={{ width: '100%' }}
                                                        ></textarea>
                                                    </Col>
                                                </Row>
                                                <Row className="mt-1">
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
                        </div>
                    </div>
                </div >

            </div >
        </div>



    );

};

export default AuditRemarksSro;