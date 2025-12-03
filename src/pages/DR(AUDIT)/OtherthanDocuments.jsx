import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row, Table } from "react-bootstrap";
import { CallingAxios, Sort } from "../../GenericFunctions";
import { UseGetSROListbyDR, getAuditDeatils, AddRemarksByDR, getAuditRemarkDeatls, usegetauditSRlist } from "../../axios";
import { useRouter } from "next/router";
import { ShowAlert } from '../../GenericFunctions';
import Head from "next/head";

const OtherthanDocuments = () => {
    const [formData, setFormData] = useState({
        documentNo: '',
        CurrentYear: '',
        bookNo: '',
    });

    const router = useRouter();
    const [fileBase64, setFileBase64] = useState('');
    const { AuditPeriodForm, AuditPeriodTo, AuditConductedFrom, AuditCouductedTo, srocode, Drname } = router.query;
    const parsedSrocode = parseInt(srocode);
    const [selectedItem, setSelectedItem] = useState('');
    const [subItem, setSubItem] = useState('');
    const [auditFileNo, setAuditFileNo] = useState('');
    const [subRegister, setSubRegister] = useState('');
    const [auditFileNoError, setAuditFileNoError] = useState('');
    const [subRegisterError, setSubRegisterError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [formtable, setFormtable] = useState(true)
    const [drcode, setDrcode] = useState('');
    const [srolist, setSrolist] = useState([]);
    console.log(srolist, "srolist");

    const [auditdata, setAuditdata] = useState([]);
    const [filteredAuditData, setFilteredAuditData] = useState([]);
    const [selectedFontStyle, setSelectedFontStyle] = useState('');
    const [selectedFontSize, setSelectedFontSize] = useState('');
    const [yearError, setYearError] = useState('');
    const [selectedStyleChoice, setSelectedStyleChoice] = useState('normal');
    const [textValue, setTextValue] = useState('');
    const [fileError, setFileError] = useState('');
    const [file, setFile] = useState(null);
    const [year, setYear] = useState('');
    const [NDNumber, setNDNumber] = useState(0);
    const [selectedYearOption, setSelectedYearOption] = useState('');

    useEffect(() => {
        const drcode = localStorage.getItem("loginDetails");
        setDrcode(JSON.parse(drcode));
        const data = JSON.parse(drcode);

        callGetSROList(data.DR_CD);
        getAuditDetailsData(data.DR_CD);

    }, []);
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (event) => {
            const base64String = event.target.result;
            const base64WithoutType = base64String.split(',')[1];
            setFileBase64(base64WithoutType);
            setFileError('');
        };
        reader.readAsDataURL(file);
    };

    const handleTextChange = (e) => {
        setTextValue(e.target.value);
    };

    const callGetSROList = async (drCode) => {
        try {
            const response = await CallingAxios(usegetauditSRlist(drCode));
            console.log(response, "response");

            if (response.status) {
                setSrolist(response.data);
            }
        } catch (error) {
            console.error('Error fetching SRO list:', error);
        }
    };

    const callgetnondocument = async (drCode) => {
        try {
            const response = await CallingAxios(getAuditRemarkDeatls(drCode));
            if (response.status) {
                setSrolist(Sort(response.data, ""));
            }
        } catch (error) {
            console.error('Error fetching SRO list:', error);
        }
    };


    const FinalsubmitionHandlar = async () => {

        if (!auditFileNo || !subRegister || !textValue || !selectedFontStyle) {

            ShowAlert(false, "All fields are mandatory", "");
            return;
        }

        const finaldata = {
            iar_number: auditFileNo,
            sr_code: filteredAuditData[0].SR_CODE,
            book_no: "",
            reg_year: "",
            doct_no: "",
            dr_remarks_1_on: "",
            dr_remarks_1: textValue,
            dr_remarks_1_by: "",
            auditFile: fileBase64,
            REMARK_ID: year,
            REMARK_ITEM: selectedFontStyle,
            REMARK_SUB_ITEM: selectedFontSize,
            PARA_NO: year,
            RESP_SRO: parasubregister

        };

        const response = CallingAxios(AddRemarksByDR(finaldata));
        const posteddata = {
            SR_CODE: filteredAuditData[0].SR_CODE,
            IAR_NUMBER: auditFileNo
        };
        const response2 = await CallingAxios(getAuditRemarkDeatls(posteddata));
        const filteredData = response2.data.filter(item => item.IAR_NUMBER === auditFileNo && item.REMARK_ID.includes('ND'));
        let maxNDNumber = 0;
        filteredData.forEach(item => {
            const match = item.REMARK_ID.match(/ND-(\d+)/);
            if (match) {
                const number = parseInt(match[1]);
                if (number > maxNDNumber) {
                    maxNDNumber = number;
                }
            }
        });


        const newNDNumber = NDNumber + (filteredData.length === 1 ? 1 : Math.max(0, maxNDNumber - NDNumber + 1));

        console.log(newNDNumber, 'pppp');
        setNDNumber(newNDNumber);

        ShowAlert(true, "Comments Added Successfully", "");

        setSelectedYearOption('');
        setSelectedFontStyle('');
        setTextValue('');
        setFile(null);



    };
    const handleYearChange = (e) => {
        const { value } = e.target;
        console.log(value, 'kakakaka');
        setYear(value);
        setYearError(value ? '' : 'Please enter a year.');
        setSelectedYearOption(event.target.value);
    };

    const handleFontStyleChange = (e) => {
        setSelectedFontStyle(e.target.value);

    };

    const handleFontSizeChange = (e) => {
        setSelectedFontSize(e.target.value);
    };

    const getAuditDetailsData = async (drCode) => {
        try {
            const response = await CallingAxios(getAuditDeatils(drCode, ''));
            if (response.status) {
                setAuditdata(response.data);
            }
        } catch (error) {
            console.error('Error fetching audit data:', error);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!auditFileNo) {
            setAuditFileNoError('Please select an Audit File No.');
        } else {
            setAuditFileNoError('');
        }
        if (!subRegister) {
            setSubRegisterError('Please select a Sub Register.');
        } else {
            setSubRegisterError('');
        }
        if (auditFileNo && subRegister) {
            setSubmitted(true);
            setFormtable(false);
            const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo && item.SR_NAME === subRegister);
            setFilteredAuditData(filteredData);
        }
    };
    console.log(filteredAuditData, 'kjhgfghjkjhghjkjh');

    const handleAuditFileNoChange = (value) => {
        setAuditFileNo(value);
        const associatedSubRegister = auditdata.find(item => item.IAR_NUMBER === value)?.SR_NAME || '';
        setSubRegister(associatedSubRegister);
    };

    const handleAuditDataClick = (iarNumber) => {
        setAuditFileNo(iarNumber);
        const associatedSubRegister = auditdata.find(item => item.IAR_NUMBER === iarNumber)?.SR_NAME || '';
        setSubRegister(associatedSubRegister);
    };

    const getCurrentYear = () => {
        const currentYear = new Date().getFullYear();
        return currentYear;
    };

    const getYearRange = () => {
        const currentYear = getCurrentYear();
        const nextYear = currentYear + 1;
        return `${currentYear}-${nextYear}`;
    };
    const [parasubregister, setparasubregister] = useState('')
    const handlesubregister = (e) => {
        setparasubregister(e.target.value);
    };



    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>DR (MV & A) Other than document</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Other than Documents</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer"></div>
                        <Container>

                            {formtable && (

                                <Card style={{ borderRadius: "20px", color: "#f2f2f4", padding: "14px", }}>

                                    <Form onSubmit={handleSubmit}>
                                        <Row className="text-center justify-content-center">
                                            <Col lg={2} className="text-black ">
                                                Audit File No:
                                            </Col>
                                            <Col lg={4}>
                                                <Form.Select aria-label="Default select example" value={auditFileNo} onChange={(e) => handleAuditFileNoChange(e.target.value)}>
                                                    <option disabled value="">Select</option>
                                                    {auditdata.map((item) => (
                                                        <option key={item.id} value={item.IAR_NUMBER}>{item.IAR_NUMBER}</option>
                                                    ))}
                                                </Form.Select>
                                                {auditFileNoError && <div className="text-danger">{auditFileNoError}</div>}
                                            </Col>
                                            <Col lg={2} className="text-black pt-2">
                                                Sub Registrar:
                                            </Col>
                                            <Col lg={2}>
                                                <Form.Select aria-label="Default select example" value={subRegister} onChange={(e) => setSubRegister(e.target.value)} disabled={subRegister !== ''}>
                                                    <option disabled value="">Select</option>
                                                    {srolist.map((item) => (
                                                        <option key={item.id} value={item.SR_NAME}>{item.SR_NAME}</option>
                                                    ))}
                                                </Form.Select>
                                                {subRegisterError && <div className="text-danger">{subRegisterError}</div>}
                                            </Col>
                                            <Col lg={2} className="text-center pt-2">
                                                <Button type="submit">Find</Button>
                                            </Col>
                                        </Row>
                                    </Form>

                                </Card>
                            )}
                            {submitted && (
                                <Card className="">
                                    <Card.Body>
                                        <h6 className="text-center ">Audit File No: <span className="text-danger">{auditFileNo}</span></h6>
                                        <div className="table-responsive">
                                            <Table striped bordered hover>
                                                <thead style={{ backgroundColor: "#274c77", color: "white" }}>
                                                    <tr>
                                                        <th>SUB Registrar</th>
                                                        <th>Period of Audit</th>
                                                        <th>Date of Audit</th>
                                                        <th>Name of Audit DR (MV & A)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredAuditData.length === 0 ? (
                                                        <tr>
                                                            <td colSpan="4" className="text-center">No data found</td>
                                                        </tr>
                                                    ) : (
                                                        filteredAuditData.map((data, index) =>
                                                            <tr key={index}>
                                                                <td>{data.SR_NAME}-{data.SR_CODE}</td>
                                                                <td>{new Date(data.FROM_AUDIT_PERIOD).toLocaleDateString('en-GB')} - {new Date(data.TO_AUDIT_PERIOD).toLocaleDateString('en-GB')}</td>
                                                                <td>{new Date(data.FROM_DT_AUDIT).toLocaleDateString('en-GB')} - {new Date(data.TO_DT_AUDIT).toLocaleDateString('en-GB')}</td>
                                                                <td>{data.DR_EMPL_NAME}</td>
                                                            </tr>
                                                        )
                                                    )}
                                                </tbody>
                                            </Table>
                                        </div>
                                    </Card.Body>
                                </Card>
                            )}


                            {submitted && (
                                <Card className="mt-">
                                    <Card.Body>

                                        <Col lg={12} md={12} sm={12} className="mt-border border- border- rounded-3">

                                            <h6 className="mb-1 p-1" style={{ backgroundColor: "#274c77", color: "white" }}>
                                                Remarks Information
                                            </h6>

                                            <Row className="form-row mt-1 p-3">

                                                <Col lg={6} md={6} sm={12} className="">
                                                    <div className="p-">
                                                        <label >SRO/YEAR/ND</label>
                                                        <Form.Select onChange={handleYearChange} className="w-100 mt-2" value={selectedYearOption}>
                                                            <option>Select</option>
                                                            {filteredAuditData.map((data, index) => {
                                                                const yearRange = getYearRange();
                                                                const ndValue = data.ND ? data.ND : 'ND';
                                                                const optionValue = `${data.SR_CODE}/${yearRange}/${ndValue}-${NDNumber + 1}`;
                                                                return (
                                                                    <option key={index} value={optionValue}>
                                                                        {optionValue}
                                                                    </option>
                                                                );
                                                            })}
                                                        </Form.Select>
                                                    </div>
                                                </Col>

                                                <Col lg={6} md={6} sm={12} className="">
                                                    <div className="">
                                                        <label className="form-label">Audit Item
                                                            <span className="text-danger fs-6 fw-bold">*</span>
                                                        </label>
                                                        <Form.Select onChange={handleFontStyleChange} className="w-100" value={selectedFontStyle}>
                                                            <option value="">Select</option>
                                                            <option value="Stamps Verification">Stamps Verification</option>
                                                            <option value="Pending document">Pending Document</option>
                                                            <option value="Transfer Duty Allocation">Transfer Duty Allocation</option>
                                                            <option value="Others">Others</option>
                                                        </Form.Select>
                                                    </div>
                                                </Col>
                                            </Row>

                                            {selectedFontStyle && (
                                                <div className="mt-0">
                                                    <Form>
                                                        <Row>
                                                            <Col lg={12} md={12} sm={12} className="mt-0">
                                                                <textarea
                                                                    style={{
                                                                        width: '100%',
                                                                        height: '100px',
                                                                        fontFamily: selectedFontStyle,
                                                                        fontSize: selectedFontSize,
                                                                        fontStyle: selectedStyleChoice,
                                                                        fontWeight: selectedFontStyle === 'bold' ? 'bold' : 'normal',
                                                                    }}
                                                                    value={textValue}
                                                                    placeholder="comments here"
                                                                    onChange={handleTextChange}
                                                                    className="form-control"
                                                                />
                                                            </Col>
                                                        </Row>

                                                        <Row className="mb-3">
                                                            <Col lg={6} md={6} sm={12} className="mt-2">
                                                                <label>Enter the Name of responsible sub Register for para:</label>
                                                                <input type="text" className="form-control mt-3" onChange={handlesubregister} value={parasubregister} />
                                                            </Col>
                                                            <Col lg={6} md={6} sm={12} className="mt-2">
                                                                <Row>
                                                                    <Col lg={6} md={11} sm={11} className="rounded p-1 mt-4">
                                                                        <input type='file' onChange={handleFileChange} className="form-control mt-2" accept="application/pdf" />
                                                                    </Col>
                                                                    <Col lg={6} md={1} sm={1} className="d-flex align-items-center mt-4">
                                                                        <Button className="mt-2" onClick={FinalsubmitionHandlar}>Save</Button>
                                                                    </Col>
                                                                    <Col lg={12} md={12} sm={12}>
                                                                        {fileError && <div className="text-danger">{fileError}</div>}
                                                                    </Col>
                                                                </Row>
                                                            </Col>
                                                        </Row>
                                                    </Form>
                                                </div>
                                            )}
                                        </Col>
                                    </Card.Body>
                                </Card>

                            )}
                        </Container>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OtherthanDocuments;