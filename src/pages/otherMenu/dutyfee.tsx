import {Col, Row, Button, Modal, Tab, Nav } from "react-bootstrap"
import Image from "next/image";
import Head from "next/head";
import { useState } from "react";
import TableInputText from "../../components/TableInputText"
import React from "react";
import TableDropDown from "../../components/TableDropDown";
const DutyFee = () => {
    const [cvalue, setCvalue] = useState('0');
    const [spi, setSpi] = useState('Y');
    const [property, setProperty] = useState(0);
    const [wardno, setWardno] = useState('1');
    const [blockno, setBlockno] = useState('1');
    const [doorno, setDoorno] = useState('1');
    const [extent, setExtent] = useState('1');
    const [floors, setFloors] = useState('3');
    const [plinth, setPlinth] = useState('3');
    const [age, setAge] = useState('3');
    const [cvalue1, setCvalue1] = useState('10');
    const [spi1, setSpi1] = useState('Y');
    const [surveyno, setSurveyno] = useState('123');
    const [extent1, setExtent1] = useState('1');
    const [unit, setUnit] = useState('Acres');
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [activeTab, setActiveTab] = useState('first');
    const handleNextClick = () => {
        if (activeTab === 'first') {
            setActiveTab('second');
        } else if (activeTab === 'second') {
            setActiveTab('third');
        }
    };
    function setRegistration(value: any) {
        throw new Error("Function not implemented.");
    }

    function setHabitations(value: any) {
        throw new Error("Function not implemented.");
    }

    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>DutyFee - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div>
                    <div className="mainWrapper">
                        <div className="wrapperInner">
                            <div className="pageTableContainer">
                                <div className="acknowledgement">
                                    <button className="active imaging px-2">Market Value Assistance</button>
                                </div>
                                <div className="pageTableContainer pageTableMain mt-4">
                                    <div className="tabsList-pd mx-5 px-4">
                                        <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                                            <Tab.Content>
                                                <Tab.Pane eventKey="first"><h5 className="notetext">Duty Fee Calculator Urban</h5></Tab.Pane></Tab.Content>
                                            <Tab.Content>
                                                <Tab.Pane eventKey="second"><h5 className="notetext">Duty Fee Calculator Rural</h5></Tab.Pane></Tab.Content>
                                            <Nav variant="pills" className="d-flex">
                                                <Nav.Item >
                                                    <Nav.Link eventKey="first" className="small  text-xs px-4  mt-4" >
                                                        Urban
                                                    </Nav.Link>
                                                </Nav.Item>
                                                <Nav.Item>
                                                    <Nav.Link eventKey="second" className="small  text-xs px-4 mt-4">
                                                        Rural
                                                    </Nav.Link>
                                                </Nav.Item>
                                                <Nav.Item className="mr-0  text-right ms-auto">
                                                    <Nav.Link className="small  text-xs px-4 mt-4 justify-content-end text-right">
                                                        Clear all
                                                    </Nav.Link>
                                                </Nav.Item>
                                            </Nav>
                                            &ensp;
                                            <Tab.Content>
                                                <Tab.Pane eventKey="first">
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="number"
                                                                        placeholder="SRO"
                                                                        aria-label="SRO"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form></Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="District"
                                                                        aria-label="District"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="Village Name"
                                                                        aria-label="Village Name"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="Nature of Document"
                                                                        aria-label="Nature of Document"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="cvalue" value={cvalue}  label={"Consideration Value"} errorMessage={"Consideration Value is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setCvalue(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="spi" value={spi}  label={"Specific Property Identity"} errorMessage={"Specific Property Identity is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSpi(e.target.value)} dot={false} />
                                                        </Col></Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="next" >Next</button>
                                                    </div>
                                                    <hr></hr>
                                                    <h5 className="mb-4 fw-bold"><small>Property Details</small></h5>
                                                    <Row className="mb-4">
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Property Type"} errorMessage={"Property Type is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setRegistration(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Registration Type"} errorMessage={"Registration Type is Required"} disabled={false} value={""} />
                                                        </Col></Row>
                                                    <Row className="mb-4">
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Land Use"} errorMessage={"Land Use is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setHabitations(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Habitations/Locality"} errorMessage={"Habitations/Locality is Required"} disabled={false} value={""} />
                                                        </Col></Row>
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="wardno" value={wardno}  label={"Ward No"} errorMessage={"Ward No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWardno(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="blockno" value={blockno}  label={"Block No"} errorMessage={"Block No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBlockno(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="doorno" value={doorno}  label={"Door No"} errorMessage={"Door No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setDoorno(e.target.value)} dot={false} />
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4 align-items-center">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="extent" value={extent}  label={"Extent"} errorMessage={"Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWardno(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Unit"} errorMessage={"Unit is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="floors" value={floors}  label={"Floors"} errorMessage={"Floors is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setDoorno(e.target.value)} dot={false} />
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <h5 className="mb-4 fw-bold"><small>Structures</small></h5>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Local Body Name"} errorMessage={"Property Type is Required"} disabled={false} value={""} />
                                                        </Col></Row>
                                                    <Row className="mb-4">
                                                        <h6 className="mb-4 fw-bold"><small>Floor 1/2</small></h6></Row>
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Floor"} errorMessage={"Floor is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Structure Type"} errorMessage={"Structure Type is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="plinth" value={plinth}  label={"Plinth"} errorMessage={"Plinth is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setDoorno(e.target.value)} dot={false} />
                                                        </Col>
                                                        </Row>
                                                    <Row className="mb-4 align-items-center">
                                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Stage of Construction"} errorMessage={"Stage of Construction is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="age" value={age}  label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setDoorno(e.target.value)} dot={false} /></Col></Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="next mb-5" >Calculate</button>
                                                    </div>
                                                    <Row className="mb-4">
                                                        <hr></hr>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <h5 className="mb-4 fw-bold"><small>Market Value</small></h5>
                                                    </Row>
                                                    <Row className="mb-4 ">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Land Cost</small></h6>
                                                            <h5 className="notetext">25000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Structure Cost</small></h6>
                                                            <h5 className="notetext">120000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Market Value</small></h6>
                                                            <h5 className="notetext">1950000</h5>
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <h5 className="mb-4 fw-bold"><small>Duty</small></h5>
                                                    </Row>
                                                    <Row className="mb-4 ">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6><small className="text-dutyfee">Stamp Duty</small></h6>
                                                            <h5 className="notetext">97500</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Transfer Duty</small></h6>
                                                            <h5 className="notetext">29000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Registration Fee</small></h6>
                                                            <h5 className="notetext">19500</h5>
                                                        </Col>
                                                    </Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="next mb-5" onClick={handleShow}>Save</button>
                                                        <Modal show={show} onHide={handleClose} className="modal-lg">
                                                            <Modal.Header closeButton>
                                                                <Modal.Title>Duty Fee Calculator</Modal.Title>
                                                            </Modal.Header>
                                                            <Modal.Body>
                                                                <div className="text-center">
                                                                    <Image alt="Image"
                                                                        width={480}
                                                                        height={150}
                                                                        src="/card/images/dutyfee.svg" /></div>
                                                                <Row className="mb-4">
                                                                    <hr></hr>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 fw-bold"> <span className="fw-bolder">Basic Details</span></h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 className=""><small className="text-dutyfee">SRO</small></h6>
                                                                        <h6>25000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">District</small></h6>
                                                                        <h6 >Krishna</h6>
                                                                        <p ></p>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Village Name</small></h6>
                                                                        <h6>1950000</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Nature of Document</small></h6>
                                                                        <h6>Sales Deed (01-01)</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Consideration Value</small></h6>
                                                                        <h6>29000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Specific Property Identity</small></h6>
                                                                        <h6>Y</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4">
                                                                    <hr></hr>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 fw-bold">Property Details</h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Property Type</small></h6>
                                                                        <h6>Structure/Buildings</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Registration Type</small></h6>
                                                                        <h6 >Multi-Storied</h6>
                                                                        <h6 >Building/Apartment</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Land Use</small></h6>
                                                                        <h6>Residential Located AT</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Habitations/Locality</small></h6>
                                                                        <h6>Rest All</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Ward No.</small></h6>
                                                                        <h6>1</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Block No.</small></h6>
                                                                        <h6>0</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Door No.</small></h6>
                                                                        <h6>1/1</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Extent</small></h6>
                                                                        <h6>1</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Block No.</small></h6>
                                                                        <h6>Sqr Yrds</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Floors</small></h6>
                                                                        <h6>2</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4">
                                                                    <hr></hr>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 fw-bold">Structures</h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 className=""><small className="text-dutyfee">Local Body Name</small></h6>
                                                                        <h6>Municipal Corporation</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 font-weight-bolder">Floor 1</h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Floor</small></h6>
                                                                        <h6>01 First Floor</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Plinth</small></h6>
                                                                        <h6>1000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Unit</small></h6>
                                                                        <h6>Sq Ft</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Stage of Cons</small></h6>
                                                                        <h6>Finished</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Age</small></h6>
                                                                        <h6>0</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 font-weight-bolder">Floor 2</h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Floor</small></h6>
                                                                        <h6>01 First Floor</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Plinth</small></h6>
                                                                        <h6>1500</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Unit</small></h6>
                                                                        <h6>Sq Ft</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Stage of Cons</small></h6>
                                                                        <h6>Finished</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Age</small></h6>
                                                                        <h6>20</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-4">
                                                                    <hr></hr>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 fw-bold">Market Value</h6>
                                                                </Row>
                                                                <Row className="mb-4 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Land Cost</small></h6>
                                                                        <h6>25000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Structure Cost</small></h6>
                                                                        <h6 >250000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Market Value</small></h6>
                                                                        <h6>1950000</h6>
                                                                    </Col>
                                                                </Row>
                                                                <Row className="mb-1">
                                                                    <h6 className="mb-4 font-weight-bolder">Duty</h6>
                                                                </Row>
                                                                <Row className="mb-1 ">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6><small className="text-dutyfee">Stamp Duty</small></h6>
                                                                        <h6>78999</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Transfer Duty</small></h6>
                                                                        <h6>29000</h6>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <h6 ><small className="text-dutyfee">Registration Fee</small></h6>
                                                                        <h6>10000</h6>
                                                                    </Col>
                                                                </Row>
                                                            </Modal.Body>
                                                            <Modal.Footer className="justify-content-center">
                                                                <Button className="submit px-5" onClick={handleClose}>
                                                                    Print
                                                                </Button>
                                                            </Modal.Footer>
                                                        </Modal>
                                                    </div>
                                                </Tab.Pane>
                                            </Tab.Content>
                                            <Tab.Content>
                                                <Tab.Pane eventKey="second">
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="SRO"
                                                                        aria-label="SRO"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="District"
                                                                        aria-label="District"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="Village Name"
                                                                        aria-label="Village Name"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3 pageTableSearch">
                                                            <form className="md-form">
                                                                <div className={`input-group md-form form-sm form-1 pl-0`}>
                                                                    <input
                                                                        className={`form-control form-control-sm ml-3 `}
                                                                        type="text"
                                                                        placeholder="Nature of Document"
                                                                        aria-label="Nature of Document"
                                                                    />
                                                                    <div className={`input-group-prepend`}>
                                                                        <button className={`btn btn-outline-success`} type="submit">
                                                                            <Image alt="Image"
                                                                                width={23}
                                                                                height={23}
                                                                                src="/card/images/Search-icon.svg"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="cvalue" value={cvalue1}  label={"Consideration Value"} errorMessage={"Consideration Value is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setCvalue1(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="spi" value={spi1}  label={"Specific Property Identity"} errorMessage={"Specific Property Identity is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSpi1(e.target.value)} dot={false} />
                                                        </Col></Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="next" >Next</button>
                                                    </div>
                                                    <hr></hr>
                                                    <h5 className="mb-4 fw-bold"><small>Property Details</small></h5>
                                                    <Row className="mb-4">
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Property Type"} errorMessage={"Property Type is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setRegistration(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Classification"} errorMessage={"Classification is Required"} disabled={false} value={""} />
                                                        </Col></Row>
                                                    <Row className="mb-4">
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setProperty(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Land Use"} errorMessage={"Land Use is Required"} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={(e) => setHabitations(e.target.value)}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Structure/Buildings" },
                                                                { value: 20, label: "Guntur" },
                                                                { value: 30, label: "Ongole" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Habitations/Locality"} errorMessage={"Habitations/Locality is Required"} disabled={false} value={""} />
                                                        </Col></Row>
                                                    <Row className="mb-4">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="surveyno" value={surveyno}  label={"Survey No"} errorMessage={"Ward No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWardno(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="extent" value={extent1}  label={"Extent"} errorMessage={"Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBlockno(e.target.value)} dot={false} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="unit" value={unit}  label={"Unit"} errorMessage={"Unit is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setDoorno(e.target.value)} dot={false} />
                                                        </Col>
                                                    </Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="next mb-5" >Calculate</button>
                                                    </div>
                                                    <Row className="mb-4">
                                                        <hr></hr>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <h5 className="mb-4 fw-bold"><small>Market Value</small></h5>
                                                    </Row>
                                                    <Row className="mb-4 ">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Land Cost</small></h6>
                                                            <h5 className="notetext">25000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Structure Cost</small></h6>
                                                            <h5 className="notetext">120000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Market Value</small></h6>
                                                            <h5 className="notetext">1950000</h5>
                                                        </Col>
                                                    </Row>
                                                    <Row className="mb-4">
                                                        <h5 className="mb-4"><small>Duty</small></h5>
                                                    </Row>
                                                    <Row className="mb-4 ">
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Stamp Duty</small></h6>
                                                            <h5 className="notetext">97500</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Transfer Duty</small></h6>
                                                            <h5 className="notetext">29000</h5>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <h6 ><small className="text-dutyfee">Registration Fee</small></h6>
                                                            <h5 className="notetext">19500</h5>
                                                        </Col>
                                                    </Row>
                                                    <div className="pageNextBtn d-flex justify-content-center">
                                                        <button className="clear mb-5" >Exit</button>
                                                        <button className="next mb-5" >Save</button>
                                                    </div>
                                                </Tab.Pane>
                                            </Tab.Content></Tab.Container></div></div>
                                <div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div></>
    );
};
export default DutyFee;
