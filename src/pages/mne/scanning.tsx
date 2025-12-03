import Head from "next/head";
import { useState } from "react";
import { Row, Col, Tab, Nav, Form, OverlayTrigger, Tooltip } from "react-bootstrap";
import Accordion from 'react-bootstrap/Accordion';
import Stepper from '../../components/Stepper'
import Modal from 'react-bootstrap/Modal';
import Router, { useRouter } from "next/router";
import TableInputText from "../../components/TableInputText";
import React from "react";
import Image from "next/image";
function MyVerticallyCenteredModal(props) {
  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Document Scanning
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="d-flex align-items-center flex-column">
        {/* <Image src="/images/Print.svg" width="52px" height="52px" /> */}
        <p className="mt-2 text-center">
          Scanning Page 2/12...
        </p>
      </Modal.Body>
    </Modal>
  );
}
const Scanning = () => {
  const [modalShow, setModalShow] = useState(false);
  const tableData = [
    {
      code: "01-TS",
      description: "Stamp Duty",
      amounttoPay: "1000",
      byCFMS: "345",
      byStock: "457",
      byCFMSStock: "978",
      byCash: "123",
      byDD: "123",
    },
    {
      code: "01-TS",
      description: "Stamp Duty",
      amounttoPay: "1000",
      byCFMS: "345",
      byStock: "457",
      byCFMSStock: "978",
      byCash: "123",
      byDD: "123",
    },
    {
      code: "01-TS",
      description: "Stamp Duty",
      amounttoPay: "1000",
      byCFMS: "345",
      byStock: "457",
      byCFMSStock: "978",
      byCash: "123",
      byDD: "123",
    },
    {
      code: "01-TS",
      description: "Stamp Duty",
      amounttoPay: "1000",
      byCFMS: "345",
      byStock: "457",
      byCFMSStock: "978",
      byCash: "123",
      byDD: "123",
    },
  ];
  const tooltip = (
    <Tooltip id="tooltip-top">
      <Form.Floating>
        <p>Flat 120, Block C, Anjali Residency, Benzcircle, Vijayawada.</p>
      </Form.Floating>
    </Tooltip>
  );
  const tooltip1 = (
    <Tooltip id="tooltip-top">
      <Form.Floating>
        <p>Flat 10, Krishnanjali Residency, kukatpally, Hyderabad.</p>
      </Form.Floating>
    </Tooltip>
  );
  const tooltip2 = (
    <Tooltip id="tooltip-top">
      <Form.Floating>
        <p>Flat 1A/2, Block A, Sanjan Enclave, Hitec city, Hyderabad.</p>
      </Form.Floating>
    </Tooltip>
  );
  const [inputs, setinputs] = useState({ noofSheets: "" })
  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name
    let addValue = e.target.value
    setinputs({ ...inputs, [addname]: addValue })
    // if (addname == "noofSheets") {
    //   addValue = addValue.replace(/[a-z0]/gi, "");
    //   addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //   addValue = addValue.replace(/[^\w\S]/g, '');
      
    // }
  }
  const [noofSheets, setnoofSheets] = useState("");
  const router = useRouter()
  const onClickHandler = () => {
    if (inputs.noofSheets === "") {
      setnoofSheets("No of Sheets is Required");
    } else {
      setnoofSheets("");
      setModalShow(true);
      setTimeout(() => {
        setModalShow(false)
      }, 2000);
      setTimeout(() => {
        router.push('ScanningDocuments')
      }, 2000);
    }
  };
  return (
    <><div><Stepper showReason3={true} /></div>
      <Stepper showReason={false} />
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Scanning - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="active partyDetails">Scanning</button>
            </div>
            <div className="pageTableContainer">
              <Row className="my-4">
                <Col lg={2} md={3} xs={12} className="mb-3">
                  <TableInputText type="number" name="" value="" label={"CS Number"} required={true} disabled={false} onChange={undefined} errorMessage={""} />
                  {/* <Form.Floating>
                    <Form.Control
                      id="floatingInputCustom"
                      type="text"
                      placeholder="CS Number"
                    />
                    <Form.Label htmlFor="floatingInputCustom">
                      CS Number
                    </Form.Label>
                  </Form.Floating> */}
                </Col>
                <Col lg={2} md={4} xs={12} className="mb-3">
                  <TableInputText type="number" name="Year" value={""}  label={"Year"} required={true} disabled={false} onChange={undefined} errorMessage={""} />
                  {/* <Form.Floating>
                    <Form.Control
                      id="floatingInputCustom"
                      type="text"
                      placeholder="Year"
                    />
                    <Form.Label htmlFor="floatingInputCustom">Year</Form.Label>
                  </Form.Floating> */}
                </Col>
                <Col lg={2} md={4} xs={12} className="mb-3">
                  <TableInputText type="number" name="Book No" value={""}  label={"Book No"} required={true} disabled={false} onChange={undefined} errorMessage={""} />
                  {/* <Form.Floating>
                    <Form.Control
                      id="floatingInputCustom"
                      type="text"
                      placeholder="Book No."
                    />
                    <Form.Label htmlFor="floatingInputCustom">
                      Book No.
                    </Form.Label>
                  </Form.Floating> */}
                </Col>
                <Col lg={2} md={4} xs={12}>
                  <TableInputText type="number" name="Document No" value={""}  label={"Document No"} required={true} disabled={false} onChange={undefined} errorMessage={""} />
                  {/* <Form.Floating>
                    <Form.Control
                      id="floatingInputCustom"
                      type="text"
                      placeholder="Document No."
                    />
                    <Form.Label htmlFor="floatingInputCustom">
                      Document No.
                    </Form.Label>
                  </Form.Floating> */}
                </Col>
              </Row>
              <div className="mb-3">
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      Party Details
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="partyDetails mb-3">
                        <div className="executanttantTable">
                          <Tab.Container defaultActiveKey="first">
                            <div className="tabsList">
                              <Nav variant="pills">
                                <Nav.Item>
                                  <Nav.Link eventKey="first" className="tab-link" >
                                    <span>4</span>Executant List
                                  </Nav.Link>
                                </Nav.Item>
                                <Nav.Item >
                                  <Nav.Link eventKey="second"  >
                                    <span>4</span>Claimant List
                                  </Nav.Link>
                                </Nav.Item>
                              </Nav>
                            </div>
                            <Tab.Content>
                              <Tab.Pane eventKey="first">
                                <Row>
                                  <div className="PropertyScrollBar">
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between PropertyScrollBar">
                                          <h5>Presentant -
                                            <span> Executant</span>
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/party-executantimg.jpg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Sanjay Kumar
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX7689
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Krishna...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>CBAGK0769K
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger
                                                  overlay={tooltip} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 120,
                                                    Block C, Anjali Residency...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between PropertyScrollBar">
                                          <h5>Executant -
                                            <span> Representative</span>
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/kanth.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>krishna Raju
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX1243
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Subbarao...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>DBAGK0721B
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip1} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 10, Krishnanjali Residency...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between ">
                                          <h5>Executant
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/Dharmendar.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Ramakrishna
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX1243
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Subbarao...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>DBAGK0721B
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip2} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 1A/2,
                                                    Block A, Sanjan Enclave...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between">
                                          <h5>
                                            Executant
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/Dharmendar.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Dharmendra
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX7623
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Parthasar...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>ABCKG0123A
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip2} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 1A/2,
                                                    Block A, Sanjan Enclave...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                  </div>
                                </Row>
                              </Tab.Pane>
                            </Tab.Content>
                            <Tab.Content>
                              <Tab.Pane eventKey="second">
                                <Row>
                                  <div className="PropertyScrollBar">
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader PropertyScrollBar">
                                          <h5>
                                            Presentant - <span>Claimant</span>
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/party-executantimg.jpg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Sanjay Kumar
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX7689
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Krishna...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>CBAGK0769K
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 120,
                                                    Block C, Anjali Residency...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between PropertyScrollBar">
                                          <h5>
                                            Claimant - <span>Representative</span>
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/kanth.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Krishna Kanth
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX1243
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Subbarao...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>DBAGK0721B
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 120,
                                                    Block C, Anjali Residency...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between">
                                          <h5>
                                            Claimant
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/Dharmendar.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Ramakrishna
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX1243
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Subbarao...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>DBAGK0721B
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip2} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 1A/2,
                                                    Block A, Sanjan Enclave...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>

                                      </div>
                                    </Col>
                                    <Col lg={4} md={10} className="mb-3 ">
                                      <div className="card">
                                        <div className="cardHeader d-flex align-items-center justify-content-between">
                                          <h5>
                                            Claimant
                                          </h5>
                                        </div>
                                        <div className="cardBody">
                                          <Row>
                                            <Col lg={4} md={4} xs={12}>
                                              <Image src="/images/executant-image-2.svg" alt="image"/>
                                            </Col>
                                            <Col lg={8} md={8} xs={12}>
                                              <Row>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Name</span>Dharmendra
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>Aadhaar No.</span>XXXXXX7689
                                                    </h6>
                                                  </Col>
                                                </div>
                                                <div className="d-flex align-items-center mb-3">
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6>
                                                      <span>Rel & Relation</span>S/o Parthasar...
                                                    </h6>
                                                  </Col>
                                                  <Col lg={6} md={6} xs={6}>
                                                    <h6 className="justify-content-end">
                                                      <span>PAN / form 60/61</span>ABCKG0123A
                                                    </h6>
                                                  </Col>
                                                </div>
                                              </Row>
                                              <div className="d-flex align-items-center">
                                                <OverlayTrigger overlay={tooltip2} placement="bottom">
                                                  <h6>
                                                    <span>Address</span>Flat 1A/2,
                                                    Block A, Sanjan Enclave...
                                                  </h6>
                                                </OverlayTrigger>
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </div>
                                    </Col>
                                  </div>
                                </Row>
                              </Tab.Pane>
                            </Tab.Content>
                          </Tab.Container>
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
              <div className="mb-3">
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      Property Details
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="partyDetails propertyDetails">
                        <div className="executanttantTable  ">
                          <Row >
                            <div className="PropertyScrollBar">
                              <Col lg={3} md={6} className="mb-3">
                                <div className="card">
                                  <div className="cardHeader d-flex align-items-center justify-content-between">
                                    <h5>Schedule 1</h5>
                                    <h5>Registration Type - Urban</h5>
                                  </div>
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center  mb-3 ">
                                      <h6>
                                        <span>SRO Name</span>Ramu
                                      </h6>
                                      <h6 className="justify-content-end  Property-details-text  ">
                                        <span >Village Name</span>Kankipadu
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                      <h6>
                                        <span>Ward No.</span>1
                                      </h6>
                                      <h6 className="justify-content-end">
                                        <span>Block No.</span>21
                                      </h6>
                                      <h6>
                                        <span>Door No.</span>122A
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={3} md={6} className="mb-3">
                                <div className="card">
                                  <div className="cardHeader d-flex align-items-center justify-content-between">
                                    <h5>Schedule 1</h5>
                                    <h5>Registration Type - Urban</h5>
                                  </div>
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                      <h6>
                                        <span>SRO Name</span>Ramu
                                      </h6>
                                      <h6 className="justify-content-end Property-details-card-text ">
                                        <span>Village Name</span>Kankipadu
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                      <h6>
                                        <span>Survey No.</span>1
                                      </h6>
                                      <h6 className="justify-content-end ">
                                        <span>Sub-Survey No.</span>122A
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={3} md={6} className="mb-3">
                                <div className="card">
                                  <div className="cardHeader d-flex align-items-center justify-content-between">
                                    <h5>Schedule 1</h5>
                                    <h5>Registration Type - Urban</h5>
                                  </div>
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center  mb-3 ">
                                      <h6>
                                        <span>SRO Name</span>Ramu
                                      </h6>
                                      <h6 className="justify-content-end Property-details-text">
                                        <span>Village Name</span>Kankipadu
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between ">
                                      <h6>
                                        <span>Ward No.</span>1
                                      </h6>
                                      <h6 className="justify-content-end">
                                        <span>Block No.</span>21
                                      </h6>
                                      <h6>
                                        <span>Door No.</span>122A
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={3} md={6} className="mb-3">
                                <div className="card">
                                  <div className="cardHeader d-flex align-items-center justify-content-between">
                                    <h5>Schedule 1</h5>
                                    <h5>Registration Type - Urban</h5>
                                  </div>
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                      <h6>
                                        <span>SRO Name</span>Ramu
                                      </h6>
                                      <h6 className="justify-content-end  Property-details-card-text">
                                        <span>Village Name</span>Kankipadu
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                      <h6>
                                        <span>Survey No.</span>1
                                      </h6>
                                      <h6 className="justify-content-end ">
                                        <span>Sub-Survey No.</span>122A
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={3} md={6} className="mb-3">
                                <div className="card">
                                  <div className="cardHeader d-flex align-items-center justify-content-between">
                                    <h5>Schedule 1</h5>
                                    <h5>Registration Type - Urban</h5>
                                  </div>
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                      <h6>
                                        <span>SRO Name</span>Ramu
                                      </h6>
                                      <h6 className="justify-content-end  Property-details-card-text">
                                        <span>Village Name</span>Kankipadu
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                      <h6>
                                        <span>Survey No.</span>1
                                      </h6>
                                      <h6 className="justify-content-end ">
                                        <span>Sub-Survey No.</span>122A
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                            </div>
                          </Row>
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
              <Row className="mt-4">
                <Col lg={2} md={2} xs={12}>
                  <TableInputText type="number" name="noofsheets" value={''} label={"no of sheets"} errorMessage={"No of sheets is Required"} required={true} disabled={false} maxLength={2} onChange={onChangeHandlerInputs} />
                  {/* <Form.Floating>
                    <Form.Control
                      id="floatingInputCustom"
                      placeholder="No of Sheets"
                      autoComplete="off"
                      name="noofSheets"
                      onChange={onChangeHandlerInputs}
                      value={inputs.noofSheets}
                      maxLength={5}
                    />
                    {noofSheets && <Form.Text className="text-danger">{noofSheets}</Form.Text>}
                    <Form.Label htmlFor="floatingInputCustom">
                      No of Sheets
                    </Form.Label>
                  </Form.Floating> */}
                </Col>
                <Col lg={2} md={2} xs={12}>
                  <div >
                    <button className="bluebuttonclass float-none"
                      onClick={onClickHandler}
                    >Start Scan</button>
                    <MyVerticallyCenteredModal
                      show={modalShow}
                      onHide={() => setModalShow(false)}
                    />
                  </div>
                </Col>
                <Col lg={8} md={8} xs={12}></Col>
              </Row>
            </div>
          </div>
        </div>
      </div></>
  );
};
export default Scanning;
