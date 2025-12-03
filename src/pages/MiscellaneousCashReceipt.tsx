import React, { useState, useEffect } from "react";
import { Row, Col, Nav, Tab, Tabs, Modal, Form, Button, Table } from "react-bootstrap";
import Image from "next/image";
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown"
import { AccountCodes, AccountCodes_ALL, CashCodeMapper, cashregItems, regItems } from "../MasterData";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, DateFormator, Loading, ShowAlert, StrToNum, keepOnlyNumbers } from "../GenericFunctions";
import { useRouter } from "next/router";
import TableSelectDate from "../components/TableSelectDate";
import { UseGetCashPayable, UseGetAmountPaid, UseGetChallanList, UseGetChallanStatus, UseGetOnlineAmountPaid, UseGetStockHoldingEveryReceiptVerify, UseGetCashPaid, UseSaveCashReceipts,UseShLockforCertificate, UsegetPdfreceipt, saveAuditCash, getMajorData, getstampavailablelist, getstamptypelist, getdenominationslist, getStampIndentDetails, updateStampReceipt, getStampdetailswithApp, insertStampData, CheckVendor,UseGetDocStatus47ADOC } from "../axios";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';

const EnableFields = {
  onlineChallan: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  offlineChallan: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  stockHolding_stampDuty: { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: false, amountToPay: false, amountPaid: false },
  stockHolding_RegnFee: { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  cash: { modeofpayment: false, c_sh_Id: true, date: true, paymentCode: false, amountToPay: false, amountPaid: false },
  none: { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: false, amountToPay: false, amountPaid: false },
}

const MiscellaneousCashReceipt = () => {
  let router = useRouter();
  const [LoginData, setLoginData] = useState<any>({})
  const [stampIndentdata, setStampIndentdata] = useState([]);
  
  
  const [SelectedReceiptDetails, setSelectedReceiptDetails] = useState({ DOCT_NO: '', REG_YEAR: '', BOOK_NO: '', TRANDESC: "MISCASH", P_NAME: "", SR_CODE: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", RDOCT_NO: "", RYEAR: "", E_DATE: "28-02-2024", AUDIT_TYPE : '', PROPERTY_TYPE : '' });
  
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
  const [OnlineChallanList, setOnlineChallanList] = useState([]);
  const [DisplayOnlineChallanList, setDisplayOnlineChallanList] = useState({});
  const [CashPaidList, setCashPaidList] = useState<any>([]);
  const [days, setDays] = useState(2);
  const [previousDays, setPreviousDays] = useState(2);
  const [show1, setShow1] = useState(false);
  const [showStamp, setShowstamp] = useState(false);
  const [show4, setShow4] = useState(false);
  const [sec47Status, setSec47Status] = useState([]);


  const handleClose1 = () => {
    setShow1(false);
    if(show2) {setShow2(prevShow2 => !prevShow2);}
  }

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
    
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      if(Memory[0].Status != 'ITINER') {
          setLoginData(Memory[0]);
          YearListCreater();
          const SR_CODE = Memory[0].SR_CODE;
          setSelectedReceiptDetails({...SelectedReceiptDetails, SR_CODE : SR_CODE})
          getbalancelistfunc(SR_CODE);
          CallGetChallanList(SR_CODE);
          // if (!Memory[1]) {
          //   // ShowAlert(false, "Please Select Application", "/cashReceiptLanding")
          // }
          // else {
          //   let data: any = Memory[1];
          //   if (data) { setSelectedReceiptDetails(data); }
          //   CallGetPaybleCash(data);
          //   CallUseGetCashPaid(data);
          //   CallGetChallanList(data.SR_CODE);
          // }
      }
      else {
          router.push("/pdeScrutinyList");
      }
    }
  }, [])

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

  const SearchPaybleCash = (addValue, TempDetails) => {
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
  const onChange = async (event: any, index: number) => {
    let addName = event.target.name;
    let addValue = event.target.value;
    let RenderReceiptTemp = [...RenderReceipt]
    let TempDetails = { ...RenderReceipt[index] }
    if(show3 && show4) {
      if(addName == "paymentCode") {
          setStampdata([]);
          setDenominations('');
          setStampNos('');
          if(addValue === '61') {
            setCategory('NON_JUDICIAL STAMPS');
            getstamplistfunc('NON_JUDICIAL STAMPS');
            setStamptype('');
            setDenominationsList([]);
          }
          if(addValue === '62') {
            setCategory('JUDICIAL STAMPS');
            getstamplistfunc('JUDICIAL STAMPS');
            getdenomlist('A.P.Adv Welfare Fund Stamps')
            setStamptype('A.P.Adv Welfare Fund Stamps');
            setSelectedOption('Citizen');
          }
          if(addValue === '63') {
            setCategory('JUDICIAL STAMPS');
            getstamplistfunc('JUDICIAL STAMPS');
            getdenomlist('Court Fee Labels')
            setStamptype('Court Fee Labels');
          }
          if(addValue === '64') {
            setCategory('JUDICIAL STAMPS');
            setStamptype('');
            setSelectedOption('Citizen');
            const data = ['Judicial Stamp Papers','Copy Stamps']
            const commonItems = data.filter(item => balancelist.some(balanceItem => balanceItem.NAME === item));
            setstampstypelist(commonItems);
            setDenominationsList([]);
          }
          if(addValue !== '61' && addValue !== '62' && addValue !== '63' && addValue !== '64') {
            setCategory('');
            setStamptype('');
            setstampstypelist([]);
            setDenominationsList([]);
            ShowAlert(false, "Only select stamp related options", "");
          }
      }
    }
    if (addName == "modeofpayment") {
      if(show2 && SelectedReceiptDetails.TRAN_MAJ_CODE === "") {ShowAlert(false, "Kindly search the documents details","");return false;}
      TempDetails = { ...TempDetails, c_sh_Id: "", date: "", paymentCode: (sec47Status.length > 0 && sec47Status[0].SECTION_47A === 'Y') ? 7 : "", amountToPay: "", amountPaid: "" }
      DisableFinder(addValue, index);
      if (addValue == "Stock Holding(Stamp Duty)") {
        TempDetails = { ...TempDetails, paymentCode: 7 }
        TempDetails = SearchPaybleCash(7, TempDetails);
        let AllData = [...SelectedEnableFields]
        AllData[index] = { modeofpayment: false, c_sh_Id: false, date: false, paymentCode: true, amountToPay: false, amountPaid: false },
          setSelectedEnableFields(AllData);
        TempDetails = SearchPaybleCash(TempDetails.paymentCode, TempDetails);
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
        setStampdataApp([]);
        setStampdataOnline([]);
        setStampdata([]);
      }
      else if (addValue == "Cash" && show3){
        setShowstamp(false);
        setStampdataApp([]);
        setStampdata([]);
        setStampdataOnline([]); 
        setShow4(true);
      }
    }
    else if (addName == "c_sh_Id" && TempDetails.modeofpayment == "Online Challan") {
      addValue = filterFromList(addValue, index);
      if (addValue == "") {
        TempDetails = { ...TempDetails, amountPaid: "", paymentCode: "", amountToPay: "" }
        let AllData = [...SelectedEnableFields]
        let EmptyArray = [
          { modeofpayment: false, c_sh_Id: false, date: true, paymentCode: false, amountToPay: false, amountPaid: false }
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
      TempDetails = SearchPaybleCash(addValue, TempDetails);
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
            let amountToPay1 = SearchPaybleCash(1, singleReceipt);
            let amountToPay2 = SearchPaybleCash(59, singleReceipt);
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
      sroCode: SelectedReceiptDetails.SR_CODE,
      dptId: params.DEPTTRANSID,
      year: params.CHALLAN_YEAR
    };
    let result: any = await CallingAxios(UseGetOnlineAmountPaid(data));
    if (result.status) {
      let data = result.data;
      let NewRenderList = [];
      if (data.length) {
        data.map((singleReceipt) => {
          let mappedcode = CashCodeMapper.find(x => x.ACC_CODE == singleReceipt.ACC_CODE);
          TempDetails = SearchPaybleCash(mappedcode?.useCode, TempDetails)
          NewRenderList.push({ ...TempDetails, paymentCode: mappedcode?.useCode, amountPaid: singleReceipt.BANKAMOUNT });
        })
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
    const data = {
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
        if(show3) {
        const data = {
          cfms: keepOnlyNumbers(String(value)),
        }
        const result1 = await CallingAxios(getStampIndentDetails(data))
        if (result1.status) {
          const data = result1.data
          // if(data.length === 0 ) {
          //   setStampIndentdata(prevStampdata => [...prevStampdata, false]);
          // }
          // else {
            if(data.length > 0) {
              for(let i = 0; i < data.length; i++ ) {
                  if(data[0].PAYMENT_STATUS === 'Y') {
                    setStampdataOnline(prevStampdata => [...prevStampdata, data[i]]);
                    setStampdata([]);
                    setShowstamp(true);
                    setShow4(false);
                  }
                  else {
                    setStampdata([]);
                    setStampdataOnline([]);
                    setStampdataApp(prevStampdata => [...prevStampdata, data[i]]);
                    setShowstamp(false);
                    setShow4(true);
                  }
              }
          }
          else {
            setStampdataApp([]);
            setStampdata([]);
            setStampdataOnline([]);
            setShowstamp(false);
            setShow4(true); 
          }
        }
      }
        return false;
      }
      // window.alert(JSON.stringify(result.data))
    }
  }
  

  const handlePresenterNameChange = (event) => {
    setSelectedReceiptDetails(prevState => ({
        ...prevState,
        P_NAME: event.target.value
    }));
};

const [show2, setShow2] = useState(false);
const [show3, setShow3] = useState(false);
const [YearList, setYearList] = useState([{ label: "", value: "" }])

  const handleShow = () => {
    setShow2(prevShow2 => !prevShow2);
    setShow3(false);
    setSelectedReceiptDetails(prevState => ({
      ...prevState,
      AUDIT_TYPE: ''
    }));
    setShowstamp(false);
    setStampdata([]);
    setStampdataApp([]);
    setStampdataOnline([]);
    setApplicationNo('');
    setRenderReceipt([
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
    ]);
    setSec47Status([]);
  }

  const handleStampshow = () => {
    setShowstamp(!showStamp);
    setStampdata([]);
    setStampdataApp([]);
    setStampdataOnline([]);
    setApplicationNo('');
  }

  const [category, setCategory] = useState('');
  const [stamptype, setStamptype] = useState('');
  const [stampNos, setStampNos] = useState('');
  const [denominations, setDenominations] = useState(null)
  const [stampstypelist, setstampstypelist] = useState<any>([])
  const [relation, setrelation] = useState('');
  const [address, SetAddress] = useState('');
  const [address2, SetAddress2] = useState('');
  const [purchasefor, setpurchasefor] = useState('');
  const [purchaseforrelation, setpurchaseforrelation] = useState('');
  const [reqID, setReqID] = useState<any>()
  const [srname, setsrname] = useState();
  const [typepay, setTypepay] = useState('')
  const [balancelist, setbalancelist] = useState([]);
  const [DenominationsList, setDenominationsList] = useState<any>([]);
  const [purchasername, setPurchasername] = useState('')
  const [applicationNo, setApplicationNo] = useState('');
  
  const handleShow1 = () => {
    setShow2(false);
    setShow3(prevShow3 => !prevShow3);
    setShowstamp(false);
    setStampdata([]);
    setStampdataApp([]);
    setStampdataOnline([]);
    setApplicationNo('');
    setRenderReceipt([
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
      { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
    ]);
  }

  const onStampChange = (e) => {
    let name = e.target.name;
    let value = e.target.value
    console.log(name, value);
    if (name === 'stampsno' ) {
        if(value.startsWith('0')){
            return 
        }
        else{
          const isNumericField = ["stampsno"].includes(name);
          const numericValue = isNumericField ? /^\d*$/.test(value) ? value : stampNos : value;  
          setStampNos(numericValue);
        }
    }
    else if (name === 'applicationNo') {
      const isNumericField = ["applicationNo"].includes(name);
      const numericValue = isNumericField ? /^\d*$/.test(value) ? value : applicationNo : value;  
      setApplicationNo(numericValue)
    }
    else if (name === 'denominations') {
        setDenominations(parseFloat(value))
    }
    else if (name === 'relation') {
        setrelation(value.replace(/^\s+/, ''))
    }
    else if (name === 'purchaser') {
      setPurchasername(value.replace(/^\s+/, ''));
    }
    else if (name === 'address') {
        SetAddress(value.replace(/^\s+/, ''))
    }
    else if (name === 'address2') {
        SetAddress2(value.replace(/^\s+/, ''))
    }
    else if (name === 'purchasefor') {
        setpurchasefor(value.replace(/^\s+/, ''))
    }
    else if (name === 'purchaseforrelation') {
        setpurchaseforrelation(value.replace(/^\s+/, ''))
    }
    else if (name === 'sro') {
        setsrname(value)
        getbalancelistfunc(value)
    }
    else if (name === 'options') {
      if(value === 'Vendor') {
        if((category === 'NON_JUDICIAL STAMPS') || (category === 'JUDICIAL STAMPS' && stamptype === 'Court Fee Labels')) {
          setSelectedOption(value);
        }
        else {
          setSelectedOption('Citizen');
          ShowAlert(false, "Vendor will select only Non Judicial Stamps & Court Fee Labels", "");
        }
      }
      else {
        setSelectedOption(value);
      }
  }
    else if (name === 'Category') {
      setstampstypelist([]);
      setDenominations('')
      setStampNos('');
      setStamptype('');
      getstamplistfunc(value)

        setCategory(value);
        if (value === 'NON_JUDICIAL STAMPS') {
            setTypepay('njss')
        }

    }
    else if (name === 'stamptype') {
      setDenominations('');
      setStampNos('');
        setStamptype(value);
        if (value === 'A.P.Adv Welfare Fund Stamps') {
            setTypepay('awfss')
        }
        else if (value === 'Copy Stamps' || value === 'Judicial Stamp Papers') {
            setTypepay('jss')
        }
        if (value === 'Court Fee Labels') {
            setTypepay('cfss')
        } getdenomlist(value)
    }
}


const getbalancelistfunc = async (value) => {
  let balanceresult: any = await CallingAxios(getstampavailablelist(value))

  if (balanceresult.status) {
      let ballist = balanceresult.data;
      setbalancelist(ballist)
  }
  else {
      setstampstypelist([])
  }
}


const getstamplistfunc = async (value) => {
  const data = {
      SR_CODE: LoginData.SR_CODE,
      category: value
  }
  let stampresult: any = await CallingAxios(getstamptypelist(data))

  if (stampresult.status) {
      let stamparray = stampresult.data.map(item => item.NAME);
      setstampstypelist(stamparray)
  }
  else {
      setstampstypelist([])
  }
}


const getdenomlist = async (value) => {
  const data = {
      SR_CODE: LoginData.SR_CODE,
      stamp_type: value
  }
  let denomresult: any = await CallingAxios(getdenominationslist(data))

  if (denomresult.status) {
      let denomlist = denomresult.data.map(item => item.DENOMINATION);
      setDenominationsList(denomlist)
  }
  else {
      setDenominationsList([])
  }
}

  useEffect(() => {
    if (show2) {
      setSelectedReceiptDetails(prevState => ({
        ...prevState,
        DOCT_NO: '',
        BOOK_NO: '',
        REG_YEAR: '',
        TRAN_MAJ_CODE : '',
        TRAN_MIN_CODE : '',
        RDOCT_NO : null,
        RYEAR : null,
        PROPERTY_TYPE : '3'
    }));
    } else {
      setSelectedReceiptDetails(prevState => ({
          ...prevState,
        DOCT_NO: '999999',
        BOOK_NO: '9',
        REG_YEAR: String(new Date().getFullYear()),
        TRAN_MAJ_CODE: "99", 
        TRAN_MIN_CODE: "99", 
        RDOCT_NO: "999999", 
        RYEAR: String(new Date().getFullYear()),
        PROPERTY_TYPE : ''
    }));
    }
  }, [show2]);


  const handleChange = (event) => {
    const { name, value } = event.target;
    const isNumericField = ["BOOK_NO", "DOCT_NO", "REG_YEAR"].includes(name);
    const numericValue = isNumericField ? /^\d*$/.test(value) ? value : SelectedReceiptDetails[name] : value;
    setSelectedReceiptDetails(prevState => ({
      ...prevState,
      TRAN_MAJ_CODE:"",
      TRAN_MIN_CODE:"",
      [name]: numericValue
    }));
  };

  const YearListCreater = () => {
    let FinalList: any = [];
    let CurrentYear = new Date().getFullYear()
    for (let i = Number(CurrentYear); i >= 2000; i--) {
      FinalList.push({ label: String(i) })
    }
    setYearList(FinalList);
  }


  const OnBlurId = async (event, singleReceipt, index) => {
    if (singleReceipt.modeofpayment == "Offline Challan") {
      await CallGetChallanStatus(event.target.value, index);
    }
    else if (singleReceipt.modeofpayment == "Online Challan") {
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
          AllData.splice(index, 1, ...EmptyArray)
          setSelectedEnableFields(AllData);
        }
        else if (data && data.data?.length == 1) {
  
        }
        else {
          ShowAlert(false, "Data Not Available", "");
        }
      }
    }
  }

  const handleSearch = async () => {
    try {
      if (show2) {
        const data = {
          SR_CODE: SelectedReceiptDetails.SR_CODE,
          DOCT_NO: SelectedReceiptDetails.DOCT_NO,
          REG_YEAR: SelectedReceiptDetails.REG_YEAR,
          BOOK_NO: SelectedReceiptDetails.BOOK_NO
        };
        setSec47Status([]);
        const result = await CallingAxios(getMajorData(data));
        console.log(result);
        if (result.status && result.data && result.data.length > 0) {
          const statusResult = await CallingAxios(UseGetDocStatus47ADOC(data));
          if(!statusResult.status) {
            ShowAlert(false, "Details Fetch failed", "");
          }
          else {
            setSec47Status(statusResult.data);
            setSelectedReceiptDetails(prevState => ({
              ...prevState,
              TRAN_MAJ_CODE: result.data[0].TRAN_MAJ_CODE,
              TRAN_MIN_CODE: result.data[0].TRAN_MIN_CODE
            }));
            ShowAlert(true, "Details Fetched Successfully", "");
          }
        } else {
          ShowAlert(false, "No details found", "");
          setSelectedReceiptDetails(prevState => ({
            ...prevState,
            TRAN_MAJ_CODE: '',
            TRAN_MIN_CODE: ''
          }));
        }
      }
    } catch (error) {
      console.error("Error occurred while fetching data:", error);
      ShowAlert(false, "Error occurred while fetching data", "");
    }
  };
  

  const [creceiptNo,setCreceiptNO] = useState([]);
  const CallSaveCashReceipts = async () => {
    Loading(true);
    let totalAmount = 0;
    stampdata.length > 0 && (totalAmount = stampdata.reduce((sum, item) => sum + (item.AMOUNT || 0), 0));
    stampdataApp.length > 0 && (totalAmount = stampdataApp.reduce((sum, item) => sum + (item.AMOUNT || 0), 0));
    stampdataOnline.length > 0 && (totalAmount = stampdataOnline.reduce((sum, item) => sum + (item.AMOUNT || 0), 0));
    if(!SelectedReceiptDetails.P_NAME || !SelectedReceiptDetails.DOCT_NO || !SelectedReceiptDetails.BOOK_NO || !SelectedReceiptDetails.REG_YEAR || (show2 && !SelectedReceiptDetails.AUDIT_TYPE)) { ShowAlert(false, "Kindly fill the Details", ""); return false; }
    if(show2 && sec47Status.length > 0 && sec47Status[0].SECTION_47A === 'Y' &&  !RenderReceipt.every((item) => item.paymentCode === '' || item.paymentCode === 7)) { ShowAlert(false, "Kindly only Deface the Stamp Duty only", ""); return false; }
    if(show3 && [stampdata, stampdataApp, stampdataOnline].every(data => data.length === 0)  ) { ShowAlert(false, "Kindly Add the Stamp Details", ""); return false; }
    if(show3 && (stampdataApp.length > 0 || stampdataOnline.length > 0) && stampdata.length === 0) {
        let data = stampdataApp.length > 0 ? stampdataApp : stampdataOnline
        const value = data[0].STAMP_CATEGORY === 'NON_JUDICIAL STAMPS' ? '61' : ( data[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && data[0].STAMP_TYPE === 'AP Advocate Welfare Stamps') ? '62' : ( data[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && data[0].STAMP_TYPE === 'Court Fee Labels') ? '63' : ( data[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && (data[0].STAMP_TYPE === 'Judicial Stamp Papers' || data[0].STAMP_TYPE === 'Copy Stamps')) ? '64' : ''
        if(value === '') { 
          return false;
        } 
        if(RenderReceipt[0].paymentCode !== value) {
          ShowAlert(false, "Please select the code based on the Category", ""); 
          return false;
        }    
    }
    if(show3 && stampdata.length > 0) {
        const value = stampdata[0].STAMP_CATEGORY === 'NON_JUDICIAL STAMPS' ? '61' : ( stampdata[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && stampdata[0].STAMP_TYPE === 'AP Advocate Welfare Stamps') ? '62' : ( stampdata[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && stampdata[0].STAMP_TYPE === 'Court Fee Labels') ? '63' : ( stampdata[0].STAMP_CATEGORY === 'JUDICIAL STAMPS' && (stampdata[0].STAMP_TYPE === 'Judicial Stamp Papers' || stampdata[0].STAMP_TYPE === 'Copy Stamps')) ? '64' : ''
        if(value === '') { 
          return false;
        } 
        if(RenderReceipt[0].paymentCode !== value) {
          ShowAlert(false, "Please select the code based on the Category", ""); 
          return false;
        }    
    }
    if(show3 && !(parseInt(RenderReceipt[0].amountPaid) >= totalAmount)) { ShowAlert(false, "Amount should be equal to total stamp amount", ""); return false; }
    else {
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
      else {
        let result = await UseSaveCashReceipts(data, LoginData.SR_CODE);
        if (result.status) {
          let ReceiptList = "";
          setCreceiptNO(result.response.rcnos);
          let receiptData = result.response.rcnos;
          result.response.rcnos.map(x => ReceiptList = ReceiptList + x + ",");
          ReceiptList = ReceiptList?.substring(0, ReceiptList.length - 1);
          if (ReceiptList) {
            let ReceivedData = data[0]
            if(ReceivedData.STOCK_HOLDING_DT != null && ReceivedData.STOCK_HOLDING_ID != null){
              await UseShLockforCertificate(ReceivedData)
            }
            CallUpdateCashApplicationStatus(SelectedReceiptDetails, "Cash Receipt Details Failed", "C", "Cash Receipt : " + ReceiptList + " Updated Successfully",
              "/MiscellaneousCashReceipt"
            );            
            if(show3 && stampdataOnline.length > 0) {
              const data = {
                REQUEST_ID : stampdataOnline[0].REQUEST_ID,
                RECEIPT_NO : receiptData[0],
                PURCHASE_YEAR : SelectedReceiptDetails.REG_YEAR
              }
              await CallingAxios(updateStampReceipt(data));   
            }
            if(show3 && show4 && stampdata.length > 0) {
              let dataArray = []
              for(let i = 0; i < stampdata.length; i++) {
              const data = {
                SR_CODE : LoginData.SR_CODE,
                STAMP_CATEGORY: stampdata[i].STAMP_CATEGORY,
                STAMP_TYPE: stampdata[i].STAMP_TYPE,
                DENOMINATION: stampdata[i].DENOMINATION,
                NO_STAMPS: stampdata[i].NO_STAMPS,
                AMOUNT: stampdata[i].AMOUNT,
                PURCHASER_NAME: stampdata[i].PURCHASER_NAME,
                PUR_RELATION: stampdata[i].PUR_RELATION,
                PUR_ADDRESS: stampdata[i].PUR_ADDRESS,
                RM_NAME: stampdata[i].RM_NAME,
                RM_RELATION: stampdata[i].RM_RELATION,
                RM_ADDRESS: stampdata[i].RM_ADDRESS,
                RECEIPT_NO: receiptData[0],
                PURCHASE_YEAR : SelectedReceiptDetails.REG_YEAR,
                LOGIN_ID : LoginData.EMPL_ID
              }
              dataArray.push(data);
            }
            const insertData = {
              data : dataArray
            }
            await CallingAxios(insertStampData(insertData))
            }
            if(show3 && stampdataApp.length > 0) {
              const insertData = {
                  data : stampdataApp,
                  RECEIPT_NO: receiptData[0],
                  PURCHASE_YEAR : SelectedReceiptDetails.REG_YEAR
              }
              await CallingAxios(insertStampData(insertData))
            }
            if(show2) {
              const data = {
                SR_CODE : SelectedReceiptDetails.SR_CODE,
                BOOK_NO : SelectedReceiptDetails.BOOK_NO,
                DOCT_NO : SelectedReceiptDetails.DOCT_NO,
                REG_YEAR : SelectedReceiptDetails.REG_YEAR,
                AUDIT_TYPE : SelectedReceiptDetails.AUDIT_TYPE,
                ENTRY_BY : LoginData.EMPL_ID,
                RECEIPT_NO : receiptData
              }
              await CallingAxios(saveAuditCash(data));
            }
           const pdfdata = {
              SR_CODE: LoginData.SR_CODE,
              C_RECEIPT_NO: receiptData,
              REG_YEAR: SelectedReceiptDetails.REG_YEAR,
              EMPL_NAME: LoginData.EMPL_NAME
          }
          let result = await CallingAxios(UsegetPdfreceipt(pdfdata));
          if (result.status) {
              const binaryPdf = atob(result.data.pdf);
              const arrayBuffer = new ArrayBuffer(binaryPdf.length);
              const uint8Array = new Uint8Array(arrayBuffer);
              for (let i = 0; i < binaryPdf.length; i++) {
                  uint8Array[i] = binaryPdf.charCodeAt(i);
              }
              const blob = new Blob([uint8Array], { type: "application/pdf" });
              const url = URL.createObjectURL(blob);
              window.open(url);
              ShowAlert(true, "Sucessful", "");
          }
          else {
              ShowAlert(false, result.message, "");
          }
            setShow1(true)
            setShow4(false)
            setShow3(false)
            setShow2(false)
            getbalancelistfunc(LoginData.SR_CODE);
            setCategory('');
            setStamptype('');
            setDenominations('');
            setStampNos('');
            setPurchasername('');
            setrelation('');
            SetAddress('');
            setpurchasefor('')
            SetAddress2('')
            setpurchaseforrelation('')
            setSelectedReceiptDetails({...SelectedReceiptDetails, P_NAME: ''});
            setRenderReceipt([
              { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
              { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
              { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" },
              { modeofpayment: "", c_sh_Id: "", date: "", paymentCode: "", amountToPay: "", amountPaid: "" }
            ]);
            setSec47Status([]);
          } else {
            ShowAlert(false, result.response.message, "");
          }
        }
        else {
          ShowAlert(false, result.message, "");
        }
      }
    }
  }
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
              SR_CODE: LoginData.SR_CODE,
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
              PROPERTY_TYPE: SelectedReceiptDetails.PROPERTY_TYPE ? SelectedReceiptDetails.PROPERTY_TYPE : null,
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
        else if (singleReceipt.modeofpayment == "Cash") {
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
            PROPERTY_TYPE: SelectedReceiptDetails.PROPERTY_TYPE ? SelectedReceiptDetails.PROPERTY_TYPE : null,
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
            PROPERTY_TYPE: SelectedReceiptDetails.PROPERTY_TYPE ? SelectedReceiptDetails.PROPERTY_TYPE : null,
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
              PROPERTY_TYPE: SelectedReceiptDetails.PROPERTY_TYPE ? SelectedReceiptDetails.PROPERTY_TYPE : null,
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

  const handlePreview = async () => {
    if(creceiptNo){
            let data = {};
            data = {
                SR_CODE: LoginData.SR_CODE,
                C_RECEIPT_NO: creceiptNo,
                REG_YEAR: SelectedReceiptDetails.REG_YEAR,
                EMPL_NAME: LoginData.EMPL_NAME
            }
            let result = await CallingAxios(UsegetPdfreceipt(data));
            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            }
            else {
                ShowAlert(false, result.message, "");
            }
        }
        else {
          ShowAlert(false, "Please Enter the details", "");
        }
      }

      const [stampdataApp, setStampdataApp] = useState([]);
      const [stampdataOnline, setStampdataOnline] = useState([]); 
      const handleStampdetails = async () => {
        setStampdata([]);
        setStampdataApp([]);
        setStampdataOnline([]);
        if(applicationNo){
                let data = {};
                data = {
                    REQUEST_ID : applicationNo,
                    SR_CODE : LoginData.SR_CODE
                }
                let result = await CallingAxios(getStampdetailswithApp(data));
                if (result.status) {
                  const data = result.data;
                  if(data.length > 0) {
                      if(data[0].PAYMENT_STATUS === 'N') {
                        setStampdataApp(result.data);
                      }
                      else {
                        ShowAlert(false, "Already paid", "");      
                      }
                  }
                  else {
                    ShowAlert(false, "No data found", "");   
                  }
                } 
                else {
                    ShowAlert(false, result.message, "");
                }
            }
            else {
              ShowAlert(false, "Please Enter the details", "");
            }
          }


      let Categorylist = ['NON_JUDICIAL STAMPS', 'JUDICIAL STAMPS']
      const Amount: any = Math.ceil(parseFloat(denominations) * parseInt(stampNos));

      const [ stampdata, setStampdata ] = useState([]);
      const AddData = async () => {
        if(category === null || stamptype === null || denominations === null || stampNos === null || Amount === null || purchasername === null || relation === null || address === null || purchasefor === null || purchaseforrelation === null || address2 === null || category === '' || stamptype === '' || denominations === '' || stampNos === '' || Amount === '' || purchasername === '' || relation === '' || address === '' || purchasefor === '' || purchaseforrelation === '' || address2 === '') {
          ShowAlert(false, "Please Enter the details", "");
          return false;
        }
        let status = true;
        if(stampdata.length === 0) {
            if(selectedOption === 'Vendor') {
              try {
                const data = {
                  SR_CODE : LoginData.SR_CODE,
                  VENDOR_ID : purchasername
                }
                const result = await CallingAxios(CheckVendor(data))
                if(result.status) {              
                  if(result.data[0].COUNT > 0) {
                    status = true;
                  }
                  else {
                    status = false;
                    ShowAlert(false, "Kindly Enter Correct Vendor ID", "");
                  }
                }
              } catch (error) {
                console.error(`Error Checking Vendor details`, error);
              }
              }
        }
        if(stampdata.length >= 0) {
            let noOfStamp = 0;
            let balance;
            if(stampdata.length > 0 ) {
            for(let i = 0; stampdata.length > i; i++) {
              if(stampdata[i].STAMP_CATEGORY === category && stampdata[i].STAMP_TYPE === stamptype && stampdata[i].DENOMINATION === denominations ) {
                noOfStamp += stampdata[i].NO_STAMPS
              }
            }
          }
            for(let i = 0; balancelist.length > i; i++) {
              if( balancelist[i].NAME === stamptype && balancelist[i].DENOMINATION === denominations ) {
                balance = balancelist[i].BALANCE
              }
            }
            if(noOfStamp > 0 ? noOfStamp : stampNos >  balance ) {
              ShowAlert(false, "No of stamps should be less than or equal to available stamps", "");
              return false
            }
        }    
        if(status) {
          let data = {
          STAMP_CATEGORY: category,
          STAMP_TYPE: stamptype,
          DENOMINATION: denominations,
          NO_STAMPS: stampNos,
          AMOUNT: Amount,
          PURCHASER_NAME: purchasername,
          PUR_RELATION: relation,
          PUR_ADDRESS: address,
          RM_NAME: purchasefor,
          RM_RELATION: purchaseforrelation,
          RM_ADDRESS: address2
        }
        setStampdata(prevStampdata => [...prevStampdata, data]);
        ShowAlert(true, "Added Succesfully", "");
        setDenominations('');
        setStampNos('');
          }
        }


          const handleDelete = (index) => {
            const newStampdata = stampdata.filter((_, i) => i !== index);
            setStampdata(newStampdata);
          };

          const [selectedOption, setSelectedOption] = useState('Citizen');
  return (
    <div style={{ display: 'flex', width: '100%' }}>
       <div style={{ width: '100%' }}>
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Miscellaneous Cash Receipt - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Miscellaneous Cash Receipt</h4>
              </div>
              <div>
                <div className="pageTableContainer pageTableMain mt-2">
                  <Row className="mb-2">
                    <Col lg={3} md={3} xs={4}>
                      <h4 className="mb-1">Basic Details</h4>
                    </Col>
                    <Col lg={5} md={5} xs={12}></Col>
                    <Col lg={4} md={5} xs={12} >
                      {/* <div style={{ maxWidth: "260px", float: "right" }} className="digital-sign-btn-enable" >
                        &nbsp; &nbsp; &nbsp;   Amount Already Paid &nbsp; {" "}
                        <div className="image-container">
                          <Image alt="Image" width={15} height={15} src="/card/images/Iicon.svg" />
                          <table className="tableData listData tableheadBg table">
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
                      </div> */}
                    </Col>
                  </Row>
                  {/* <Row className="mb-4">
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
                  </Row> */}
                  <Row>
                  <Col lg={3} md={4} xs={12} className="mb-3">
                        <input type="checkbox" className="form-check-input m-1" onClick={handleShow} checked={show2}/><span className="ms-2 fw-bold">Cash Receipt for Document</span>
                    </Col>
                    <Col lg={4} md={4} xs={12} className="mb-3">
                        <input type="checkbox" className="form-check-input m-1" onClick={handleShow1} checked={show3}/><span className="ms-2 fw-bold">Cash Receipt for Indent Stamps</span>
                    </Col>
                  </Row>
                  <Row>
                    {/* <Col lg={3} md={3} xs={8} className="mb-3">
                      <TableInputText type="text" name="days" label={"Party Name"} errorMessage={" "} required={true} disabled={false} maxLength={3} onChange={(e) => {e.target.value}} value={""} />
                    </Col> */}
                   <Col lg={3} md={4} xs={12} className="mb-3">
                      <TableInputText type="text" name="presentedby" label={"Presenter Name"} errorMessage={" "} required={true} disabled={false} onChange={handlePresenterNameChange} value={SelectedReceiptDetails.P_NAME} autoComplete={false} maxLength={120} />
                    </Col>
                    <Col lg={3} md={3} xs={8} className="mb-3">
                      <TableInputText type="text" name="days" label={"Challans fetched since (in days)"} errorMessage={" "} required={true} disabled={false} maxLength={5} onChange={(e) => {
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
                  { show2 && <Row>
                  <Col lg={3} md={4} xs={12} className="mb-1">
                      <TableInputText type="text" name="DOCT_NO" label={"Check-slip No."} errorMessage={" "} required={true} disabled={false} onChange={handleChange} value={SelectedReceiptDetails.DOCT_NO} autoComplete={false} maxLength={6} />
                    </Col>
                    <Col lg={3} md={4} xs={12} className="mb-1">
                      <TableDropDown required={true} onChange={handleChange} options={[{ label: "Book 1", value : 1 }, { label: "Book 2", value : 2 }, { label: "Book 3", value : 3 }, { label: "Book 4", value : 4 }]} name={"BOOK_NO"} value={SelectedReceiptDetails.BOOK_NO} keyName={"label"} label={"BOOK NO."} errorMessage={""} keyValue={"value"}/>
                    </Col>
                    <Col lg={3} md={4} xs={12} className="mb-1">
                      <TableDropDown required={true} onChange={handleChange} options={YearList} name={"REG_YEAR"} keyName={"label"} label={"REG. YEAR"} errorMessage={""} value={SelectedReceiptDetails.REG_YEAR} keyValue={"label"} />
                    </Col>
                    <Col lg={3} md={4} xs={12} className="mb-1">
                      <TableDropDown required={true} onChange={handleChange} options={[{ label: "INTERNAL AUDIT", value : 'INTERNAL AUDIT' }, { label: "ACCOUNTANT GENERAL AUDIT", value : 'ACCOUNTANT GENERAL AUDIT' }, { label: "ANNUAL INSPECTION REPORT AUDIT", value : 'ANNUAL INSPECTION REPORT AUDIT' }, { label: "POST FACTO", value : 'POST FACTO' }, { label: "DEFICIT FOUND BY SR", value : 'DEFICIT FOUND BY SR' }]} name={"AUDIT_TYPE"} value={SelectedReceiptDetails.AUDIT_TYPE} keyName={"label"} label={"AUDIT TYPE"} errorMessage={""} keyValue={"value"}/>
                    </Col>
                    <div className="pageNextBtn m-0">
                    <Button type="button" className='next m-0 me-4 ' disabled={!(SelectedReceiptDetails.AUDIT_TYPE && SelectedReceiptDetails.BOOK_NO && SelectedReceiptDetails.REG_YEAR && SelectedReceiptDetails.DOCT_NO)} onClick={handleSearch}>Search</Button>
                    </div>
                  </Row>}
                  <div className="pageTableContainer pageTableMain mt-2">
                <Row className="mb-1">
                  <Col lg={4} md={3} xs={12}>
                    <h4 className="mb-1">Miscellaneous Cash Receipt</h4>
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
              </div>
                  <div className="table-scroll">
                  <Row>
                    <Col lg={12}>
                      <div className="table-responsive" style={{minHeight : '150px'}} >
                        <Table className="TableviewData">
                          <thead>
                            <tr>
                              <th>Mode</th>
                              <th>Challan ID / Stock Holding ID</th>
                              <th>Stock Holding Date</th>
                              <th>Code</th>
                              {/* <th>Description</th> */}
                              {/* <th>Amount to Pay</th> */}
                              <th>Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(show3 ? [RenderReceipt[0]] : RenderReceipt).map((singleReceipt: any, index: number) => {
                              return (
                                <tr key={index} className="text-center">
                                  <td><TableDropDown required={true} onChange={(e) => onChange(e, index)} options={cashregItems.ModeofPaymentTypes} value={singleReceipt.modeofpayment} name="modeofpayment" keyName={"cashReciptType"} label={"Mode"} errorMessage={""} keyValue={"cashReciptType"} /></td>
                                  <td>{singleReceipt.modeofpayment == "Online Challan" ?
                                    <div className="combo-box">
                                      <TableInputText space={false} onBlurCapture={(e) => { OnBlurId(e, singleReceipt, index) }} autoComplete={false} type={"text"} splChar={false} value={singleReceipt.c_sh_Id} onChange={(e) => onChange(e, index)} name={"c_sh_Id"} label={"ID"} errorMessage={""} maxLength={120}/>
                                      {!SelectedEnableFields[index]?.amountPaid ? <ul className="suggestions">
                                        {DisplayOnlineChallanList[index]?.map((suggestion, i) => (
                                          <li key={index} onClick={() => handleSuggestionClick(suggestion, index)}>
                                            {suggestion.CHUID}
                                          </li>
                                        ))}
                                      </ul> : null}
                                    </div>
                                    :
                                    <TableInputText space={false} disabled={SelectedEnableFields[index]?.c_sh_Id} onBlurCapture={(e) => { OnBlurId(e, singleReceipt, index) }} type={"text"} splChar={false} value={singleReceipt.c_sh_Id} onChange={(e) => onChange(e, index)} name={"c_sh_Id"} label={"ID"} errorMessage={""} maxLength={70}/>
                                  }</td>
                                  <td><TableSelectDate disabled={SelectedEnableFields[index]?.date} value={singleReceipt.date} onChange={(e) => onChange(e, index)} name={"date"} placeholder={"Date"} required={false} errorMessage={""} label={"Date"} /></td>
                                  <td><TableDropDown required={true} onChange={(e) => onChange(e, index)} options={show3 ? AccountCodes_ALL.filter(item => [61, 62, 63, 64].includes(item.ACC_CODE))   : AccountCodes_ALL.filter(item => ![61, 62, 63, 64].includes(item.ACC_CODE))  } name={'paymentCode'} value={singleReceipt.paymentCode} keyName={'ACC_DESC'} label={"Code"} errorMessage={""} keyValue={'ACC_CODE'} disabled={sec47Status.length > 0 && sec47Status[0].SECTION_47A === 'Y'} /></td>
                                  {/* <td className="pt-3">{singleReceipt.amountToPay}</td> */}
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
                {!show3 &&
                <div className="pageNextBtn my-2 p-0">
                  <Button className="next" onClick={AddReceiptField}>ADD</Button>
                </div>}
                <hr className="my-2" />
                {/* <div className="pageTableContainer pageTableMain"> */}
                {
                  show3 && show4 && 
                  <Row>
                  <Col lg={3} md={4} xs={12} className="mb-3">
                        <input type="radio" className="form-check-input m-1" onClick={handleStampshow} checked={!showStamp}/><span className="ms-2">Manual</span>
                    </Col>
                    <Col lg={3} md={4} xs={12} className="mb-3">
                        <input type="radio" className="form-check-input m-1" onClick={handleStampshow} checked={showStamp}/><span className="ms-2">By Application</span>
                    </Col>
                  </Row>
                }
                  { show3 && !showStamp && show4 && <Row>
                    <Col lg={6} md={6} xs={12} className='border border-2 '>
                                    <Row className="my-2">
                                        <Col lg={4} md={4} xs={12}>
                                            <TableDropDown required={true} onChange={onStampChange} options={Categorylist} name={"Category"} disabled={true} value={category} keyName={""} label={"Category of stamps"} errorMessage={""} keyValue={""}/>
                                        </Col>
                                        <Col lg={4} md={4} xs={12}>
                                            <TableDropDown required={true} onChange={onStampChange} options={stampstypelist} name={"stamptype"} disabled={category === 'NON_JUDICIAL STAMPS' ? false : RenderReceipt[0].paymentCode === '64' ? false : true} value={stamptype} keyName={""} label={"Type of Stamps"} errorMessage={""} keyValue={""}/>
                                        </Col>
                                    </Row>
                                    <Row className="my-2">
                                        <Col lg={4} md={4} xs={12}>
                                            <TableDropDown required={true} onChange={onStampChange} options={DenominationsList} name={"denominations"} value={denominations} keyName={""} label={"Denominations"} errorMessage={""} keyValue={""}/>
                                        </Col>
                                        <Col lg={4} md={4} xs={12}>
                                            <TableInputText type="text" name="stampsno" label={"Number of stamps"} errorMessage={" "} required={true} disabled={false} onChange={onStampChange} value={stampNos} autoComplete={false}  />
                                        </Col>

                                        <Col lg={4} md={6} xs={12}>
                                            <TableInputText type="number" name="amount" label={"Total Amount"} errorMessage={" "} required={true} disabled={true} onChange={onStampChange} value={Amount} autoComplete={false}  />
                                        </Col>
                                    </Row>
                                    <Row className="p-0">
                                      <Col lg={3} md={6} xs={12}>
                                      <input className="form-check-input" type="radio" id="option1" name="options" value="Citizen" disabled={stampdata.length > 0 ? true : false} checked={selectedOption === 'Citizen'} onChange={onStampChange} />
                                      <label htmlFor="option1" className="ms-2">Citizen</label>
                                      </Col>
                                      <Col lg={3} md={6} xs={12}>
                                      <input className="form-check-input" type="radio" id="option2" name="options" value="Vendor" disabled={stampdata.length > 0 ? true : false} checked={selectedOption === 'Vendor'} onChange={onStampChange} />
                                      <label htmlFor="option1" className="ms-2">Vendor</label>
                                      </Col>
                                    </Row>
                                    <Row className="">
                                        <Col lg={6} md={6} xs={12}>
                                            <div className="my-2">
                                            <TableInputText type="text" name="purchaser" label={selectedOption === 'Citizen' ? "Name of the Purchaser" : "Vendor ID"} maxLength={100} errorMessage={" "} required={true} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={purchasername} autoComplete={false} />
                                            </div>
                                            <div className="my-2">
                                            <TableInputText type="text" name="relation" label={"Relation Name"} errorMessage={" "} maxLength={100} required={true} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={relation} autoComplete={false}  />
                                            </div>
                                            <div className="my-2">
                                            <TableInputText type="text" name="address" label={"Address"} errorMessage={" "} required={true} maxLength={500} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={address} autoComplete={false}  />
                                            </div>
                                        </Col>
                                        <Col lg={6} md={6} xs={12}>
                                            <div className="my-2">
                                                <TableInputText type="text" name="purchasefor" label={"Stamp for Whom"} errorMessage={" "} maxLength={100} required={true} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={purchasefor} autoComplete={false}  />
                                            </div>
                                            <div className="my-2">
                                                <TableInputText type="text" name="purchaseforrelation" label={"Relation Name"} errorMessage={" "} maxLength={100} required={true} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={purchaseforrelation} autoComplete={false}  />
                                            </div>
                                            <div className="my-2">
                                              <TableInputText type="text" name="address2" label={"Address"} errorMessage={" "} required={true} maxLength={500} disabled={stampdata.length > 0 ? true : false} onChange={onStampChange} value={address2} autoComplete={false}  />
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row>
                                      <Col lg={2}>
                                      <div className="refuseBtn my-2 p-0">
                                          <Button className="next" onClick={AddData}>ADD</Button>
                                      </div>
                                      </Col>
                                      <Col lg={9} md={6} xs={12}>
                                      <div>
                                      <small className="text-danger fw-bold">Note - Enter Vendor ID As This Format XX-XX-XXX-XXXX</small>
                                      </div>
                                      </Col>
                                    </Row>

                                </Col>

                                { balancelist && <Col lg={6} md={6} xs={12} className='border border-2  p-2'>
                                        <Row className=''>
                                            {/* <h4 className='d-flex justify-content-center mt-2'>Balance Stamps</h4> */}
                                                <div style={{ maxHeight: '300px', overflowY: 'auto' }} className='Table-responsive'>                                  
                                                  <Table striped bordered hover className='TableData ListData table-responsive'>
                                                    <thead style={{ backgroundColor: '#274c77', position: 'sticky', top: 0 }} className='text-nowrap'>                            
                                                      <tr>
                                                        <th colSpan={4} className="text-white text-center" style={{fontSize : '12px'}}>Available Stamps</th>
                                                    </tr>
                                                        <tr className="text-white text-center" style={{fontSize : '12px'}}>
                                                            <th>S.No</th>
                                                            <th>Stamp Name</th>
                                                            <th>Denomination</th>
                                                            <th>Balance</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {balancelist.map((item, index) =>
                                                        (
                                                            <tr key={index} style={{fontSize : '12px'}}>
                                                                <td className="p-1 text-center">{index + 1}</td>
                                                                <td className="p-1">{item.NAME}</td>
                                                                <td className="p-1 text-center">{item.DENOMINATION}</td>
                                                                <td className="p-1 text-center">{item.BALANCE != 0 ? item.BALANCE : <span className='text-danger'>Stamps not available</span>}</td>

                                                            </tr>
                                                        ))
                                                        }
                                                    </tbody>
                                                </Table>
                                                </div>
                                        </Row>
                                    

                                </Col>}
                  </Row>
                  }
                  {
                  show3 && showStamp && show4 &&
                      <Row className="d-flex align-items-center">
                        <Col lg={4} md={6} sm={12}>
                        <TableInputText type="text" name="applicationNo" label={"Application Number"} maxLength={16} errorMessage={" "} required={true} disabled={false} onChange={onStampChange} value={applicationNo} autoComplete={false}  />
                        </Col>
                        <div className="refuseBtn p-0 col-lg-4">
                  <Button className="next me-3" onClick={() => handleStampdetails()} disabled={!(applicationNo.length === 16)} >Get Details</Button>
                </div>
                      </Row>}
                  {(show3 && stampdata.length > 0) && 
                      <Row className="mt-3 Table-responsive" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      <Table className="TableviewData">
                          <thead>
                            <tr>
                              <th>S. No</th>
                              <th>Category of Stamp</th>
                              <th>Type of Stamp</th>
                              <th>Denominations</th>
                              <th>Number of Stamps</th>
                              <th>Total Stamps Amount</th>
                              <th>Name of the Purchaser</th>
                              <th>Relation Name</th>
                              <th>Address</th>
                              <th>Stamp of whom</th>
                              <th>Relation Name</th>
                              <th>Address</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {
                              stampdata.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.STAMP_CATEGORY}</td>
                                    <td>{item.STAMP_TYPE}</td>
                                    <td>{item.DENOMINATION}</td>
                                    <td>{item.NO_STAMPS}</td>
                                    <td>{item.AMOUNT}</td>
                                    <td>{item.PURCHASER_NAME}</td>
                                    <td>{item.PUR_RELATION}</td>
                                    <td>{item.PUR_ADDRESS}</td>
                                    <td>{item.RM_NAME}</td>
                                    <td>{item.RM_RELATION}</td>
                                    <td>{item.RM_ADDRESS}</td>
                                    <td>
                                            <div className="tooltipPost" onClick={() => handleDelete(index)} style={{ cursor: "pointer" }}>
                                                <Image alt="Image" width={22} height={22} src="/card/images/delete-red.svg" />
                                                <span className='tooltiptextPost'>Delete</span>
                                            </div>
                                    </td>
                                </tr>
                              ))
                            }
                            </tbody>
                            </Table>
                  </Row>
                  }
                  {(show3 && (stampdataApp.length > 0 || stampdataOnline.length > 0)) && 
                      <Row className="mt-3 Table-responsive" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      <Table className="TableviewData">
                          <thead>
                            <tr>
                              <th>S. No</th>
                              <th>Category of Stamp</th>
                              <th>Type of Stamp</th>
                              <th>Denominations</th>
                              <th>Number of Stamps</th>
                              <th>Total Stamps Amount</th>
                              <th>Name of the Purchaser</th>
                              <th>Vender ID</th>
                              <th>Relation Name</th>
                              <th>Address</th>
                              <th>Stamp of whom</th>
                              <th>Relation Name</th>
                              <th>Address</th>
                            </tr>
                          </thead>
                          <tbody>
                            {
                              (stampdataApp.length > 0 ? stampdataApp : stampdataOnline).map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.STAMP_CATEGORY}</td>
                                    <td>{item.STAMP_TYPE}</td>
                                    <td>{item.DENOMINATION}</td>
                                    <td>{item.NO_STAMPS}</td>
                                    <td>{item.AMOUNT}</td>
                                    <td>{item.PURCHASER_NAME}</td>
                                    <td>{/^\d{2}-\d{2}-\d{3}-\d{4}$/.test(item.VENDER_ID) ? item.VENDER_ID : '-'}</td>
                                    <td>{item.PUR_RELATION}</td>
                                    <td>{item.PUR_ADDRESS}</td>
                                    <td>{item.RM_NAME}</td>
                                    <td>{item.RM_RELATION ?? '-'}</td>
                                    <td>{item.RM_ADDRESS ?? '-'}</td>
                                </tr>
                              ))
                            }
                            </tbody>
                            </Table>
                  </Row>
                  }
                  <div className="pageNextBtn p-0 my-2">
                  {/* <Button className="clear">Clear</Button> */}
                  {/* <Button className="next me-3" onClick={() => handlePreview()} >Print</Button> */}
                  <Button className="next" disabled={show2 ? !(SelectedReceiptDetails.TRAN_MAJ_CODE && SelectedReceiptDetails.TRAN_MIN_CODE) : show3 ? [stampdata, stampdataApp, stampdataOnline].every(data => data.length === 0) : false} onClick={() => CallSaveCashReceipts()} >Save</Button>
                 </div>
                </div>
              </div>
              <hr className="mt-3 mb-2" />
            </div>
          </div>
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
      <Tab.Content>
                                            {/* <Tab.Pane eventKey="pending"> */}
                                                {/* <Table columns={tableColumnsPending} data={filteredData} /> */}
                                                <Modal show={show1} onHide={handleClose1} className='documentModal modal-md '>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>Print Receipt</Modal.Title>
                                                    </Modal.Header>
                                                    <div className='mx-3'>
                                                        <div className="documentsT  able pageTableMain pageTableContainer mt-4">
                                                            <Row className=" d-flex pageNextBtn mb-3">
                                                                <Col lg={3}></Col>
                                                                <Col lg={6} md={3} sm={12} className="d-flex">
                                                                    <button className='next me-4' onClick={handlePreview}>Print</button>
                                                                    <button className='next' onClick={handleClose1}>Cancel</button>
                                                                </Col>
                                                                <Col lg={3}></Col>
                                                            </Row>
                                                        </div>
                                                    </div>
                                                </Modal>
                                            </Tab.Content>
    </div>
  );
};
export default MiscellaneousCashReceipt;