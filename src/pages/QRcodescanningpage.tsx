import Head from "next/head";
import React, { useEffect, useState, useRef } from "react";
import { Col, Container, Nav, Row, Table } from "react-bootstrap";
import { CallingAxios, CheckStorageData, ShowAlert } from "../GenericFunctions";
import { UsegetQRcode } from "../axios";
import { useReactToPrint } from "react-to-print";

const tabContent = {
  tab1: (
    <ul>
      <li><b>Download</b> the QR code from <b>SR Login</b>.<br />[SR లాగిన్ నుండి QR కోడ్‌ను డౌన్‌లోడ్ చేయండి.]</li>
      <li><b>Scan</b> the QR code through <b>Mobiles</b>.<br />[మొబైల్‌ల ద్వారా QR కోడ్‌ను స్కాన్ చేయండి.]</li>
      <li>Click on <b>Book a Slot</b> button.<br />[బుక్ ఎ స్లాట్ బటన్ పై క్లిక్ చేయండి.]</li>
      <li><b>Enter</b> the <b>Application ID</b>.<br />[అప్లికేషన్ ఐడి‌ని ఎంటర్ చేయండి.]</li>
      <li><b>Select</b> the <b>Slot Booking</b> date and available slots.<br />[స్లాట్ బుకింగ్ తేదీ మరియు అందుబాటులో ఉన్న స్లాట్‌లను ఎంచుకోండి.]</li>
      <li><b>Verify</b> the slot by entering <b>Aadhar/Mobile OTP</b>.<br />[ఆధార్/మొబైల్ OTPని ఎంటర్ చేసి స్లాట్‌ను వెరిఫై చేయండి.]</li>
      <li><b>Confirm</b> the slot booking by entering <b>IGRS PDE/CFMS Challan</b> with <b>SD</b>, <b>RF</b> and <b>UC</b>.<br />[IGRS PDE/CFMS చలాన్‌ను SD, RF, మరియు UCతో పాటు ఎంటర్ చేసి స్లాట్ బుకింగ్‌ను కాన్ఫర్మ్ చేయండి.]</li>
    </ul>
  ),
  tab2: (
    <ul>
      <li><b>Download</b> the QR code from <b>SR Login</b>.<br />[SR లాగిన్ నుండి QR కోడ్‌ను డౌన్‌లోడ్ చేయండి.]</li>
      <li><b>Scan</b> the QR code through <b>Mobiles</b>.<br />[మొబైల్‌ల ద్వారా QR కోడ్‌ను స్కాన్ చేయండి.]</li>
      <li>Click on <b>Reschedule</b> button.<br />[రీషెడ్యూల్ బటన్ పై క్లిక్ చేయండి.]</li>
      <li><b>Enter</b> the <b>Reschedule Application ID</b>.<br />[రిస్కెడ్యూల్ అప్లికేషన్ ఐడి‌ని ఎంటర్ చేయండి.]</li>
      <li><b>Pay</b> the <b>Reschedule Payment</b>.<br />[రిస్కెడ్యూల్ చెల్లింపును చెల్లించండి.]</li>
      <li><b>Verify</b> the payment after payment is completed.<br />[చెల్లింపు పూర్తైన తర్వాత వెరిఫై చేయండి.]</li>
      <li><b>Select</b> <b>Reschedule Date</b> and <b>Confirm</b> the reschedule with <b>Aadhar/Mobile OTP</b>.<br />[రిస్కెడ్యూల్ తేదీని ఎంచుకుని, ఆధార్/మొబైల్ OTPతో రిస్కెడ్యూల్‌ను కాన్ఫర్మ్ చేయండి.]</li>
    </ul>
  ),
};

