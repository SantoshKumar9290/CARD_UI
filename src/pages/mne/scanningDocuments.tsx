import React, { useState, useEffect } from "react";
import Image from "next/image";
import Head from "next/head";
import { Container, Row, Col, Table, Tab, Nav, Form, Button } from "react-bootstrap";
import Stepper from '../../components/Stepper'
import Link from "next/link";
import TableInputText from "../../components/TableInputText";
const ScanningDocument = () => {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);


  const [display, setDisplay] = React.useState();
  const [FormErrors, setFormErrors] = useState<any>([]);
  const exceptThisSymbols = ["e", "E", "+", "-", "."];

  const [rYear, setrYear] = useState('')

  const [rDocNo, setrDocNo] = useState('')

  const [bookNo, setbookNo] = useState('')

  const [sro, setsro] = useState('')

  const [noOfSheets, setnoOfSheets] = useState('')


  const [data, setdata] = useState({
    sro: "",
    bookNo: "",
    rYear: "",
    rDocNo: ""
  });

  const onClickHandler = (e) => {
    e.preventDefault();
    if (data.rYear === "") {
      setrYear("Reg Year is Required.");
    } else {
      setrYear("");
    }
    if (data.bookNo === "") {
      setbookNo("Book No is Required.");
    } else {
      setbookNo("");
    }
    if (data.sro === "") {
      setsro("SRO  is Required.");
    } else {
      setsro("");
    }

    if (data.rDocNo === "") {
      setrDocNo("R Doc No is Required.")

    } else {
      setrDocNo("")
    }
  }
  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name;
    let addValue = e.target.value;
    setdata({ ...data, [addname]: addValue })
    // if (addname === "rYear") {
    //   if (addValue.length <= 4) {
    //     addValue = addValue.replace(/[a-z]/gi, "");
    //     setdata({ ...data, [addname]: addValue })
    //   }
    // }
    // if (addname === "rDocNo") {
    //   if (addValue.length <= 20) {
    //     addValue = addValue.replace(/[a-z]/gi, "");
    //     setdata({ ...data, [addname]: addValue })
    //   }
    // }
    // if (addname === "bookNo") {
    //   if (addValue.length <= 1) {
    //     addValue = addValue.replace(/[a-z]/gi, "");
    //     addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //     setdata({ ...data, [addname]: addValue })
    //   }
    // }
    // if (addname === "sro")
    //  {
    //   if (addValue.length <= 15) 
    //   {
    //     addValue = addValue.replace(/[0-9]./gi, "");
    //     addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //     setdata({ ...data, [addname]: addValue })
    //   }
    // }
    
  }
  return (
    <div><div><Stepper showReason3={true} /></div>
      <Stepper showReason={false} />
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Scanning Documents - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="active partyDetails">Scanning</button>
            </div>
            <div className="pageTableContainer mt-3">
              <Row className="mb-3">
                <Col lg={3} md={3} xs={12} className="mb-3">
                  <TableInputText type="text" name="sro" value={data.sro}  label={"SRO"}  errorMessage={"SRO is Required"} required={true} maxLength={1} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                  {/* <Form.Floating>
                    <FormControlTextBox 
                        type="text" 
                        name="sro" 
                        value={data.sro}
                        placeholder="SRO"
                        autoComplete="off"
                        required={true} 
                        disabled={false} 
                        maxLength={20} 
                        onChange={onChangeHandlerInputs} 
                        onKeyDown={e => exceptThisSymbols.includes(e.key) && e.preventDefault()}
                    />
                    <Form.Label htmlFor="floatingInputCustom">SRO</Form.Label>
                  </Form.Floating> 
                  {sro && <Form.Text className="text-danger">{sro}</Form.Text>} */}
                </Col>
                <Col lg={3} md={4} xs={12} className="mb-3">
                  <TableInputText type="number" name="bookNo" value={data.bookNo} label={"Book No"} errorMessage={"Book No is Required"} required={true} disabled={false} maxLength={1} onChange={onChangeHandlerInputs} dot={false} />
                  {/* <Form.Floating>
                    <TableInputText 
                        type="number" 
                        name="bookNo" 
                        value={data.bookNo}
                        placeholder="Book No"
                        autoComplete="off"
                        required={true} 
                        disabled={false} 
                        maxLength={20} 
                        // onChange={onChangeHandlerInputs} 
                        // onKeyDown={e => exceptThisSymbols.includes(e.key) && e.preventDefault()}
                    />
                    <Form.Label htmlFor="floatingInputCustom">Book No</Form.Label>
                  </Form.Floating>
                  {bookNo && <Form.Text style={{ color: "red" }}>{bookNo}</Form.Text>} */}
                </Col>
                <Col lg={3} md={3} xs={12} className="mb-3">

                  <TableInputText type="number" name="rYear" value={data.rYear}  label={"R Year"} errorMessage={"Reg Year is Required"} required={true} disabled={false} maxLength={4} onChange={onChangeHandlerInputs} dot={false} />
                  {/* <Form.Floating>
                    <FormControlTextBox 
                      type="number" 
                      name="rYear" 
                      value={data.rYear}
                      placeholder="R Year"
                      autoComplete="off"
                      required={true} 
                      disabled={false} 
                      maxLength={20} 
                      onChange={onChangeHandlerInputs} 
                      onKeyDown={e => exceptThisSymbols.includes(e.key) && e.preventDefault()}
                    />
                    <Form.Label htmlFor="floatingInputCustom">R Year</Form.Label>
                  </Form.Floating>
                  {rYear && <Form.Text style={{ color: "red" }}>{rYear}</Form.Text>} */}
                </Col>
                <Col lg={3} md={4} xs={12} className="mb-3">
                  <TableInputText type="number" name="rDocNo" value={data.rDocNo} label={"R Doc No"} errorMessage={"R Doc No is Required"} required={true} disabled={false} maxLength={8} onChange={onChangeHandlerInputs} dot={false} />
                  {/* <Form.Floating>
                  <FormControlTextBox 
                      type="number" 
                      name="rDocNo" 
                      value={data.rDocNo}
                      placeholder="R Doc No"
                      autoComplete="off"
                      required={true} 
                      disabled={false} 
                      maxLength={20} 
                      onChange={onChangeHandlerInputs} 
                      onKeyDown={e => exceptThisSymbols.includes(e.key) && e.preventDefault()}
                    />
                    <Form.Label htmlFor="floatingInputCustom">
                      R Doc No
                    </Form.Label>
                  </Form.Floating>
                  {rDocNo && <Form.Text style={{ color: "red" }}>{rDocNo}</Form.Text>} */}
                </Col>
              </Row>
              <div className="boder_down">
                <Row className="device_space_a">
                  <Col lg={6} md={6} xs={6} className="device_space">
                    <h4 className="pt-3">Scanned Pages</h4>
                  </Col>
                  <Col lg={6} md={6} xs={6} className="pt-3 device-space-b">
                    <div className="form-check-checkbox">
                      <input className="form-check-input mt-2" type="checkbox" value="" id="flexCheckDefault" />
                      <label className="form-check-label " htmlFor="flexCheckDefault">
                        <h4 className="scale">Grey Scale</h4>  </label>
                    </div>
                  </Col>
                </Row>
                <Row className="m-4 ">
                  <Col lg={5} md={5} xs={12} className="mb-3 document_a LeftScanningDoc">
                    <Row className="mb-4 stable_img">
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image 
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6>1</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc2.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >2</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc3.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >3</h6>
                        </Col>
                      </Col>
                    </Row>
                    <Row className="mb-4 stable_img">
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc4.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center" >
                          <h6 >4</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >5</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc3.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >6</h6>
                        </Col>
                      </Col>
                    </Row>
                    <Row className="mb-4 stable_img">
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >7</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc3.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >8</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc3.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center" >
                          <h6 >9</h6>
                        </Col>
                      </Col>
                    </Row>
                    <Row className="mb-4 stable_img">
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc4.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6 >10</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6>11</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6>12</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6>13</h6>
                        </Col>
                      </Col>
                      <Col lg={4} md={4} xs={12} className="mb-3">
                        <Image
                        alt="Image"
                          width={117}
                          height={175}
                          src="/images/doc 1.svg"
                        />
                        <Col lg={8} md={8} xs={12} className="text-center">
                          <h6>14</h6>
                        </Col>
                      </Col>
                    </Row>
                  </Col>
                  <Col>
                  </Col>
                  <Col lg={6} md={6} xs={12} className="mb-3 document_a">
                    <div className="stage_a">
                      <Image 
                      alt="Image"
                        width={785}
                        height={1050}
                        src="/images/stampdoc.svg"
                      />
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col lg={6} md={6} xs={6} className="mb-3">
                  </Col >
                  <Col lg={6} md={6} xs={6} className="mb-3">
                    <Row className="justyfy_a">
                      <Col lg={12} md={12} xs={12}>
                        <div className='pageNextBtn d-flex float-end mx-4'>
                          <Button className="clear ">Rescan this page</Button>
                          <Button className="clear ">Reject</Button>
                          <Link href={"/mne/scanningUpload"}>
                            <Button className='next'>Save</Button>
                          </Link>
                        </div>
                      </Col>
                      <div>
                        <Container>
                          <div className="modal" id="documentscanning" aria-labelledby="alertLabel" aria-hidden="true">
                            <div className="modal-dialog modal-dialog-centered modal-md">
                              <div className="modal-content">
                                <div className="modal-header">
                                  <h5 className="modal-title" id="alertLabel">Document Scanning</h5>
                                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                    <Image alt="Image" width={20} height={20} src="/images/popup-close.svg" />
                                  </button>
                                </div>
                                <div className="modal-body">
                                  <Container>
                                    <Row className="text-center  ">
                                      <Col lg={12} md={12} xs={12}>
                                        <Image alt="Image" width={40} height={40} src="/images/Print.svg" />
                                      </Col>
                                    </Row>
                                    <Row>
                                      <Col className="text-center ">
                                        Scanning Page 02..
                                      </Col>
                                    </Row>
                                  </Container>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Container>
                      </div>
                      <Col lg={2} md={2} xs={12}>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div></div>
  );
};
export default ScanningDocument;
