import { Container, Col, Row, Form, Button, Modal } from "react-bootstrap"
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Stepper from "../../components/Stepper";
import TableInputText from "../../components/TableInputText"
import React from "react";
import TableDropDown from "../../components/TableDropDown";
const Endorsement = () => {
    const [show, setShow] = useState(false);
    const [show1, setShow1] = useState(false);
    const handleClose = () => setShow(false);
    const handleClose1 = () => setShow(false);
    const handleShow = () => setShow(true);
    const handleShow1 = () => setShow1(true);

    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const [display, setDisplay] = React.useState(false);
    const [generate, setGenerate] = React.useState(false);
    const handleDisplay = () => {
        setDisplay(true);
        setGenerate(true);
        setShow(false);
    };

    const [inputs, setinputs] = useState({ csnumber: "", DocumentYear: "", BookNo: "", RegYear: "", PresentantName: "", NatureofDocument: "", DocumentNo: "",dropdownValue: ""  })
    
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name
        let addValue = e.target.value
        setinputs({ ...inputs, [addname]: addValue });
        
        // if (addname == "csnumber" || addname == "textfield") {
        //     addValue = addValue.replace(/[^0-9]/g, '').toLowerCase()
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // if (addname == "DocumentYear") {
        //     addValue = addValue.replace(/[^\w\S]/g, "");
        //     addValue = addValue.replace(/[^\w\s]/gi, "");
        //     addValue = addValue.replace(/[a-z]/gi, "");
        //     addValue = addValue.replace(/[_]/gi, "");
        //     if (addValue.length > 4)
        //         addValue = addValue.substring(0, 4);
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // if (addname == "RegYear") {
        //     addValue = addValue.replace(/[^\w\S]/g, "");
        //     addValue = addValue.replace(/[^\w\s]/gi, "");
        //     addValue = addValue.replace(/[a-z]/gi, "");
        //     addValue = addValue.replace(/[_]/gi, "");
        //     if (addValue.length > 1)
        //         addValue = addValue.substring(0, 4);
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // if (addname == "BookNo") {
        //     addValue = addValue.replace(/[^\w\s]/gi, "");
        //     addValue = addValue.replace(/[a-z]/gi, "");
        //     addValue = addValue.replace(/[_]/gi, "");
        //     addValue = addValue.replace(/[^1-4]/g, '')
        //     if (addValue.length > 1)
        //         addValue = addValue.substring(0, 1);
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // if (addname == "DocumentNo") {
        //     addValue = addValue.replace(/[^\w\S]/g, "");
        //     addValue = addValue.replace(/[^\w\s]/gi, "");
        //     addValue = addValue.replace(/[a-z]/gi, "");
        //     addValue = addValue.replace(/[_]/gi, "")
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // else if (addname == "PresentantName" || addname == "NatureofDocument") {
        //     addValue = addValue.replace(/[^\w\s]/gi, "");
        //     addValue = addValue.replace(/[0-9]/gi, "");
        //     addValue = addValue.replace(/[_]/gi, "");
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // else if (addname == "dropdownValue") {
        //     setinputs({ ...inputs, [addname]: addValue })
        //   }
    }

    const textField = (
        <>
            <Form.Floating>
                <Form.Control id="floatingInputCustom" name="textfield" onChange={onChangeHandlerInputs} type="text" />
            </Form.Floating>
        </>
    );

    // const [csnumber, setcsnumber] = useState("");
    // const [DocumentYear, setDocumentYear] = useState("");
    // const [BookNo, setBookNo] = useState("");
    // const [RegYear, setRegYear] = useState("");
    // const [PresentantName, setPresentantName] = useState("");
    // const [NatureofDocument, setNatureofDocument] = useState("");
    // const [DocumentNo, setDocumentNo] = useState("");
    
    const onClickHandler = () => {
        setShow(true);
    }

    //     if (inputs.csnumber === "") {
    //         setcsnumber("CS Number is Required.");
    //     } else {
    //         setcsnumber("");
    //     }
    //     if (inputs.DocumentYear === "") {
    //         setDocumentYear("Document Year is Required.");
    //     } else {
    //         setDocumentYear("");
    //     }
    //     if (inputs.BookNo === "") {
    //         setBookNo("Book No is Required.");
    //     } else {
    //         setBookNo("");
    //     }
    //     if (inputs.RegYear === "") {
    //         setRegYear("Reg Year is Required.");
    //     } else {
    //         setRegYear("");
    //     }
    //     if (inputs.PresentantName === "") {
    //         setPresentantName("Presentant Name is Required.");
    //     } else {
    //         setPresentantName("");
    //     }
    //     if (inputs.NatureofDocument === "") {
    //         setNatureofDocument("Nature of Document is Required.");
    //     } else {
    //         setNatureofDocument("");
    //     }
    //     if (inputs.DocumentNo === "") {
    //         setDocumentNo("Document No is Required.");
    //     } else {
    //         setDocumentNo("")
    //     }
    //     if (inputs.BookNo !== "" && inputs.DocumentNo !== "" && inputs.DocumentYear && inputs.NatureofDocument !== "" && inputs.PresentantName !== "" && inputs.RegYear !== "" && inputs.csnumber !== "" && inputs.dropdownValue !== "" ) {
    //         setShow(true)
    //     }

    // };

    return (
        <><div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Endorsement - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div>
                    <div className="mainWrapper">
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
                                            <TableInputText type="number" name="csnumber" value={inputs.csnumber}  label={"CSNumber"} errorMessage={"CS Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="number" name="DocumentYear" value={inputs.DocumentYear}  label={"DocumentYear"} errorMessage={"Document Year is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="number" name="BookNo" value={inputs.BookNo}  label={"BookNo"} errorMessage={"Book No is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="number" name="RegYear" value={inputs.RegYear}  label={"RegYear"} errorMessage={"Reg Year is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="text" name="PresentantName" value={inputs.PresentantName}  label={"PresentantName"} errorMessage={"Presentant Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="text" name="NatureofDocument" value={inputs.NatureofDocument}  label={"NatureofDocument"} errorMessage={"Nature of Documentis Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                            <TableInputText type="number" name="DocumentNo" value={inputs.DocumentNo}  label={"DocumentNo"} errorMessage={"Document No is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                        </Col>
                                        <Col lg={3} md={3} xs={12} className="mb-3" style={{ color: "red", borderColor: "red" }}>
                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                            options={[
                                                { value: 0, label: "Please Select" },
                                                { value: 10, label: "Sub Registrar Name" },
                                                { value: 20, label: "Sub Registrar Name" },
                                            ]}
                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Sub Registrar Name"} errorMessage={"Sub Registrar Name mismatched "} disabled={false} value={""} />         
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                        </Col>
                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                            <div className="pageNextBtn">
                                                <button className="clear m-3">
                                                    Exit
                                                </button>
                                                {!generate ? <button className="next m-3" onClick={onClickHandler} > Generate</button> : <button className="next p-2" onClick={handleShow1} > Start Bundling </button>}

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
                                                            <Link href={"/mne/assigningVerification"}>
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
            </div></>
    );
};
export default Endorsement;
