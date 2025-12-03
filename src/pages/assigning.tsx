import Head from "next/head";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { Row, Col, Table, Tab, Nav, Form, Accordion, Modal, Button, Tooltip, OverlayTrigger, Alert } from "react-bootstrap";
import Stepper from '../components/Stepper'
import TableInputText from "../components/TableInputText";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, ClearConfirmAlert, DateFormator, ShowAlert, ShowConfirmAlert, addDays, formatDate, sendCurrentTime } from "../GenericFunctions";
import { GetVerifyRDocNo, UseGetAssignPartyDetails, UseGetAssignPropertyDetails, UseGetValidateChallanNumber, UseSubmitAssigning, UseassignNegativeNumber, UseassignPositiveNumber, getConcessionData, getDocAckDetails } from "../axios";
import { UseGetCashPayable, UseGetCashPaid } from "../axios";
import TableSelectDate from "../components/TableSelectDate";
import moment from 'moment';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import regTypes from '../regTypes'
import { EXECUTANT_CODES } from "../util/Constants";
import { AccountCodes } from "../MasterData";
import Exemption from "../components/Exemption";
import styles from '../styles/components/Cash.module.scss';
import TableInputLongText from "../components/TableInputLongText";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setConcessions } from "../redux/docUsersSlice";
import TableInputRadio from "../components/TableInputRadio";
import styles2 from '../styles/pages/ekyc.module.scss';

