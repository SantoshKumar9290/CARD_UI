import { Container, Col, Row, Form, Button, Modal } from "react-bootstrap"
import Head from "next/head";
import Stepper from '../../components/Stepper'
import Link from "next/link";
import router from "next/router";
import Image from "next/image";
import { useState } from "react";
import partyDetails from "./partyDetailsForm";
import partyDetailsScroll from "../partyDetailsScroll";
const PartyDetails = () => {
    const [inputs, setinputs] = useState({ Stamppurchasedate:"", Executiondate:""});
    const onChangeHandlerInputs = (e: any) => {
        let addname = e.target.name
        let addValue = e.target.value
        if (addname == "Stamppurchasedate" || addname == "Executiondate") {
            addValue = addValue.replace(/[^a-zA-Z0-9\/\-]/g, "");
            setinputs({ ...inputs, [addname]: addValue })
        }
    }
    const [Stamppurchasedate, setStamppurchasedate] = useState("");
    const [Executiondate, setExecutiondate] = useState("");
    const [selectedOption, setSelectedOption] = useState("");
    const [PresentantType, setPresentantType] = useState("");
    const [validate,setvalidate]=useState(true)
    const onClickHandler = () => {
        if (inputs.Stamppurchasedate === "") {
            setStamppurchasedate("Stamp Purchase Date is Required.");
        } else {
            setStamppurchasedate("");
        }
        if (inputs.Executiondate === "") {
            setExecutiondate("Execution Date is Required.");
        } else {
            setExecutiondate("");
        }
        if (selectedOption === '0' || selectedOption === '') {
            setPresentantType("Presentant Type is Required.");
        } else {
            setPresentantType("");
        }
        if (inputs.Stamppurchasedate === "" || inputs.Executiondate === "" || selectedOption === '0' || selectedOption === '') {
                setvalidate(true)
        }
        else{
            setvalidate(false)
            router.push("/mne/partyDetailsForm");
        }
    }
    return (
        <><div><Stepper showReason3={true} /></div>
        <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>PartyDetails</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div>
                    <div className="mainWrapper">
                        <div className="wrapperInner">
                            <div className="pageTableContainer">
                                <div className="acknowledgement">
                                    <button className="active imaging">Party Details</button>
                                </div>
                                <Row className="party_a ">
                                    <Col lg={1} md={1} xs={1}></Col>
                                    <Col lg={4} md={4} xs={11} >
                                        <h4>Basic Details</h4>
                                    </Col>
                                    <Col lg={7} md={7} cs={12}></Col>
                                </Row>
                                <Row className="pt-2 pb-4">
                                    <Col lg={1} md={1} xs={1}></Col>
                                    <Col lg={10} md={10} xs={10}>
                                        <Row className="party_back m-0">
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <p className="mb-0 pb-2">Ack Number</p>
                                                <span className="ackdetails">234</span>
                                            </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <p className="mb-0 pb-2">Ack Year</p>
                                                <span className="ackdetails">2022</span>
                                            </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <p className="mb-0 pb-2">CS Number</p>
                                                <span className="ackdetails">123</span>
                                            </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <p className="mb-0 pb-2">Presentant Date</p>
                                                <span className="ackdetails">21-09-2019</span>
                                            </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <p className="mb-0 pb-2">Presentant Name</p>
                                                <span className="ackdetails">Rahul Sharma</span>
                                            </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-2">
                                                <p className="mb-0 pb-2">Nature of Doc.</p>
                                                <span className="ackdetails">Sale - SaleDeed</span>
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col lg={1} md={1} xs={1}>
                                    </Col>
                                </Row>
                                <Row >
                                    <Col lg={1} md={1} xs={12}></Col>
                                    <Col lg={10} md={10} xs={12}>
                                        <Row >
                                            <Col lg={6} md={6} xs={12} className="mb-4" >
                                                  <Form.Floating>
                                                    <Form.Control
                                                        id="date"
                                                        type="date"
                                                        placeholder="" 
                                                        name="Stamppurchasedate"
                                                    onChange={onChangeHandlerInputs}
                                                    value={inputs.Stamppurchasedate}
                                                    autoComplete="off"/>
                                                    <label htmlFor="floatingInputCustom">
                                                    Stamp Purchase date
                                                    </label>
                                                </Form.Floating>
                                                {Stamppurchasedate && <Form.Text className="text-danger">{Stamppurchasedate}</Form.Text>}
                                            </Col>
                                            <Col lg={6} md={6} xs={12} className="mb-4">
                                                <Form.Floating>
                                                    <Form.Control
                                                        id="date"
                                                        type="date"
                                                        placeholder=""
                                                        name="Executiondate"
                                                    onChange={onChangeHandlerInputs}
                                                    value={inputs.Executiondate}
                                                    autoComplete="off" />
                                                    <label htmlFor="floatingInputCustom">
                                                        Execution Date
                                                    </label>
                                                </Form.Floating>
                                                {Executiondate && <Form.Text className="text-danger">{Executiondate}</Form.Text>}
                                            </Col>
                                        </Row>
                                        <Col lg={1} md={1} xs={12} ></Col>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={1} md={1} xs={12}></Col>
                                    <Col lg={10} md={10} xs={12}>
                                        <Row >
                                                <Col lg={6} md={6} xs={12} className="mb-4">
                                                    <Form.Floating>
                                                    <Form.Select
                                            aria-label="PresentantType"
                                            id="floatingInputCustom"
                                            value={selectedOption}
                                            onChange={(e) => setSelectedOption(e.target.value)}
                                        >
                                                            <option value="0">Please Select</option>
                                                            <option value="1">Claimant</option>
                                                            <option value="2">Executant</option>
                                                        </Form.Select>
                                                        <Form.Label htmlFor="floatingInputCustom">Presentant Type</Form.Label>
                                                    </Form.Floating>
                                                    {PresentantType && <Form.Text className="text-danger">{PresentantType}</Form.Text>}

                                                </Col>
                                                <Col lg={6} md={6} xs={12} ></Col>
                                        </Row>
                                    </Col>
                                </Row>
                                <Row className="pt-5">
                                    <Col lg={1} md={1} xs={12}></Col>
                                    <Col lg={10} md={10} xs={12} className="p-0">
                                        <Link href={validate?"/mne/partyDetails":"/mne/partyDetailsForm"}>
                                            <button className="bluebuttonclass  me-2 " onClick={onClickHandler}>Next</button>
                                        </Link>
                                    </Col>
                                    <Col lg={1} md={1} xs={12}></Col>
                                </Row>
                            </div>
                        </div>
                    </div>
                </div>
            </div></>
    );
};

export default PartyDetails;

