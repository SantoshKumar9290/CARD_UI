import React, { useEffect } from "react";
import Head from "next/head";
import { Col, Form, Row } from "react-bootstrap";
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Image from "next/image";

function AcknowledgementPrint() {
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const ackValues = ['8496(0)', '20/10/2022', 'Rs.100', '20/10/2022', '5', 'T.Rajashekar', 'Ch.Jayadev', 'Anywhere', '01', '01', '01']

    const displayDetails = (keys, values) => {
        return (
            <div className='d-flex justify-content-between my-3'>
                <div className='' >{keys}</div>
                <div  className='fw-bold text-center w-25'><span>{values}</span></div>
            </div>
        )
    }

    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>AcknowledgementPrint</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>Acknowledgement Print</h4>
                        </div>
                        <div className="pageTableContainer pageTableMain">
                            <Row>
                                <Col lg={4} md={12} sm={12} ></Col>
                                <Col lg={4} md={12} sm={12} className="mb-2">
                                    <TableInputText type="text" name="fromacknowledgement" label={"From Acknowledgement No"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />

                                </Col>
                                <Col lg={4} md={12} sm={12} ></Col>
                            </Row>
                            <Row>
                                <Col lg={4} md={12} sm={12} ></Col>
                                <Col lg={4} md={12} sm={12} className="mb-2" >
                                    <TableInputText type="text" name="toacknowledgement" label={"From Acknowledgement No"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />

                                </Col>
                                <Col lg={4} md={12} sm={12} ></Col>
                            </Row>
                            <Row>
                                <Col lg={4} md={12} sm={12} ></Col>
                                <Col lg={4} md={12} sm={12} className="mb-2" >
                                    <TableDropDown required={true}
                                    options={[
                                        { value: 0, label: "2023" },
                                        { value: 1, label: "2024" },
                                        { value: 2, label: "2025" },
                                        { value: 3, label: "2026" },
                                    ]}
                                    name={"Year"} keyName={"value"} keyValue={"value"} label={"Year"} errorMessage={""} disabled={false} onChange={undefined} value={""} />
                                </Col>
                                <Col lg={4} md={12} sm={12} ></Col>
                            </Row>
                            <Row>
                                <Col lg={5} md={5} sm={12} ></Col>
                                <Col lg={1} md={1} sm={12} className="d-flex align-items-center pageNextBtn mx-2 mt-2" >
                                    <Button  onClick={handleShow} className="next mb-4 ">View</Button>
                                </Col>
                                <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                <Modal.Title>Acknowledgement Print</Modal.Title>
                </Modal.Header>
                <Modal.Body className="justify-content-center p-4">

                    <div> <Image  alt="Image" width={500} height={90} src="/card/images/headerImage.svg" />  </div>
                    <div className='headingcheckslip text-center'>Check Slip No. 1234 By SRO</div>
                    {displayDetails("Acknowledgement No", ackValues[0])}
                    {displayDetails("Date & Time", ackValues[1])}
                    {displayDetails("Stamp Borne By Documents", ackValues[2])}
                    {displayDetails("Presentation Date", ackValues[3])}
                    {displayDetails("Total No. of Sheets", ackValues[4])}
                    {displayDetails("Presented By", ackValues[5])}
                    {displayDetails("Nominee", ackValues[6])}
                    {displayDetails("Reg Type", ackValues[7])}
                    {displayDetails("Major", ackValues[8])}
                    {displayDetails("Minor", ackValues[9])}
                    {displayDetails("No of Schedule", ackValues[10])}
                    <Row className='text-center'>
                        <Col>
                    <button className='digital-sign-btn-enable w-25 '>Print</button>
                    </Col>
                    </Row>
                </Modal.Body>
            </Modal>
                                <Col lg={1} md={1} sm={12} className="d-flex align-items-center pageNextBtn pageNextBtn1 mt-2">

                                    <Button className="clear mb-4 ">Clear</Button>
                                </Col>
                                <Col lg={5} md={5} sm={12} ></Col>
                            </Row>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default AcknowledgementPrint;
