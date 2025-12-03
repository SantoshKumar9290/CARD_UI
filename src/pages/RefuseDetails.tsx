import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Row, Col, Table, Tab, Nav, Form, Accordion, Modal, Button, Tooltip, OverlayTrigger, Container, ModalBody } from "react-bootstrap";
import TableInputText from "../components/TableInputText";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckDevice, CheckStorageData, DateFormator, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../GenericFunctions";
import { UseGetAssignPartyDetails, UseGetAssignPropertyDetails, UseGetRefuseDetails, UseSubmitAssigning } from "../axios";
import TableDropDown from "../components/TableDropDown";
import CheckBox from "../components/CheckBox";
import Image from 'next/image';
const RefuseDetails = () => {
  const router = useRouter()
  const lastColumn = [(
    <>
      <small>Total</small>
      <h3>2300</h3>
    </>
  ),
  ];
  const [inputs, setinputs] = useState({ RegDate: "" });
  const [SelectedassignDetails, setSelectedassignDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", REG_DOC1: "", REG_DOC2: "", DATE: "", P_DATE: "", rdoctNo: "", refuseDueTo: "", refuseReason: "" })
  const [ErrorSelectedassignDetails, setErrorSelectedassignDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", REG_DOC1: "", REG_DOC2: "", DATE: "" })
  const [PartyDetails, setPartyDetails] = useState([]);
  const [PropertyDetails, setPropertyDetails] = useState([])
  const [show, setShow] = useState(false);
  const [refusecomment, setRefusecomment] = useState('')
  const [refusedropdowncomment, setRefusedropdowncomment] = useState('')
  const [selected, setSelected] = useState(false);
  const [selectedRows, setSelectedRows] = useState([false]);
  const [selectAll, setSelectAll] = useState(false);
  const [selectSingle, setselectSingle] = useState(false);
  const [refuseShow, setrefuseShow] = useState(false);
  const refuseHandleClose = () => {
    setSelectedassignDetails({ ...SelectedassignDetails, refuseDueTo: "", refuseReason:'' });
    setrefuseShow(false); };
  const refuseHandleShow = () => setrefuseShow(true);
  const [refusalpopupshow, setrefusalpopupshow] = useState(false);
  const handlerefuseClose = () => setrefusalpopupshow(false);
  const handlerefuseShow = () => setrefusalpopupshow(true);
  const [rdoctrecived, setrdoctrecived] = useState<any>();
  const refuserowStyle = {
    backgroundColor: selectedRows ? '#d9d9d9' : 'transparent',
  };
  const rowStyle = {
    backgroundColor: selected ? '#d9d9d9' : 'transparent',
  };
  const handleShow = async () => {
    if (SelectedassignDetails.DATE == "") {
      ShowAlert(false, "Date is Mendatory", "");
      return;
    }
    let data = {
      srCode: SelectedassignDetails.SR_CODE,
      bookNo: SelectedassignDetails.BOOK_NO,
      docNo: SelectedassignDetails.DOCT_NO,
      regYear: SelectedassignDetails.REG_YEAR,
      redoctNo1: Number(SelectedassignDetails.REG_DOC1),
      redoctNo2: Number(SelectedassignDetails.REG_DOC2),
      rDate: DateFormator(SelectedassignDetails.DATE, "hex/dd-mm-yyyy")
    }
    let result: any = await CallingAxios(UseSubmitAssigning(data));
    if (result.status) {
      CallUpdateCashApplicationStatus(SelectedassignDetails, "Status Update Failed", "R", "Regular No Assign Successfully", "/assigningVerification");
    }
    else {
      ShowAlert(false, result.message, "", 4000);
    }
  };
  const [buttontoenable, setbuttontoenable] = useState(false);
  const [LoginData, setLoginData] = useState({})
  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      setLoginData(Memory[0]);
      if (!Memory[1]) {
        ShowAlert(false, "Please Select Application", "/assigningVerification")
      }
      else {
        let data: any = Memory[1];
        if (data) { setSelectedassignDetails(data); }
        CallGetAssignPartyDetails(data);
        CallGetAssignPropertyDetails(data);
      }
    }
  }, [])
  const CallGetAssignPartyDetails = async (PendingAssign) => {
    let data = {
      srCode: PendingAssign.SR_CODE,
      bookNo: PendingAssign.BOOK_NO,
      docNo: PendingAssign.DOCT_NO,
      regYear: PendingAssign.REG_YEAR,
    }
    let result = await CallingAxios(UseGetAssignPartyDetails(data))
    if (result.status) {
      setPartyDetails(result.data);
    }
  }
  const CallGetAssignPropertyDetails = async (PendingAssign) => {
    let data = {
      srCode: PendingAssign.SR_CODE,
      bookNo: PendingAssign.BOOK_NO,
      docNo: PendingAssign.DOCT_NO,
      regYear: PendingAssign.REG_YEAR,
    }
    let result = await CallingAxios(UseGetAssignPropertyDetails(data))
    if (result.status) {
      setPropertyDetails(result.data);
    }
  }
  const ErrorHandler = (e) => {
    let addValue = e.target.value;
    let addName = e.target.name;
    let ErrorDetails = { ...ErrorSelectedassignDetails }
    if (addName == "REG_DOC2") {
      if ((SelectedassignDetails.REG_DOC1 == addValue) && addValue != "") {
        ErrorDetails[addName] = "";
        setbuttontoenable(true)
      }
      else {
        ErrorDetails[addName] = "Field should match Reg Doc Number";
        setbuttontoenable(false)
      }
    }
    else if (addName == "REG_DOC1") {
      if ((SelectedassignDetails.REG_DOC2 == addValue) && addValue != "") {
        ErrorDetails["REG_DOC2"] = "";
        setbuttontoenable(true)
      }
      else {
        ErrorDetails["REG_DOC2"] = "Field should match Reg Doc Number";
        setbuttontoenable(false)
      }
    }
    setErrorSelectedassignDetails({ ...ErrorDetails })
  }
  const Onchange = async (e: any) => {
    let addValue = e.target.value;
    let addName = e.target.name;
    setRefusecomment(addValue);
    console.log(addValue, 'poiuytrew');
    switch (addValue) {
      case 'I. Section 19':
        setRefusedropdowncomment('Document is written in a language which is not understood by Registering officer.');
        break;
      case 'II. Section 20':
        setRefusedropdowncomment('Document requires attestation for unattested interlineations, blanks, erasures or alterations.');
        break;
      case 'III. Section 21(1) to (3) & Section 22':
        setRefusedropdowncomment(' Description of property is insufficient to identify.');
        break;
      case 'IV. Section 21(4)':
        setRefusedropdowncomment(' Document is unaccompanied by a copy or plan or map which is contains.');
        break;
      case 'V. Section 36':
        setRefusedropdowncomment(' Date of execution is not stated in the document. ');
        break;
      case 'VI. Section 23, 24,25, 26,72,75 & 77':
        setRefusedropdowncomment(' Document is presented after prescribed time.');
        break;
      case 'VII. Section 32, 33, 40 & 43':
        setRefusedropdowncomment(' Document presented by a person who has no right to present it.');
        break;
      case 'VIII. Section 34':
        setRefusedropdowncomment(' The executing parties ( assigns, representatives, agents failed to appear within the prescribed time.');
        break;
      case 'IX. Section 34 & 43':
        setRefusedropdowncomment(' Registering officer is not satisfied as to the identity of a person appearing before him who alleges, that he executed the document.');
        break;
      case 'X. Section 34 & 40':
        setRefusedropdowncomment(' Registering officer is not satisfied as to  the right of a person appearing as a representative assign or agent.');
        break;
      case 'XI. Section 35':
        setRefusedropdowncomment(' Execution is denied by the executing party.');
        break;
      case 'XII. Section 35':
        setRefusedropdowncomment('Executing party is a Minor, an Idiot or Lunatic.');
        break;
      case 'XIII. Section 35':
        setRefusedropdowncomment(' Execution is denied by representatives, assign, or agent of a deceased person by whom document property to have been executed.');
        break;
      case 'XIV. Section 35 & 41':
        setRefusedropdowncomment(' Death of a person who has executed the document is not proved.');
        break;
      case 'XV. Section 41':
        setRefusedropdowncomment(' Fact of execution is not satisfied by Registering officer in case of Will or Authority to adopt presented after death.');
        break;
      case 'XVI. Section 25, 34, 80':
        setRefusedropdowncomment(' Prescribed fee has not been paid.');
        break;
        case 'XVII. Section 22A':
        setRefusedropdowncomment('Prohibited property under section 22A of Registration ACT.');
        break;
        
      default:
    }
    let tempDetails = { ...SelectedassignDetails }
    setSelectedassignDetails({ ...tempDetails, [addName]: addValue });
    ErrorHandler(e);
  }


  const tableData = [
    {
      code: "01-TS",
      description: "Stamp Duty",
      amounttoPay: "6000",
      byCFMS: "745",
      byStock: "257",
      byCFMSStock: "978",
      byCash: "432",
      byDD: "123",
    },
    {
      code: "02-US",
      description: "Transfer Fee",
      amounttoPay: "1000",
      byCFMS: "999",
      byStock: "457",
      byCFMSStock: "378",
      byCash: "657",
      byDD: "610",
    },
    {
      code: "03-SD",
      description: "Register Fee",
      amounttoPay: "2000",
      byCFMS: "345",
      byStock: "232",
      byCFMSStock: "978",
      byCash: "565",
      byDD: "342",
    },
    {
      code: "04-TS",
      description: "User Charges",
      amounttoPay: "3000",
      byCFMS: "125",
      byStock: "676",
      byCFMSStock: "478",
      byCash: "787",
      byDD: "787",
    },
    {
      code: "",
      description: "",
      amounttoPay: lastColumn,
      byCFMS: lastColumn,
      byStock: lastColumn,
      byCFMSStock: lastColumn,
      byCash: lastColumn,
      byDD: lastColumn,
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
  const onChange = (e, index) => {
    let list = [...PropertyDetails];
    let tempDetails = list[index];
    let addName = e.target.name;
    let addValue = e.target.value;
    let selectvalue = !selectSingle;
    setselectSingle(selectvalue);
    if (addName == "checked") {
      addValue = tempDetails?.checked ? !tempDetails.checked : true;
      setSelectAll(false);
    }
    tempDetails = { ...tempDetails, [addName]: addValue }
    list[index] = tempDetails;
    setPropertyDetails(list);
  }
  const selectAllaction = () => {
    let value = !selectAll;
    setSelectAll(value);
    let list = [];
    PropertyDetails.map((Property: any, index: number) => {
      list.push({ ...Property, checked: value })
    })
    setPropertyDetails(list);
  }
  const PartyCard = (TYPE, NAME, AADHAR, R_CODE, R_NAME, PHONE_NO, ADDRESS_NEW) => {
    return (
      <Col lg={4} md={10} className="mb-3 PartyCon">
        <div className="card cardPartdetails">
          <div className="cardHeader d-flex align-items-center justify-content-between PropertyScrollBar">
            <h5>Presentant - <span>{TYPE}</span> </h5>
          </div>
          <div className="cardBody">
            <Row>
              {/* <Col lg={4} md={4} xs={12}> <img src="/card/images/party-executantimg.jpg" /> </Col> */}
              <Col lg={8} md={8} xs={12}>
                <Row>
                  <div className="d-flex align-items-center mb-3">
                    <Col lg={9} md={6} xs={6}> <h6> <span>Name</span>{NAME} </h6> </Col>
                    <Col lg={6} md={6} xs={6}><h6 className="justify-content-end"><span>Aadhaar No.</span>{AADHAR}</h6></Col>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <Col lg={9} md={6} xs={6}><h6> <span>Relation</span>{R_CODE + "/o " + R_NAME}</h6></Col>
                    <Col lg={6} md={6} xs={6}><h6 className="justify-content-end"><span>Mobile Number</span>{PHONE_NO}</h6></Col>
                  </div>
                </Row>
                <div className="d-flex align-items-center">
                  <Col lg={12} md={12} xs={12}><h6><span>Address</span>{ADDRESS_NEW}</h6></Col>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </Col>
    )
  }
  const checkboxchecked = async () => {
    let status = false;
    await PropertyDetails.map((Property: any, index: any) => {
      if (Property.checked && status == false) {
        status = true;
        return;
      }
    })
    return status;
  }
  const PendingDocumentAction = async () => {
    let checkvalue = await checkboxchecked();
    if (checkvalue) {
      refuseHandleShow();
    }
    else {
      ShowAlert(false, "please select a row", "")
    }
  }

  const handleRefuseModalDetails = async (SelectedassignDetails) => {
    const finalRefuseReason = SelectedassignDetails.refuseReason === "Others" ? SelectedassignDetails.refuseDueTo.trim() : `${refusedropdowncomment} -- ${SelectedassignDetails.refuseDueTo?.trim() || ''}`;
    let data = {
      srCode: SelectedassignDetails.SR_CODE,
      bookNo: SelectedassignDetails.BOOK_NO,
      doctNo: SelectedassignDetails.DOCT_NO,
      regYear: SelectedassignDetails.REG_YEAR,
      scheduleNo: selectAll == true ? "" : '',
      refuseType: 'F',
      refuseBy: '3',
      // refuseDueTo: SelectedassignDetails.refuseReason == "Others"? SelectedassignDetails.refuseDueTo: SelectedassignDetails.refuseReason,
      // refuseDueTo:`${refusedropdowncomment}--
      //  ${SelectedassignDetails.refuseDueTo}`,
      refuseDueTo:finalRefuseReason
    }
    
    if (!SelectedassignDetails.refuseReason) {
      ShowAlert(false, "Please select a reason to refuse", "");
      return;
    }  
    if (SelectedassignDetails.refuseReason === "Others" &&  (!SelectedassignDetails.refuseDueTo || SelectedassignDetails.refuseDueTo.trim() === "") ) {
      ShowAlert(false, "Please enter reason to Refuse", "");
      return;
    }
    else {
      let result = await CallingAxios(UseGetRefuseDetails(data))
      
    setrdoctrecived(result.data);
      handlerefuseShow();
      refuseHandleClose();
      await new Promise(resolve => setTimeout(resolve, 3000));
      cleardata();
      router.push('/RefuseDocumentLanding');
    }
  }
  const [proceed, setproceed] = useState(false);
  const [clear, setclear] = useState(true);
  const cleardata = () => {
    setSelectedassignDetails({ ...SelectedassignDetails, refuseDueTo: "" })
    setproceed(false)
    setclear(true)
  }
  const popupclose=()=>{
    refuseHandleClose();
  }
  return (
    <>
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Refuse Details - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="active partyDetails">Refuse Details</button>
            </div>
            <div className="pageTableContainer mt-4">
              <Row className="mb-4">
                <Col lg={3} md={3} xs={12} className="mb-4">
                  <TableInputText type="number" name="CSNumber" label={"CS Number"} required={true} disabled={true} value={SelectedassignDetails.DOCT_NO} onChange={Onchange} errorMessage={""} />
                </Col>
                <Col lg={3} md={4} xs={12} className="mb-4">
                  <TableInputText type="number" name="Year" label={"Year"} required={true} disabled={true} value={SelectedassignDetails.REG_YEAR} onChange={Onchange} errorMessage={""} />
                </Col>
                <Col lg={3} md={4} xs={12} className="mb-4">
                  <TableInputText type="number" name="BookNo" label={"Book No."} required={true} disabled={true} value={SelectedassignDetails.BOOK_NO} onChange={Onchange} errorMessage={""} />
                </Col>
                <Col lg={3} md={4} xs={12} className="mb-4">
                  <TableInputText type="text" name="P_DATE" label={"PRESENTER DATE"} required={true} disabled={true} value={DateFormator(SelectedassignDetails.P_DATE, "dd-mm-yyyy")} onChange={Onchange} errorMessage={""} />
                </Col>
              </Row>
              {/* <div className="mb-3">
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
                                    <span>{PartyDetails.filter((Party) => Party.PARTY_TYPE === "EX" || "AY").length}</span>Executant List
                                  </Nav.Link>
                                </Nav.Item>
                                <Nav.Item >
                                  <Nav.Link eventKey="second" >
                                    <span>{PartyDetails.filter((Party) => Party.PARTY_TYPE === "CL" || "PL").length}</span>Claimant List
                                  </Nav.Link>
                                </Nav.Item>
                              </Nav>
                            </div>
                            <Tab.Content>
                              <Tab.Pane eventKey="first">
                                <Row>
                                  <div className="PropertyScrollBar">
                                    {
                                      PartyDetails.map((Party: any, index: number) => {
                                        if (Party.PARTY_TYPE == "EX" || "AY") {
                                          return (PartyCard("Executant", Party.NAME, Party.AADHAR, Party.R_CODE, Party.R_NAME, Party.PHONE_NO, Party.ADDRESS_NEW));
                                        }
                                        else {
                                          return null;
                                        }
                                      })
                                    }
                                  </div>
                                </Row>
                              </Tab.Pane>
                            </Tab.Content>
                            <Tab.Content>
                              <Tab.Pane eventKey="second">
                                <Row>
                                  <div className="PropertyScrollBar">
                                    {
                                      PartyDetails.map((Party: any, index: number) => {
                                        if (Party.PARTY_TYPE == "CL" || "PL") {
                                          return (PartyCard("Claimant", Party.NAME, Party.AADHAR, Party.R_CODE, Party.R_NAME, Party.PHONE_NO, Party.ADDRESS_NEW));
                                        }
                                        else {
                                          return null;
                                        }
                                      })
                                    }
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
              </div> */}
              <div className="mb-3">
                <Accordion.Header className="m-3" >
                  Property Details
                </Accordion.Header>
                <div className="partyDetails propertyDetails card Refuse-Propertydetails">
                  <div className="executanttantTable ">
                    <Row >
                      <div className="">
                        <table className="tableData RefusetableInfo listData tableheadBg p-3 w-100 ">
                          <thead>
                            <tr className="w-100 text-center">
                              <th className="">
                                <div className="d-flex align-items-center ">
                                  <CheckBox onChange={() => selectAllaction()} checked={selectAll} name={""} label={""} />
                                  <span className="">If it is full</span>
                                </div>
                              </th>
                              <th className=" ">Schedule</th>
                              <th className="">Property Type</th>
                              <th className="">SRO Name</th>
                              <th className="">Village Name</th>
                              <th className="">House No.</th>
                              <th className="">Survey No.</th>
                            </tr>
                          </thead>
                          <tbody className="RefuseDetails">
                            {
                              PropertyDetails.map((Property: any, index: number, row: any) => (
                                <tr key={row.id}>
                                  <td>
                                    {/* <CheckBox checked={true} label={""} name={"checked"} onChange={(e) => onChange(e, index)} /> */}
                                    <CheckBox checked={Property.checked} label={""} name={"checked"} onChange={(e) => onChange(e, index)} />

                                  </td>
                                  <td className="text-center p-1">{Property.SCHEDULE_NO}</td>
                                  <td className="text-center p-1">{["21", "26", "44", "45", "46"].includes(Property.NATURE_USE) ? "AG" : "Non AG"}</td>
                                  <td className="text-center p-1">{Property.SRNAME}</td>
                                  <td className="text-center p-1">{Property.VILLNAME}</td>
                                  <td className="text-center p-1">{`${Property.WARD_NO ? Property.WARD_NO : '0'}-${Property.BLOCK_NO ? Property.BLOCK_NO : '0'}-${Property.DOOR_NO ? Property.DOOR_NO : '0'}`}</td>
                                  <td className="text-center p-1">{Property.SURVEY_NO}</td>
                                </tr>
                              ))
                            }
                          </tbody>
                        </table>
                      </div>
                    </Row>
                  </div>
                </div>
              </div>
              <Modal show={refuseShow} onHide={refuseHandleClose} className="refuseModel ">
                <Modal.Header closeButton>
                  <Modal.Title> Refuse Reason</Modal.Title>
                </Modal.Header>
                <Modal.Body className="justify-content-center text-center mt-4 refuseModelBody">
                  <Row className="text-center  ">
                    <Col lg={12} md={12} xs={12} className="mb-2">
                      <TableDropDown required={true} onChange={Onchange}
                        options={[
                          { value: "I. Section 19", label: "I. Section 19" },
                          { value: "II. Section 20", label: "II. Section 20" },
                          { value: "III. Section 21(1) to (3) & Section 22", label: "III. Section 21(1) to (3) & Section 22" },
                          { value: "IV. Section 21(4)", label: "IV. Section 21(4)" },
                          { value: "V. Section 36", label: "V. Section 36" },
                          { value: "VI. Section 23, 24,25, 26,72,75 & 77", label: "VI. Section 23, 24,25, 26,72,75 & 77" },
                          { value: "VII. Section 32, 33, 40 & 43", label: "VII. Section 32, 33, 40 & 43" },
                          { value: "VIII. Section 34", label: "VIII. Section 34" },
                          { value: "IX. Section 34 & 43", label: "XI. Section 34 & 43" },
                          { value: "X. Section 34 & 40", label: "X. Section 34 & 40" },
                          { value: "XI. Section 35", label: "XI. Section 35" },
                          { value: "XII. Section 35", label: "XII. Section 35" },
                          { value: "XIII. Section 35", label: "XIII. Section 35" },
                          { value: "XIV. Section 35 & 41", label: "XIV. Section 35 & 41" },
                          { value: "XV. Section 41", label: "XV. Section 41" },
                          { value: "XVI. Section 25, 34, 80", label: "XVI. Section 25, 34, 80" },
                          { value: "XVII. Section 22A", label: "XVII. Section 22A" },
                          { value: "Others", label: "Others" },
                        ]}
                        name={"refuseReason"} keyName={"label"} keyValue={"value"} errorMessage={""} disabled={false} label={"Reason for Refusing the Document"} value={SelectedassignDetails.refuseReason} />
                    </Col>
                  </Row>
                  
                  <Row>
                    <Col lg={12} md={12} xs={12}>
                      {SelectedassignDetails.refuseReason == "I. Section 19" && (<h6> Document is written in a language which is not understood by Registering officer.</h6>)}
                      {SelectedassignDetails.refuseReason == "II. Section 20" && <h6> Document requires attestation for unattested interlineations, blanks, erasures or alterations.</h6>}
                      {SelectedassignDetails.refuseReason == "III. Section 21(1) to (3) & Section 22" && <h6>Description of property is insufficient to identify.</h6>}
                      {SelectedassignDetails.refuseReason == "IV. Section 21(4)" && <h6>Document is unaccompanied by a copy or plan or map which is contains.</h6>}
                      {SelectedassignDetails.refuseReason == "V. Section 36" && <h6>Date of execution is not stated in the document. </h6>}
                      {SelectedassignDetails.refuseReason == "VI. Section 23, 24,25, 26,72,75 & 77" && <h6>Document is presented after prescribed time.</h6>}
                      {SelectedassignDetails.refuseReason == "VII. Section 32, 33, 40 & 43" && <h6>Document presented by a person who has no right to present it.</h6>}
                      {SelectedassignDetails.refuseReason == "VIII. Section 34" && <h6>The executing parties ( assigns, representatives, agents failed to appear within the prescribed time.)</h6>}
                      {SelectedassignDetails.refuseReason == "IX. Section 34 & 43" && <h6>Registering officer is not satisfied as to the identity of a person appearing before him who alleges, that he executed the document.</h6>}
                      {SelectedassignDetails.refuseReason == "X. Section 34 & 40" && <h6>Registering officer is not satisfied as to  the right of a person appearing as a representative assign or agent.</h6>}
                      {SelectedassignDetails.refuseReason == "XI. Section 35" && <h6>Execution is denied by the executing party.</h6>}
                      {SelectedassignDetails.refuseReason == "XII. Section 35" && <h6>Executing party is a Minor, an Idiot or Lunatic.</h6>}
                      {SelectedassignDetails.refuseReason == "XIII. Section 35" && <h6>Execution is denied by representatives, assign, or agent of a deceased person by whom document property to have been executed.</h6>}
                      {SelectedassignDetails.refuseReason == "XIV. Section 35 & 41" && <h6>Death of a person who has executed the document is not proved.</h6>}
                      {SelectedassignDetails.refuseReason == "XV. Section 41" && <h6> Fact of execution is not satisfied by Registering officer in case of Will or Authority to adopt presented after death.</h6>}
                      {SelectedassignDetails.refuseReason == "XVI. Section 25, 34, 80" && <h6>Prescribed fee has not been paid.</h6>}
                      {SelectedassignDetails.refuseReason == "XVII. Section 22A" && <h6>Prohibited property under section 22A of Registration ACT.</h6>}

                    </Col>
                  </Row>
                  <Row>
                    <Col lg={12} md={12} xs={12} className="mt-1" >
                    {SelectedassignDetails.refuseReason === "Others" && (
                      <TableInputText type="text" name="refuseDueTo" label={" Enter Reason "} value={SelectedassignDetails.refuseDueTo} required={true} disabled={false} onChange={Onchange} errorMessage={""} />
                    )}
                      
                    </Col>
                  </Row>
                  <Row className="mt-3">
                    <Col lg={2} md={2} xs={12}></Col>
                    <Col lg={4} md={4} xs={12}>
                      <Link href={"/RefuseDetails"}>
                        <Button onClick={popupclose} className="bluebuttonclass" >
                          Back
                        </Button>
                      </Link>
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <Button className="bluebuttonclass" onClick={() => handleRefuseModalDetails(SelectedassignDetails)}>
                        Submit
                      </Button>
                    </Col>
                    <Col lg={2} md={2} xs={12}></Col>
                  </Row>
                </Modal.Body>
              </Modal>
              <Modal show={refusalpopupshow} onHide={handlerefuseClose} className='refuseModel modal-lg '>
                <Modal.Header closeButton>
                  <Modal.Title>Refuse</Modal.Title>
                </Modal.Header>
                <Modal.Body className="d-flex justify-content-center text-center mt-2 pt-5">
                  <div className='fw-bold fs-5'>
                    {rdoctrecived ?
                      <div className="">
                       <div className="text-center justify-content-center pb-1">  <Image alt='' width={40} height={40}  src="/card/images/success-icon.png" /></div>
                       <span> The document has been refused with Refusal Number:{rdoctrecived?.rdoctno}</span></div> : <div className="text-danger"><span>Error occured while document Refusing</span></div>}
                  </div>
                </Modal.Body>
              </Modal>
              <div>
                <Row className="mb-2">
                  <Col lg={8} md={8} xs={12}></Col>
                  <Col lg={2} md={2} xs={12}>
                    <Link href={"/RefuseDocumentLanding"}>
                      <button className="digital-sign-btn-enable">Back</button>
                    </Link>
                  </Col>
                  <Col lg={2} md={2} xs={12} className="mr-3">
                    <div>
                      <button onClick={PendingDocumentAction} className={`digital-sign-btn-${selectedRows ? 'enable' : 'disable'}`} disabled={!selectedRows}>
                        Refuse Document
                      </button>
                      {/* <Link href={"/assigningVerification"}> */}
                      {/* <button onClick={() => PendingDocumentAction()} className="digital-sign-btn-enable">Refuse Document</button> */}
                      {/* </Link> */}
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default RefuseDetails;