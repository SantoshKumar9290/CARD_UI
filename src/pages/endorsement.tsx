import { Container, Col, Row, Form, Button, Modal } from "react-bootstrap"
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Stepper from "../components/Stepper";
import TableInputText from "../components/TableInputText"
import React from "react";
import TableDropDown from "../components/TableDropDown";
import { UseBundlingReport, UseEndrosementReport, UseEndrosementReportFingerPrint, UseGetEndorseSRNames, UsegetApplictionDetails, VerifySec16, getOCIParties } from "../axios";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, GenerateOCIPartyFile, ShowAlert } from "../GenericFunctions";
import { ImFontSize } from "react-icons/im";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
const Endorsement = () => {
    const [display, setDisplay] = React.useState(false);
    const [generate, setGenerate] = React.useState(false);
    const handleDisplay = () => {
        setDisplay(true);
        setGenerate(true);
        setShow(false);
    };

    const [Generated, setGenerated] = useState(false);
    const [SRNameList, setSRNameList] = useState([])
    const [selectEndorsementDetails, setSelectEndorsementDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", P_NAME: "", TRANDESC: "", RDOCT_NO: "", SUBREGISTRAR_NAME: "", SR_CODE: "", APP_ID: "", DESIGNATION: "", DOC_TYPE: "", TRAN_MAJ_CODE:"", TRAN_MIN_CODE:"", secType: "", DOC_ASSIGN: '', DOC_PEND: ''})
    const [show, setShow] = useState(false);
    const [show1, setShow1] = useState(false);
    const handleClose = () => setShow(false);
    const handleClose1 = () => setShow(false);
    const handleShow = () => setShow(true);
    const handleShow1 = () => setShow1(true);
    const [ApplicationDetails, setApplicationDetails] = useState<any>({});
    const sectionList = ["None", "Endorsement U/Sec 41 & 42 of Act 11 of 1899", "Section 88", "Section 16",  "Section 73", "Endorsement U/Sec 41 & 42 of Act 11 of 1"];
    const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "" })
    const [section16, setSection16] = useState(false);
    const [OCIParties, setOCIParties] = useState([])

    useEffect(() => {
        let Memory: any = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
        }
        if (Memory[1]) {
            VerifySection16(Memory[1]);
            setSelectEndorsementDetails(Memory[1]);
            CallUseGetEndorseSRNames(Memory[1].SR_CODE);
            CallgetApplictionDetails(Memory[1].APP_ID);
            saveOCIParites(Memory[1].APP_ID);
        }
    }, [])

    const VerifySection16 = async (data) => {
        try {
            const result = await CallingAxios(VerifySec16(data));
            if (result?.status && result.data?.[0]?.COUNT > 0) {
                setSection16(true);
                setSelectEndorsementDetails((prevDetails) => ({
                    ...prevDetails,
                    secType: 'Section 16',
                }));
            } else {
                setSection16(false);
            }
        } catch (error) {
            console.error("Error verifying Section 16:", error);
        }
    };
    

    const CallgetApplictionDetails = async (id) => {
        let result = await UsegetApplictionDetails(id);
        if (result.status) {
            setApplicationDetails(result.data[0]);
        }
    }

    const saveOCIParites = async(id) =>{
        let OCIPartiesResponse = await CallingAxios(getOCIParties(id))
        setOCIParties(OCIPartiesResponse.data || [])
    }
    // useEffect(() => {

    //     let data: any = localStorage.getItem("SelectedPendingAssign");
    //     data = JSON.parse(data);
    //     if (data) {
    //         setSelectEndorsementDetails(data);
    //         // let loginData: any = localStorage.getItem("loginDetails");
    //         // loginData = JSON.parse(loginData);
    //         // if (loginData) { setLoginData(loginData); }
    //         // CallGetAssignPartyDetails(data);
    //         CallUseGetEndorseSRNames(data.SR_CODE);
    //     }

    // }, []);

    const CallUseGetEndorseSRNames = async (SR_CODE) => {
        let data = {
            sr_code: SR_CODE
        }
        let result = await CallingAxios(UseGetEndorseSRNames(data));
        if (result.status) {
            setSRNameList(result.data)
        }
    }
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...selectEndorsementDetails }
        if (addname == "SUBREGISTRAR_NAME") {
            let selected = SRNameList.find(x => x.SUBREGISTRAR_NAME == addValue)
            TempDetails = { ...TempDetails, DESIGNATION: selected.DESIGNATION }
            setGenerated(false);
        }
        setSelectEndorsementDetails({ ...TempDetails, [addname]: addValue });
    }


    const CallEndrosementReport = async () => {
        let data = {
            sroCode: selectEndorsementDetails.SR_CODE,
            documentNo: selectEndorsementDetails.DOCT_NO,
            registedYear: selectEndorsementDetails.REG_YEAR,
            bookNo: selectEndorsementDetails.BOOK_NO,
            registrarType: selectEndorsementDetails.DESIGNATION,
            registrarName: selectEndorsementDetails.SUBREGISTRAR_NAME
        }
        let result = await CallingAxios(UseEndrosementReport(data));
        if (result.status) {
            let base64Data = result.data.dataBase64;
            openPdfInNewTab(base64Data);
            // console.log(ApplicationDetails)
            // window.alert(ApplicationDetails.DOC_PROCESS_CODE);
            if (ApplicationDetails.DOC_PROCESS_CODE == "M") {
                await CallUpdateCashApplicationStatus(selectEndorsementDetails, "Status Update Failed", "N", "Document Generated Successfully", "/admissionofExecution");
            }
            else {
                setGenerated(true);
                await CallUpdateCashApplicationStatus(selectEndorsementDetails, "Status Update Failed", "N", "", "");

            }
        }
    }

    const CallEndrosementReportWithFingerPrint = async () => {
            if((selectEndorsementDetails.TRAN_MAJ_CODE=="02" && selectEndorsementDetails.TRAN_MIN_CODE=="06")||
            (selectEndorsementDetails.TRAN_MAJ_CODE=="01" && selectEndorsementDetails.TRAN_MIN_CODE=="20") || (selectEndorsementDetails.TRAN_MAJ_CODE=="04" && selectEndorsementDetails.TRAN_MIN_CODE=="03")){
            await CallUpdateCashApplicationStatus(selectEndorsementDetails, "", "G", "", "");
          }    
        let data = {
            sroCode: selectEndorsementDetails.SR_CODE,
            documentNo: selectEndorsementDetails.DOCT_NO,
            registedYear: selectEndorsementDetails.REG_YEAR,
            bookNo: selectEndorsementDetails.BOOK_NO,
            registrarType: selectEndorsementDetails.DESIGNATION,
            registrarName: selectEndorsementDetails.SUBREGISTRAR_NAME,
            'applicationId': selectEndorsementDetails.APP_ID,
            'secType': selectEndorsementDetails.secType,
            'isPendingDocument': selectEndorsementDetails.DOC_PEND === 'Y'
        }
        let result = await CallingAxios(UseEndrosementReportFingerPrint(data));
        if (result.status) {
            let base64Data = result.data.dataBase64;
            openPdfInNewTab(base64Data);
            if (ApplicationDetails.DOC_PROCESS_CODE == "M") {
                //await CallUpdateCashApplicationStatus(selectEndorsementDetails, "Status Update Failed", "B", "Document Generated Successfully", "/admissionofExecution");
            }
            else {
                setGenerated(true);
            }
        }
    }

    const openPdfInNewTab = (base64Data) => {
        // Convert Base64 to Blob
        const byteCharacters = atob(base64Data);
        const byteArrays = [];

        for (let offset = 0; offset < byteCharacters.length; offset += 512) {
            const slice = byteCharacters.slice(offset, offset + 512);

            const byteNumbers = new Array(slice.length);
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }

        const blob = new Blob(byteArrays, { type: 'application/pdf' });

        // Create a URL from the Blob
        const pdfUrl = URL.createObjectURL(blob);

        // Open PDF in a new tab
        window.open(pdfUrl, '_blank');
    };

    const CallBundlingReport = async () => {
        let data: any = {
            sroCode: selectEndorsementDetails.SR_CODE,
            documentNo: selectEndorsementDetails.DOCT_NO,
            registedYear: selectEndorsementDetails.REG_YEAR,
            bookNo: selectEndorsementDetails.BOOK_NO,
            registrarType: selectEndorsementDetails.DESIGNATION,
            registrarName: selectEndorsementDetails.SUBREGISTRAR_NAME,
            applicationId: selectEndorsementDetails.APP_ID,
            secType:selectEndorsementDetails.secType
        }
        let result: any = await CallingAxios(UseBundlingReport(data))
        if (result.status) {
            let base64Data = result.data.dataBase64;
            await CallUpdateCashApplicationStatus(selectEndorsementDetails, "Status Update Failed", "B", "The Bundling Process has been Successfully Completed", "/admissionofExecution");
            setTimeout(() => {
                openPdfInNewTab(base64Data);
            }, 4000);

        }
    }


    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <Head>
                        <title>Endorsement - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div>
                        <div className="mainWrapper TabWrapper">
                            <div className="wrapperInner">
                                <div className="pageTableContainer">
                                    <div className="acknowledgement">
                                        <button className="active imaging px-2">Endorsement & Bundling</button>
                                        {/* <button className=" partyDetails"></button> */}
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
                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                <TableInputText type="number" name="DocumentNo" value={selectEndorsementDetails.RDOCT_NO} label={"Regular Document No."} required={false} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={3} xs={12} className="mb-3" style={{ color: "red", borderColor: "red" }}>
                                                <TableDropDown required={true} onChange={onChangeHandlerInputs} options={SRNameList} name={"SUBREGISTRAR_NAME"} keyName={"SUBREGISTRAR_NAME"} keyValue={"SUBREGISTRAR_NAME"} label={"Sub Registrar Name"} errorMessage={""} disabled={false} value={selectEndorsementDetails.SUBREGISTRAR_NAME} />
                                            </Col>
                                        </Row>
                                        <Row>
                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                            <TableDropDown required={true} onChange={onChangeHandlerInputs} options={sectionList} name="secType"  label={"Section"} errorMessage={""} disabled={section16 ? true : false} value={selectEndorsementDetails.secType} keyName="" keyValue=""/>
                                            </Col>
                                        </Row>
                                        {
                                            OCIParties.length > 0 
                                            && 
                                            <Row>
                                                <Col  lg={4} md={4} xs={12} className="mb-3">
                                                    <h4>OCI Party Passport Details</h4>
                                                    <ul>
                                                        {
                                                            OCIParties && OCIParties.map((item, index) =>(
                                                                <li key={index} className="pdfAction">
                                                                    <div onClick={() => GenerateOCIPartyFile(item)}>{item.PARTY_CODE}-{item.PARTY_NUMBER}</div>
                                                                </li>
                                                            ))
                                                        }
                                                    </ul>
                                                </Col>
                                            </Row>
                                        }
                                        <Row>
                                            <Col lg={1} md={2} xs={12} className="mb-3">
                                            </Col>
                                            <Col lg={1} md={2} xs={12} className="mb-3">
                                            </Col>
                                            <Col lg={10} md={8} xs={12} className="mb-3">
                                                <div className="pageNextBtn" >
                                                    <button className="clear m-3">
                                                        Exit
                                                    </button>
                                                    {/* {selectEndorsementDetails.SUBREGISTRAR_NAME && <button className="next m-3" onClick={() => CallEndrosementReport()} > Generate</button>} */}
                                                    {selectEndorsementDetails.SUBREGISTRAR_NAME &&selectEndorsementDetails.secType && <button className="nextendors m-3" onClick={() => CallEndrosementReportWithFingerPrint()} > Generate</button>}
                                                    {selectEndorsementDetails.SUBREGISTRAR_NAME &&selectEndorsementDetails.secType && Generated && selectEndorsementDetails.DOC_TYPE !== 'P' && <button className="next m-3" onClick={() => CallBundlingReport()} style={{ fontSize: "13px" }} > BUNDLE DOCUMENT</button>}
                                                    {/* {!generate ? <button className="next m-3" onClick={onClickHandler} > Generate</button> : <button className="next p-2" onClick={handleShow1} > Start Bundling </button>} */}

                                                    <Modal show={show} onHide={handleClose} className="modal fade modal-lg align-items-center justify-content-center show">
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Endorsement</Modal.Title>
                                                        </Modal.Header>
                                                        <Container className="scrollable">
                                                            <Modal.Body className="justify-content-center text-center">
                                                                <Row>
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <Image alt="Image" width={700} height={1100} src="/card/images/endrosementprint.svg" />
                                                                    </Col>
                                                                </Row>
                                                                <Row className="text-center  ">
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <Image alt="Image" width={700} height={1100} src="/card/images/endrosementprint.svg" />
                                                                    </Col>
                                                                </Row>
                                                            </Modal.Body>
                                                            <Modal.Footer className="justify-content-center">
                                                                <button className="bluebuttonclass" onClick={handleDisplay} > Save </button >
                                                            </Modal.Footer>
                                                        </Container>
                                                    </Modal>
                                                    <Modal show={show1} onHide={handleClose} className="modal fade modal-lg align-items-center justify-content-center show">
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Bundling</Modal.Title>
                                                        </Modal.Header>
                                                        <Container className="scrollable">
                                                            <Modal.Body className="justify-content-center text-center">
                                                                <Row className="text-center  ">
                                                                    <Col lg={12} md={10} xs={12}>
                                                                        <Image alt="Image" width={200} height={300} src="/card/images/Bundling1.svg" />
                                                                    </Col>
                                                                </Row>
                                                                <Row className="text-center">
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <Image alt="Image" width={200} height={300} src="/card/images/Bundling.svg" />
                                                                    </Col>
                                                                </Row>
                                                            </Modal.Body>
                                                            <Modal.Footer className="justify-content-center ">
                                                                <Link href={"/documentHandoverLanding"}>
                                                                    <button className="bluebuttonclass" onClick={handleClose1}>
                                                                        Save
                                                                    </button>
                                                                </Link>
                                                            </Modal.Footer>
                                                        </Container>
                                                    </Modal>
                                                </div>
                                            </Col>
                                        </Row>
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
export default Endorsement;