const initialValues = {
  reDocNo: "",
  docNo: "",
  CSNumber: "",
  Year: "",
  BookNo: ""
}
const Assigning = () => {

  const dispatch = useAppDispatch();

  const lastColumn = [(
    <>
      <small>Total</small>
      <h3>2300</h3>
    </>
  ),
  ];
  const [inputs, setinputs] = useState({ RegDate: "" });
  const [SelectedassignDetails, setSelectedassignDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", REG_DOC1: "", REG_DOC2: "", DATE: "", P_DATE: "", P_DATE1: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", EXEMPTION_REASON: "",RegType: "Positive Reg No." })
  const [ErrorSelectedassignDetails, setErrorSelectedassignDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", REG_DOC1: "", REG_DOC2: "", DATE: "" })
  const [PartyDetails, setPartyDetails] = useState([]);
  const [PropertyDetails, setPropertyDetails] = useState([])
  const [show, setShow] = useState(false);
  const [originalAmounts, setOriginalAmounts] = useState([]);
  const [paidList, setPaidList] = useState([]);
  const [selectedExemptions, setSelectedExemptions] = useState([]);
  const [initialExemptions, setInitialExemptions] = useState([]);
  const [exReason, setExReason] = useState("");
  const [stampPaperValue, setStampPaperValue] = useState(0);
  const handleClose = () => setShow(false);
  const ConcessionData = useAppSelector(state => state.docUsers.concessions);
  let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory);  
  const handleShow = async (REG_DOC:any) => {
    if (SelectedassignDetails.DATE == "") {
      ShowAlert(false, "Date is Mandatory", "");
      return;
    }
    let data = {
      srCode: SelectedassignDetails.SR_CODE,
      bookNo: SelectedassignDetails.BOOK_NO,
      docNo: SelectedassignDetails.DOCT_NO,
      regYear: SelectedassignDetails.REG_YEAR,
      // redoctNo1: Number(SelectedassignDetails.REG_DOC1),
      redoctNo1: REG_DOC,
      // redoctNo2: Number(SelectedassignDetails.REG_DOC2),
      redoctNo2: REG_DOC,
      rDate: DateFormator(SelectedassignDetails.DATE, "hex/dd-mm-yyyy"),
      EXEMPTION_ID: selectedExemptions.join(','),
      EXEMPTION_REASON: exReason.trim()
    }
    let result: any = await CallingAxios(UseSubmitAssigning(data));
    if (result.status) {
      await CallUpdateCashApplicationStatus(SelectedassignDetails, "Status Update Failed", "R", "Regular No:"+REG_DOC+" Assign Successfully", "/assigningVerification");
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
        if (data) {
          data.P_DATE1 = data?.P_DATE1?.replaceAll('/', '-');
          setSelectedassignDetails({...data,RegType: "Positive Reg No."});
          setSelectedExemptions(data.EXEMPTION_ID ? data.EXEMPTION_ID.split(',') : []);
          setInitialExemptions(data.EXEMPTION_ID ? data.EXEMPTION_ID.split(',') : []);
        }
        CallGetAssignPartyDetails(data);
        CallGetAssignPropertyDetails(data);
        CallGetPaybleCash(data);
        CallUseGetCashPaid(data);
        CallGetStampPaperValue(data);
      }
    }
  }, []);

  useEffect(() => {
    if (!ConcessionData.length) {
      (async () => {
        let result = await getConcessionData();
        if (result.status) {
          dispatch(setConcessions(result.data));
        } else {
          ShowAlert(false, result.message, "/assigningVerification");
        }
      })();
    }
  }, [ConcessionData]);

  useEffect(() => {
    if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "verifyRegNo") {
      setbuttontoenable(true);
      ClearConfirmAlert();
    }
  }, [ConfirmPopup])

  const CallGetStampPaperValue = async (myData) => {
    let data = {
      SR_CODE: myData.SR_CODE,
      BOOK_NO: myData?.BOOK_NO,
      REG_YEAR: myData?.REG_YEAR,
      DOCT_NO: myData?.DOCT_NO
    }
    let result = await getDocAckDetails(data);
    if (result.status) {
      if(result.data.length){
        setStampPaperValue(result.data[0].STAMP_DUTY ? result.data[0].STAMP_DUTY : 0);
    }else{
      ShowAlert(false,"Stamp Duty Not Available.","");
      }
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const onExemptionChange = (id) => {
    setExReason("");
    setSelectedExemptions(selectedExemptions.includes(id) ? selectedExemptions.filter(s => s !== id) : [...selectedExemptions, id]);
  }

  const CallGetPaybleCash = async (myData) => {
    let data = {
      sroCode: myData.SR_CODE,
      bookNo: myData?.BOOK_NO,
      regYear: myData?.REG_YEAR,
      docNo: myData?.DOCT_NO
    }
    let result = await UseGetCashPayable(data);
    if (result.status) {
      setOriginalAmounts(result.data);
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const CallUseGetCashPaid = async (myData) => {
    let data = {
      srCode: myData.SR_CODE,
      bookNo: myData?.BOOK_NO,
      regYear: myData?.REG_YEAR,
      doctNo: myData?.DOCT_NO
    }
    let result = await UseGetCashPaid(data);
    if (result.status) { setPaidList(result.data) }
    else { ShowAlert(false, result.message, ""); }
  }

  const CallGetAssignPartyDetails = async (PendingAssign) => {
    let data = {
      srCode: PendingAssign.SR_CODE,
      bookNo: PendingAssign.BOOK_NO,
      docNo: PendingAssign.DOCT_NO,
      regYear: PendingAssign.REG_YEAR,
    }
    let result = await CallingAxios(UseGetAssignPartyDetails(data))
    if (result.status) {
      const Address = result.data.map(item => ({
        ...item, ADDRESS_NEW: item.ADDRESS_NEW.replace(/,+$/, "."),
      }));

      setPartyDetails(Address);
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
      //  Removing commas at start and end for survey numbers
      const commas = result.data.map(item => ({
        ...item, SURVEY_NO: item.SURVEY_NO.replace(/^,|,$/g, ''),
      }));
      setPropertyDetails(commas);
    }
  }
  const getDeficitRows = () => {
    const payableItems = [
      {
        ACCOUNT_CODE: 59,
        AMOUNT:
          SelectedassignDetails.TRAN_MAJ_CODE === "08" &&
            SelectedassignDetails.TRAN_MIN_CODE === "06"
            ? 0
            : 500,
      },
      ...originalAmounts,
    ];
  
    const paidMap = {};
    paidList.forEach(item => {
      paidMap[item.ACCOUNT_CODE] = (paidMap[item.ACCOUNT_CODE] || 0) + (item.TOT_AMOU || 0);
    });
  
    let exObj = { '6': 0, '7': 0, '1': 0, '59': 0 };
    if (selectedExemptions.length) {
      selectedExemptions.forEach((s) => {
        let b = ConcessionData.filter(c => c[0] == s)[0];
        if (parseInt(b[7])) {
          exObj['6'] += parseInt(b[7]);
          exObj['7'] += parseInt(b[7]);
        }
        if (parseInt(b[8])) {
          exObj['1'] += parseInt(b[8]);
        }
        if (parseInt(b[9])) {
          exObj['59'] += parseInt(b[9]);
        }
      });
    }
  
    const getPayableAfterExemption = (accCode, baseAmount) => {
      // if (!selectedExemptions.length) return baseAmount;
      let perc = exObj[accCode] ? (exObj[accCode] > 100 ? 100 : exObj[accCode]) : 0;
      let amt = baseAmount - ((perc / 100) * baseAmount);
      if (accCode === 7) {
        amt = (amt - stampPaperValue) > 0 ? (amt - stampPaperValue) : 0;
      }
      return amt;
    };
  
    const rows = [];
  
    // Account 6 + 7
    const acc6 = payableItems.filter(i => i.ACCOUNT_CODE == 6).reduce((sum, item) => sum + (item.AMOUNT || 0), 0);
    const acc7 = payableItems.filter(i => i.ACCOUNT_CODE == 7).reduce((sum, item) => sum + (item.AMOUNT || 0), 0);
    const actualPayable67 = Math.max((acc6 + acc7) - stampPaperValue, 0);
  
    const payable6Plus7 = getPayableAfterExemption(6, acc6) + getPayableAfterExemption(7, acc7);
    const paid6Plus7 = (paidMap[6] || 0) + (paidMap[7] || 0);
    
    const receiptDate67 = paidList.find(i => i.ACCOUNT_CODE == 7)?.RECEIPT_DATE || paidList.find(i => i.ACCOUNT_CODE == 6)?.RECEIPT_DATE;
    rows.push({
      ACC_CODE: 7,
      ACC_DESC: "Deficit Stamp Duty + Transfer Duty",
      ACTUAL_PAYABLE: actualPayable67,
      PAYABLE: payable6Plus7,
      PAID: paid6Plus7,
      DEFICIT: Math.max(payable6Plus7 - paid6Plus7),
      DATE: receiptDate67 || "-"
    });
  
    // Account 1
    const acc1Amount = payableItems.filter(i => i.ACCOUNT_CODE == 1).reduce((sum, item) => sum + (item.AMOUNT || 0), 0);
    const actualPayable1 = acc1Amount;
    const payableAcc1 = getPayableAfterExemption(1, acc1Amount);
    const paidAcc1 = paidMap[1] || 0;
    rows.push({
      ACC_CODE: 1,
      ACC_DESC: AccountCodes.find(a => a.ACC_CODE === 1)?.ACC_DESC || "Registration Fee",
      ACTUAL_PAYABLE: actualPayable1,
      PAYABLE: payableAcc1,
      PAID: paidAcc1,
      DEFICIT: Math.max(payableAcc1 - paidAcc1),
      DATE: paidList.find(i => i.ACCOUNT_CODE == 1)?.RECEIPT_DATE || "-"
    });
  
    // Account 59
    const acc59Amount = payableItems.filter(i => i.ACCOUNT_CODE == 59).reduce((sum, item) => sum + (item.AMOUNT || 0), 0);
    const actualPayable59 = acc59Amount;
    const payableAcc59 = getPayableAfterExemption(59, acc59Amount);
    const paidAcc59 = paidMap[59] || 0;
    rows.push({
      ACC_CODE: 59,
      ACC_DESC: AccountCodes.find(a => a.ACC_CODE === 59)?.ACC_DESC || "User Charges",
      ACTUAL_PAYABLE: actualPayable59,
      PAYABLE: payableAcc59,
      PAID: paidAcc59,
      DEFICIT: Math.max(payableAcc59 - paidAcc59),
      DATE: paidList.find(i => i.ACCOUNT_CODE == 59)?.RECEIPT_DATE || "-"
    });
  
    return rows;
  };
  const ErrorHandler = (e) => {
    let addValue = e.target.value;
    let addName = e.target.name;
    let ErrorDetails = { ...ErrorSelectedassignDetails }
    if (addName == "REG_DOC2") {
      if ((SelectedassignDetails.REG_DOC1 == addValue) && addValue != "") {
        ErrorDetails[addName] = "";
        CallVerifyRDocNo(addValue, SelectedassignDetails.DATE);
      }
      else {
        ErrorDetails[addName] = "Field should match Reg Doc Number";
        setbuttontoenable(false)
      }
    }
    else if (addName == "REG_DOC1") {
      if ((SelectedassignDetails.REG_DOC2 == addValue) && addValue != "") {
        ErrorDetails["REG_DOC2"] = "";
        CallVerifyRDocNo(addValue, SelectedassignDetails.DATE);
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
    let tempDetails = { ...SelectedassignDetails }
    if (addName == "DATE") {
      CallVerifyRDocNo(SelectedassignDetails.REG_DOC1, addValue)
    }
    setSelectedassignDetails({ ...tempDetails, [addName]: addValue });
    ErrorHandler(e);
  }

  const CallVerifyRDocNo = async (RDOCT_NO, date) => {
    // console.log(RDOCT_NO + "=" + date);
    let year = date.split('-')[0];
    if (!RDOCT_NO || RDOCT_NO == "" || !date || date == "") {
      return
    }
    else {
      let data = {
        SR_CODE: SelectedassignDetails.SR_CODE,
        BOOK_NO: SelectedassignDetails.BOOK_NO,
        RDOCT_NO: RDOCT_NO,
        // RYEAR: SelectedassignDetails.REG_YEAR
        RYEAR: year

      }
      let result = await CallingAxios(GetVerifyRDocNo(data));
      if (result.status && result?.data[0]?.RDOCT_CNT == 0) {
        // setbuttontoenable(true)
        await CheckChallanNumber(RDOCT_NO);
      }
      else {
        ShowAlert(false, "Regular Number :" + RDOCT_NO + " has already been used.", "", "4000");
        setbuttontoenable(false)
      }
    }
  }

  const checkDeficit = () => {
    let total = [...originalAmounts, { "AMOUNT": (SelectedassignDetails.TRAN_MAJ_CODE === '08' && SelectedassignDetails.TRAN_MIN_CODE === '06') ? 0 : 500, "ACCOUNT_CODE": 59 }].reduce((acc, current) => acc + (current.ACCOUNT_CODE === 7 ? ((current.AMOUNT - stampPaperValue) > 0 ? (current.AMOUNT - stampPaperValue) : 0) : current.AMOUNT), 0);
    let payTotal = paidList.reduce((acc, current) => acc + current.TOT_AMOU, 0);
    let exemtionTotal = 0, exObj = { '6': 0, '7': 0, '1': 0, '59': 0 };
    if (selectedExemptions.length) {
      selectedExemptions.forEach((s) => {
        let b = ConcessionData.filter(c => c[0] == s)[0];
        if (parseInt(b[7])) {
          exObj['6'] = exObj['6'] + parseInt(b[7]);
          exObj['7'] = exObj['7'] + parseInt(b[7]);
        }
        if (parseInt(b[8])) {
          exObj['1'] = exObj['1'] + parseInt(b[8]);
        }
        if (parseInt(b[9])) {
          exObj['59'] = exObj['59'] + parseInt(b[9])
        }
      });
      exemtionTotal = [...originalAmounts, { "AMOUNT": 500, "ACCOUNT_CODE": 59 }].reduce((acc, current) => {
        let perc = exObj[`${current.ACCOUNT_CODE}`] ? exObj[`${current.ACCOUNT_CODE}`] > 100 ? 100 : exObj[`${current.ACCOUNT_CODE}`] : 0;
        let amt = current.AMOUNT - ((perc / 100) * current.AMOUNT);
        if (current.ACCOUNT_CODE === 7) {
          amt = (amt - stampPaperValue) > 0 ? (amt - stampPaperValue) : 0;
        }
        acc = acc + amt;
        return acc;
      }, 0);
    } else {
      exemtionTotal = total;
    }
    return [total, exemtionTotal, payTotal, payTotal >= exemtionTotal ? 0 : exemtionTotal - payTotal];
  }

  const areExemptionsAltered = () => {
    return (initialExemptions.length !== selectedExemptions.length || !initialExemptions.every(i => selectedExemptions.includes(i)));
  }

  const showSave = () => {
    if (paidList.length && originalAmounts.length && ConcessionData.length) {
      const rows = getDeficitRows();
      const hasDeficit = rows.some(row => row.DEFICIT > 0);
      if (hasDeficit) return false;
      if (checkDeficit()[3]) {
        return false;
      } else {
        if (areExemptionsAltered()) {
          if (exReason.trim().length > 30 && exReason.trim().length < 800) {
            return true;
          } else {
            return false;
          }
        }
        return true;
      }
    } else {
      return false;
    }
  }

  const CheckChallanNumber = async (currentValue: any) => {
    let data = {
      SR_CODE: SelectedassignDetails.SR_CODE,
      REG_YEAR: SelectedassignDetails.REG_YEAR,
      BOOK_NO: SelectedassignDetails.BOOK_NO
    }
    let result = await CallingAxios(UseGetValidateChallanNumber(data))
    if (result.status) {
      let LastValidRegNo = result?.data?.length ? result?.data[0]["MAX(RDOCT_NO)"] : null;
      // alert(LastValidRegNo);
      // alert(event);
      if (Number(currentValue) > (Number(LastValidRegNo) + 10)) {
        ShowConfirmAlert("Last assigned number is " + LastValidRegNo + ".difference with current number is more than 10 ,do you want to assign", ["YES", "NO"], "verifyRegNo", "");
        // ShowAlert(false,"Last Valid Regular Number is "+LastValidRegNo+". New number should not exceed "+(Number(LastValidRegNo)+10)+".","",5000)
      } else {
        setbuttontoenable(true);
      }
    }
  }

  const logicToAssign = useMemo(() => showSave(), [paidList, originalAmounts, selectedExemptions, initialExemptions, exReason, stampPaperValue, ConcessionData]);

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

  const GetAssignNumberAction = () => {
    if (SelectedassignDetails.RegType == "Positive Reg No.") {
      CallGetAssign('p');
    }
    else { CallGetAssign('n'); }
  }
  const CallGetAssign = async (type: string) => {
    let year = SelectedassignDetails.DATE.split('-')[0];
    let data = {
      SR_CODE: SelectedassignDetails.SR_CODE,
      BOOK_NO: SelectedassignDetails.BOOK_NO,
      REG_YEAR: year
    }

    let result = type == "p" ? await CallingAxios(UseassignPositiveNumber(data)) : await CallingAxios(UseassignNegativeNumber(data));
    if (result.status) {
      let num = '';
      num = result.data.doctno;
      if (type != "p") {
        num = '-' + String(num);
      }
      setSelectedassignDetails({ ...SelectedassignDetails, REG_DOC1: num, REG_DOC2: num, });
      // CallVerifyRDocNo(num, SelectedassignDetails.DATE);
      handleShow(num);
    }
    else{
      ShowAlert(false,"Regular number generate failed","");
    }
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
                    {NAME && !NAME.includes("[R]") && <Col lg={6} md={6} xs={6}><h6 className="justify-content-end"><span>Mobile Number</span>{PHONE_NO}</h6></Col>}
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

  const PropertyCard = (SCHEDULE_NO, WARD_NO, BLOCK_NO, DOOR_NO, SRNAME, VILLNAME, SURVEY_NO, NATURE_USE, OLD_HOUSE_NO) => {
    return (
      <Col lg={3} md={6} className="mb-3">
        <div className="card">
          <div className="cardHeader d-flex align-items-center justify-content-between"><h5>Schedule {SCHEDULE_NO}</h5><h5>Property Type -{["21", "26", "44", "45", "46"].includes(NATURE_USE) ? " AG" : " Non AG"}</h5></div>
          <div className="cardBody">
            <div className="d-flex align-items-center justify-content-between mb-3 ">
              <h6><span>SRO Name</span>{SRNAME}</h6>
              <h6 className="justify-content-end Property-details-text "><span >Village Name</span>{VILLNAME ? VILLNAME : 'N/A'}</h6>
            </div>
            <div className="d-flex align-items-center justify-content-between">
              {NATURE_USE = ["21", "26", "44", "45", "46"].includes(NATURE_USE) ? "" :
                // <h6><span>House No.</span>{(WARD_NO ? WARD_NO : '0') + "-" + (BLOCK_NO ? BLOCK_NO : '0') + "-" + (DOOR_NO ? DOOR_NO : '0')}</h6>}
                <h6><span>House No.</span>{OLD_HOUSE_NO ? OLD_HOUSE_NO : '0'}</h6>}
              <h6 className="justify-content-end"><span>Survey No.</span>{SURVEY_NO}</h6>
            </div>
          </div>
        </div>
      </Col>
    )
  }

  const [showModal, setShowModal] = useState(false);
  const getConfirmPopUp = () => {
    const cashPayable = originalAmounts.reduce((total, item) => total + item.AMOUNT, 0) + (SelectedassignDetails.TRAN_MAJ_CODE === '08' && SelectedassignDetails.TRAN_MIN_CODE === '06') ? 0 : 500;
    const cashPaid = paidList.reduce((total, item) => total + item.TOT_AMOU, 0);
    console.log(cashPaid, cashPayable);
        if(cashPayable >= cashPaid || cashPayable == 0) {
      GetAssignNumberAction();      
    }
    else {
      setShowModal(true);
    }
  }

  const handleClose1 = () => {
    setShowModal(false)
  }

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Assigning - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <button className="active partyDetails">Assigning</button>
              </div>
              <div className="pageTableContainer mt-4">
                <Row className="mb-4">
                  <Col lg={3} md={3} xs={12} className="mb-2">
                    <TableInputText type="number" name="CSNumber" label={"CS Number"} required={true} disabled={true} value={SelectedassignDetails.DOCT_NO} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="number" name="Year" label={"Year"} required={true} disabled={true} value={SelectedassignDetails.REG_YEAR} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="number" name="BookNo" label={"Book No."} required={true} disabled={true} value={SelectedassignDetails.BOOK_NO} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="text" name="P_DATE1" label={"PRESENTATION DATE"} required={true} disabled={true} value={SelectedassignDetails.P_DATE1} onChange={() => { }} errorMessage={""} />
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
                                      <span>{PartyDetails.filter((Party) => EXECUTANT_CODES.includes(Party.CODE.split('-')[0])).length}</span>Executant List
                                    </Nav.Link>
                                  </Nav.Item>
                                  <Nav.Item >
                                    <Nav.Link eventKey="second" >
                                      <span>{PartyDetails.filter((Party) => !EXECUTANT_CODES.includes(Party.CODE.split('-')[0])).length}</span>Claimant List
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
                                          if (EXECUTANT_CODES.includes(Party.CODE.split('-')[0])) {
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
                                          if (!EXECUTANT_CODES.includes(Party.CODE.split('-')[0])) {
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
                </div>
                <div className="mb-3">
                  <Accordion>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header >
                        Property Details
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="partyDetails propertyDetails">
                          <div className="executanttantTable ">
                            <Row >
                              <div className="PropertyScrollBar">
                                {
                                  PropertyDetails.map((Property: any, index: number) => {
                                    return (PropertyCard(Property.SCHEDULE_NO, Property.WARD_NO, Property.BLOCK_NO, Property.DOORNO, Property.SRNAME, Property.VILLNAME, Property.SURVEY_NO, Property.NATURE_USE, Property.OLD_HOUSE_NO))

                                  })
                                }

                              </div>
                            </Row>
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </div>
                {/* <div className="mb-3">
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      Cash Details
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="partyDetails cashRecipient ">
                        <div className="executanttantTable pageTableMain p-0 table-responsive">
                          <Table bordered className="tableData listData tableheadBg ">
                            <thead className="text-center p-3 ">
                              <tr >
                                <th className="p-3">Code</th>
                                <th className="p-3">Description</th>
                                <th className="p-3">
                                  Amount to pay <br />
                                  by Challan
                                </th>
                                <th className="p-3">By CFMS</th>
                                <th className="p-3">By Stock</th>
                                <th className="p-3">
                                  By CFMS + <br />
                                  Stock Holding
                                </th>
                                <th className="p-3">By Cash</th>
                                <th className="p-3">By DD</th>
                              </tr>
                            </thead>
                            <tbody className="text-center">
                              {tableData.map((item, index) => {
                                return (
                                  <tr key={index}>
                                    <td className="text-center p-3">{item.code}</td>
                                    <td className="text-center p-3">{item.description}</td>
                                    <td className="text-center p-3">{item.amounttoPay}</td>
                                    <td className="text-center p-3">{item.byCFMS}</td>
                                    <td className="text-center p-3">{item.byStock}</td>
                                    <td className="text-center p-3">{item.byCFMSStock}</td>
                                    <td className="text-center p-3">{item.byCash}</td>
                                    <td className="text-center p-3">{item.byDD}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </Table>
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div> */}
                {/* <div className="mb-3">
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      Link Documents
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="partyDetails linkDocuments mb-3">
                        <div className="executanttantTable">
                          <Row>
                            <div className="PropertyScrollBar">
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span>SRO Code</span>1234
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>1
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span className="Property-details-card-text">Doc No.</span>34543
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2021
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span>SRO Code</span>3242
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>2
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span className="Property-details-card-text">Doc No.</span>12345
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2022
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span>SRO Code</span>3223
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>3
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly ">
                                      <h6>
                                        <span className="Property-details-card-text">Doc No.</span>23456
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2021
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span>SRO Code</span>8767
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>1
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span className="Property-details-card-text">Doc No.</span>67894
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2023
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly ">
                                      <h6>
                                        <span>SRO Code</span>2312
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>1
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span className="Property-details-card-text" >Doc No.</span>43215
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2021
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <div className="card">
                                  <div className="cardBody">
                                    <div className="d-flex align-items-center justify-content-evenly ">
                                      <h6>
                                        <span>SRO Code</span>Ramu
                                      </h6>
                                      <h6>
                                        <span>Book No.</span>1
                                      </h6>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-evenly">
                                      <h6>
                                        <span className="Property-details-card-text">Doc No.</span>34543
                                      </h6>
                                      <h6>
                                        <span>Reg Year</span>2021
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
              </div> */}
                {
                  !!originalAmounts.length && !!paidList.length && !!ConcessionData.length &&
                  <div>
                    {/* <div className={styles.title}>Original Amount:</div> */}
                    {/* <Table striped bordered hover>
                      <thead>
                        <tr>
                          <th>S.No</th>
                          <th>TYPE</th>
                          <th>AMOUNT</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          [{ "ACCOUNT_CODE": 59, "AMOUNT": (SelectedassignDetails.TRAN_MAJ_CODE === '08' && SelectedassignDetails.TRAN_MIN_CODE === '06') ? 0 : 500 }, ...originalAmounts].map((o, index) => {
                            return (AccountCodes.filter(a => a.ACC_CODE == o.ACCOUNT_CODE).length ? <tr key={index}>
                              <td>{index + 1}</td>
                              <td>{AccountCodes.filter(a => a.ACC_CODE == o.ACCOUNT_CODE)[0].ACC_DESC}</td>
                              <td>{o.AMOUNT}</td>
                            </tr> : '')
                          })
                        }
                      </tbody>
                    </Table> */}
                    <Exemption selectedIds={selectedExemptions} onChange={onExemptionChange} list={ConcessionData} tran_major={SelectedassignDetails.TRAN_MAJ_CODE} tran_minor={SelectedassignDetails.TRAN_MIN_CODE} disabled={!!SelectedassignDetails.EXEMPTION_REASON} removeMargin={true} />
                    {
                      areExemptionsAltered() && <TableInputLongText name='exReason' onChange={(e) => { setExReason(e.target.value) }} label="Reason" value={exReason} placeholder="Specify the reason to modify the selection of exemptions. (max 800 and min 30 characters)." required={true} />
                    }
                    <div className={styles.title}>Amount Paid:</div>
                    <Table striped bordered hover >
                      <thead>
                        <tr>
                          <th>S.No</th>
                          {/* <th>RECEIPT NO</th> */}
                          <th>TYPE</th>
                          <th>ACTUAL AMOUNT PAYABLE</th>
                          <th>AFTER EXAMPTON PAYABLE</th>
                          <th>AMOUNT PAID</th>
                          <th>DEFICIT</th>
                          <th>DATE</th>
                        </tr>
                      </thead>
                      {/* <tbody>
                      {
                      [...paidList].map((o, index) => {
                            return (<tr key={index}>
                              <td>{index + 1}</td>
                              <td>{o.C_RECEIPT_NO}</td>
                              <td>{o.TOT_AMOU}</td>
                              <td>{formatDate(o.RECEIPT_DATE)}</td>
                            </tr>)
                          })
                        }

                      </tbody> */}
                     
                      <tbody>
                        {getDeficitRows().map((row, index) => (
                          <tr key={row.ACC_CODE}>
                            <td>{index + 1}</td>
                            <td>{row.ACC_DESC}</td>
                            <td>{row.ACTUAL_PAYABLE}</td>
                            <td>{row.PAYABLE}</td>
                            <td>{row.PAID}</td>
                            <td className={row.DEFICIT <= 0 ? styles.zeroDef : styles.redDef}> {Math.abs(row.DEFICIT)}</td>
                            <td>{row.DATE && row.DATE !== "-" ? formatDate(row.DATE) : "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                     </Table>
                   
                    <div className={styles.title}>Final Evaluation:</div>
                    <Table striped bordered hover >
                      <thead>
                        <tr>
                          <th>Actual Tax Payable</th>
                          <th>After Exemption</th>
                          <th>Tax Paid</th>
                          <th>Deficit</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {
                            checkDeficit().map((c, i) => <td key={i} className={i == 3 ? styles[c ? 'redDef' : 'zeroDef'] : ""}>{c}</td>)
                          }
                        </tr>
                      </tbody>
                    </Table>
                  </div>}
                <div className="mb-2 d-flex assigningcheckboxes">
                  <Form.Check
                    defaultChecked
                    value="Regular Document Details"
                    type="radio"
                    aria-label="Regular Document Details"
                    label="Regular Document Details"
                    name="inlineRadioOptions"
                  />
                </div>
                <Row>
                  <Col lg={3} md={12} xs={12} className="mb-2">
                    <TableSelectDate name="DATE" min={(moment(SelectedassignDetails.P_DATE)).format("YYYY-MM-DD")} max={moment().format("YYYY-MM-DD")} value={SelectedassignDetails.DATE} required={true} disabled={false} onChange={Onchange} errorMessage={ErrorSelectedassignDetails.DATE} placeholder={""} label={"Date of Assigning Regular Document number  "} />
                  </Col>
                  <Col lg={3} md={3} xs={12} >
                    <form>
                      <TableInputRadio disabled={false} required={true} options={[{ 'label': "Positive Reg No." }, { 'label': "Negative Reg No." }]} name={"RegType"} onChange={Onchange} keyName={"label"} keyValue={"label"} defaultValue={SelectedassignDetails.RegType}></TableInputRadio>
                    </form>
                  </Col>
                  {/* <Col lg={1} md={1} xs={12} > */}
                  {/* <TableInputRadio required={true} options={[{'label':"Negative Reg No."}]} name={"RegType"} onChange={Onchange} keyName={"label"} keyValue={"value"}></TableInputRadio> */}
                  {/* </Col> */}
                  {/* {SelectedassignDetails.DATE ? <Col lg={2} md={4} xs={12}>
                    <Button className="bluebuttonclass" onClick={() => GetAssignNumberAction()}>Get Reg No.</Button>
                  </Col> : null} */}
                </Row>
              </div>
              <hr />
              <div className="pageTableContainer">
                <div className="pageNextBtn p-0">
                  <Link href={"/assigningVerification"}>
                    <button className=" clear mb-3">Exit</button>
                  </Link>
                  {/* {logicToAssign && buttontoenable && SelectedassignDetails?.DATE ? */}
                  {logicToAssign &&  SelectedassignDetails.DATE ?
                    <button
                      className="next "
                        // onClick={() => handleShow()}() => GetAssignNumberAction()
                        onClick={() => getConfirmPopUp()}
                    >Save</button> : null}
                  <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                    <Modal.Header closeButton>
                      <Modal.Title>Confirmation Message</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="justify-content-center text-center">Are you sure, you want to save the data,
                      Data once saved cannot be edited</Modal.Body>
                    <Modal.Footer className="justify-content-center ">
                      <Link href={"/endorsementLanding"}>
                        <Button className="bluebuttonclass" onClick={handleClose}>
                          Done
                        </Button>
                      </Link>
                    </Modal.Footer>
                  </Modal>
                  <Modal show={showModal} onHide={handleClose1} centered={true} className={`${styles2.modalDiv}`}>
                    <Modal.Header closeButton>
                        <Modal.Title>Confirmation Message</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                    {
            showModal && <div>
              <div className="text-danger fw-bold text-center">
                Please check the Challans and Proceed to assign the Regular Number
              </div>
              <div className="text-center pageNextBtn pt-3">
               <Button className="next me-3" type="button" onClick={() => GetAssignNumberAction()}>Save</Button>
               <Button className="next" type="button" onClick={handleClose1}>Cancel</Button>
              </div>
            </div>
          }
                        <div>

                        </div>
                    </Modal.Body>
                </Modal>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <pre>{logicToAssign+"="+buttontoenable}</pre> */}
        {/* <pre>{JSON.stringify(PropertyDetails, null, 2)}</pre> */}
        {/* <pre className="ms-5">{JSON.stringify(PartyDetails, null, 2)}</pre> */}
        {/* <pre>{JSON.stringify(ErrorSelectedassignDetails,null,2)}</pre> */}
        {/* <pre>{JSON.stringify(SelectedassignDetails, null, 2)}</pre> */}
      </div>
    </div>
  );
};
export default Assigning;