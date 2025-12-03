import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { CallingAxios, ShowAlert, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, getAuditDeatils, getAuditRemarkDeatls, updateAuditRemarks, getAuditFinalsubmitPdf } from '../../axios';
import Image from "next/image";
import Head from "next/head";


const Report = () => {

    const [srolist, setSrolist] = useState([]);
    const [auditdata, setAuditdata] = useState([]);
    const [subRegister, setSubRegister] = useState('');
    const [drcode, setDrcode] = useState([]);
    const [srocode, setSrocode] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [popupContent, setPopupContent] = useState();
    const [filteredAuditData, setFilteredAuditData] = useState([]);
    const [auditdetails, setAuditdetails] = useState([]);
    const [auditFileNo, setAuditFileNo] = useState('');
    const [fileDescription, setFileDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAuditRow, setSelectedAuditRow] = useState(null);
    const [Sroremark, setSroremark] = useState('');
    const [showTabs, setShowTabs] = useState(false);
    const [key, setKey] = useState('withoutRemarks');
    const [srodetails, setsrodetails] = useState('');
    const [textArearemark, setTextArearemark] = useState('');

    const withRemarks = auditdetails.filter(item => item.SR_REMARKS);

    const withoutRemarks = auditdetails.filter(item => item.SR_REMARKS);





    const viewPdf = async (selectedAuditRow) => {
        console.log(selectedAuditRow.IAR_NUMBER, 'prrem');
        try {
            const posteddata = {
                IAR_NUMBER: selectedAuditRow.IAR_NUMBER
            };

            const response = await CallingAxios(getAuditFinalsubmitPdf(posteddata));
            console.log(response, "udajduadkadakjda")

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
    };
    const viewPdfsroside = async (selectedAuditRow) => {
        try {
            const posteddata = {
                SR_CODE: selectedAuditRow.SR_CODE,
                IAR_NUMBER: selectedAuditRow.IAR_NUMBER
            };

            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));

            if (response.status && response.data && response.data.length > 0) {
                const pdfData = response.data[0].SR_AUDIT_FILE;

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


        const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo);

        setFilteredAuditData(filteredData);
        handlefinalupdate(filteredData)

    }

    const handlefinalupdate = async (filteredData) => {
        try {
            const posteddata = {
                SR_CODE: filteredData[0].SR_CODE,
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
    const handlesroremarks = (e) => {
        setSroremark(e.target.value);
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = event.target.result;
                const base64WithoutType = base64String.split(',')[1];
                setSelectedFile(base64WithoutType);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleUpload = async (item) => {
        if (!fileDescription) {
            alert('Please enter file description.');
            return;
        }
        if (!selectedFile) {
            alert('Please select a file.');
            return;
        }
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
            sr_audit_file: selectedFile,
            PARA_NO: selectedAuditRow.REMARK_ID,
            DR_FILE_DESCRIPTION: '',
            DIG_REMARKS_BY: ''

        }
        console.log(finaldata, "datasroside")
        const response = CallingAxios(updateAuditRemarks(finaldata));
        console.log(response);
        ShowAlert(true, "update audit remarks")
        setKey('withRemarks');
        setShowPopup(false)


    };


    // Group auditdetails by auditFileNo
    const groupedAuditDetails = auditdetails.reduce((acc, current) => {
        if (!acc[current.IAR_NUMBER]) {
            acc[current.IAR_NUMBER] = [];
        }
        acc[current.IAR_NUMBER].push(current);
        return acc;
    }, {});
    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>Audit Reports</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>REPORTS</h4>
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
                                    {/* <div className="col-md-5">
                                <label className="form-label">
                                    Sub Registrar<span className="text-danger fs-6 fw-bold">*</span>
                                </label>
 
                                <select
                                    name="sroCode"
                                    id="sroCode"
 
                                    className="form-select"
                                    value={subRegister}
                                    onChange={(e) => setSubRegister(e.target.value)}
                                    autoComplete="off"
 
                                >
                                    <option value="">Select SRO</option>
                                    {srolist.map((item) => (
                                        <option key={item.id} value={`${item.SR_NAME + item.SR_CD}`}>{item.SR_NAME + item.SR_CD
                                        }</option>
                                    ))}
                                </select>
                            </div> */}
                                    <div className='col-md-2 mt-3 pt-4'>
                                        <Button type="submit" className="btn btn-primary">Fetch Details</Button>
                                    </div>


                                </div>
                            </Form>


                            {submitted && (
                                <div className="row text-dark mt-4 pb-3">

                                    <Tabs
                                        id="controlled-tab-example"
                                        activeKey={key}
                                        onSelect={(k) => setKey(k)}
                                        className="mb-3"
                                    >
                                        <Tab eventKey="withoutRemarks" title="AUDIT REPORTS">
                                            <div className="table-responsive">
                                                <Table bordered>
                                                    <thead style={{ backgroundColor: "#274c77", color: "white" }}>
                                                        <tr>
                                                            <th>PARA NUMBERS</th>
                                                            <th>SRO</th>
                                                            <th>AUDIT FILE NO</th>
                                                            <th>REPORTS</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {Object.keys(groupedAuditDetails).length === 0 ? (
                                                            <tr><td colSpan="4">NO DATA FOUND</td></tr>
                                                        ) : (
                                                            Object.keys(groupedAuditDetails).map((auditFileNo, index) => (
                                                                <tr key={index}>
                                                                    <td>{groupedAuditDetails[auditFileNo].map(item => item.REMARK_ID).join(', ')}</td>
                                                                    <td>{groupedAuditDetails[auditFileNo][0].SR_CODE}</td>
                                                                    <td>{auditFileNo}</td>
                                                                    <td>
                                                                        <Button variant="primary" onClick={() => viewPdf(groupedAuditDetails[auditFileNo][0])}>
                                                                            Report
                                                                        </Button>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        )}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        </Tab>
                                    </Tabs>

                                </div>
                            )}
                        </div>

                    </div>

                </div>
            </div>
        </div>

    );

};

export default Report;