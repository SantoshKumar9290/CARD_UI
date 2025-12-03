import { Col, Row, Form, Button, Modal } from "react-bootstrap"
import Head from "next/head";
import { useEffect, useState } from "react";
import TableInputText from "../components/TableInputText"
import React from "react";
import { Sec47DrProceedings, UseGetDocStatus47ADOC, UseSection47A2Pdf, UseSection47A2Pdf2, UseSection47APdf } from "../axios";
import { CallingAxios, CheckStorageData, ShowAlert } from "../GenericFunctions";
import router from "next/router";
import TableSelectDate from "../components/TableSelectDate";
import moment from "moment";


const DR47ADRDocumentFile = () => {
    const [Generated, setGenerated] = useState(false);
    const [SRNameList, setSRNameList] = useState([])
    const [selectEndorsementDetails, setSelectEndorsementDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", P_NAME: "", TRANDESC: "", RDOCT_NO: "", SUBREGISTRAR_NAME: "", SR_CODE: "", APP_ID: "", DESIGNATION: "", DOC_TYPE: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", secType: "", DOC_ASSIGN: '', DOC_PEND: '' })
    const [showView, setShowView] = useState(false);
    const [isGenerated, setIsGenerated] = useState(false);
    const [ApplicationDetails, setApplicationDetails] = useState<any>({});
    const [documentStatus, setDocumentStatus] = useState([]);
    const [isChecked, setIsChecked] = useState(false);
    const [proceedingDetails, setproceedingDetails] = useState({ PROCEEDING_NO: "", PROCEEDING_DATE: "" });
    const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status: '', role: "" })

    useEffect(() => {
        let Memory: any = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
        }
        if (Memory[1]) {
            setSelectEndorsementDetails(Memory[1]);
            getDocumentStatusDetails(Memory[1]);
        }
    }, [])

    const cleardata = () => {
        setproceedingDetails({ ...proceedingDetails, PROCEEDING_DATE: "", PROCEEDING_NO: "" })
        setShowView(false)
    }

    const Acceptdata = async () => {
        let data = {
            SR_CODE: selectEndorsementDetails.SR_CODE,
            BOOK_NO: selectEndorsementDetails.BOOK_NO,
            DOCT_NO: selectEndorsementDetails.DOCT_NO,
            REG_YEAR: selectEndorsementDetails.REG_YEAR,
            DR_PROCEED_NO: proceedingDetails.PROCEEDING_NO,
            PROCEED_DATE: moment(proceedingDetails.PROCEEDING_DATE).format('DD-MM-YYYY'),
            EMPL_NAME: String((LoginDetails as any).EMPL_ID)
        };
        let result = await CallingAxios(Sec47DrProceedings(data));
        if (result.status) {
            if (result.data > 0) {
                ShowAlert(true, "Approved Successfully", "");
                router.push('/DR47Afile')
            }
            else {
                ShowAlert(false, "Accept failed", "")
            }
        } else {
            ShowAlert(false, "Not Updated", "");
        }
    };

    const getDocumentStatusDetails = async (details) => {
        try {
            let data = {
                SR_CODE: details.SR_CODE,
                DOCT_NO: details.DOCT_NO,
                REG_YEAR: details.REG_YEAR,
                BOOK_NO: details.BOOK_NO
            };
            const result = await CallingAxios(UseGetDocStatus47ADOC(data));
            if (result.status) {
                setDocumentStatus(result.data);
            } else {
                ShowAlert(false, result.message, "");
                setDocumentStatus([]);
            }
        } catch (error) {
            console.error("Error fetching deficit details:", error);
            ShowAlert(false, error.message, "");
        }
    }
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...selectEndorsementDetails }
        if (addname == "SUBREGISTRAR_NAME") {
            let selected = SRNameList.find(x => x.SUBREGISTRAR_NAME == addValue)
            TempDetails = { ...TempDetails, DESIGNATION: selected.DESIGNATION, }
            setGenerated(false);
        }
        setSelectEndorsementDetails({ ...TempDetails, [addname]: addValue });
    }

    const onChangeHandler = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...proceedingDetails }
        setproceedingDetails({ ...TempDetails, [addName]: addValue });
    }

    const handleback = () => {
        router.push('/DR47Afile');
    }

    const GenarateForm1 = async () => {
        let data = {
            SR_CODE: selectEndorsementDetails.SR_CODE,
            DOCT_NO: selectEndorsementDetails.DOCT_NO,
            REG_YEAR: selectEndorsementDetails.REG_YEAR,
            BOOK_NO: selectEndorsementDetails.BOOK_NO,
            EMPL_NAME: String((LoginDetails as any).EMPL_ID),
        };
        let result = await CallingAxios(UseSection47APdf(data));
        if (result.status) {
            let base64String = result.data;
            if (!base64String || typeof base64String !== 'string') {
                console.error("Received empty or invalid Base64 data:", base64String);
                alert("Failed to open PDF. No valid data received.");
                return;
            }
            if (!base64String.startsWith("JVBER")) {
                console.error("Received Base64 data does not appear to be a PDF:", base64String.slice(0, 50));
                alert("Failed to open PDF. Invalid PDF data received.");
                return;
            }
            try {
                base64String = base64String.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');

                while (base64String.length % 4 !== 0) {
                    base64String += '=';
                }
                const binaryPdf = atob(base64String);
                const arrayBuffer = new Uint8Array(binaryPdf.length);
                for (let i = 0; i < binaryPdf.length; i++) {
                    arrayBuffer[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([arrayBuffer], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
                getDocumentStatusDetails(selectEndorsementDetails);

                if (ApplicationDetails.DOC_PROCESS_CODE == "M") {
                } else {
                    setIsGenerated(true);
                    localStorage.setItem('form1Generated', 'true');
                }

            } catch (error) {
                console.error("Error processing PDF:", error);
                alert("Failed to open PDF. Please try again.");
            }
        } else {
            console.error("API returned failure:", result.message);
            ShowAlert(false, result.message || "Failed to generate the document", "");
        }
    };

    const GenerateForm2 = async () => {
        let data = {
            SR_CODE: selectEndorsementDetails.SR_CODE,
            DOCT_NO: selectEndorsementDetails.DOCT_NO,
            REG_YEAR: selectEndorsementDetails.REG_YEAR,
            BOOK_NO: selectEndorsementDetails.BOOK_NO,
            EMPL_NAME: String((LoginDetails as any).EMPL_ID)
        };
        let result = await CallingAxios(UseSection47A2Pdf(data));
        if (result.status) {
            let base64String = result.data;

            if (!base64String || typeof base64String !== 'string') {
                console.error("Received empty or invalid Base64 data:", base64String);
                alert("Failed to open PDF. No valid data received.");
                return;
            }
            if (!base64String.startsWith("JVBER")) {
                console.error("Received Base64 data does not appear to be a PDF:", base64String.slice(0, 50));
                alert("Failed to open PDF. Invalid PDF data received.");
                return;
            }
            try {
                base64String = base64String.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');
                while (base64String.length % 4 !== 0) {
                    base64String += '=';
                }
                const binaryPdf = atob(base64String);
                const arrayBuffer = new Uint8Array(binaryPdf.length);
                for (let i = 0; i < binaryPdf.length; i++) {
                    arrayBuffer[i] = binaryPdf.charCodeAt(i);
                }

                const blob = new Blob([arrayBuffer], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
                getDocumentStatusDetails(selectEndorsementDetails);
                if (ApplicationDetails.DOC_PROCESS_CODE == "M") {
                }

            } catch (error) {
                console.error("Error processing PDF:", error);
                alert("Failed to open PDF. Please try again.");
            }
        } else {
            console.error("API returned failure:", result.message);
            ShowAlert(false, result.message || "Failed to generate the document", "");
        }
    };

    // const CallForm = async (form) => {
    //     let data = {
    //         SR_CODE: selectEndorsementDetails.SR_CODE,
    //         DOCT_NO: selectEndorsementDetails.DOCT_NO,
    //         REG_YEAR: selectEndorsementDetails.REG_YEAR,
    //         BOOK_NO: selectEndorsementDetails.BOOK_NO,
    //         role: (LoginDetails as any).role,
    //         form: form,
    //     };

    //     let result = await CallingAxios(UseSection47A2Pdf2(data));
    //     if (result.status) {
    //         let base64String = result.data;

    //         if (!base64String || typeof base64String !== 'string') {
    //             console.error("Received empty or invalid Base64 data:", base64String);
    //             alert("Failed to open PDF. No valid data received.");
    //             return;
    //         }
    //         if (!base64String.startsWith("JVBER")) {
    //             console.error("Received Base64 data does not appear to be a PDF:", base64String.slice(0, 50));
    //             alert("Failed to open PDF. Invalid PDF data received.");
    //             return;
    //         }

    //         try {
    //             base64String = base64String.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');

    //             while (base64String.length % 4 !== 0) {
    //                 base64String += '=';
    //             }
    //             const binaryPdf = atob(base64String);
    //             const arrayBuffer = new Uint8Array(binaryPdf.length);

    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 arrayBuffer[i] = binaryPdf.charCodeAt(i);
    //             }

    //             const blob = new Blob([arrayBuffer], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url, '_blank');

    //             if (ApplicationDetails.DOC_PROCESS_CODE == "M") {
    //             } else {
    //                 setGenerated(true);
    //             }

    //         } catch (error) {
    //             console.error("Error processing PDF:", error);
    //             alert("Failed to open PDF. Please try again.");
    //         }
    //     } else {
    //         console.error("API returned failure:", result.message);
    //         ShowAlert(false, result.message || "Failed to generate the document", "");
    //     }
    // };

    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <div style={{ width: '100%' }}>
                <div className="pageMainWrap innerpage" style={{ marginTop: '-5%', marginLeft: '3%' }}>
                    <Head>
                        <title>Section 47A Documents - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div>
                        <div className="mainWrapper TabWrapper">
                            <div className="wrapperInner ">
                                <div className="pageTableContainer">
                                    <div className="acknowledgement ">
                                        <h4>Section 47A Documents </h4>
                                    </div>
                                    <div>
                                        <Row className="mb-3">
                                            <Col lg={12} md={12} xs={12}></Col>
                                        </Row>
                                        <Row className="mb-3">
                                            <Col lg={12} md={12} xs={12}></Col>
                                        </Row>
                                        <Row>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="number" name="csnumber" value={selectEndorsementDetails.DOCT_NO} label={"CS Number"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="number" name="DocumentYear" value={selectEndorsementDetails.REG_YEAR} label={"Document Year"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="number" name="BookNo" value={selectEndorsementDetails.BOOK_NO} label={"Book No."} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="number" name="RegYear" value={selectEndorsementDetails.REG_YEAR} label={"Reg Year"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="text" name="PresentantName" value={selectEndorsementDetails.P_NAME} label={"Presentant Name"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="text" name="NatureofDocument" value={selectEndorsementDetails.TRANDESC} label={"Nature Of Document"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col lg={12} md={8} xs={12} className="mb-3">
                                                <div className="pageNextBtn" >
                                                    <button className="clear m-3" onClick={() => handleback()}>
                                                        Exit
                                                    </button>
                                                    {documentStatus.length > 0 && documentStatus[0].FORM1_STATUS === 'Y' && <button className="nextendors m-3" onClick={GenarateForm1} >View Form-1</button>}
                                                    {documentStatus.length > 0 && documentStatus[0].FORM2_STATUS === 'N' && <button className="nextendors m-3" onClick={() => GenerateForm2()} >Generate Form-2</button>}
                                                    {documentStatus.length > 0 && documentStatus[0].FORM2_STATUS === 'Y' && <button className="nextendors m-3" onClick={GenerateForm2} >View Form-2</button>}
                                                    {documentStatus.length > 0 && documentStatus[0].FORM2_STATUS === 'Y' && <button className="nextendors m-3" onClick={() => { setShowView(true); }} >Accept</button>}
                                                </div>
                                            </Col>
                                        </Row>
                                        <Modal show={showView} onHide={() => { setShowView(false); cleardata(); }} className='documentModal modal-md'>
                                            <Modal.Header closeButton>
                                                <Modal.Title>DR Proceeding Details</Modal.Title>
                                            </Modal.Header>
                                            <div className='mx-3'>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    <Row>
                                                        <Col lg={1} md={1} sm={12} ></Col>
                                                        <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                            <TableInputText type="text" name="PROCEEDING_NO" autoComplete={false} value={proceedingDetails.PROCEEDING_NO} label={"DR Proceeding Number"} errorMessage={""} required={true} disabled={false} onChange={onChangeHandler} dot={false} maxLength={12} splChar={false} />
                                                        </Col>
                                                        <Col lg={1} md={1} sm={12} ></Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={1} md={1} sm={12} ></Col>
                                                        <Col lg={10} md={10} sm={12} className="mb-2 mt-2">
                                                            <TableSelectDate name={"PROCEEDING_DATE"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={proceedingDetails.PROCEEDING_DATE} onChange={onChangeHandler}
                                                                placeholder={''} required={true} errorMessage={""} label={"DR Proceeding Date"} />
                                                        </Col>
                                                        <Col lg={1} md={1} sm={12} ></Col>
                                                    </Row>
                                                    <Row>
                                                    <Col lg={1} md={1} sm={12} ></Col>
                                                        <Col lg={10} md={12} sm={12}>
                                                            <div className="d-flex align-items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    id="consentCheckbox"
                                                                    checked={isChecked}
                                                                    onChange={() => setIsChecked(!isChecked)}
                                                                    className="me-2"
                                                                />
                                                                <h6 className="mb-0  fw-bold"> I visited the site and determined the value. </h6>
                                                            </div>
                                                        </Col>
                                                        <Col lg={1} md={1} sm={12} ></Col>
                                                    </Row>

                                                    <Row>
                                                        <Col lg={5} md={5} sm={12} ></Col>
                                                        <Col lg={2} md={2} sm={12} className="mb-2 mt-2 p-0">
                                                            <Button className='custom-request-btn1' disabled={!(proceedingDetails.PROCEEDING_DATE && proceedingDetails.PROCEEDING_NO && isChecked)} onClick={Acceptdata}>Submit</Button>
                                                        </Col>
                                                        <Col lg={5} md={5} sm={12} ></Col>
                                                    </Row>
                                                    
                                                </div>
                                            </div>
                                        </Modal>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <pre>{JSON.stringify(selectEndorsementDetails, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(ApplicationDetails, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(SRNameList, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(LoginDetails,null,2)}</pre> */}
                </div>
            </div>
        </div>
    );
};
export default DR47ADRDocumentFile;