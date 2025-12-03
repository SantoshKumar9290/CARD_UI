import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button, Col, Row, Table, Modal } from "react-bootstrap";
import Image from "next/image";
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown"
import { AccountCodes, CashCodeMapper, regItems } from "../MasterData";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, DateFormator, Loading, ShowAlert, StrToNum, keepOnlyNumbers, Sort, formatDate } from "../GenericFunctions";
import { useRouter } from "next/router";
import TableSelectDate from "../components/TableSelectDate";
import { UseGetCashPayable, UseGetAmountPaid, UseGetChallanList, UseGetChallanStatus, UseGetOnlineAmountPaid, UseGetStockHoldingEveryReceiptVerify, UseGetCashPaid, UseSaveCashReceipts,UseShLockforCertificate, useGetSroList, getPaidDetails, insertSec16Data, getCheckSlipData, VerifySec16, getChallanbydoctNo } from "../axios";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import Head from "next/head";
import styles2 from '../styles/pages/ekyc.module.scss';
import styles from '../styles/pages/otherMenu/CheckSlip.module.scss';
import { get } from "lodash";
import { EXECUTANT_CODES } from "../util/Constants";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setShowElements } from "../redux/docUsersSlice";
const doc_req = [{ 'label': "Doc Nature", 'value': 'TRAN_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doc No.', 'value': 'RDOCT_NO' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
const structure_det = [{ 'label': 'Schedule No', 'value': 'SCHEDULE_NO' }, { 'label': 'Floor', 'value': 'FLOOR_NO' }, { 'label': 'Struture Type', 'value': "STRU_TYPE" }, { 'label': 'Plinth/Unit', 'value': ['PLINTH', 'UNIT'] }];
import Link from "next/link";


const EnableFields = {
  onlineChallan: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: true },
  offlineChallan: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  stockHolding_stampDuty: { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: false, amountToPay: false, amountPaid: false },
  stockHolding_RegnFee: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: true },
  cash: { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  none: { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: false, amountToPay: false, amountPaid: false },
}

const CashReceipt = () => { 
  let router = useRouter();
  const modalRef = useRef(null);
  const dispatch = useAppDispatch();
  const showDetails = useAppSelector(state => state.docUsers.showElements);
  const [SelectedReceiptDetails, setSelectedReceiptDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", TRANDESC: "", P_NAME: "", SR_CODE: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", RDOCT_NO: "", RYEAR: "", E_DATE: "" })
  const [ProcessReceipt, setProcessReceipt] = useState([]);
  const [RenderReceipt, setRenderReceipt] = useState<any>([
    { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
    { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
    { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
    { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
  ])
  const [PaybleCash, setPaybleCash] = useState<any>([]);
  const [StockHoldingAmountPaidDetails, setStockHoldingAmountPaidDetails] = useState({});
  const [SelectedEnableFields, setSelectedEnableFields] = useState([
    { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true },
    { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true },
    { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true },
    { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }
  ]);
  const [LoginData, setLoginData] = useState<any>({})
  const [OnlineChallanList, setOnlineChallanList] = useState([]);
  const [DisplayOnlineChallanList, setDisplayOnlineChallanList] = useState({});
  const [CashPaidList, setCashPaidList] = useState<any>([]);
  const [days, setDays] = useState(2);
  const [previousDays, setPreviousDays] = useState(2);

  const [showModal1, setShowModal1] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [showModal, setShowModal] = useState<any>("");
  const [SROdata, setSROData] = useState([]);
  const [YearList, setYearList] = useState([{ label: "", value: "" }])

  const [searchData, setSearchData] = useState({
    srcode : '',
    rdoctno : '',
    bookno : '1',
    ryear : '',
    getamount : '',
    payingAmount : '',
    doctno : '',
    regyear : ''
  })

  const handleClose = () => {
    // setShowModal("");
    // setP_NUMBER("");
    // setRemarks("");
    // setInputValue("");
    // console.log(showModal.index);
    let RenderReceiptTemp = [...RenderReceipt]
    let TempDetails = { ...RenderReceipt[showModal.index] }
    TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "", selectedChallan: {} }
    let AllData = [...SelectedEnableFields]
    AllData[showModal.index] = { modeofpayment: true, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }
    setSelectedEnableFields(AllData);
    TempDetails = { ...TempDetails, modeofpayment: "" }
    RenderReceiptTemp[showModal.index] = TempDetails;
    // console.log(RenderReceiptTemp);
    setRenderReceipt([...RenderReceiptTemp]);
    setShowModal("");
    setSearchData({
      ...searchData,
      srcode : '',
      rdoctno : '',
      ryear : '',
      getamount : '',
      payingAmount : '',
      doctno : '',
      regyear : ''
    })
    setVerify1(false);
    setVerify2(false);
    setVerify3(false);
  }

  const handleChange = (e) => {
    const {name, value} = e.target;
    const isNumericField = ["rdoctno", "ryear", "payingAmount"].includes(name);
    const numericValue = isNumericField ? (name === "rdoctno" ? /^[\d-]*$/.test(value) : /^\d*$/.test(value)) ? value : searchData[name] : value; 
    if ((name === "ryear" || name === "rdoctno"  || name === "payingAmount") && parseFloat(numericValue) === 0) {
      return;
    }
    if(name === "payingAmount") {
      if(value > searchData.getamount) {
        return;
      }
    }
    setSearchData({...searchData, [name] : numericValue});
  }

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      setLoginData(Memory[0]);
      if (!Memory[1]) {
        ShowAlert(false, "Please Select Application", "/cashReceiptLanding")
      }
      else {
        let data: any = Memory[1];
        if (data) { setSelectedReceiptDetails(data); }
        fetchChallanDetails(data);
        CallGetPaybleCash(data);
        CallUseGetCashPaid(data);
        CallGetChallanList(data.SR_CODE);
        CallSROList();
        YearListCreater();
      }
    }
  }, [])
  const fetchChallanDetails = async (data) => {
    try {
        const documentData = {
          SR_CODE : data.SR_CODE,
          DOCT_NO : data.DOCT_NO,
          BOOK_NO : data.BOOK_NO,
          REG_YEAR : data.REG_YEAR
        }
        let result = await CallingAxios(getChallanbydoctNo(documentData));
        if (result && result.status) {
          if(result.data.length > 0 && !RenderReceipt.find(x => x.c_sh_Id == String(result.data[0].CHALLANNO))) {
            GetOlineAmoutPaid(result.data[0], 0);
          }
        }
        else {
          ShowAlert(false, result.message, "")
        }
    } catch (error) {
      console.error("Error fetching challan details:", error);
      ShowAlert(false, error.message, "");
    }
  }

  const CallSROList = async () => {
    let result = await CallingAxios(useGetSroList());
    if (result && result.status) {
        const SRData = result.data
        .filter(x => x.SR_CD !== 9999)
        .map(x => ({
          label: x.SR_NAME,  
          value: x.SR_CD    
        })).sort((a, b) => a.label.localeCompare(b.label));;
        setSROData(SRData);
    }
    else {
        ShowAlert(false, result.message, "")
    }
}

const YearListCreater = () => {
  let FinalList: any = [];
  let CurrentYear = new Date().getFullYear()
  for (let i = Number(CurrentYear); i >= 2000; i--) {
    FinalList.push({ label: String(i) })
  }
  setYearList(FinalList);
}

const getcashDetails = async () => {
  try {
      const data = {
        SR_CODE : searchData.srcode,
        RDOCT_NO : searchData.rdoctno,
        BOOK_NO : searchData.bookno,
        RYEAR : searchData.ryear,
        C_SR_CODE : SelectedReceiptDetails.SR_CODE,
        C_BOOK_NO : SelectedReceiptDetails.BOOK_NO,
        C_DOCT_NO : SelectedReceiptDetails.DOCT_NO,
        C_REG_YEAR : SelectedReceiptDetails.REG_YEAR
      }
      const result = await CallingAxios(getPaidDetails(data));
      if (result.status) {
          if(result.data.length > 0) {
              if(result.data[0].TOT_AMOU > 0) {
                setSearchData({
                  ...searchData,
                  getamount : result.data[0].TOT_AMOU,
                  doctno : result.data[0].DOCT_NO,
                  regyear : result.data[0].REG_YEAR
                });
              }
              else {
                ShowAlert(false, "No balance available for the given document no.", "");
              }
          }
          else {
            ShowAlert(false, "No Data Found", "");
          }
      } else {
          ShowAlert(false, result.message, "");
      }
  } catch (error) {
      console.error("Error fetching deficit details:", error);
      ShowAlert(false, error.message, "");
  }
}

const getAddData = async () => {
  let RenderReceiptTemp = [...RenderReceipt]
  let TempDetails = { ...RenderReceipt[showModal.index] }
  // TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
  TempDetails = { ...TempDetails,  amountPaid : searchData.payingAmount, paymentCode: 7, using_sr_code : searchData.srcode, using_doct_no : searchData.doctno, using_book_no : searchData.bookno, using_reg_year : searchData.regyear, total_amount : searchData.getamount, balance : searchData.getamount, using_rdoct_no : searchData.rdoctno, using_ryear : searchData.ryear}
  TempDetails = await SearchPaybleCash(7, TempDetails);
  RenderReceiptTemp[showModal.index] = TempDetails;
  setRenderReceipt([...RenderReceiptTemp]);
  setShowModal("");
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
      setPaybleCash(result.data);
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
    if (result.status) { setCashPaidList(result.data); }
    else { ShowAlert(false, result.message, ""); }
  }

  const SearchPaybleCash = async(addValue, TempDetails) => {
    let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
    let data: any = Memory[1];
    let mydata = {
      sroCode: data.SR_CODE,
      bookNo: data?.BOOK_NO,
      regYear: data?.REG_YEAR,
      docNo: data?.DOCT_NO
    }
    let PaybleCash :any;
    let result = await UseGetCashPayable(mydata);
    if (result.status) {
      PaybleCash=result.data
    }    
    if (addValue == 7) {
      let DeficitAmt = PaybleCash?.find(x => x.ACCOUNT_CODE == 7)
      DeficitAmt = Number(DeficitAmt ? DeficitAmt.AMOUNT : 0)
      let TransferAmt = PaybleCash?.find(x => x.ACCOUNT_CODE == 6)
      TransferAmt = Number(TransferAmt ? TransferAmt.AMOUNT : 0)
      return { ...TempDetails, amountToPay: DeficitAmt + TransferAmt }
    }
    if (addValue == 59) {
      return { ...TempDetails, amountToPay: 500 }
    }
    else {
      let data = PaybleCash?.find(x => x.ACCOUNT_CODE == addValue)
      if (data) {
        return { ...TempDetails, amountToPay: data.AMOUNT }
      }
      else {
        return { ...TempDetails, amountToPay: 0 }
      }
    }
  }

  const preventCopyPaste = (e) => {
    e.preventDefault();
};

  const onChange = async (event: any, index: number) => {
    let addName = event.target.name;
    let addValue = event.target.value;
    let RenderReceiptTemp = [...RenderReceipt]
    let TempDetails = { ...RenderReceipt[index] }
    // console.log(addName, addValue);
    if (addName == "modeofpayment") {
      if(addValue === "Adjustment under Section 16") {
        let fineone = RenderReceipt.filter((item: { modeofpayment: any; }) => item.modeofpayment === addValue)
        if(fineone.length > 0) {
          addValue = "None"
        } 
      }
      TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
      DisableFinder(addValue, index);
      if (addValue == "Stock Holding(Stamp Duty)") {
        TempDetails = { ...TempDetails, paymentCode: 7 }
        TempDetails = await SearchPaybleCash(7, TempDetails);
        let AllData = [...SelectedEnableFields]
        AllData[index] = { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: true, amountToPay: false, amountPaid: true },
          setSelectedEnableFields(AllData);
        TempDetails = await SearchPaybleCash(TempDetails.paymentCode, TempDetails);
      }
      else if (addValue == "Online Challan") {
        // CallGetChallanList();
      }
      else if (addValue == "None") {
        addValue = "";
        TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "", selectedChallan: {} }
        let AllData = [...SelectedEnableFields]
        AllData[index] = { modeofpayment: true, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }
        setSelectedEnableFields(AllData);
      }
      else if(addValue == "Adjustment under Section 16") {
        const data = {
          SR_CODE : SelectedReceiptDetails.SR_CODE,
          BOOK_NO : SelectedReceiptDetails.BOOK_NO,
          DOCT_NO : SelectedReceiptDetails.DOCT_NO,
          REG_YEAR : SelectedReceiptDetails.REG_YEAR
        }
        const result = await CallingAxios(VerifySec16(data))
        if(result.status && result.data[0].COUNT == 0) {
          setVerify1(false);
          setVerify2(false);
          setVerify3(false);
          setShowModal({"index" : index});
          setSearchData({
            ...searchData,
            srcode : '',
            rdoctno : '',
            ryear : '',
            getamount : '',
            payingAmount : '',
            doctno : '',
            regyear : ''
        })
        }
        else {
          addValue = "";
          TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "", selectedChallan: {} }
          let AllData = [...SelectedEnableFields]
          AllData[index] = { modeofpayment: true, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }
          setSelectedEnableFields(AllData);
          ShowAlert(false, 'Already used Adj. under Section 16','');
        }
      }
    }
    else if (addName == "c_sh_Id" && TempDetails.modeofpayment == "Online Challan") {
      addValue = filterFromList(addValue, index);
      if (addValue == "") {
        TempDetails = { ...TempDetails, amountPaid: "", paymentCode: "", amountToPay: "" }
        let AllData = [...SelectedEnableFields]
        let EmptyArray = [
          { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: true }
        ]
        AllData.splice(index, 1, ...EmptyArray)
        setSelectedEnableFields(AllData);
      }

    }
    else if (addName == "date" && TempDetails.modeofpayment == "Stock Holding(Stamp Duty)" && TempDetails.c_sh_Id) {
      let amount = await CallGetAmountPaid(TempDetails.c_sh_Id, DateFormator(addValue, "dd-mm-yyyy"));
      // window.alert(StrToNum(amount));
      TempDetails = { ...TempDetails, amountPaid: StrToNum(amount) }
    }
    else if (addName == "c_sh_Id" && TempDetails.modeofpayment == "Stock Holding(Stamp Duty)" && TempDetails.date) {
      let amount = await CallGetAmountPaid(addValue, DateFormator(TempDetails.date, "dd-mm-yyyy"));
      // window.alert(StrToNum(amount));
      TempDetails = { ...TempDetails, amountPaid: StrToNum(amount) }
    }
    else if (addName == "paymentCode") {
      TempDetails = await SearchPaybleCash(addValue, TempDetails); 
    }
    else if (addName=="c_sh_Id"){
      addValue = addValue.replace(/\s+/g, '');
    }
    if (RenderReceipt[index].modeofpayment === "Cash") {
      if(addName === 'amountPaid') {
        const isNumericField = ["amountPaid"].includes(addName);
        const numericValue = isNumericField ?  addValue : TempDetails.amountPaid ; 
        if(numericValue.length <=4) {
              let numericinput;
              if(numericValue != 0 ) {
                numericinput = Number(numericValue.replace(/^0+(?!$)/, ''))
              }
              else if(numericValue == 0) {
                numericinput = numericValue;
              }
              if(numericinput <= 1000) {
                // console.log(numericinput);
                TempDetails = { ...TempDetails,  [addName]: numericinput}
              }
              else {
                ShowAlert(false, "Amount should be less than or equal to 1000 rupees","");
                return 0;
              }
        }
        else {
          ShowAlert(false, "Amount should be less than or equal to 1000 rupees","");
          return 0;
        }
      }
    }
    TempDetails = { ...TempDetails, [addName]: addValue }
    RenderReceiptTemp[index] = TempDetails;
    setRenderReceipt([...RenderReceiptTemp]);
  }

  const filterFromList = (data, index) => {
    // console.log(data);
    if (!data) {
      setDisplayOnlineChallanList({ ...DisplayOnlineChallanList, [index]: [] });
    } else {
      // let filterList = DisplayOnlineChallanList.filter(item => item.CHUID.includes(data));
      let filterList = OnlineChallanList.filter(item => item.CHUID.toLowerCase().includes(data.toLowerCase()));
      setDisplayOnlineChallanList({ ...DisplayOnlineChallanList, [index]: filterList });
      if (filterList.length == 0) {
        ShowAlert(false, "No result Found", "");
        return ""
      }
      else {
        return data;
      }
    }
  }

  const GetOlineAmoutPaid = async (value, index) => {
    let TempDetails = { ...RenderReceipt[index] }
    let ReceiptResult = await CallGetChallanStatus(value.CHALLANNO, index);
    if (ReceiptResult) { return; }
    else {
      TempDetails = { ...TempDetails, c_sh_Id: value.CHUID, selectedChallan: value };
      let mappedData: any = await CallGetOnlineAmountPaid(value, TempDetails);
      if (mappedData && mappedData.length) {
        let RenderReceiptTemp = [...RenderReceipt]
        RenderReceiptTemp.splice(index, 1, ...mappedData);
        setRenderReceipt([...RenderReceiptTemp]);
        let AllData = [...SelectedEnableFields]
        let EmptyArray = [];
        for (let i = 0; i <= mappedData.length; i++) {
          EmptyArray.push({ modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true });
        }
        AllData.splice(index, 1, ...EmptyArray)
        setSelectedEnableFields(AllData);
        return;
      }
    }
  }

  const CallGetStockHoldingEveryReceiptVerify = async (e, index, singleReceipt) => {
    let data = {
      recptNo: e.target.value
    }
    let result: any = await CallingAxios(UseGetStockHoldingEveryReceiptVerify(data));
    if (result.status) {
      if (result.data == "") {
        return undefined
      }
      else {
        if (result.data?.ReceiptDetails) {
          let data = result.data?.ReceiptDetails[0];
          // window.alert(JSON.stringify(data,null,2))
          if (data.RegFees && data.UserChg) {
            let amountToPay1 = await SearchPaybleCash(1, singleReceipt);
            let amountToPay2 = await SearchPaybleCash(59, singleReceipt);
            return {
              index: index,
              data: [
                { modeofpayment: singleReceipt.modeofpayment, c_sh_Id: singleReceipt.c_sh_Id, date: "", paymentCode: 1, amountToPay: amountToPay1.amountToPay, amountPaid: data.RegFees },
                { modeofpayment: singleReceipt.modeofpayment, c_sh_Id: singleReceipt.c_sh_Id, date: "", paymentCode: 59, amountToPay: amountToPay2.amountToPay, amountPaid: data.UserChg }
              ]
            }
          }
          else if (data.RegFees && !data.UserChg) {
            return {
              index: index,
              data: [
                { modeofpayment: singleReceipt.modeofpayment, c_sh_Id: singleReceipt.c_sh_Id, date: "", paymentCode: 1, amountToPay: singleReceipt.amountToPay, amountPaid: data.RegFees },
              ]
            }
          }
          else if (!data.RegFees && !data.UserChg) {
            return {
              index: index,
              data: [
                { modeofpayment: singleReceipt.modeofpayment, c_sh_Id: singleReceipt.c_sh_Id, date: "", paymentCode: 59, amountToPay: singleReceipt.amountToPay, amountPaid: data.UserChg }
              ]
            }
          }
          else {
            return {}
          }
        } else {
          return {}
        }
      }
    }
  }
  const CallGetOnlineAmountPaid = async (params, TempDetails) => {

    let data = {
      sroCode: SelectedReceiptDetails.SR_CODE || params.SR_CODE,
      dptId: params.DEPTTRANSID,
      year: params.CHALLAN_YEAR
    };
    let result: any = await CallingAxios(UseGetOnlineAmountPaid(data));
    if (result.status) {
      let receiptData = result.data;
      let NewRenderList = [];
      if (receiptData.length) {
          for (const singleReceipt of receiptData) {
          let mappedCode = CashCodeMapper.find(x => x.ACC_CODE == singleReceipt.ACC_CODE);
            const updatedTempDetails = await SearchPaybleCash(mappedCode?.useCode, TempDetails);
          NewRenderList.push({ ...updatedTempDetails, paymentCode: mappedCode?.useCode, amountPaid: singleReceipt.BANKAMOUNT, c_sh_Id: params.CHALLANNO, modeofpayment: "Online Challan" });
      }
        return NewRenderList;
      }
      else {
        return false
        // [{...TempDetails, mappedcode: "", amount: 0 }]
      }

    }
    else {
      return { mappedcode: "", amount: 0 };
    }
  }

  const CallGetChallanList = async (SR_CODE) => {
    let data = {
      srCode: SR_CODE,
      'days': days
    }
    let result = await CallingAxios(UseGetChallanList(data));
    if (result.status) {
      setOnlineChallanList(result.data);
      let res = { ...result.data }
      // setDisplayOnlineChallanList({ 0: result.data, 1: result.data, 2: result.data, 3: result.data });
    }
  }

  const CallGetAmountPaid = async (id, date) => {
    let data = {
      certificateId: id,
      certIssueDate: date
    }
    let result: any = await CallingAxios(UseGetAmountPaid(data));
    if (result.status) {
      setStockHoldingAmountPaidDetails(result.data.CertificatesDetails.StampDutyAmountRs ? result.data.CertificatesDetails.StampDutyAmountRs : result.data.CertificatesDetails.DeficitStampDutyRs)
      return result.data.CertificatesDetails.StampDutyAmountRs ? result.data.CertificatesDetails.StampDutyAmountRs : result.data.CertificatesDetails.DeficitStampDutyRs;
    }
    else {
      return 0;
    }
  }

  const DisableFinder = (field: string, index) => {
    let SelectedChallan;
    switch (field) {
      case "Online Challan": SelectedChallan = { ...EnableFields.onlineChallan }; break;
      case "Offline Challan": SelectedChallan = { ...EnableFields.offlineChallan }; break;
      case "Stock Holding(Stamp Duty)": SelectedChallan = { ...EnableFields.stockHolding_stampDuty }; break;
      case "Stock Holding(Regn Fee)": SelectedChallan = { ...EnableFields.stockHolding_RegnFee }; break;
      case "Cash": SelectedChallan = { ...EnableFields.cash }; break;
      default: SelectedChallan = { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }; break;
    }
    let AllData = [...SelectedEnableFields]
    AllData[index] = SelectedChallan
    setSelectedEnableFields(AllData);
  }

  const AddReceiptField = () => {
    let data = [...RenderReceipt]
    data.push({ modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" })
    setRenderReceipt(data);
    let AllData = [...SelectedEnableFields]
    AllData.push({ modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true });
    setSelectedEnableFields(AllData);
  }

  const CallGetChallanStatus = async (value, index) => {
    let data = {
      cfms: keepOnlyNumbers(String(value)),
    }
    let result = await CallingAxios(UseGetChallanStatus(data))
    if (result.status) {
      let data = result.data[0]
      if (result.data?.length) {
        ShowAlert(false, "This Challan is already used for Document for SRO CODE-" + data.SR_CODE + ", Book No-" + data.BOOK_NO + ", DOCT NO-" + data.DOCT_NO + ", YEAR-" + data.REG_YEAR, "");
        let TempDetails = { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
        let RenderReceiptTemp = [...RenderReceipt]
        RenderReceiptTemp[index] = TempDetails;
        setRenderReceipt([...RenderReceiptTemp]);
        DisableFinder("", index)
        // e.preventDefault();
        return true;
      }
      else {
        return false;
      }
      // window.alert(JSON.stringify(result.data))
    }
  }

  const OnBlurId = async (event, singleReceipt, index) => {
    if (singleReceipt.modeofpayment == "Offline Challan") {
      await CallGetChallanStatus(event.target.value, index);
    }
    else if (singleReceipt.modeofpayment == "Online Challan") {
      // window.alert("onblur");
      // if(event.target.value&&!OnlineChallanList.some(item => Object.values(item).some(val => val === event.target.value))){
      // ShowAlert(false,"Selection of Challan is Mandatory","");  
      // let AllData = [...SelectedEnableFields]
      // let EmptyArray = [
      //  { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: true }
      // ]
      // console.log(AllData);
      // AllData.splice(index, 1, ...EmptyArray)
      // setSelectedEnableFields(AllData);
      // }
      // console.log(RenderReceipt[index]);
      // GetOlineAmoutPaid(RenderReceipt[index].c_sh_Id,index);

    }
    else if(singleReceipt.modeofpayment =='Stock Holding(Stamp Duty)'){
      await CallGetChallanStatus(event.target.value, index);
    }
    else if (singleReceipt.modeofpayment == "Stock Holding(Regn Fee)") {
      if(await CallGetChallanStatus(event.target.value, index)){}
      else {
        let data: any = await CallGetStockHoldingEveryReceiptVerify(event, index, singleReceipt);
        if (data && data.data?.length == 2) {
          let RenderReceiptTemp = [...RenderReceipt]
          RenderReceiptTemp.splice(index, 1, ...data.data);
          setRenderReceipt([...RenderReceiptTemp]);
          let AllData = [...SelectedEnableFields]
          let EmptyArray = [
            { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true },
            { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: true, amountToPay: true, amountPaid: true }
          ]
          // console.log(AllData);
          AllData.splice(index, 1, ...EmptyArray)
          setSelectedEnableFields(AllData);
        }
        else if (data && data.data?.length == 1) {
  
        }
        else {
          ShowAlert(false, "Data Not Available", "");
          // event.preventdefault();
        }
      }
    }
  }

  const handleModal = () => {
    let data: any = passDataFormater();
    if (data.length == 0) { ShowAlert(false, "Kindly fill the Cash Receipt details properly", "") }
    else {
    if(CashPaidList.length > 0) {
      setShowModal1(true);
    }
      else if(RenderReceipt.some((item) => item.amountPaid !== '' && item.amountToPay < item.amountPaid) || RenderReceipt.filter(receipt => receipt.modeofpayment !== '').length > 3) {
      setShowModal2(true);
    }
    else {
      CallSaveCashReceipts();
      }
    }
  }

  const handleConfirm = () => {
    if(RenderReceipt.some((item) => item.amountPaid !== '' && item.amountToPay < item.amountPaid) || RenderReceipt.filter(receipt => receipt.modeofpayment !== '').length > 3) {
      setShowModal1(false);
      setShowModal2(true);
    }
    else {
      CallSaveCashReceipts();
    }
  }

  const handleClose1 = () => {
    setShowModal1(false);
    setShowModal2(false);
  }

  const CallSaveCashReceipts = async () => {
    let fineone = RenderReceipt.filter((item: { modeofpayment: any; }) => item.modeofpayment === 'Adjustment under Section 16');
    if(fineone && fineone.length > 0) {
      const data = {
        SR_CODE : searchData.srcode,
        RDOCT_NO : searchData.rdoctno,
        BOOK_NO : searchData.bookno,
        RYEAR : searchData.ryear,
        C_SR_CODE : SelectedReceiptDetails.SR_CODE,
        C_BOOK_NO : SelectedReceiptDetails.BOOK_NO,
        C_DOCT_NO : SelectedReceiptDetails.DOCT_NO,
        C_REG_YEAR : SelectedReceiptDetails.REG_YEAR
      }
      const VerifySec16Amount = await CallingAxios(getPaidDetails(data));
      if(VerifySec16Amount && VerifySec16Amount.data.length > 0 && VerifySec16Amount.data[0].TOT_AMOU < searchData.getamount) { ShowAlert(false, "Insufficiant Section 16 balance Please check", ""); return false; }
    }
    Loading(true);
    let i, c = [];
    for (i = 0; i < RenderReceipt.length; i++) {
      let a;
      if (RenderReceipt[i].c_sh_Id) {
        a = RenderReceipt[i].c_sh_Id + '' + RenderReceipt[i].paymentCode;
        if (c.includes(a)) {
          break;
        } else {
          a && c.push(a);
        }
      }
    }
    if (i < RenderReceipt.length) {
      ShowAlert(false, "Duplicate challan id's are not allowed.", "");
      Loading(false);
    } else {
      let data: any = passDataFormater();
      if (data.length == 0) { ShowAlert(false, "Kindly fill the Cash Receipt details properly", "") }
      // else if(!data.every(o => o.cashPaid.every(h => h.AMOUNT == h.AMOUNT_TO_PAY))){
      //   ShowAlert(false, "Please Enter Valid Amount", '');
      // }
      else {
        let result = await UseSaveCashReceipts(data, SelectedReceiptDetails.SR_CODE);
        if (result.status) {
          let ReceiptList = "";
          result.response.rcnos.map(x => ReceiptList = ReceiptList + x + ",");
          ReceiptList = ReceiptList?.substring(0, ReceiptList.length - 1);
          if (ReceiptList) {
            let ReceivedData = data[0]
            if(ReceivedData.STOCK_HOLDING_DT != null && ReceivedData.STOCK_HOLDING_ID != null){
              await UseShLockforCertificate(ReceivedData)
            }
            if(RenderReceipt.length > 0) {
              let Sec61Data = RenderReceipt.find(item => item && item.using_sr_code);
              if(Sec61Data) {
                let data = {
                  SR_CODE : SelectedReceiptDetails.SR_CODE,
                  DOCT_NO : SelectedReceiptDetails.DOCT_NO,
                  REG_YEAR : SelectedReceiptDetails.REG_YEAR,
                  BOOK_NO : SelectedReceiptDetails.BOOK_NO,
                  USING_SR_CODE : Sec61Data.using_sr_code,
                  USING_DOCT_NO : Sec61Data.using_doct_no,
                  USING_BOOK_NO : Sec61Data.using_book_no,
                  USING_REG_YEAR : Sec61Data.using_reg_year,
                  TOTAL_AMOUNT :Sec61Data.total_amount,
                  PAID_AMOUNT : Sec61Data.amountPaid,
                  BALANCE : Sec61Data.total_amount - Sec61Data.amountPaid,
                }
                await CallingAxios(insertSec16Data(data));
              }
            }
            CallUpdateCashApplicationStatus(SelectedReceiptDetails, "Cash Receipt Details Failed", "C", "Cash Receipt : " + ReceiptList + " Updated Successfully",
              // "/assigningVerification"
              "/cashReceiptLanding"
            );
          } else {
            ShowAlert(false, result.response.message, "");
          }
        }
        else {
          ShowAlert(false, result.message, "");
        }
      }
    }












    // const uniqueCshIds = new Set();
    // let hasDuplicate = false;
    // for (const receipt of RenderReceipt) {
    //   if (receipt.c_sh_Id) {
    //     if (uniqueCshIds.has(receipt.c_sh_Id)) {
    //       hasDuplicate = true;
    //       break;
    //     } else {
    //       uniqueCshIds.add(receipt.c_sh_Id);
    //     }
    //   }
    // }

    // if (hasDuplicate || true) {
    //   ShowAlert(false, "Duplicate challan id's are not allowed.", "");
    //   Loading(false);
    // } else {
    //   let data: any = passDataFormater();
    //   // console.log(data);
    //   if (data.length == 0) { ShowAlert(false, "Kindly fill the Cash Receipt details properly", "") }
    //   // else if(!data.every(o => o.cashPaid.every(h => h.AMOUNT == h.AMOUNT_TO_PAY))){
    //   //   ShowAlert(false, "Please Enter Valid Amount", '');
    //   // }
    //   else {
    //     let result = await UseSaveCashReceipts(data, SelectedReceiptDetails.SR_CODE);
    //     if (result.status) {
    //       let ReceiptList = "";
    //       result.response.map(x => ReceiptList = ReceiptList + x + ",");
    //       ReceiptList = ReceiptList.substring(0, ReceiptList.length - 1)
    //       CallUpdateCashApplicationStatus(SelectedReceiptDetails, "Cash Receipt Details Failed", "C", "Cash Receipt : " + ReceiptList + " Updated Successfully",
    //         // "/assigningVerification"
    //         "/cashReceiptLanding"
    //       );
    //     }
    //     else {
    //       ShowAlert(false, result.message, "");
    //     }
    //   }
    // }
  }

  const passDataFormater = () => {
    let NewData = [];
    let incompleteData = 0;
    const date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    RenderReceipt.map((singleReceipt, index) => {
      // console.log(index + "=");
      // console.log(singleReceipt);
      if (singleReceipt.modeofpayment != "" && singleReceipt.amountPaid == "") {
        incompleteData = incompleteData + 1
      }
      else {
        let generateData: any = {}
        if (singleReceipt.modeofpayment == "Online Challan") {
          let existingDetails = NewData.find(x => x.type == "Online" && x.ECHALLAN_NO == singleReceipt.selectedChallan.CHALLANNO)
          if (existingDetails) {
            // console.log("existing=" + index);
            generateData = { ...existingDetails }
            generateData.cashPaid.push({
              ACCOUNT_CODE: singleReceipt.paymentCode,
              AMOUNT: 0,
              AMOUNT_BY_CHALLAN: null,
              AMOUNT_BY_DD: null,
              AMOUNT_BY_ONLINE: singleReceipt.amountPaid,
              AMOUNT_BY_SHC: null,
              AMOUNT_TO_PAY: singleReceipt.amountToPay
            })
          }
          else {
            // console.log("new=" + index);
            generateData = {
              type: "Online",
              SR_CODE: SelectedReceiptDetails.SR_CODE,
              BOOK_NO: SelectedReceiptDetails.BOOK_NO,
              DOCT_NO: SelectedReceiptDetails.DOCT_NO,
              REG_YEAR: SelectedReceiptDetails.REG_YEAR,
              REGN_TYPE: "C",
              TRAN_MAJ_CODE: SelectedReceiptDetails.TRAN_MAJ_CODE,
              TRAN_MIN_CODE: SelectedReceiptDetails.TRAN_MIN_CODE,
              PARTY_NAME: SelectedReceiptDetails.P_NAME,
              CHARGEABLE_VALUE: 300, // not available
              RDOCT_NO: SelectedReceiptDetails.RDOCT_NO,
              RYEAR: SelectedReceiptDetails.RYEAR,
              ENTRY_DATE: `${day}-${month}-${year}`,
              ACC_CANC: "A",
              FROM_YEAR: null,
              TO_YEAR: null,
              ACC_CLOSED: "N",
              ENT_USER: LoginData.EMPL_ID,
              BANK_CHALLAN_NO: null,
              BANK_CHALLAN_DT: null,
              BANK_DD_NO: null,
              BANK_DD_DT: null,
              BANK_NAME: null,
              BANK_BRANCH: null,
              PROPERTY_TYPE: 3,
              LOCAL_BODY_NAME: null,
              TD: null,
              DSD: null,
              CHK_DT: null,
              STATUS: "Y",
              RCPTYR: `${year}`,
              ECHALLAN_ID: singleReceipt?.selectedChallan?.DEPTTRANSID,
              ECHALLAN_NO: singleReceipt?.selectedChallan?.CHALLANNO,
              STOCK_HOLDING_ID: null,
              STOCK_HOLDING_DT: null,
              cashPaid: [
                {
                  ACCOUNT_CODE: singleReceipt.paymentCode,
                  AMOUNT: 0,
                  AMOUNT_BY_CHALLAN: null,
                  AMOUNT_BY_DD: null,
                  AMOUNT_BY_ONLINE: singleReceipt.amountPaid,
                  AMOUNT_BY_SHC: null,
                  AMOUNT_TO_PAY: singleReceipt.amountToPay
                },
              ],
              ONLINE_ID: singleReceipt?.selectedChallan?.DEPTTRANSID,
              ENTRY_BY: LoginData.EMPL_NAME,
              CFMS_CHALLAN: singleReceipt?.selectedChallan?.CHALLANNO,
            }
            NewData.push(generateData);
          }
        }
        else if (singleReceipt.modeofpayment == "Cash" || singleReceipt.modeofpayment == "Adjustment under Section 16") {
          generateData = {
            type: "Cash",
            SR_CODE: SelectedReceiptDetails.SR_CODE,
            BOOK_NO: SelectedReceiptDetails.BOOK_NO,
            DOCT_NO: SelectedReceiptDetails.DOCT_NO,
            REG_YEAR: SelectedReceiptDetails.REG_YEAR,
            REGN_TYPE: "C",
            TRAN_MAJ_CODE: SelectedReceiptDetails.TRAN_MAJ_CODE,
            TRAN_MIN_CODE: SelectedReceiptDetails.TRAN_MIN_CODE,
            PARTY_NAME: SelectedReceiptDetails.P_NAME,
            CHARGEABLE_VALUE: 300, // not available
            RDOCT_NO: SelectedReceiptDetails.RDOCT_NO,
            RYEAR: SelectedReceiptDetails.RYEAR,
            ENTRY_DATE: `${day}-${month}-${year}`,
            ACC_CANC: "A",
            FROM_YEAR: null,
            TO_YEAR: null,
            ACC_CLOSED: "N",
            ENT_USER: LoginData.EMPL_ID,
            BANK_CHALLAN_NO: null,
            BANK_CHALLAN_DT: null,
            BANK_DD_NO: null,
            BANK_DD_DT: null,
            BANK_NAME: null,
            BANK_BRANCH: null,
            PROPERTY_TYPE: 3,
            LOCAL_BODY_NAME: null,
            TD: null,
            DSD: null,
            CHK_DT: null,
            STATUS: "Y",
            RCPTYR: `${year}`,
            ECHALLAN_ID: null,
            ECHALLAN_NO: null,
            STOCK_HOLDING_ID: null,
            STOCK_HOLDING_DT: null,
            cashPaid: [
              {
                ACCOUNT_CODE: singleReceipt.paymentCode,
                AMOUNT: singleReceipt.amountPaid,
                AMOUNT_BY_CHALLAN: null,
                AMOUNT_BY_DD: null,
                AMOUNT_BY_ONLINE: null,
                AMOUNT_BY_SHC: null,
                AMOUNT_TO_PAY: singleReceipt.amountToPay
              },
            ],
            ONLINE_ID: null,
            ENTRY_BY: LoginData.EMPL_NAME,
            CFMS_CHALLAN: null
          }
          NewData.push(generateData);
        }
        else if (singleReceipt.modeofpayment == "Stock Holding(Stamp Duty)") {
          generateData = {
            type: "Sh",
            SR_CODE: SelectedReceiptDetails.SR_CODE,
            BOOK_NO: SelectedReceiptDetails.BOOK_NO,
            DOCT_NO: SelectedReceiptDetails.DOCT_NO,
            REG_YEAR: SelectedReceiptDetails.REG_YEAR,
            REGN_TYPE: "C",
            TRAN_MAJ_CODE: SelectedReceiptDetails.TRAN_MAJ_CODE,
            TRAN_MIN_CODE: SelectedReceiptDetails.TRAN_MIN_CODE,
            PARTY_NAME: SelectedReceiptDetails.P_NAME,
            CHARGEABLE_VALUE: 300, // not available
            RDOCT_NO: SelectedReceiptDetails.RDOCT_NO,
            RYEAR: SelectedReceiptDetails.RYEAR,
            ENTRY_DATE: `${day}-${month}-${year}`,
            ACC_CANC: "A",
            FROM_YEAR: null,
            TO_YEAR: null,
            ACC_CLOSED: "N",
            ENT_USER: LoginData.EMPL_ID,
            BANK_CHALLAN_NO: null,
            BANK_CHALLAN_DT: null,
            BANK_DD_NO: null,
            BANK_DD_DT: null,
            BANK_NAME: null,
            BANK_BRANCH: null,
            PROPERTY_TYPE: 3,
            LOCAL_BODY_NAME: null,
            TD: null,
            DSD: null,
            CHK_DT: null,
            STATUS: "Y",
            RCPTYR: `${year}`,
            ECHALLAN_ID: null,
            ECHALLAN_NO: null,
            STOCK_HOLDING_ID: singleReceipt.c_sh_Id,
            STOCK_HOLDING_DT: DateFormator(singleReceipt.date, "dd-mm-yyyy"),
            cashPaid: [
              {
                ACCOUNT_CODE: singleReceipt.paymentCode,
                AMOUNT: 0,
                AMOUNT_BY_CHALLAN: null,
                AMOUNT_BY_DD: null,
                AMOUNT_BY_ONLINE: null,
                AMOUNT_BY_SHC: singleReceipt.amountPaid,
                AMOUNT_TO_PAY: singleReceipt.amountToPay
              },
            ],
            ONLINE_ID: null,
            ENTRY_BY: LoginData.EMPL_NAME,
            CFMS_CHALLAN: keepOnlyNumbers(String(singleReceipt.c_sh_Id)),
          }
          NewData.push(generateData);
        }
        else if (singleReceipt.modeofpayment == "Stock Holding(Regn Fee)") {
          let existingDetails = NewData.find(x => x.type == "Sh" && x.STOCK_HOLDING_ID == singleReceipt.c_sh_Id)
          if (existingDetails) {
            generateData = { ...existingDetails }
            generateData.cashPaid.push({
              ACCOUNT_CODE: singleReceipt.paymentCode,
              AMOUNT: 0,
              AMOUNT_BY_CHALLAN: null,
              AMOUNT_BY_DD: null,
              AMOUNT_BY_ONLINE: null,
              AMOUNT_BY_SHC: singleReceipt.amountPaid,
              AMOUNT_TO_PAY: singleReceipt.amountToPay
            })
          }
          else {
            generateData = {
              type: "Sh",
              SR_CODE: SelectedReceiptDetails.SR_CODE,
              BOOK_NO: SelectedReceiptDetails.BOOK_NO,
              DOCT_NO: SelectedReceiptDetails.DOCT_NO,
              REG_YEAR: SelectedReceiptDetails.REG_YEAR,
              REGN_TYPE: "C",
              TRAN_MAJ_CODE: SelectedReceiptDetails.TRAN_MAJ_CODE,
              TRAN_MIN_CODE: SelectedReceiptDetails.TRAN_MIN_CODE,
              PARTY_NAME: SelectedReceiptDetails.P_NAME,
              CHARGEABLE_VALUE: 300, // not available
              RDOCT_NO: SelectedReceiptDetails.RDOCT_NO,
              RYEAR: SelectedReceiptDetails.RYEAR,
              ENTRY_DATE: `${day}-${month}-${year}`,
              ACC_CANC: "A",
              FROM_YEAR: null,
              TO_YEAR: null,
              ACC_CLOSED: "N",
              ENT_USER: LoginData.EMPL_ID,
              BANK_CHALLAN_NO: null,
              BANK_CHALLAN_DT: null,
              BANK_DD_NO: null,
              BANK_DD_DT: null,
              BANK_NAME: null,
              BANK_BRANCH: null,
              PROPERTY_TYPE: 3,
              LOCAL_BODY_NAME: null,
              TD: null,
              DSD: null,
              CHK_DT: null,
              STATUS: "Y",
              RCPTYR: `${year}`,
              ECHALLAN_ID: null,
              ECHALLAN_NO: null,
              STOCK_HOLDING_ID: singleReceipt.c_sh_Id,
              STOCK_HOLDING_DT: null,
              cashPaid: [
                {
                  ACCOUNT_CODE: singleReceipt.paymentCode,
                  AMOUNT: 0,
                  AMOUNT_BY_CHALLAN: null,
                  AMOUNT_BY_DD: null,
                  AMOUNT_BY_ONLINE: null,
                  AMOUNT_BY_SHC: singleReceipt.amountPaid,
                  AMOUNT_TO_PAY: singleReceipt.amountToPay
                },
              ],
              ONLINE_ID: null,
              ENTRY_BY: LoginData.EMPL_NAME,
              CFMS_CHALLAN: keepOnlyNumbers(String(singleReceipt.c_sh_Id)),
            }
            NewData.push(generateData);
          }
        }
      }
    })
    // console.log(NewData);

    return incompleteData == 0 ? NewData : []
  }
  const handleSuggestionClick = (data, index) => {
    let RenderReceiptTemp = [...RenderReceipt]
    let TempDetails = { ...RenderReceipt[index] }
    TempDetails = { ...TempDetails, c_sh_Id: data.CHUID, selectedChallan: data };
    // console.log(data);
    GetOlineAmoutPaid(data, index)
    RenderReceiptTemp[index] = TempDetails;
    setRenderReceipt([...RenderReceiptTemp]);
    setDisplayOnlineChallanList({ ...DisplayOnlineChallanList, [index]: [] });
  };

  const [showReport, setShowReport] = useState<any>(false);
  const [checkslipshow, setcheckslipshow] = useState(false);
  const checkslipshowdata = () => {
    setcheckslipshow(false)
}

  const getCheckSlip = async () => {
    let result = await CallingAxios(getCheckSlipData({ srCode: searchData.srcode, docNo: searchData.doctno, regYear: searchData.regyear, bookNo: searchData.bookno }));
    if (result.status) {
        setShowReport(result.data);
        setcheckslipshow(true)
    } else {
        ShowAlert(false, result.message, '');
    }
}

const sellerList = useMemo(() => {
  if (showReport) {
      return get(showReport, 'partyDetails', []).filter(s => EXECUTANT_CODES.includes(s.CODE))
  } else {
      return [];
  }
}, [showReport]);
const BuyersList = useMemo(() => {
  if (showReport) {
      return get(showReport, 'partyDetails', []).filter(s => !EXECUTANT_CODES.includes(s.CODE))
  } else {
      return [];
  }
}, [showReport]);
const representativeList = useMemo(() => {
  if (showReport) {
      return get(showReport, 'representative', [])
  } else {
      return []
  }
}, [showReport]);
const propertyList = useMemo(() => {
  if (showReport) {
      return get(showReport, 'schedule', [])
  } else {
      return []
  }
}, [showReport])
const structure = useMemo(() => {
  if (showReport) {
      return get(showReport, 'structure', [])
  } else {
      return []
  }
}, [showReport])

const [verify1, setVerify1] = useState(false);
const [verify2, setVerify2] = useState(false);
const [verify3, setVerify3] = useState(false);

const handleVerify = (e) => {
  const {name } = e.target;
  if(name == 'Document') {
    setVerify1(prevShow => !prevShow);
  }
  else if(name == 'Parties') {
    setVerify2(prevShow => !prevShow);
  }
  else {
    setVerify3(prevShow => !prevShow);
  }
}


  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Cash Receipt - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Cash Reciept</h4>
              </div>
              <div>
                <div className="pageTableContainer pageTableMain mt-2">
                  <Row className="mb-2">
                    <Col lg={3} md={3} xs={4}>
                      <h4 className="mb-1">Basic Details</h4>
                    </Col>
                    <Col lg={5} md={5} xs={12}></Col>
                    <Col lg={4} md={5} xs={12} >
                      <div style={{ maxWidth: "260px", float: "right" }} className="digital-sign-btn-enable" >
                        &nbsp; &nbsp; &nbsp;   Amount Already Paid &nbsp; {" "}
                        <div className="image-container">
                          <Image alt="Image" width={15} height={15} src="/card/images/Iicon.svg" />
                          <table className="tableData listData tableheadBg table amountTable">
                            <thead>
                              <tr>
                                <th className="text-nowrap">Receipt No</th>
                                <th className="text-nowrap">Receipt Date</th>
                                <th>Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {CashPaidList?.map((x, i) => {
                                return (
                                  <tr key={i}>
                                    <td>{x.C_RECEIPT_NO}</td>
                                    <td className="text-nowrap">{DateFormator(x.RECEIPT_DATE, "dd-mm-yyyy")}</td>
                                    <td>{x.TOT_AMOU}</td>
                                  </tr>
                                )
                              })}

                            </tbody>
                          </table>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  <Row className="mb-4">
                    <Col lg={2} md={4} xs={12} className="mb-3">
                      <TableInputText type="number" name="DOCT_NO" label={"CS Number"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={SelectedReceiptDetails.DOCT_NO} />
                    </Col>
                    <Col lg={1} md={1} xs={12} className="mb-3">
                      <TableInputText type="number" name="REG_YEAR" label={"Year"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={SelectedReceiptDetails.REG_YEAR} />

                    </Col>
                    <Col lg={1} md={1} xs={12} className="mb-3">
                      <TableInputText type="number" name="BOOK_NO" label={"Book No"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={SelectedReceiptDetails.BOOK_NO} />
                    </Col>

                    <Col lg={4} md={4} xs={12} className="mb-3">
                      <TableInputText type="text" name="TRANDESC" label={"Nature of Document"} errorMessage={" "} required={true} disabled={true} onChange={() => { }} value={SelectedReceiptDetails.TRANDESC} />
                    </Col>

                    <Col lg={4} md={4} xs={12} className="mb-3">
                      <TableInputText type="text" name="presentedby" label={"Presenter Name"} errorMessage={" "} required={true} disabled={true} onChange={() => { }} value={SelectedReceiptDetails.P_NAME} />
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={3} md={3} xs={8} className="mb-3">
                      <TableInputText type="text" name="days" label={"Challans fetched since (in days)"} errorMessage={" "} required={true} disabled={false} maxLength={4} onChange={(e) => {
                        if (e.target.value) {
                          if (/^\d+$/.test(e.target.value)) {
                            setDays(e.target.value);
                          }
                        } else {
                          setDays(e.target.value);
                        }
                      }} value={`${days}`} />
                    </Col>
                    <Col lg={2} md={2} xs={4}>
                      {
                        days && previousDays !== days && <Button type="button" onClick={() => {
                          CallGetChallanList(SelectedReceiptDetails.SR_CODE);
                          setPreviousDays(days);
                        }}>Get Challans</Button>
                      }
                    </Col>
                  </Row>
                </div>
              </div>
              <hr className="mt-3 mb-2" />
              <div className="pageTableContainer pageTableMain mt-2">
                <Row className="mb-1">
                  <Col lg={3} md={3} xs={12}>
                    <h4 className="mb-1">Cash Receipt </h4>
                  </Col>
                  {/* <Col lg={3} md={4} xs={12}></Col>
                <Col lg={3} md={3} xs={12}></Col>
                <Col lg={3} md={5} xs={12}>
                  <input
                    type="text"
                    className="justify-content-end float-end search-click"
                    name=""
                    placeholder=" Please search with - CFMS"
                  />
                </Col> */}
                </Row>
                <div className="table-scroll">
                  <Row>
                    <Col lg={12}>
                      <div className="table-responsive">
                        <Table className="TableviewData">
                          <thead>
                            <tr>
                              <th>Mode</th>
                              <th>Challan ID / Stock Holding ID</th>
                              <th>Stock Holding Date</th>
                              <th>Code</th>
                              {/* <th>Description</th> */}
                              <th>Amount to Pay</th>
                              <th>Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {RenderReceipt.map((singleReceipt: any, index: number) => {
                              return (
                                <tr key={index} className="text-center">
                                  <td><TableDropDown required={true} onChange={(e) => onChange(e, index)} options={(SelectedReceiptDetails.TRAN_MAJ_CODE === '01' && SelectedReceiptDetails.TRAN_MIN_CODE === '01') ? [...regItems.ModeofPaymentTypes,{ cashReciptType: "Adjustment under Section 16"}] : regItems.ModeofPaymentTypes} value={singleReceipt.modeofpayment} name="modeofpayment" keyName={"cashReciptType"} label={"Mode"} errorMessage={""} keyValue={"cashReciptType"} /></td>
                                  <td>{singleReceipt.modeofpayment == "Online Challan" ?
                                    <div className="combo-box">
                                      <TableInputText space={false} onBlurCapture={(e) => { OnBlurId(e, singleReceipt, index) }} autoComplete={false} type={"text"} splChar={false} value={singleReceipt.c_sh_Id} onChange={(e) => onChange(e, index)} name={"c_sh_Id"} label={"ID"} errorMessage={""} maxLength={120}/>
                                      {!SelectedEnableFields[index]?.amountToPay ? <ul className="suggestions">
                                        {DisplayOnlineChallanList[index]?.map((suggestion, i) => (
                                          <li key={index} onClick={() => handleSuggestionClick(suggestion, index)}>
                                            {suggestion.CHUID}
                                          </li>
                                        ))}
                                      </ul> : null}
                                    </div>
                                    // <TableDropDown disabled={SelectedEnableFields[index]?.c_sh_Id} required={true} onChange={(e) => onChange(e, index)} options={OnlineChallanList} value={singleReceipt.c_sh_Id} name="c_sh_Id" keyName={"CHUID"} label={"ID"} errorMessage={""} keyValue={"CHUID"} />
                                    :
                                    <TableInputText space={false} disabled={SelectedEnableFields[index]?.c_sh_Id} onBlurCapture={(e) => { OnBlurId(e, singleReceipt, index) }} type={"text"} splChar={false} value={singleReceipt.c_sh_Id} onChange={(e) => onChange(e, index)} name={"c_sh_Id"} label={"ID"} errorMessage={""} maxLength={70}/>
                                  }</td>
                                  <td><TableSelectDate disabled={SelectedEnableFields[index]?.date} value={singleReceipt.date} onChange={(e) => onChange(e, index)} name={"date"} placeholder={"Date"} required={false} errorMessage={""} label={"Date"} /></td>
                                  <td><TableDropDown disabled={SelectedEnableFields[index]?.paymentCode} required={true} onChange={(e) => onChange(e, index)} options={AccountCodes} name={'paymentCode'} value={singleReceipt.paymentCode} keyName={'ACC_DESC'} label={"Code"} errorMessage={""} keyValue={'ACC_CODE'} /></td>
                                  <td className="pt-3">{singleReceipt.amountToPay}</td>
                                  <td><TableInputText disabled={SelectedEnableFields[index]?.amountPaid} type={"number"} dot={false} allowNeg={false} splChar={false} value={singleReceipt.amountPaid} onChange={(e) => onChange(e, index)} name={"amountPaid"} label={"Amount"} errorMessage={""} maxLength={13}/></td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </Table>
                      </div>
                    </Col>
                  </Row>
                </div>
                <div className="pageNextBtn my-2 p-0">
                  <Button className="next" onClick={AddReceiptField}>ADD</Button>
                </div>
                <hr className="my-2" />
                {/* <div className="pageTableContainer pageTableMain"> */}
                <div className="pageNextBtn p-0 my-2">
                  {/* <Button className="clear">Clear</Button> */}
                  <Button className="next" onClick={() => handleModal()}>Save</Button>
                  {/* CallSaveCashReceipts */}
                </div>
              </div>
            </div>
          </div> 
          <Modal show={!!showModal} onHide={handleClose} centered={true} className={`${styles2.modalDiv}`}>
                    <Modal.Header closeButton>
                        <Modal.Title>Search the Document</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                    {
            !!showModal && <div>
              <div className="mb-3">
                <TableDropDown required={true} keyName={"label"} keyValue={"value"} label={"SR Name"} errorMessage='' value={searchData.srcode} name={"srcode"} options={SROdata} onChange={handleChange} disabled={searchData.getamount === '' ? false : true} />
              </div>
              <div className="mb-3">
                <TableInputText required={true} name={"bookno"} label={"Book No."} errorMessage={""} value={searchData.bookno} disabled={true} type={''} onChange={handleChange}/>
              </div>
              <div className="mb-3">
                <TableInputText required={true} name={"rdoctno"} label={"Doct. No."} errorMessage={""} value={searchData.rdoctno} disabled={searchData.getamount === '' ? false : true} type={''} onChange={handleChange} maxLength={6} autoComplete={false}/>
              </div>
              <div className="mb-3">
                <TableDropDown required={true} onChange={handleChange} options={YearList} name={"ryear"} keyName={"label"} label={"Reg. Year"} errorMessage={""} value={searchData.ryear} keyValue={"label"} disabled={searchData.getamount === '' ? false : true}/>
              </div>
              {!(searchData.getamount === '') && <div className="mb-3">
                <TableInputText required={true} name={"getamount"} label={"DSD Amount"} errorMessage={""} value={searchData.getamount} disabled={true} type={''} onChange={handleChange}/>
              </div>}
              {!(searchData.getamount === '') && <div className="mb-1">
                <TableInputText required={true} name={"payingAmount"} label={"Paying Amount"} errorMessage={""} value={searchData.payingAmount} disabled={false} type={''} onChange={handleChange} autoComplete={false}/>
              </div>}
              {!(searchData.getamount === '') && <div className="mb-3">
                {/* <div className="pageNextBtn m-0 p-0 text-start">
                    <button className="next" onClick={getCheckSlip}>Get Checkslip</button></div> */}
                <div>
                  <input type="checkbox" className="form-check-input" onClick={handleVerify} name="Document" checked={verify1}/><span className="ms-2 fw-bold">Ensure the Document details</span>
                </div>
                <div>
                  <input type="checkbox" className="form-check-input" onClick={handleVerify} name="Parties" checked={verify2}/><span className="ms-2 fw-bold">Ensure the Party details</span>
                </div>
                <div>
                  <input type="checkbox" className="form-check-input" onClick={handleVerify} name="Properties" checked={verify3}/><span className="ms-2 fw-bold">Ensure the property details</span>
                </div>
              </div>}
              {searchData.getamount === '' && <div className="mt-3 pageNextBtn p-0 text-center">
                  <Button className="next" type="button" onClick={getcashDetails} disabled={!(searchData.rdoctno && searchData.ryear && searchData.srcode)}>Get Data</Button>
              </div>}
              {!(searchData.getamount === '') &&<div className="mt-3 pageNextBtn d-flex justify-content-center p-0">
                <button className="next me-3" onClick={getCheckSlip}>Get Checkslip</button>
                <Button className="next" type="button" onClick={getAddData} disabled={!(searchData.payingAmount && verify1 && verify2 && verify3)}>Add</Button> 
              </div>}
              {/* <div className="mb-3">
                {remarks === "6" && (
                  // <TableInputLongText name="input_text" value={inputValue} label={"Input Text"} errorMessage={""} required={true} disabled={false} onChange={handleInputChange} />
                  <TableInputLongText label={"Reason"} placeholder={"Add Comment for pending of document"} required={true} value={inputValue} onChange={handleInputChange} name={"input_text"} />
 
                )
                }
              </div> */}
 
              {/* <TableInputText type="text" onChange={(e) => {
                if (e.target.value) {
                  if (e.target.value.length <= 6 && /^[0-9]*$/.test(e.target.value)) {
                    setP_NUMBER(e.target.value);
                  }
                } else {
                  setP_NUMBER('');
                }
              }} name="pnumber" required={true} label="Pending Number" errorMessage="" value={P_NUMBER} />
              <div className={styles2.buttonDiv}>
                {
                  (P_NUMBER && (remarks === '6'? inputValue : remarks) ) && <Button btnName="Submit" onClick={() => {
                    SelectPending(showModal);
                  }} type="button" />
                }
                <Button btnName="Cancel" onClick={handleClose} type="button" /> */}
              </div>
            // </div>
          }
                        <div>
                        </div>
                    </Modal.Body>
                </Modal>
                <Modal show={showModal1} onHide={handleClose1} size="lg" centered={true} className={`${styles2.modalDiv}`}>
                    <Modal.Header closeButton>
                        <Modal.Title>Already Paid Challans</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>

                    {
            showModal1 && <div>
              <div className="mb-3 ">
              <Table className="TableviewData">
                            <thead>
                              <tr>
                                <th className="text-nowrap">Receipt no.</th>
                                <th className="text-nowrap">Receipt Date</th>
                                <th>Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {CashPaidList?.map((x, i) => {
                                return (
                                  <tr key={i}>
                                    <td>{x.C_RECEIPT_NO}</td>
                                    <td className="text-nowrap">{DateFormator(x.RECEIPT_DATE, "dd-mm-yyyy")}</td>
                                    <td>{x.TOT_AMOU}</td>
                                  </tr>
                                )
                              })}

                            </tbody>
                          </Table>
              </div>
              <div className="text-danger fw-bold text-center">
                Would you like to Save the Entered challans?
              </div>
              <div className="text-center pageNextBtn pt-3">
               <Button className="next me-3" type="button" onClick={handleConfirm}>Save</Button>
               <Button className="next" type="button" onClick={handleClose1}>Cancel</Button>
              </div>
            </div>
          }
                        <div>

                        </div>
                    </Modal.Body>
                </Modal>

                <Modal show={showModal2} onHide={handleClose1} size="lg" centered={true} className={`${styles2.modalDiv}`}>
                    <Modal.Header closeButton>
                        <Modal.Title>Entered Challan Details</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>

                    {
            showModal2 && <div>
              <div className="mb-3">
              <Table className="TableviewData header text-center">
                            <thead>
                              <tr>
                                <th>Sl.No.</th>
                                <th className="text-nowrap">Mode of Payment</th>
                                <th className="text-nowrap">Challan No.</th>
                                <th>Amount to pay</th>
                                <th>Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {RenderReceipt?.filter((item) => item.amountPaid !== '').map((x, i) => {
                                return (
                                  <tr key={i} className="border border-2">
                                    <td>{i + 1}</td>
                                    <td>{x.modeofpayment}</td>
                                    <td className="text-nowrap">{x.selectedChallan?.CHALLANNO??'-'}</td>
                                    <td>{x.amountToPay}</td>
                                    <td>{x.amountPaid}</td>
                                  </tr>
                                )
                              })}

                            </tbody>
                          </Table>
              </div>
              <div className="text-danger fw-bold text-center">
                {(RenderReceipt.some((item) => item.amountPaid !== '' && item.amountToPay < item.amountPaid) && RenderReceipt.filter(receipt => receipt.modeofpayment !== '').length > 3) ? 'Do you wish to pay more than 3 Challans and payable amount?' : RenderReceipt.filter(receipt => receipt.modeofpayment !== '').length > 3 ? 'Do you wish to pay more than 3 Challans?' : 'Do you wish to pay more than payable amount?'}
              </div>
              <div className="text-center pageNextBtn pt-3">
               <Button className="next me-3" type="button" onClick={() => CallSaveCashReceipts()} >Final Save</Button>
               <Button className="next" type="button" onClick={handleClose1}>Cancel</Button>
              </div>
            </div>
          }
                        <div>

                        </div>
                    </Modal.Body>
                </Modal>


                                                            <Modal show={checkslipshow} onHide={checkslipshowdata} className='documentModal modal-xl '>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Check Slip</Modal.Title>
                                                                </Modal.Header>
                                                                {
                                                                    showReport ? <div className={styles.pdfContainer} ref={modalRef}>
                                                                        {
                                                                            !showDetails && <>
                                                                                <div className="imgandhead">
                                                                                    <div className={styles.apHeader}>
                                                                                        <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                                                                                        <div>
                                                                                            <h3 className="heading">REGISTRATION & STAMPS DEPARTMENT</h3>
                                                                                            <h5 className="heading">GOVERNMENT OF ANDHRA PRADESH</h5>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                {/* <div className={styles.docHead}><span>CHECKSLIP</span></div>
                                                                                <div className={styles.DandT}>
                                                                                    <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                                                                    <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
                                                                                </div> */}
                                                                            </>
                                                                        }
                                                                        <div className={`${styles.heading} heading`} key='1'>Document Details:</div>
                                                                        <div className={`${styles.dataDiv} dataDiv`} key='2' style={{ display: 'flex' }}>
                                                                            {
                                                                                doc_req.map((o, index) => {
                                                                                    let value = get(showReport, `docDetails.0.${o.value}`, '--');
                                                                                    if (value !== '--' && o.type === 'Date') {
                                                                                        value = value ? formatDate(value) : '--';
                                                                                    }
                                                                                    return <div className={styles.pair} key={`doc_${index}`} style={{ display: 'flex' }}>
                                                                                        <div>{o.label}:{value}</div>
                                                                                        {/* <div>{value}</div> */}
                                                                                    </div>
                                                                                })
                                                                            }
                                                                        </div>
                                                                        {
                                                                            sellerList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='3'>Seller Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
                                                                                                {
                                                                                                    seller_det.map((s, index) => {
                                                                                                        return <th key={index}>{s.label}</th>
                                                                                                    })
                                                                                                }
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            {
                                                                                                sellerList.map((s, index) => {
                                                                                                    return (<tr key={index}>
                                                                                                        <td>{index + 1}</td>
                                                                                                        {
                                                                                                            seller_det.map((d, ind) => {
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                                                            })
                                                                                                        }
                                                                                                    </tr>)
                                                                                                })
                                                                                            }
                                                                                        </tbody>
                                                                                    </Table>
                                                                                </>
                                                                                : <></>
                                                                        }
                                                                        {
                                                                            BuyersList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='4'>Buyers Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
                                                                                                {
                                                                                                    seller_det.map((s, index) => {
                                                                                                        return <th key={index}>{s.label}</th>
                                                                                                    })
                                                                                                }
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            {
                                                                                                BuyersList.map((s, index) => {
                                                                                                    return (<tr key={index}>
                                                                                                        <td>{index + 1}</td>
                                                                                                        {
                                                                                                            seller_det.map((d, ind) => {
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                                                            })
                                                                                                        }
                                                                                                    </tr>)
                                                                                                })
                                                                                            }
                                                                                        </tbody>
                                                                                    </Table>
                                                                                </>
                                                                                : <></>
                                                                        }
                                                                        {
                                                                            representativeList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='5'>Representative Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
                                                                                                {
                                                                                                    seller_det.map((s, index) => {
                                                                                                        return <th key={index}>{s.label}</th>
                                                                                                    })
                                                                                                }
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            {
                                                                                                representativeList.map((s, index) => {
                                                                                                    return (<tr key={index}>
                                                                                                        <td>{index + 1}</td>
                                                                                                        {
                                                                                                            seller_det.map((d, ind) => {
                                                                                                                return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                                                            })
                                                                                                        }
                                                                                                    </tr>)
                                                                                                })
                                                                                            }
                                                                                        </tbody>
                                                                                    </Table>
                                                                                </>
                                                                                : <></>
                                                                        }
                                                                        {
                                                                            propertyList.length ?
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='6'>Property Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
                                                                                                {
                                                                                                    property_det.map((s, index) => {
                                                                                                        return <th key={index}>{s.label}</th>
                                                                                                    })
                                                                                                }
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            {
                                                                                                propertyList.map((s, index) => {
                                                                                                    return (<tr key={index}>
                                                                                                        <td>{index + 1}</td>
                                                                                                        {
                                                                                                            property_det.map((d, ind) => {
                                                                                                                return <td key={ind} className={typeof d.value !== 'string' ? styles.flexCol : ''}>{
                                                                                                                    typeof d.value !== 'string' ?
                                                                                                                        d.value.map((ob, k) => {
                                                                                                                            if (ob.value === 'EXTENT') {
                                                                                                                                const extent = get(s, 'EXTENT', null);
                                                                                                                                const unit = get(s, 'UNIT', null);
                                                                                                                                if (extent !== null) {
                                                                                                                                    const [integerPart, decimalPart] = parseFloat(extent).toString().split('.');
                                                                                                                                    let formattedExtent;
                                                                                                                                    if (decimalPart && decimalPart.length >= 3) {
                                                                                                                                        formattedExtent = parseFloat(`${integerPart}.${decimalPart.slice(0, 3)}`).toFixed(3);
                                                                                                                                    } else {
                                                                                                                                        formattedExtent = extent;
                                                                                                                                    }
                                                                                                                                    return (
                                                                                                                                        <div className={styles.tdRow} key={k}>
                                                                                                                                            <label>{ob.label}: </label>
                                                                                                                                            <span>{formattedExtent} {unit}</span>
                                                                                                                                        </div>
                                                                                                                                    );
                                                                                                                                }
                                                                                                                                return (
                                                                                                                                    <div className={styles.tdRow} key={k}>
                                                                                                                                        <label>{ob.label}: </label>
                                                                                                                                    </div>
                                                                                                                                );
                                                                                                                            }
                                                                                                                            return <div className={styles.tdRow} key={k}>
                                                                                                                                <label>{ob.label}: </label>
                                                                                                                                <span>{get(s, `${ob.value}`, '--')}</span>
                                                                                                                            </div>
                                                                                                                        })
                                                                                                                        :
                                                                                                                        get(s, `${d.value}`, '--')
                                                                                                                }</td>
                                                                                                            })
                                                                                                        }
                                                                                                    </tr>)
                                                                                                })
                                                                                            }
                                                                                        </tbody>
                                                                                    </Table>
                                                                                </>
                                                                                : <></>
                                                                        }
                                                                        {
                                                                            structure.length ? (
                                                                                <>
                                                                                    <div className={`${styles.heading} heading`} key='5'>Structure Details:</div>
                                                                                    <Table striped bordered hover className={styles.tabStyle}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th>S.No.</th>
                                                                                                {structure_det.map((s, index) => (
                                                                                                    <th key={index}>{s.label}</th>
                                                                                                ))}
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            {structure.map((s, index) => (
                                                                                                <tr key={index}>
                                                                                                    <td>{index + 1}</td>
                                                                                                    {structure_det.map((d, ind) => {
                                                                                                        if (Array.isArray(d.value)) {
                                                                                                            const combinedValue = d.value
                                                                                                                .map(val => get(s, val, val === 'PLINTH' ? 0 : 'UNIT'))
                                                                                                                .join(' / ');
                                                                                                            return <td key={ind}>{combinedValue}</td>;
                                                                                                        } else {
                                                                                                            return <td key={ind}>{get(s, d.value, '--')}</td>;
                                                                                                        }
                                                                                                    })}
                                                                                                </tr>
                                                                                            ))}
                                                                                        </tbody>
                                                                                    </Table>
                                                                                </>
                                                                            ) : (
                                                                                <></>
                                                                            )
                                                                        }
                                                                        <div className={`${styles.heading} heading`} key='7'>Chargeable Value Details:</div>
                                                                        <Table striped bordered hover>
                                                                            <thead>
                                                                                <tr>
                                                                                    <th>Market Value</th>
                                                                                    <th>Consideration Value</th>
                                                                                    <th>Chargeable value(Rounded to next Rs.500/-)</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td>{propertyList.reduce((sum, p) => { return sum + (get(p, 'MKT_VALUE', 0)) }, 0)}</td>
                                                                                    <td>{propertyList.reduce((sum, p) => (sum + (get(p, 'CON_VALUE', '0'))), 0)}</td>
                                                                                    <td>{get(showReport, 'docDetails.0.FINAL_TAXABLE_VALUE', 0)}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </Table>
                                                                        <div className={`${styles.heading} heading`}>Payable Amount Details:</div>
                                                                        <Table striped bordered hover>
                                                                            <thead>
                                                                                <tr>
                                                                                    {
                                                                                        payment_det.map((p, index) => <th key={index}>{p.label}</th>)
                                                                                    }
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                <tr>
                                                                                    {
                                                                                        payment_det.map((p, index) => {
                                                                                            let value = p.value == 500 ? 500 : get(showReport, `docDetails.0.${p.value}`, '--');
                                                                                            return <td key={index}>{value}</td>
                                                                                        })
                                                                                    }
                                                                                </tr>
                                                                            </tbody>
                                                                        </Table>
                                                                        {
                                                                            showDetails && <div className={styles.btnDiv}>
                                                                                <Button type='button' onClick={(e) => {

                                                                                    dispatch(setShowElements(false));
                                                                                    setTimeout(() => {

                                                                                        // setTimeout(() => {

                                                                                        const printableContent = modalRef.current.innerHTML;
                                                                                        const newWindow = window.open('', '_blank');
                                                                                        const documentContent = `
                                                                                        <html>
                                                                                            <head>
                                                                                            <link rel="stylesheet" type="text/scss" href="../../styles/pages/otherMenu/CheckSlip.module.scss">
                                                                                                <style>
                                                                                                    body {
                                                                                                        font-family: Arial, sans-serif;
                                                                                                        margin: 2;
                                                                                                        padding: 5px;
                                                                                                    }
                                                                                                    table {
                                                                                                        width: 100%;
                                                                                                        border-collapse: collapse;
                                                                                                    }
                                                                                                    table, th, td {
                                                                                                        border: 1px solid black;
                                                                                                    }
                                                                                                    th, td {
                                                                                                        padding: 10px;
                                                                                                        text-align: left;
                                                                                                    th {
                                                                                                        font-weight: bold;
                                                                                                    }
                                                                                                    }
                                                                                                    .btnDiv {
                                                                                                        display: none;
                                                                                                    }
                                                                                                    .imgandhead{
                                                                                                        text-align:center;
                                                                                                        display:block;
                                                                                                        margin: 0 auto;
                                                                                                        padding:4px;
                                                                            
                                                                                                    }
                                                                                                    .dataDiv {
                                                                                                        display: flex;
                                                                                                        flex-wrap: wrap; 
                                                                                                        gap: 5px 25px;
                                                                                                        margin : 5px;
                                                                                                        border: 1px solid black; 
                                                                                                        padding: 8px; 
                                                                                                        box-sizing: border-box;
                                                                                                        width: 100%;
                                                                                                    }
                                                                                                    .heading {
                                                                                                        margin : 0;
                                                                                                        padding : 5px;
                                                                                                        font-weight : 600;
                                                                                                    }
                                                                                                </style>
                                                                                            </head>
                                                                                            <body>
                                                                                                ${printableContent}
                                                                                            </body>
                                                                                        </html>
                                                                                    `;
                                                                                        newWindow.document.write(documentContent);
                                                                                        newWindow.document.close();
                                                                                        newWindow.print();
                                                                                        dispatch(setShowElements(true));
                                                                                    }, 500);

                                                                                }} >Print</Button>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                        :
                                                                        <div className="pageMainWrap innerpage">
                                                                            <div className="mainWrapper">
                                                                                <div className="wrapperInner">
                                                                                    null
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                }
                                                            </Modal>
        </div>
      </div>
      {/* <pre>{JSON.stringify(regItems.ModeofPaymentTypes, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(SelectedReceiptDetails, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(LoginData,null,2)}</pre> */}
      {/* <pre>{JSON.stringify(PaybleCash, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(RenderReceipt, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(StockHoldingAmountPaidDetails, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(OnlineChallanList, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(CashPaidList, null, 2)}</pre> */}
    </div>
  );
};
export default CashReceipt;