const QRcodescanningpage = () => {
  const [LoginDetails, setLoginDetails] = useState({
    SR_NAME: "",
    EMPL_NAME: "",
    EMPL_Data: "",
    SR_CODE: "",
  });
  const [qrCode, setQrcode] = useState<any>();
  const PDF = useRef();
  const [qrUrl, setqrUrl] = useState("");
  const [activeTab, setActiveTab] = useState("tab1");

  const handleSelect = (tabKey: string | null) => {
    setActiveTab(tabKey || "tab1");
  };

  useEffect(() => {
    const Memory = CheckStorageData(["loginDetails"]);
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0]);

      if (Memory[0]?.SR_CODE) {
        const fetchQRCode = async () => {
          let result: any = await CallingAxios(
            UsegetQRcode({ sroCode: Memory[0].SR_CODE })
          );
          setQrcode(result.data);
          setqrUrl(result.url);
          console.log(result, "result");
        };

        fetchQRCode();
      }
    }
  }, []);

  const handleDownload = useReactToPrint({
    content: () => PDF.current,
    documentTitle: "QR Page",
  });

  return (
    <div>
      <Head>
        <title>QR Code Scanning - CARD</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
      <Container>
        <div className="slotBookingCon" ref={PDF}>
          <Row>
            <Col lg={12} md={12} xs={12}>
              <div>
                <h5 className="nameQR mt-0">
                  Now Document Registration Process Made Easy
                </h5>
              </div>
            </Col>
          </Row>

          <div className="tableWithPagination mt-3">
            <div className=" scanningpageCon">
              <div className=" steps-section">
                <div className="print-content">
                  <Row>
                    <Col
                      lg={6}
                      md={12}
                      xs={12}
                      className="scanningpagestepsInfo qr-section1"
                      style={{ background: "#ebf3f6" }}
                    >
                      <div className="d-flex justify-content-between align-items-center flex-wrap mb-2">
                        <Nav
                          variant="pills"
                          activeKey={activeTab}
                          onSelect={handleSelect}
                          className="tab-buttons flex-wrap"
                        >
                          <Nav.Item>
                            <Nav.Link eventKey="tab1">
                                Book a slot by QR code
                            </Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey="tab2">
                              Reschedule slot by QR code
                            </Nav.Link>
                          </Nav.Item>
                        </Nav>
                      </div>

                      <div className="scanningpagesteps mt-3 fade-in-anim">
                        {tabContent[activeTab as keyof typeof tabContent]}
                      </div>
                    </Col>
                    <Col lg={6} md={12} xs={12} className="qr-section">
                      <div>
                        <Col lg={12} md={12} xs={12}>
                          <Row>
                            <Col
                              lg={12}
                              md={12}
                              xs={12}
                              className="text-end no-print"
                            >
                              {" "}
                              <button
                                onClick={handleDownload}
                                className="Verifybtn"
                              >
                                Download QR Page
                              </button>
                            </Col>
                          </Row>
                          <Row>
                            <Col lg={12} md={12} xs={12}>
                              <div className="noticePageInfoMain">
                                <div
                                  className="noticePageInfo scanningpageInfo"
                                  style={{ padding: "20px 20px" }}
                                >
                                  <div className="noticePageinfoText scanningpageText scanningimgText">
                                    <h4 className="text-center">
                                      QR Code Image (SRO -{" "}
                                      {LoginDetails.SR_CODE})
                                    </h4>
                                  </div>
                                  <div>
                                    <Row>
                                      <div className="text-center qrImage">
                                        <div>
                                          <img src={qrCode} alt={"QR Code"} />
                                        </div>
                                        <div className="qr-url-container no-print">
                                          <a
                                            href={qrUrl}
                                            className="text-primary"
                                            target="_blank"
                                            rel="noreferrer"
                                          >
                                            {qrUrl}
                                          </a>
                                        </div>
                                      </div>
                                    </Row>
                                  </div>
                                </div>
                              </div>
                            </Col>
                          </Row>
                        </Col>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </div>

            <div className="slotTextline">
              <Row>
                <Col lg={12} md={12} xs={12}>
                  <div className="pageTableMain mb-4">
                    <div className="tableWithPagination">
                      <div className="table-responsive">
                        <div>
                          <h5 className="nameQR slotBookingText mt-0">
                            Slot Booking Timings
                          </h5>
                        </div>
                        <Table className="tableData listData tableheadBg table table-responsive text-center slotBookingTable mb-4">
                          <thead>
                            <tr>
                              <th rowSpan={2}>
                                S.No <br />
                                [క్రమ సంఖ్య]
                              </th>
                              <th rowSpan={2}>
                                Slot Booking Timings <br />
                                [స్లాట్ బుకింగ్ సమయాలు]
                              </th>
                              <th rowSpan={2}>
                                Each Slot Timing <br />
                                [ప్రతి స్లాట్ సమయం]
                              </th>
                              <th colSpan={2}>
                                No. of Slots per Hour <br />
                                [గంటకు స్లాట్ల సంఖ్య]
                              </th>
                              <th rowSpan={2}>
                                Doc. Presentation Time at SRO <br />
                                [SRO వద్ద పత్రాల సమర్పణ సమయం]
                              </th>
                            </tr>
                            <tr>
                              <th>SRO</th>
                              <th>R.O</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              {
                                id: 1,
                                timing: "10.30 AM – 11.30 AM",
                                sroslots: 6,
                                roslots: 12,
                              },
                              {
                                id: 2,
                                timing: "11.30 AM – 12.30 PM",
                                sroslots: 6,
                                roslots: 12,
                              },
                              {
                                id: 3,
                                timing: "12.30 PM – 1.00 PM",
                                sroslots: 3,
                                roslots: 6,
                              },
                              {
                                id: 4,
                                timing: "1.30 PM – 2.30 PM",
                                sroslots: 6,
                                roslots: 12,
                              },
                              {
                                id: 5,
                                timing: "2.30 PM – 3.30 PM",
                                sroslots: 6,
                                roslots: 12,
                              },
                              {
                                id: 6,
                                timing: "3.30 PM – 4.30 PM",
                                sroslots: 6,
                                roslots: 12,
                              },
                              {
                                id: 7,
                                timing: "4.30 PM – 5.30 PM",
                                sroslots: 6,
                                roslots: 12,
                              },
                            ].map(({ id, timing, sroslots, roslots }) => (
                              <tr key={id}>
                                <td>{id}</td>
                                <td>{timing}</td>
                                <td>10 Mins</td>
                                <td>{sroslots}</td>
                                <td>{roslots}</td>
                                <td>
                                  Starts at {timing.split("–")[0]} and Ends At{" "}
                                  {timing.split("–")[1]}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default QRcodescanningpage;