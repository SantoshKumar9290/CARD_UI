import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Nav, Tab, Tabs, Modal, Button, Container } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { DatePicker } from 'antd';
import styles2 from '../styles/components/UrbanComp.module.scss';
import Stepper from "../components/Stepper";
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { CallPPDocCheck, GrantApproval, GrantpreviewPDF, PPcheckstat, UseGet_CheckSlip_Doc, UseGetAmmendedComment, UseGetAnywhereComment, UseGetDrGrantPendingRegistrationDoc, UsePostPdeAccept, UseSaveDocVerify, UseSaveNomineeDetails, UseUpdateAmendPreRegistraion, UseUpdateRejectPreRegistraion, UseUpdateRemarks, UsegetHistory, UseGetAnywhereAuthorization, getCurrentTime, GetRejectedList, getRejectcomments, UseslotQrParties, decryptWithAESPassPhrase, UseGetAadharOTP, UseGetslotAadharDetails, UseSendingMobileOTP, UseAuthenticateUpdate, UseSlotVerify, UseGetSlotsbyId, UseUpdateSlotstauts, AddSection89Details, UseGetSroBasedSlotBookingModuleStatus, getVerifyOTP, UseGetPendingRegistrationDoc, verifyApplicationExistance, PartyExemptionCheck, SaveAnywhereComment, rejectDuplicateSurveyNoDoc, getPartyDetails, getClaimantDetails, getOCIParties, verifyNonJU, rejectDuplicateStampDoc } from "../axios";

import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, ClearConfirmAlert, ClearGrantAccessPopup, ClearInputPopup, ClearPDFPopup, DownloadDocument, GetCurrentDate, HandOvertoManual, ShowAlert, ShowConfirmAlert, ShowGrantAccessPopup, ShowInputPopup, ShowPDFPopup, openPdfInNewTab, calculateTimeElapsed, anywhereDownloadDocument } from "../GenericFunctions";
import { UsePreRegistraion } from "../axios";
import { useAppSelector } from "../redux/hooks";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import TableInputRadio from "../components/TableInputRadio";
import MyVTab from "../components/MyVTab";
import { ImCheckmark, ImCross } from "react-icons/im";
import { get } from 'lodash';
import { setPresenterData } from "../util/CommonFunctions";
import TableInputText from "../components/TableInputText";
import PopStyles from "../styles/components/PopupAlert.module.scss";
import TableText from "../components/TableText";
import TableDropdown from "../components/TableDropdownDashboard";


const PdeScrutinyList = () => {
  let router = useRouter();
  const [Status, setStatus] = useState("N");
  const [PdeScrutinyListMasterData, setPdeScrutinyListMasterData] = useState<any>([])
  const [PdeScrutinyListData, setPdeScrutinyListData] = useState<any>([])
  const Loading = useAppSelector((state) => state.common.Loading);


  const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
  const InputPDFPopupMemory = useAppSelector((state) => state.common.InputPDFPopupMemory);
  const ConfirmPopupMemory = useAppSelector((state) => state.common.ConfirmPopupMemory)
  const GrantApproveMemory = useAppSelector((state) => state.common.GrantApproveMemory);
  const [LoginDetails, setLoginDetails] = useState<any>({})
  const [selectedOption, setSelectedOption] = useState("APP_NO");
  const [searchTerm, setSearchTerm] = useState("");
  const [PageIndexNum, setPageIndexNum] = useState(5);
  const [ScrutinyDetails, setScrutinyDetails] = useState({ ListType: "All", userType: "", userTypeList: [] })
  const [SROLocation, setSROLocation] = useState({ lat: 0, lng: 0 });
  const [showsection89, setShowSection89] = useState(false);
  const [showSectionConfirm, setShowSectionConfirm] = useState(false);
  const handlecloseSection89 = () => setShowSection89(false);
  const handlecloseconfirmSection89 = () => setShowSectionConfirm(false);
  const [selectedOption89, setSelectedOption89] = useState("yes");
  const [wpNumber, setWpNumber] = useState("");
  const [indexsection, setIndexsection] = useState();
  const [exemptionDetails, setExemptionDetails] = useState<any>(null);
  const [columns, setcolumns] = useState<any>([{
    Header: "1",
    columns: [
      { Header: "app Id", accessor: "APP_NO", },
      { Header: "presenter name", accessor: "PNAME", },
      { Header: "Nature of Document", accessor: "TRAN_DESC", },
      // { Header: "status", accessor: "STATUS", }
    ],
  }]);

  const [isSlotBookingEnabled, setIsSlotBookingEnabled] = useState(false);
  const [isUrbanAutoMutationEnabled, setIsUrbanAutoMutationEnabled] = useState(false);

  const availableSlotsPerHour = ["10:30-11:29", "11:30-12:29", "12:30-13:29", "13:30-14:29", "14:30-15:29", "15:30-16:29", "16:30-17:29"];
  const [currentIndex, SetCurrentIndex] = useState<any>();
  const [mBox, SetMBox] = useState<any>(false);
  const [otpList, SetOtpList] = useState<any>({});
  const [otpVerify, SetOtpVerify] = useState<any>(false);
  const [PresenrData, SetPresenrData] = useState<any>();
  const [aadhaarOTPResponse, setAadhaarOTPResponse] = useState({});
  const [submitBx, SetSubmitBx] = useState<any>(false);
  let initialSlotBookingDetails: any = useAppSelector(state => state.common.SlotBookingDetails)
  let [SlotBookingDetails, setSlotBookigDetails] = useState<any>(initialSlotBookingDetails);
  const [tempDetails, SetTempDetails] = useState<any>({});
  const [mssage, SetMssage] = useState<any>(false);
  const [slotpage, SetSlotpage] = useState(false);
  const [service, SetService] = useState<any>(false);
  const [realTime, setRealTime] = useState(false);
  const [claimants, setClaimants] = useState([])

  const handleRadioChange = (event) => {
    if (event.target.value == 'no') {
      setWpNumber('');
    }
    setSelectedOption89(event.target.value);
  };
  const handleWPnumber = (e) => {
    let data = e.target.value
    setWpNumber(data)
  }
  const submitSection89 = () => {
    if (wpNumber && validateWPnumber(wpNumber)) {
      setShowSectionConfirm(true);
      setShowSection89(false);
    }
  }

  const validateWPnumber = (data) => {
    if (!data || typeof data !== "string") {
      return false;
    }

    const currentYear = new Date().getFullYear();
    const regex = /^(\d{1,5})\/(\d{4})$/;
    const match = data.match(regex);

    if (!match) {
      ShowAlert(false, "Invalid format! Please enter WP No. in the format 12345/YYYY.", "");
      return false;
    }

    const enteredYear = parseInt(match[2], 10);

    if (enteredYear < 1995 || enteredYear > currentYear) {
      ShowAlert(false, `Invalid year! The year should be between 1995 to ${currentYear}.`, "");
      return false;
    }

    return true;
  };

  let handleSection89ButtonClick = async () => {
    setShowSection89(false);
    setShowSectionConfirm(false);
    if (selectedOption89 == 'yes') {
      ShowAlert(true, "Duty fee exempted for this documents", "");
    }
    setTimeout(() => {
      CallingAxios(excuteCheckSlipFlow(indexsection));
    }, 4000);
  }

  const OnChange = (e) => {
    let AddName = e.target.name;
    let AddValue = e.target.value;
    let TempDetails = { ...ScrutinyDetails }
    if (AddName == "ListType") {
      TempDetails = { ...TempDetails, userType: "" }
      if (AddValue == "All") {
        TempDetails = { ...TempDetails, userTypeList: [] }
        FilterMasterData(PdeScrutinyListMasterData, AddValue, "")
      }
      else if (AddValue == "PRIMME") {
        FilterMasterData(PdeScrutinyListMasterData, AddValue, "")
        TempDetails = { ...TempDetails, userTypeList: [{ label: "SRO(With Document)" }, { label: "SRO(Without Document)" }, { label: "VSWS(With Document)" }, { label: "VSWS(Without Document)" }] }
      }
      else if (AddValue == "Manual Entry") {
        FilterMasterData(PdeScrutinyListMasterData, AddValue, "")
        TempDetails = { ...TempDetails, userTypeList: [{ label: "SRO" }, { label: "VSWS" }] }
      }
    }
    if (AddName == "userType") {
      FilterMasterData(PdeScrutinyListMasterData, ScrutinyDetails.ListType, AddValue)
    }
    setScrutinyDetails({ ...TempDetails, [AddName]: AddValue });
  }


  let excuteCheckSlipFlow: any = async (filterData: any) => {
    let checkStatus = LoginDetails.Status === 'ITINER' ? (filterData.TRAN_DESC === 'Development Agreement/GPA/Supplemental Deed By CRDA' || filterData.TRAN_DESC === 'Exchange By CRDA' || filterData.TRAN_DESC === 'Rectification Deed By CRDA') ? true : false : true;
    if (checkStatus === true) {
      let data = {
        docNo: filterData.APP_NO,
        type: "checkSlip"
      }
      // ShowConfirmAlert("Are you sure you wish to mark document: " + filterData.APP_NO + " as Verified ?", ["YES", "NO"], "confirmVerify", filterData);
      let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
      const partyDetails = await CallingAxios(getPartyDetails(data.docNo));
      localStorage.setItem("partyDetails", JSON.stringify(partyDetails));
      // console.log(":::::::partyDetails:::::::partyDetails:::::::",partyDetails);
      if (result.Success) {
        filterData["docNature"] = JSON.parse(JSON.stringify(result.documentNature));
        let buttons = [];
        let inputs = []
        if (LoginDetails.role == "SRO") {
          // buttons = ["Accept", "Send for Amend", "Amend Here"]
          buttons = ["Accept"]
          let IOCParties = await CallingAxios(getOCIParties(filterData.APP_NO))
          if (IOCParties.data.length > 0) {
            inputs = [
              {name: "Parties", type: "list", title: "OCI Party Passport Details", value: IOCParties.data || [], maxLength: 12 },
            ]
          }
          if (filterData.PA_LAN != null) {
            buttons.push("Reject");
          }
        } else {
          // buttons = ["Mark Verified", "Request for Amend"]
          buttons = ["Mark Verified"]
          inputs = [
            { name: "PP_CHECK", type: "radio", title: "Is PP Check Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12, defaultValue: "No" },
            { name: "PP_COMMENT", type: "textaera", label: "PP Check Comment", required: true, maxLength: 2000, enableOn: "PP_CHECK", enableValue: "N" },
            { name: "PP_DOC", type: "file", label: "PP Check Document", required: true, enableOn: "PP_CHECK", enableValue: "N" },
            { name: "MV_CHECK", type: "radio", title: "Is market value Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12 },
            { name: "MV_COMMENT", type: "textaera", label: "Market Value Comment", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N" },
            { name: "MV_DOC", type: "file", label: "Market Value Document", required: true, enableOn: "MV_CHECK", enableValue: "N" },
            { name: "othChk", type: "radio", title: "Any Other Comment?", options: [{ label: "Yes" }, { label: "No" }], keyName: "label", keyValue: "label", required: false, maxLength: 12 },
            { name: "REJECT_REASON", type: "textaera", label: "Other Comment", required: true, maxLength: 2000, enableOn: "othChk", enableValue: "Yes" },
            { name: "OTHER_DOC", type: "file", label: "Other Document", required: true, enableOn: "othChk", enableValue: "Yes" },
          ];
        }
        ShowPDFPopup("Verify Document", inputs, result.dataBase64, buttons, "VerifyDoc", filterData);
      }
    }
    else {
      ShowAlert(false, "Not Authorized to access", "");
    }

  }


  const ColumnStatusDefine = (status) => {
    setStatus(status);
    if (status == "A") {
      setcolumns([{
        Header: "1",
        columns: [
          { Header: "app Id", accessor: "APP_NO", },
          { Header: "CS Number/Year", accessor: "DOCT_ID" },
          { Header: "presenter name", accessor: "PNAME", },
          { Header: "Nature of Document", accessor: "TRAN_DESC", },
          // { Header: "status", accessor: "STATUS", }
        ]
      }])
    }
    else {
      setcolumns([{
        Header: "1",
        columns: [
          { Header: "app Id", accessor: "APP_NO", },
          { Header: "presenter name", accessor: "PNAME", },
          { Header: "Nature of Document", accessor: "TRAN_DESC", },
          // { Header: "status", accessor: "STATUS", }
        ],
      }])
    }
  }

  const addAttandanceAction = async () => {
    await getCurrentLocation()
      .then((location) => {
        console.log("SRO location:", { lat: location.lat, lng: location.lng });

        setSROLocation({ lat: location.lat, lng: location.lng });
      })
      .catch((error) => {
        ShowAlert(false, "Kindly allow browser location trace", "");
      });
  }

  const getCurrentLocation = (): Promise<{ lat: number, lng: number }> => {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position: GeolocationPosition) => { const latitude = position.coords.latitude; const longitude = position.coords.longitude; resolve({ lat: latitude, lng: longitude }); }, (error: GeolocationPositionError) => { reject(error); });
      } else { reject(new Error('Geolocation is not supported by this browser.')); }
    });
  }

  useEffect(() => {
    let intervalForFlag: any;
    const intialize = async () => {
      let Memory = CheckStorageData(["loginDetails"])
      if (!Memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        await addAttandanceAction();
        let slotStatus = await getSroBasedSlotBookingModuleStatus(Memory[0].SR_CODE);
        if (Memory[0].Status != 'ITINER') {
          await CallAnywhereAuthorization(Memory[0])
        }
        setLoginDetails(Memory[0]);
        if (isSlotBookingEnabled || slotStatus) {
          console.log('creating intervalForFlag');
          let intervalForFlag = setInterval(() => {
            console.log('In intervalForFlag');
            let currentDate = new Date();
            let hrs = currentDate.getHours();
            let mints = currentDate.getMinutes();
            if ((hrs == 10 && mints < 30) || hrs < 10 || (hrs == 17 && mints > 30) || hrs > 17) {
              setRealTime(false)
              clearInterval(intervalForFlag);
            }
            else {
              console.log('realtime flag true 222');
              setRealTime(true);
            }
          }, 600000);
        }
        await CallPdeScrutiny("NS", "2022", Memory[0].SR_CODE, "All");
      }
    }
    intialize();
    return () => clearInterval(intervalForFlag);
  }, []);


  useEffect(() => {
    let interval: any;
    console.log('creating interval');
    console.log('realTime :: ', realTime);
    if (isSlotBookingEnabled) {
      if (realTime) {
        interval = setInterval(() => {
          console.log('In setInterval');
          let currentDate = new Date();
          let hrs = currentDate.getHours();
          let mints = currentDate.getMinutes();
          if (hrs >= 10 && mints == 30 && hrs <= 17) {
            console.log('executing CallPdeScrutiny call ..........');
            CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "All");
          }
        }, 60000);
      } else {
        clearInterval(interval);
      }
    }
    return () => clearInterval(interval);
  }, [realTime]);


  const CallAnywhereAuthorization = async (login) => {
    let result = await UseGetAnywhereAuthorization(login.SR_CODE);
    let result1;
    if (result.status) {
      result1 = await CallingAxios(getCurrentTime());
    }
    if (result.status && result1.status) {
      let newData = [];
      result.data.map(x => {
        let minutes = calculateTimeElapsed(x.ENTRY_DATE, result1.data[0].CURRENT_DATE)
        if (minutes >= Number(process.env.anyWhereTime)) {
          let redirect = login.role == "SRO" ? "/AnywhereAuthorization" : "/dashboard"
          ShowAlert(false, "Anywhere documents are getting delayed more than 1 hour. Please check on priorty !", "")
          router.push(redirect);
          localStorage.setItem("Vtab", "Anywhere Authorization");
        }
      })
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const PPDocCheck = async (data) => {
    // console.log("hitting get status api");
    let result = await CallingAxios(CallPPDocCheck(data.APP_NO));
    if (result.status) {
      // console.log("get api is success");
      // console.log(result.data);
      let PPDocs = [];
      result.data.map(x => {
        if (x.PROBH_CHECK == "N") {
          PPDocs.push(x);
        }
      })
      return PPDocs;
    }
    else {

      // console.log("get api failed");
      ShowAlert(false, "Document details fetch failed", "");
      return null;
    }
  }

  const CheckPPStatus = async (filterData) => {
    // console.log("checking pp status ...");
    let IsDocProhibited = await PPDocCheck(filterData)
    // console.log("status is:");
    console.log(IsDocProhibited);


    if (IsDocProhibited && IsDocProhibited?.length) {
      // console.log("requesting for grant access popup");
      ShowGrantAccessPopup(IsDocProhibited, filterData, "GrantApprove");
    }
    else if (IsDocProhibited == null) {
      return;
    }
    else {
      OnclickAccept(filterData);
    }
  }

  const getSroBasedSlotBookingModuleStatus = async (sroCode) => {
    let result: any = await UseGetSroBasedSlotBookingModuleStatus(sroCode);
    console.log(result, "result data")
    setIsUrbanAutoMutationEnabled(false);
    if (result.isUrbanMutationEnabled === 'Y') {
      setIsUrbanAutoMutationEnabled(true)
    }
    setIsSlotBookingEnabled(false);
    if (result.status) {
      if (result.data > 0)
        setIsSlotBookingEnabled(true);
      return true
    }
    return false;
  }

  const OnclickAccept = async (filterData) => {
    let inputs: any = [];
    const result = await CallingAxios(getClaimantDetails(filterData.ID))
    const claimantOptions = result.data.map(item => ({
      label: item.NAME,
      value: item.AADHAR,
    }))
    setClaimants([...claimantOptions])

    if (claimantOptions.length <= 0) {
      inputs = [
        { name: "aadhar", type: "aadhar", label: "Nominee Aadhaar Number", required: true, maxLength: 12 },
        { name: "name", type: "text", label: "Nominee Name", allowNeg: false, maxLength: 50, required: true, txtNum: false, splChar: false, dot: false },
        { name: "No_Pages", type: "number", label: "Number of Pages of Documents", maxLength: 2, required: true, dot: false, splChar: false },
        { name: "DOC_TYPE", type: "radio", label: "Document Type", required: true, options: [{ 'label': 'Online', 'value': 'O' }, { 'label': 'Physical', 'value': 'P' }], keyName: "label", keyValue: "value" }
      ];
    } else {
      inputs = [
        { name: "handover", type: "radio", label: "Handover document to", required: true, options: [{ label: 'Claimant', value: 'C' }, { label: 'Nominee', value: 'N' }], keyName: "label", keyValue: "value", defaultValue: 'Claimant' },
        { name: "name", type: "text", label: "Nominee Name", allowNeg: false, maxLength: 50, required: true, enableOn: "handover", enableValue: "N", txtNum: false, splChar: false, dot: false },
        { name: "claimant", type: "select", label: "Claimant", options: claimantOptions, required: true, keyName: "label", keyValue: "label", enableOn: "handover", enableValue: "C" },
        { name: "aadhar", type: "aadhar", label: "Nominee Aadhaar Number", required: true, maxLength: 12, enableOn: "handover", enableValue: "N" },
        { type: "label", label: "Need Claimant's ekyc to add Nominee Details", enableOn: "handover", enableValue: "N" },
        { name: "claimant_ekyc", type: "radio", required: true, options: [{ 'label': 'IRIS', 'value': "IRIS" }, { 'label': 'Finger Print', 'value': "FINGER" }], enableOn: "handover", enableValue: "N", keyName: "label", keyValue: "value" },
        { name: "No_Pages", type: "number", label: "Number of Pages of Documents", maxLength: 2, required: true, dot: false, splChar: false },
        { name: "DOC_TYPE", type: "radio", label: "Document Type", required: true, options: [{ 'label': 'Online', 'value': 'O' }, { 'label': 'Physical', 'value': 'P' }], keyName: "label", keyValue: "value" }
      ];
    }
    ShowInputPopup("Nominee Details", inputs, "NomineeDetails", filterData);
  }

  const OnClickAmmend = async (filterData, address) => {
    let options = [
      { label: "Name expansion" },
      { label: "Surname is not matching" },
      { label: "Documents are not proper" },
      { label: "Residence proofs wrong" },
      { label: "Witness" }
    ];
    // let ammendOptions = [
    //   { label: "Send For Ammend" },
    //   { label: "Ammend Here" }
    // ];
    let inputs = [
      // { name: "ammendType", type: "radio", options: ammendOptions, keyName: "label", keyValue: "label" },
      { name: "reason", type: "select", label: "Amend Reason", options: options, required: true, keyName: "label", keyValue: "label" },
      { name: "comment", type: "textaera", label: "Amend Comment", required: true, maxLength: 2000, }
    ];
    ShowInputPopup(address, inputs, address, filterData);
  }

  function calculateDistance(lat1, lon1, lat2, lon2) {

    if (lat1 && lon1 && lat2 && lat2) {
      const earthRadius = 6371; // Radius of the Earth in kilometers

      // Convert latitude and longitude from degrees to radians
      const lat1Rad = (Math.PI / 180) * lat1;
      const lon1Rad = (Math.PI / 180) * lon1;
      const lat2Rad = (Math.PI / 180) * lat2;
      const lon2Rad = (Math.PI / 180) * lon2;

      // Haversine formula
      const dLat = lat2Rad - lat1Rad;
      const dLon = lon2Rad - lon1Rad;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = earthRadius * c;

      return distance * 1000; // Distance in meters
    }
    else {
      return false;
    }
  }

  const confirmVerifyForPTIN = () => {
    let result = InputPDFPopupMemory.result;
    let pData = InputPDFPopupMemory?.passData;
    let distance: any = calculateDistance(SROLocation.lat, SROLocation.lng, pData.PA_LAT, pData.PA_LAN)
    if (pData.PA_LAT && pData.PA_LAN && !distance) {
      return ShowAlert(false, "Failed to get geo-location details", "");
    }
    else if (pData.PA_LAT && pData.PA_LAN && distance > 500) {
      return ShowAlert(false, "Candidate is not located near SRO officer.", "");
    }
    else {
      // return window.alert(distance)
      if (pData) {
        pData = { ...pData, concessionId: result.concessionId };
      }
      CheckPPStatus(pData)
    };
    ClearPDFPopup();
  }


  useEffect(() => {
    if (InputPDFPopupMemory.enable == false && InputPDFPopupMemory.result && InputPDFPopupMemory.type == "VerifyDoc") {
      let result = InputPDFPopupMemory.result;
      result = { ...result, ...InputPDFPopupMemory.passData }
      if (result?.button == "Mark Verified") {
        ShowConfirmAlert("Are you sure you wish to mark document: " + InputPDFPopupMemory?.passData?.APP_NO + " as Verified ?", ["YES", "NO"], "confirmVerify", { ...InputPDFPopupMemory?.result, ...InputPDFPopupMemory.passData });
      }
      else if (result?.button == "Request for Amend") {
        // console.log("From PDF 2 =>");
        // console.log(InputPDFPopupMemory.result);
        // console.log(InputPDFPopupMemory.passData);
        let Document = { ...InputPDFPopupMemory.result, ...InputPDFPopupMemory.passData }
        OnClickAmmend(Document, "Request application for amend")
      }
      else if (result?.button == "Accept") {
        if (isUrbanAutoMutationEnabled) {
          ShowConfirmAlert("Note : If the document is about an urban property, make sure the extent mentioned matches the extent linked to the PTIN. ", ["YES", "NO"], "confirmVerifyPTINYes", "");
          return;
        } else {
          confirmVerifyForPTIN()
        }
      }
      else if (result?.button == "Send for Amend") { OnClickAmmend(InputPDFPopupMemory?.passData, "Send application for amend") }
      else if (result?.button == "Amend Here") { OnClickAmmend(InputPDFPopupMemory?.passData, "Application amend here") }
      else if (result?.button == "Reject") {
        let inputs = [
          { name: "comment", type: "textaera", label: "Provide valid reject reason", required: true, maxLength: 2000, }
        ];
        ShowInputPopup("Reject Reason", inputs, "Reject Reason", InputPDFPopupMemory?.passData);
      }
      ClearPDFPopup();
    }
  }, [InputPDFPopupMemory])//


  useEffect(() => {
    if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "NomineeDetails") {
      let result = InputPopupMemory.result;
      CallPreRegistraion(result, InputPopupMemory.passData, "NomineeDetails")
      ClearInputPopup();
    }
    else if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "Request application for amend") {
      // console.log("From Ammend 2=>");
      // console.log(InputPopupMemory.result);
      // console.log(InputPopupMemory.passData);
      let FinalData = { ...InputPopupMemory.result, ...InputPopupMemory.passData }
      CallSaveDocVerify(FinalData, "N", InputPopupMemory.result.reason + "-" + InputPopupMemory.result.comment);
      ClearInputPopup();
    }
    else if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "Send application for amend") {
      CallAmmend(InputPopupMemory.result, InputPopupMemory.passData, InputPopupMemory.type)
      ClearInputPopup();
    }
    else if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "Application amend here") {
      CallAmmend(InputPopupMemory.result, InputPopupMemory.passData, InputPopupMemory.type)
      ClearInputPopup();
    }
    else if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "Reject Reason") {
      CallReject(InputPopupMemory.result, InputPopupMemory.passData)
      ClearInputPopup();
    }

  }, [InputPopupMemory])

  useEffect(() => {
    if (ConfirmPopupMemory.enable == false && ConfirmPopupMemory.result && (ConfirmPopupMemory.type == "AddNomineeSuccessful" || ConfirmPopupMemory.type == "AmmendSuccessful")) {
      ClearConfirmAlert();
    }
    else if (ConfirmPopupMemory.enable == false && ConfirmPopupMemory.result == "NO" && ConfirmPopupMemory.type == "confirmVerifyPTINYes") {
      ClearPDFPopup();
    }
    else if (ConfirmPopupMemory.enable == false && ConfirmPopupMemory.result && ConfirmPopupMemory.type == "confirmVerifyPTINYes") {
      confirmVerifyForPTIN()
    }
    else if (ConfirmPopupMemory.enable == false && ConfirmPopupMemory.result && ConfirmPopupMemory.type == "confirmVerify") {
      if (ConfirmPopupMemory.result == "YES") {
        CallSaveDocVerify(ConfirmPopupMemory.passData, "Y", "");
      }

      ClearConfirmAlert();
    }
  }, [ConfirmPopupMemory])

  useEffect(() => {
    if (GrantApproveMemory.enable == false && GrantApproveMemory.result && GrantApproveMemory.type == "GrantApprove") {
      if (GrantApproveMemory.result) {
        OnclickAccept(GrantApproveMemory.passData);
      }
      ClearGrantAccessPopup();
    }

  }, [GrantApproveMemory])

  const CallAmmend = async (AmmendReason, filterData, type) => {

    let data = {
      id: filterData.APP_NO,
      reason: AmmendReason.reason + "-" + AmmendReason.comment,
      by: AmmendReason.ammendType == "Send For Amend" ? "STAFF" : "SRO"
    }
    let result: any = await CallingAxios(UseUpdateAmendPreRegistraion(data));
    if (result.status) {
      ShowAlert(true, "Application ID: " + filterData.APP_NO + " has been sent for Amendment.", "");
      setTimeout(() => {
        if (type == "Application amend here") {
          HandOvertoManual("E", LoginDetails, router.pathname, filterData.APP_NO)
        }
        else {
          CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "Filtered");
        }
      }, 2000);
      // CallUpdateCashApplicationStatus(filterData, "Status Update Failed", "P");
    }
  }

  const CallReject = async (AmmendReason, filterData) => {
    let data =
    {
      "APP_ID": filterData.APP_NO,
      "REJECT_BY": LoginDetails.EMPL_ID,
      "REJECT_REASON": AmmendReason.comment
    }
    let result: any = await CallingAxios(UseUpdateRejectPreRegistraion(data));
    if (result?.status) {
      ShowAlert(true, "Application ID: " + filterData.APP_NO + " has been Rejected", "");
      // CallUpdateCashApplicationStatus(filterData, "Status Update Failed", "P");
    }
  }

  const CallSection89Details = async (RegistrationDetails) => {
    let calldata = {
      SR_CODE: RegistrationDetails.SR_CODE,
      BOOK_NO: RegistrationDetails.BOOK_NO,
      DOCT_NO: RegistrationDetails.DOCT_NO,
      REG_YEAR: RegistrationDetails.REG_YEAR,
      COURT_ID: wpNumber
    }
    let result = await CallingAxios(AddSection89Details(calldata))


  }

  const CallPreRegistraion = async (Nominee, filterData, type) => {
    // let filterData = PdeScrutinyListData[index]
    let result: any = await CallingAxios(UsePreRegistraion({ pres_id: filterData.APP_NO }));
    if (result.status) {
      let RegistrationDetails = result.data;
      RegistrationDetails.SR_CODE = RegistrationDetails.sr_code;
      RegistrationDetails.BOOK_NO = RegistrationDetails.book_no;
      RegistrationDetails.DOCT_NO = RegistrationDetails.doct_no;
      RegistrationDetails.REG_YEAR = RegistrationDetails.reg_year;
      RegistrationDetails.status = "A";
      ShowConfirmAlert("Document with Application ID: " + filterData.APP_NO + " has been successfully accepted with Document Id:" + RegistrationDetails.sr_code + "-" + RegistrationDetails.book_no + "-" + RegistrationDetails.doct_no + "-" + RegistrationDetails.reg_year, ["OK"], "AddNomineeSuccessful", "");

      if (type == "NomineeDetails") {
        if (claimants.length <= 0) {
          if (String(Nominee.aadhar).length != 12) {
            ShowAlert(false, "Kindly Refill the Details with Correct Aadhaar No !", "")
          }
        }
        // else {
        CallSaveNominee(Nominee, RegistrationDetails);
        CallUsePostPdeAccept(RegistrationDetails, filterData.APP_NO, true, Nominee, filterData);
        if (selectedOption89 == 'yes' && wpNumber && validateWPnumber(wpNumber)) {
          CallSection89Details(RegistrationDetails)
        }
        // }
      }
      // else if (type == "AmmnedDetails") {
      //   CallUsePostPdeAccept(RegistrationDetails, filterData.APP_NO, false); // change as per ravi tomorrow
      // }
    }
    else {
      ShowAlert(false, result.message, "", 5000);
    }
    setTimeout(() => { CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "Filtered"); }, 1000);
  }

  const CallSaveDocVerify = async (passData, status, VERIFY_COMMENT) => {
    // console.log("From final Call 3 =>");
    // console.log(passData);
    // console.log(status);
    // console.log(VERIFY_COMMENT);
    let data = {
      DOC_VERIFY: status,
      VERIFY_BY: LoginDetails.EMPL_ID,
      VERIFY_ON: GetCurrentDate("dd-mm-yyyy"),
      VERIFY_COMMENT: VERIFY_COMMENT,
      ID: passData.APP_NO,

      PP_CHECK: passData.PP_CHECK,
      MV_CHECK: passData.MV_CHECK,

      PP_COMMENT: passData.PP_COMMENT ? passData.PP_COMMENT : "",
      MV_COMMENT: passData.MV_COMMENT ? passData.MV_COMMENT : "",
      REJECT_REASON: passData.REJECT_REASON ? passData.REJECT_REASON : "",

      PP_DOC: passData.PP_DOC_BASE64 ? passData.PP_DOC_BASE64 : "",
      MV_DOC: passData.MV_DOC_BASE64 ? passData.MV_DOC_BASE64 : "",
      OTHER_DOC: passData.OTHER_DOC_BASE64 ? passData.OTHER_DOC_BASE64 : ""
    }

    let result: any = await CallingAxios(UseSaveDocVerify(data));
    if (result.status) {
      if (status == "Y") {
        ShowAlert(true, "Application: " + passData.APP_NO + " has been marked as Verified !", "");
      } else {
        ShowAlert(true, "Application" + passData.APP_NO + "has been requested for Amend", "");
      }
      CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "Filtered");
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }
  const CallSaveNominee = async (NomineeData, RegistrationDetails) => {

    let Calldata = {
      SR_CODE: RegistrationDetails.SR_CODE,
      BOOK_NO: RegistrationDetails.BOOK_NO,
      DOCT_NO: RegistrationDetails.DOCT_NO,
      REG_YEAR: RegistrationDetails.REG_YEAR,
      NOMINE_NAME: (NomineeData.handover && NomineeData.handover == 'C') ? NomineeData.claimant : NomineeData.name,
      NOMINE_AADHAR: (NomineeData.handover && NomineeData.handover === 'C')
        ? claimants.find(item => item.label === NomineeData.claimant)?.value || ''
        : NomineeData.aadhar,
      No_Pages: NomineeData.No_Pages,
    }
    let result = await CallingAxios(UseSaveNomineeDetails(Calldata))
    if (!result.status) { ShowAlert(false, result.message, ""); }
  }

  const CallUsePostPdeAccept = async (RegistrationDetails, APP_NO, isNominee, Nominee = null, selectedDoc) => {
    let data = {
      "APP_ID": APP_NO,
      "SR_CODE": RegistrationDetails.SR_CODE,
      "BOOK_NO": RegistrationDetails.BOOK_NO,
      "DOCT_NO": RegistrationDetails.DOCT_NO,
      "REG_YEAR": RegistrationDetails.REG_YEAR,
      "DOC_ACC": isNominee ? "Y" : "N",
      "DOC_RESUBMIT": isNominee ? "N" : "Y",
      "DOC_EKYC": (selectedDoc.TRAN_DESC == "Mortgage deed by small farmer for Agrl.loans in f/o PAC/Bank" || selectedDoc.TRAN_DESC == "Court Sale Certificate" || selectedDoc.TRAN_DESC == "Partition executed by Court") ? "Y" : "N",
      "DOC_CASH": "N",
      "DOC_ASSIGN": "N",
      "DOC_ESIGN": "N",
      "DOC_DIGI_SIGN": "N",
      "DOC_HANDOVER": "N",
      "DOC_ENDORS": "N",
      "DOC_BUNDLE": "N",
      "EXEMPTION_ID": selectedDoc.concessionId ? selectedDoc.concessionId : ''
    }
    if (isNominee && Nominee) {
      data['DOC_TYPE'] = Nominee.DOC_TYPE
    }
    let result = await UsePostPdeAccept(data);
    if (!result.status) {
      ShowAlert(false, result.message, "");
    }
  }

  const CallPdeScrutiny = async (status, year, login, type) => {
    let data = {
      sroCode: login,
      regYear: year,
      status: status
    }
    let result = await CallingAxios(UseGetPendingRegistrationDoc(data));
    // console.log(result);
    if (result.status) {
      let newData = [];
      result.data.map((x, i) => {
        if (x.STATUS == null) {
          newData.push({ ...x, STATUS: "Pending" })
        }
        else if (x.STATUS == "A") {
          newData.push({ ...x, STATUS: "ACCEPTED" })
        } else {
          newData.push({ ...x, STATUS: "AMMENDED" })
        }
      })
      setPdeScrutinyListMasterData(newData);
      if (type == "All") {
        FilterMasterData(newData, "All", "");
      }
      else {
        FilterMasterData(newData, ScrutinyDetails.ListType, ScrutinyDetails.userType);
      }

      // setPdeScrutinyListData(newData)
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const handleDocument = (data) => {
    let checkStatus = LoginDetails.Status === 'ITINER' ? (data.TRAN_DESC === 'Development Agreement/GPA/Supplemental Deed By CRDA' || data.TRAN_DESC === 'Exchange By CRDA' || data.TRAN_DESC === 'Rectification Deed By CRDA') ? true : false : true;
    if (checkStatus === true) {
      if (data) {
        DownloadDocument(data.APP_NO);
      } else {
        console.error('No data found for the specified index.');
      }
    }
    else {
      ShowAlert(false, "Not Authorized to access", "");
    }
  };

  const FilterMasterData = (data, ListType, REG_AT) => {
    let NewData = [];
    if (ListType == "All") {
      NewData = data;
    }
    else if (ListType == "PRIMME" && REG_AT == "") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "P" }); }
    else if (ListType == "Manual Entry" && REG_AT == "") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "M" }); }
    else if (ListType == "PRIMME" && REG_AT == "SRO(With Document)") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "P" && item.REG_AT == "S" && item.DOC_PROCESS_TYPE == "PDEWD" }); }
    else if (ListType == "PRIMME" && REG_AT == "SRO(Without Document)") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "P" && item.REG_AT == "S" && item.DOC_PROCESS_TYPE == "PDE" }); }
    else if (ListType == "PRIMME" && REG_AT == "VSWS(With Document)") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "P" && item.REG_AT == "V" && item.DOC_PROCESS_TYPE == "PDEWD" }); }
    else if (ListType == "PRIMME" && REG_AT == "VSWS(Without Document)") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "P" && item.REG_AT == "V" && item.DOC_PROCESS_TYPE == "PDE" }); }
    else if (ListType == "Manual Entry" && REG_AT == "SRO") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "M" && item.REG_AT == "S" }); }
    else if (ListType == "Manual Entry" && REG_AT == "VSWS") { NewData = data.filter((item) => { return item.DOC_PROCESS_CODE == "M" && item.REG_AT == "V" }); }
    setPdeScrutinyListData(NewData);
  }

  const PendingTable = ({ columns, data }) => {
    const { getTableProps, headerGroups, page, prepareRow, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable(
      { columns, data, initialState: { pageIndex: 0, pageSize: PageIndexNum }, },
      usePagination
    );

    const EditAmmendDocument = async (index) => {
      let filterData = filteredData[index]
      let checkStatus = LoginDetails.Status === 'ITINER' ? (filterData.TRAN_DESC === 'Development Agreement/GPA/Supplemental Deed By CRDA' || filterData.TRAN_DESC === 'Exchange By CRDA' || filterData.TRAN_DESC === 'Rectification Deed By CRDA') ? true : false : true;
      if (checkStatus === true) {
        await HandOvertoManual("E", LoginDetails, router.pathname, filterData.APP_NO)
      }
      else {
        ShowAlert(false, "Not Authorized to access", "");
      }
    }


    let isNotASection89 = true;
    const OnclickVerify = async (index) => {
      let filterData: any = JSON.parse(JSON.stringify(filteredData[index]));

      // cancel the slot booking and challana
      const PartyExemptionCheckResult = await CallingAxios(PartyExemptionCheck(filterData.ID, filterData.SR_CODE));
      if (PartyExemptionCheckResult.status) {
        if (PartyExemptionCheckResult.data.length > 0) {
          setExemptionDetails(PartyExemptionCheckResult.data[0]);
        } else {
          setExemptionDetails(null);
        }
      }

      const result = await CallingAxios(verifyApplicationExistance(filterData.ID, filterData.SR_CODE));
      if (!result.status) {
        ShowAlert(false, result.message, '',3000);
        setTimeout(() => { window.location.reload(); }, 3000);
        return;
      }
      if (result?.data?.length > 0) {
        // reject the document
        const rejectApplication = await CallingAxios(rejectDuplicateSurveyNoDoc({
          ID: filterData.ID
        }));
        console.log(rejectApplication, "rejecting the Document")
        if(!rejectApplication?.status){
          ShowAlert(false, rejectApplication.message, '',4000);
          setTimeout(() => {
            window.location.reload();
          }, 4000)
          return;
        }
        // show alert message
        const data = result.data[result.data.length - 1]
        await ShowAlert(false, `CS No. ${data.DOCT_NO}/${data.REG_YEAR} is pending registration under ${data.SR_NAME} SRO for Survey No. ${data.S_LP_NO}.`, "/pdeScrutinyList", 10000)
        setTimeout(function () {
          window.location.reload();
        }, 10000);
        return
      }
      else {
        const verifiedNJStmapsData = await CallingAxios(verifyNonJU(filterData.ID));
        if (verifiedNJStmapsData.data?.alreadyUsedDocs && verifiedNJStmapsData.data?.alreadyUsedDocs.length > 0) {
          const rejectApplication = await CallingAxios(rejectDuplicateStampDoc({
            ID: filterData.ID
          }));
          if(!rejectApplication?.status){
            ShowAlert(false, rejectApplication.message, '',4000);
            setTimeout(() => {
              window.location.reload();
            }, 4000)
            return;
          }
          const usedList = verifiedNJStmapsData.data?.alreadyUsedDocs?.map(obj => obj.APP_ID)
          ShowAlert(false, `Selected stamps are already used for this ID:${usedList}`, '', 10000);
          setTimeout(() => {
            window.location.reload();
          }, 10000)
          return;
        }
        else {
          if (filterData.TRAN_DESC === 'Court sale certificate SARFAESI ACT') {
            setShowSection89(true)
            setIndexsection(filterData)
            isNotASection89 = false
          }
          if (isNotASection89) {
            excuteCheckSlipFlow(filterData)
          }
        }
      }
      // return abc(filterData);
      //   let checkStatus = LoginDetails.Status === 'ITINER' ? (filterData.TRAN_DESC === 'Development Agreement/GPA/Supplemental Deed By CRDA' || filterData.TRAN_DESC === 'Exchange By CRDA' || filterData.TRAN_DESC === 'Rectification Deed By CRDA') ? true : false : true;
      //   if(checkStatus === true) {
      //   let data = {
      //     docNo: filterData.APP_NO,
      //     type: "checkSlip"
      //   }
      //   // ShowConfirmAlert("Are you sure you wish to mark document: " + filterData.APP_NO + " as Verified ?", ["YES", "NO"], "confirmVerify", filterData);
      //   let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
      //   if (result.Success) {
      //     filterData["docNature"] = JSON.parse(JSON.stringify(result.documentNature));
      //     let buttons = [];
      //     let inputs = []
      //     if (LoginDetails.role == "SRO") {
      //       buttons = ["Accept", "Send for Amend", "Amend Here"]
      //       if(filterData.PA_LAN!=null){
      //         buttons.push("Reject");
      //       }
      //     } else {
      //       buttons = ["Mark Verified", "Request for Amend"]
      //       inputs = [
      //         { name: "PP_CHECK", type: "radio", title: "Is PP Check Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12, defaultValue: "No" },
      //         { name: "PP_COMMENT", type: "textaera", label: "PP Check Comment", required: true, maxLength: 2000, enableOn: "PP_CHECK", enableValue: "N" },
      //         { name: "PP_DOC", type: "file", label: "PP Check Document", required: true, enableOn: "PP_CHECK", enableValue: "N" },
      //         { name: "MV_CHECK", type: "radio", title: "Is market value Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12 },
      //         { name: "MV_COMMENT", type: "textaera", label: "Market Value Comment", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N" },
      //         { name: "MV_DOC", type: "file", label: "Market Value Document", required: true, enableOn: "MV_CHECK", enableValue: "N" },
      //         { name: "othChk", type: "radio", title: "Any Other Comment?", options: [{ label: "Yes" }, { label: "No" }], keyName: "label", keyValue: "label", required: false, maxLength: 12 },
      //         { name: "REJECT_REASON", type: "textaera", label: "Other Comment", required: true, maxLength: 2000, enableOn: "othChk", enableValue: "Yes" },
      //         { name: "OTHER_DOC", type: "file", label: "Other Document", required: true, enableOn: "othChk", enableValue: "Yes" },
      //       ];
      //     }
      //     ShowPDFPopup("Verify Document", inputs, result.dataBase64, buttons, "VerifyDoc", filterData);
      //   }
      // }
      // else {
      //   ShowAlert(false, "Not Authorized to access","");
      // }

    }

    const OnclickAmmendedComment = async (index) => {
      let filterData = filteredData[index]
      let result = await CallingAxios(UseGetAmmendedComment(filterData.ID));
      if (result.status) {

        let input = [];
        result?.data?.map((singleProperty, index) => {
          const buffer = singleProperty?.PP_DOC?.data ? Buffer.from(singleProperty.PP_DOC.data) : ""
          const base64String = buffer.toString('base64');
          const bufferMV = singleProperty?.MV_DOC?.data ? Buffer.from(singleProperty.MV_DOC.data) : ""
          const base64StringMV = bufferMV.toString('base64');
          const bufferOther = singleProperty?.OTHER_DOC?.data ? Buffer.from(singleProperty.OTHER_DOC.data) : ""
          const base64StringOther = bufferOther.toString('base64');
          // input.push({ type: "KeyValue", key: "Office Name: " , value: singleProperty.JURINAME + "-" + singleProperty.JURISDICTION });
          singleProperty.PP_CHECK != null && input.push({ type: "KeyValue", key: "PP Check   : ", value: (singleProperty.PP_CHECK == "Y" ? "Yes" : "No") + (singleProperty.PP_CHECK != "Y" ? " - " + singleProperty.PP_COMMENTS : ""), required: false });
          singleProperty.PP_DOC != null && input.push({ type: "link", label: "PP Check  Document : ", required: false, link: base64String });
          singleProperty.MV_CHECK != null && input.push({ type: "KeyValue", key: "MV Check   : ", value: (singleProperty.MV_CHECK == "Y" ? "Yes" : "No") + (singleProperty.MV_CHECK != "Y" ? " - " + singleProperty.MV_COMMENTS : ""), required: false })
          singleProperty.MV_DOC != null && input.push({ type: "link", label: "Market Value Document : ", required: false, link: base64StringMV });
          singleProperty.VERIFY_COMMENT != null && input.push({ type: "KeyValue", key: "Other Comment : ", value: (singleProperty.VERIFY_COMMENT === "undefined" ? "Verified" : singleProperty.VERIFY_COMMENT), required: false })
          singleProperty.OTHER_DOC != null && input.push({ type: "link", label: "Other Document : ", required: false, link: base64StringOther });
        })
        ShowInputPopup("Ammended Comments", input, "AnyAuth", "");
      }
      else {
        ShowAlert(false, result.message, "");
      }
    }

    const OnclickAnywhereComment = async (index) => {
      let filterData = filteredData[index]
      let checkStatus = LoginDetails.Status === 'ITINER' ? (filterData.TRAN_DESC === 'Development Agreement/GPA/Supplemental Deed By CRDA' || filterData.TRAN_DESC === 'Exchange By CRDA' || filterData.TRAN_DESC === 'Rectification Deed By CRDA') ? true : false : true;
      console.log(checkStatus);
      if (checkStatus === true) {
        let result = await CallingAxios(UseGetAnywhereComment(filterData.ID));
        // let result = await CallingAxios(UseGetAnywhereComment(2203301241470509));
        if (result.status) {

          let input = [];
          result?.data?.map((singleProperty, index) => {
            const buffer = singleProperty?.PP_DOC?.data ? Buffer.from(singleProperty.PP_DOC.data) : ""
            const base64String = buffer.toString('base64');
            const bufferMV = singleProperty?.MV_DOC?.data ? Buffer.from(singleProperty.MV_DOC.data) : ""
            const base64StringMV = bufferMV.toString('base64');
            const bufferOther = singleProperty?.OTHER_DOC?.data ? Buffer.from(singleProperty.OTHER_DOC.data) : ""
            const base64StringOther = bufferOther.toString('base64');
            input.push({ type: "KeyValue", key: "Office Name: ", value: singleProperty.JURINAME + "-" + singleProperty.JURISDICTION });
            singleProperty.PP_CHECK != null && input.push({ type: "KeyValue", key: "PP Check   : ", value: (singleProperty.PP_CHECK == "Y" ? "Yes" : "No") + (singleProperty.PP_CHECK != "Y" ? " - " + singleProperty.PP_COMMENTS : ""), required: false });
            singleProperty.PP_DOC != null && input.push({ type: "link", label: "PP Check  Document : ", required: false, link: base64String });
            singleProperty.MV_CHECK != null && input.push({ type: "KeyValue", key: "MV Check   : ", value: (singleProperty.MV_CHECK == "Y" ? "Yes" : "No") + (singleProperty.MV_CHECK != "Y" ? " - " + singleProperty.MV_COMMENTS : ""), required: false })
            singleProperty.MV_DOC != null && input.push({ type: "link", label: "Market Value Document : ", required: false, link: base64StringMV });
            singleProperty.REJECT_REASON != null && input.push({ type: "KeyValue", key: "Other Comment : ", value: (singleProperty.REJECT_REASON === "undefined" ? "Verified" : singleProperty.REJECT_REASON), required: false })
            singleProperty.OTHER_DOC != null && input.push({ type: "link", label: "Other Document : ", required: false, link: base64StringOther });
          })
          ShowInputPopup("Anywhere Authorization Comments", input, "AnyAuth", "");
        }
        else {
          ShowAlert(false, result.message, "");
        }
      }
      else {
        ShowAlert(false, "Not Authorized to access", "");
      }
    }

    // const View_CheckSlip_Doc = async (index: any, type) => {
    //   let filterData = filteredData[index]
    //   let data = {
    //     docNo: filterData.APP_NO,
    //     type: type == "cs" ? "checkSlip" : type == "Edc" ? "engDocs" : "telugu"
    //   }
    //   let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
    //   if (result.Success) {
    //     let base64Data = result.dataBase64;
    //     openPdfInNewTab(base64Data);
    //   }
    //   else {
    //     ShowAlert(false, result.message, "");
    //   }
    // }

    // Render the UI for your table



    return (
      <div className="tableWithPagination table-responsive">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr>
              <th className="text-center">App ID</th>
              {Status == "A" ? <th className="text-center">CS Number/Year</th> : null}
              <th className="text-center">Presenter Name</th>
              <th className="text-center">Nature Of Document</th>
              {/* <th className="text-center">Status</th> */}
              <th className="text-center">Documents</th>
              {Status != "P" ? <th className="text-center">Verified by</th> : null}
              {isSlotBookingEnabled ? <>
                {Status == "N" ? <th className="text-center">Slot Date & Time</th> : null}
                {Status == "N" ? <th className="text-center">Slot Verify</th> : null}
              </> : null}
              {Status == "N" || !Status || Status == "P" ? <th className="text-center">Action</th> : null}
            </tr>
          </thead>
          <tbody {...getTableProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr key={i}>
                  {row.cells.map((cell, index) => {
                    return (
                      // <td key={index} className="text-center">{cell.render("Cell")}</td>
                      <td key={index} className="text-center text-wrap">
                        {(cell.column.id === "APP_NO" && row.original.ANYWHERECNT > 0) ? (
                          <span onClick={() => { anywhereDownloadDocument(row.original.APP_NO) }} className="text-primary tooltipPost" title="Anywhere Document" style={{ cursor: "pointer", textDecoration: "underline", }}>
                            {cell.render("Cell")}(A)
                          </span>
                        ) : (
                          cell.render("Cell")
                        )}
                      </td>
                    );
                  })
                  }
                  <td className="text-center">
                    {/* <button data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => View_CheckSlip_Doc(i + (pageIndex * pageSize), "cs")}>
                      <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                      <small>Check Slip</small>
                    </button> */}
                    {
                      get(row, 'original.DOC_PROCESS_CODE', '') !== 'M' &&
                      <button style={{ marginLeft: '5px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => handleDocument(filteredData[i + (pageIndex * pageSize)])}>
                        <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                        {/* <small>Document</small> */}
                      </button>
                    }
                    {/* <button style={{ marginLeft: '5px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() => View_CheckSlip_Doc(i + (pageIndex * pageSize), "Tdc")}>
                      <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                      <small>దస్తావేజు</small>
                    </button> */}
                  </td>
                  {Status != "P" ? <td className={styles.ListviewMain}>
                    {filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY == "Y" ?
                      <div className="d-flex justify-content-start mx-2">
                        {/* <Image alt='' width={25} height={25} className={styles.sImage} src="/card/images/success-icon.png" /> */}
                        <ImCheckmark className={styles.checkMarkIcon} />
                        <div className="text-center ms-1">{filteredData[i + (pageIndex * pageSize)]?.VERIFYBYNAME}</div>
                      </div> : null}
                    {filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY == "N" ?
                      <div className={` ${styles.actionbtn} d-flex justify-content-start mx-2`}>
                        <ImCross className={styles.crossIcon} />
                        <div className="text-center ms-1">{filteredData[i + (pageIndex * pageSize)]?.VERIFYBYNAME}</div>
                        <span className={styles.tooltiptext}>{filteredData[i + (pageIndex * pageSize)]?.VERIFYCOMMENT}</span>
                      </div> : null}
                  </td> : null}
                  {isSlotBookingEnabled ? <>
                    {Status == "N" ? <td className={styles.ListviewMain}><span>{filteredData[i + (pageIndex * pageSize)]?.DATE_OF_SLOT}</span> <span>{filteredData[i + (pageIndex * pageSize)]?.TIME_OF_SLOT}</span></td> : null}
                    {Status === "N" && (<>{(filteredData[i + pageIndex * pageSize]?.actionVisible == true ||
                      filteredData[i + pageIndex * pageSize]?.isCheckSlipEnable == true) && filteredData[i + pageIndex * pageSize]?.DATE_OF_SLOT != null
                      && filteredData[i + pageIndex * pageSize]?.DATE_OF_SLOT != undefined ? (<td className={styles.ListviewMain}>
                        {filteredData[i + pageIndex * pageSize]?.isCheckSlipEnable == true && filteredData[i + pageIndex * pageSize]?.AUTH_STATUS === "Y" ? "Verified" :
                          <button className="Verifybtn" onClick={() => OnclickSlotVerify(i + pageIndex * pageSize)} style={{ cursor: "pointer" }}>{"Verify"} </button>}
                      </td>) : (<td></td>)}</>)}
                    {Status != "A" ? <td className={styles.ListviewMain} style={Status === "P" ? { display: "flex", justifyContent: "center" } : null}>
                      <div className="d-flex justify-content-center">
                        {filteredData[i + pageIndex * pageSize]?.isCheckSlipEnable == true ? <>
                          {(filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY != "Y" && Status != "P") || (LoginDetails.role == "SRO" && Status != "P") ? <button className="Verifybtn" onClick={() => OnclickVerify(i + (pageIndex * pageSize))}>{filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY == null ? "Doc. Verify" : "Doc. Validate"}</button> : null}
                          {filteredData[i + (pageIndex * pageSize)]?.JURI_STATUS == "Y" && filteredData[i + (pageIndex * pageSize)]?.ANYWHERECNT > 0 && LoginDetails.role == "SRO" && Status != "P" ? <button className="Amendbtn" onClick={() => OnclickAnywhereComment(i + (pageIndex * pageSize))}>Anywhere Comments</button> : null}
                          {filteredData[i + (pageIndex * pageSize)]?.VERIFYCOMMENT !== null && LoginDetails.role == "SRO" && Status != "P" ? <button className="Amendbtn" onClick={() => OnclickAmmendedComment(i + (pageIndex * pageSize))}>Amended Comments</button> : null}
                        </> : null}
                        {Status == "P" ? <div className={`${styles.IconAction} ${styles.actionbtn} ${styles.actionItem}`} >  <button className="print" onClick={() => EditAmmendDocument(i + (pageIndex * pageSize))} >
                          <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />  <span className={styles.tooltiptext} style={{ marginLeft: "-25px" }}>Edit</span> </button>
                        </div> : null}
                      </div>
                    </td> : null}
                  </> : <>
                    {Status != "A" ? <td className={styles.ListviewMain} style={Status === "P" ? { display: "flex", justifyContent: "center" } : null}>
                      <div className="d-flex justify-content-center">
                        {/* {PdeScrutinyListData[i + (pageIndex * pageSize)]?.DOCVERIFY == "Y" && LoginDetails.role == "SRO" && Status != "P" ? <button className="Acceptbtn" onClick={() => OnclickAccept(i + (pageIndex * pageSize))}>Accept</button> : null} */}
                        {(filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY != "Y" && Status != "P") || (LoginDetails.role == "SRO" && Status != "P") ? <button className="Verifybtn" onClick={() => OnclickVerify(i + (pageIndex * pageSize))}>{filteredData[i + (pageIndex * pageSize)]?.DOCVERIFY == null ? "Doc. Verify" : "Doc. Validate"}</button> : null}
                        {filteredData[i + (pageIndex * pageSize)]?.JURI_STATUS == "Y" && filteredData[i + (pageIndex * pageSize)]?.ANYWHERECNT > 0 && LoginDetails.role == "SRO" && Status != "P" ? <button className="Amendbtn" onClick={() => OnclickAnywhereComment(i + (pageIndex * pageSize))}>Anywhere Comments</button> : null}
                        {filteredData[i + (pageIndex * pageSize)]?.VERIFYCOMMENT !== null && LoginDetails.role == "SRO" && Status != "P" ? <button className="Amendbtn" onClick={() => OnclickAmmendedComment(i + (pageIndex * pageSize))}>Amended Comments</button> : null}
                        {/* {LoginDetails.role == "SRO" && Status != "P" ? <button className="Acceptbtn Amendbtn" onClick={() => { OnClickAmmend(i + (pageIndex * pageSize)) }}>Ammend</button> : null} */}
                        {Status == "P" ? <div className={`${styles.IconAction} ${styles.actionbtn} ${styles.actionItem}`} >  <button className="print" onClick={() => EditAmmendDocument(i + (pageIndex * pageSize))} >
                          <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />  <span className={styles.tooltiptext} style={{ marginLeft: "-25px" }}>Edit</span> </button>
                        </div> : null}
                      </div>
                    </td> : null}
                  </>}
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PdeScrutinyListData.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPageIndexNum(Number(e.target.value)) }}>
                {[5, 10, 15, 20].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>
                    {pageSize}
                  </option>
                ))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
            </li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}>
              <a className="page-link"> <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" /></a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link"><Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" /></a>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };

  const filterData = () => {
    let pdescrFilterData: any = PdeScrutinyListData.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });

    if (isSlotBookingEnabled) {
      let currentDate = new Date();
      let hrs = currentDate.getHours();
      let mints = currentDate.getMinutes();

      let slotIndex = hrs - 10;
      if (mints < 30)
        slotIndex = slotIndex - 1;
      let presentSlotPeriod = availableSlotsPerHour[slotIndex];
      let fromSlot, toSlot;
      if (presentSlotPeriod != undefined)
        [fromSlot, toSlot] = presentSlotPeriod?.split("-");

      pdescrFilterData.sort((a, b) => convertDateObj(a.TIME_OF_SLOT, a.DATE_OF_SLOT) - convertDateObj(b.TIME_OF_SLOT, b.DATE_OF_SLOT));

      pdescrFilterData = pdescrFilterData.filter((item) => {
        if ((item['DATE_OF_SLOT'] == null || item['DATE_OF_SLOT'] == undefined) && item['STATUS'] == 'Pending') {
          item['actionVisible'] = false;
          // Below logic is to enable all the applications to process after 5.30pm for the day which are not selected the slots.
          if (hrs < 10 || (hrs == 10 && mints < 29) || (hrs == 17 && mints >= 30) || hrs > 17)
            item['isCheckSlipEnable'] = true;
        } else if (item['STATUS'] == 'Pending' && (convertDateObj(item['TIME_OF_SLOT'], item['DATE_OF_SLOT']).getFullYear() == new Date().getFullYear())) {
          // Below logic is to enable all the applications to process after 5.30pm for the day which are selected slots and not verified the slot.
          if (hrs < 10 || (hrs == 10 && mints < 29) || (hrs == 17 && mints >= 30) || hrs > 17)
            item['actionVisible'] = true;
          else
            item['actionVisible'] = false;

          if (fromSlot != undefined) {
            //Below logic is to enable the slots on that specific hour time period.
            let slotSelectedRange = item['TIME_OF_SLOT'];
            let slotSelected = slotSelectedRange.split("-")[0];
            let [slotHr, slotMints] = slotSelected.split(":");
            slotHr = parseInt(slotHr);
            slotMints = parseInt(slotMints);

            let [fromSlotHr, fromSlotMints] = fromSlot.split(":");
            let fromHr = parseInt(fromSlotHr);
            let fromMints = parseInt(fromSlotMints);

            let [toSlotHr, toSlotMints] = toSlot.split(":");
            let toHr = parseInt(toSlotHr);
            let toMints = parseInt(toSlotMints);
            if ((fromHr == slotHr && fromMints <= slotMints) || (toHr == slotHr && toMints > slotMints))
              item['actionVisible'] = true;
          }
        } else {
          item['actionVisible'] = true;
        }

        //Below logic is to enable the verify button for check slip after slot verififcation. 
        if (item['DATE_OF_SLOT'] != null) {
          if (item['AUTH_STATUS'] == "Y") {
            item['isCheckSlipEnable'] = true;
          } else {
            item['isCheckSlipEnable'] = false;
          }
        }
        return true;
      });
    }
    return pdescrFilterData;

  };

  const convertDateObj = (hhmm: String, dateVal: String) => {
    if (hhmm == null || hhmm == undefined) {
      return Infinity;
    }
    let [fromTime, toTime] = hhmm.split("-");

    let obj: any = new Date();
    let nextYear = obj.getFullYear() + 1;

    let [date, month, year] = dateVal?.split('-');
    let [hours, minutes] = fromTime.split(':');
    obj.setFullYear(year);
    obj.setMonth(parseInt(month) - 1);
    obj.setDate(date);
    obj.setHours(hours);
    obj.setMinutes(parseInt(minutes) - 1);
    //alert("obj Date :::: "+obj.getTime());
    let todayDate = new Date();
    if (todayDate.getFullYear() == obj.getFullYear() && todayDate.getMonth() == obj.getMonth() && todayDate.getDate() == obj.getDate())
      return obj;
    else if (new Date() > obj) {
      // alert("nextYear ::::"+nextYear)
      obj.setFullYear(nextYear);
    }
    return obj;
  }


  var filteredData = filterData();

  //slot
  const OnclickSlotVerify = async (index) => {
    // const data: any = { applicationId: appId,serviceType:SlotBookingDetails.serviceType }
    SetOtpVerify(false);
    SetOtpList({});
    SetCurrentIndex(index);
    let filterData: any = filteredData[index];
    const data: any = { applicationId: filterData.APP_NO, };
    let result: any = await CallingAxios(UseslotQrParties(data));
    if (result.status) {
      let PresnterData: any;
      PresnterData = await setPresenterData(JSON.parse(decryptWithAESPassPhrase(result.hash)));
      SetPresenrData(PresnterData);
      SetMBox(true);
    } else {
      ShowAlert(false, "No Parties(presenters) for this ApplicationID", "");
      SetMBox(false);
    }
  }

  const updateslotVerifyStatus = async (APP_ID) => {
    let updateData: any = {
      "AUTH_STATUS": "Y",
      "id": APP_ID
    }
    let resp: any = await CallingAxios(UseUpdateSlotstauts(updateData));
    if (resp.status == true) {
      ShowAlert(true, "Your Slot Details Verified & Accepted Successfully", "");
      // location.reload();
    }
    else {
      ShowAlert(false, "Try Again", "")
    }
  }

  const OnCancelAction = async () => {
    SetMBox(false);
  }

  const DropdownList = {
    list: ["Mobile", "Aadhar"],
    serviceList: ['HMR', 'PROPERTY REGISTRATION']
  }

  const otpOnchange = async (e: any) => {
    let Temp: any = { ...otpList }
    let fieldName = e.target.name;
    let value = e.target.value;
    if (value == "Mobile") {
      Temp = { ...Temp, mobile: PresenrData.phone, aadhaar: "" }
    } else if (value == "Aadhar") {
      Temp = { ...Temp, aadhaar: PresenrData.aadhaar, mobile: "" }
    }
    SetOtpList({ ...Temp, [fieldName]: value });
  }

  const SendOTP = async () => {
    if (otpList && otpList.otpType === "Aadhar") {
      let result = await CallingAxios(UseGetAadharOTP(btoa(otpList.aadhaar)));
      if (result && result.status === 'Success') {
        ShowAlert(true, "OTP Sent to Mobile Number Linked with Aadhaar", "");
        setAadhaarOTPResponse(result)
        SetOtpVerify(true)
      } else {
        ShowAlert(false, get(result, 'message', "Aadhaar API Failed"), '')
        setAadhaarOTPResponse({})
        SetOtpVerify(false)
        SetMBox(false)
      }

    } else if (otpList && otpList.otpType === "Mobile") {
      let result: any = await CallingAxios(UseSendingMobileOTP({ applicationId: PresenrData.applicationId, mobile: otpList.mobile, serviceType: SlotBookingDetails.serviceType, type: "otp" }))
      // window.alert(JSON.stringify(result));
      if (result.status) {
        // window.alert(JSON.stringify(result.status));
        // await CallingAxios(UseAuthenticateUpdate({ applicationId: PresenrData.applicationId, otpfrom: "mobile", otp: result.otp, serviceType: SlotBookingDetails.serviceType }));
        ShowAlert(true, "OTP Sent to Mobile Number", "");
        SetOtpVerify(true)
      } else {
        ShowAlert(false, get(result, 'message', "Mobile API Failed"), '')
        SetOtpVerify(false)
        SetMBox(false)
      }
    }
  }
  const verifyOTP = async () => {
    // e.preventDefault();
    if (otpList.otpType === 'Aadhar') {
      let result: any = await CallingAxios(UseGetslotAadharDetails({
        aadharNumber: btoa(otpList.aadhaar),
        transactionNumber: get(aadhaarOTPResponse, 'transactionNumber', ''),
        otp: otpList.otp
      }))
      if (result.status && result.status === 'Success') {
        await CallingAxios(UseAuthenticateUpdate({ applicationId: PresenrData.applicationId, serviceType: SlotBookingDetails.serviceType }));
        updateslotVerifyStatus(PresenrData.applicationId);
        let actionData = filteredData[currentIndex];
        actionData['AUTH_STATUS'] = "Y";
        actionData['isCheckSlipEnable'] = true;
        filteredData[currentIndex] = actionData
        SetSubmitBx(false)
        SetMBox(false);

        // callLoginAPI()
      } else {
        ShowAlert(false, get(result, 'message', "Aadhaar API Failed"), '');
        SetMBox(false);
        SetSubmitBx(false)
      }
    } else if (otpList.otpType === 'Mobile') {
      let result: any = await CallingAxios(getVerifyOTP({ APP_ID: PresenrData.applicationId, OTP: Number(otpList.otp) }));
      if (result.status) {
        if (result.data == 'OTP Verified') {
          await CallingAxios(UseAuthenticateUpdate({ applicationId: PresenrData.applicationId, serviceType: SlotBookingDetails.serviceType }));
          updateslotVerifyStatus(PresenrData.applicationId);
          SetSubmitBx(false)
          SetMBox(false);
          /*
          let slotDEtails: any = await CallingAxios(UseGetSlotsbyId({ applicationId: PresenrData.applicationId, serviceType: SlotBookingDetails.serviceType }));
          if (slotDEtails.status) {
            await CallingAxios(UseSendingMobileOTP({ mobile: otpList.mobile, serviceType: SlotBookingDetails.serviceType, type: "link", applicationId: PresenrData.applicationId, slotDate: String(slotDEtails.data.slotDate).split("T")[0], slotTime: slotDEtails.data.slotTime }))
          }
            */
          await CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "All");
        }
        else {
          ShowAlert(false, result.data, '', '');
        }
        // callLoginAPI()
      } else {
        ShowAlert(false, get(result, 'message', "Mobile API Failed"), '');
        SetMBox(false);
        SetSubmitBx(false)
      }
    }
    // let Obj: any = { "sroOfcNum": SlotBookingDetails.sroOfcNum, "dateForSlot": SlotBookingDetails.dateForSlot, slots: [] };
    // SlotBookingDetails.sroOfcNum = SlotBookingDetails.sroOfcNum;
    // SlotBookingDetails.slots = [];
    // await CreateAppointment(Obj);
    SetSlotpage(!slotpage);
  }


  const onslotChange = async (e: any) => {
    let temp = { ...SlotBookingDetails }
    let fieldName = e.target.name;
    let value = e.target.value;
    // if (fieldName == "sroDistrict") {
    //     setSROOfficeList([]);
    //     let selected = DistrictList.find((e:any) => e.name == value);
    //     await GetSROOfficeList(selected.id);
    // }
    if (fieldName === "serviceType") {
      if (value === "PROPERTY REGISTRATION") {
        value = "PDE"
      } else {
        temp = { ...temp, serviceType: value };
      }
      SetService(false)

    }
    if (fieldName == "slotTime") {
      temp = { ...temp, applicationId: "" };
    }
    else if (fieldName == "applicationId" && SlotBookingDetails.serviceType === "PDE") {
      if (value.length > 16) {
        value = value.substring(0, 16);
      }
    } else if (fieldName == "applicationId" && SlotBookingDetails.serviceType === "HMR") {
      if (value.length > 18) {
        value = value.substring(0, 18);
      }
    }
    else if (fieldName == "otp") {
      if (value.length > 6) {
        value = value.substring(0, 6);
      }
    }

    if (fieldName == "dateForSlot") {

      if (SlotBookingDetails?.slotTime != "") {
        SlotBookingDetails.slotTime = "";
      }
      // window.alert(SlotBookingDetails.dateForSlot);
      // setMorningList(Morningslots);
      // setNoonList(Afternoonslots)
      // setShowslots(false);
      value = new Date(value);
    }
    setSlotBookigDetails({ ...temp, [fieldName]: value });
    if (fieldName != "serviceType") {
      SetSubmitBx(true);
    }


  }


  // const CreateAppointment = async (Obj: any) => {
  //   let setSlotDetails: any = await CallingAxios(UseSlotsLookDetails(Obj,SlotBookingDetails.serviceType));
  //   if (setSlotDetails.status) {
  //       for (let i in mrngList) {
  //           mrngList[i].backgroundColor = "#4abd5d"; //green
  //           mrngList[i].rdBtnValue = false;
  //           mrngList[i].disabled = false;
  //           mrngList[i].cursor = "pointer";
  //           for (let j in setSlotDetails.data) {
  //               // for (let k in setSlotDetails.data[j].slots) {
  //               if (mrngList[i].value === setSlotDetails.data[j].slotTime) {
  //                   mrngList[i].backgroundColor = "#f84464";
  //                   mrngList[i].applicationId = setSlotDetails.data[j].applicationId;
  //                   mrngList[i].isAuthenticated = setSlotDetails.data[j].isAuthenticateThroughQr;
  //                   mrngList[i].rdBtnValue = true;
  //                   mrngList[i].disabled = true;
  //                   mrngList[i].selected = false;
  //                   mrngList[i].cursor = "not-allowed";
  //               }
  //               // }
  //           }
  //       }
  //       for (let i in aftList) {
  //           aftList[i].backgroundColor = "#4abd5d"; //green
  //           aftList[i].rdBtnValue = false;
  //           aftList[i].disabled = false;
  //           aftList[i].cursor = "pointer";
  //           for (let j in setSlotDetails.data) {
  //               // for (let k in setSlotDetails.data[j].slots) {
  //               if (aftList[i].value === setSlotDetails.data[j].slotTime) {
  //                   aftList[i].backgroundColor = "#f84464";
  //                   aftList[i].rdBtnValue = true;
  //                   aftList[i].applicationId = setSlotDetails.data[j].applicationId;
  //                   aftList[i].isAuthenticated = setSlotDetails.data[j].isAuthenticateThroughQr;
  //                   aftList[i].disabled = true;
  //                   aftList[i].selected = false;
  //                   aftList[i].cursor = "not-allowed";
  //               }
  //               // }
  //           }
  //       }
  //       setMorningList(mrngList);
  //       setNoonList(aftList);
  //       setSlotBookigDetails({ ...SlotBookingDetails, applicationId: "" })
  //   }
  // }

  //slot
  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '4%' }}>
          <Head>
            <title>Scrutiny List - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Applications Scrutiny</h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Row className="px-2 DocumentDetails">
                  <Col lg={4} md={4} xs={12}>
                    <TableInputRadio defaultValue={ScrutinyDetails.ListType} required={true} options={[{ label: "All" }, { label: "PRIMME" }, { label: "Manual Entry" }]} name={"ListType"} onChange={OnChange} keyName={"label"} keyValue={"label"} />
                  </Col>
                  <Col lg={8} md={4} xs={12}>
                    {isSlotBookingEnabled ?
                      <div className='slotnoteText'>
                        <h6>Note: <span>Each registration process time is 45 minutes long. For slot booking applicatons.</span></h6>
                        <h6><span>Application ID(A) - Anywhere documents</span></h6>
                      </div> : null}
                  </Col>
                </Row>
                <Row className="px-2 DocumentDetails">
                  <Col lg={3} md={4} xs={12}>
                    {ScrutinyDetails.ListType !== "All" ? <TableDropDown required={false} onChange={OnChange} options={ScrutinyDetails.userTypeList} name={"userType"} value={ScrutinyDetails.userType} keyName={"label"} label={""} errorMessage={""} keyValue={"label"} /> : null}
                  </Col>
                </Row>
                <Tab.Container defaultActiveKey="pending">
                  <div className="pageTabsMain">
                    <div className="pageTableTabs">
                      <Row className="tableMarginTop">
                        <Col lg={4}>
                          <Nav variant="pills">
                            <Nav.Item className="pageTableTabs p-0 mt-2">
                              <Nav.Link eventKey="pending"><button className="button my-1" onClick={() => { CallPdeScrutiny("NS", "2022", LoginDetails.SR_CODE, "Filtered"); ColumnStatusDefine("N") }} >Pending {Status == "N" ? "(" + PdeScrutinyListData.length + ")" : ""}</button></Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="pageTableTabs p-0 mt-2">
                              <Nav.Link eventKey="accept"><button className="button my-1" onClick={() => { CallPdeScrutiny("AS", "2022", LoginDetails.SR_CODE, "Filtered"); ColumnStatusDefine("A") }}>Accept {Status == "A" ? "(" + PdeScrutinyListData.length + ")" : ""}</button></Nav.Link>
                            </Nav.Item>
                            {/* <Nav.Item className="pageTableTabs p-0 mt-2">
                              <Nav.Link eventKey="ammend"><button className="button my-1" onClick={() => { CallPdeScrutiny("PS", "2022", LoginDetails.SR_CODE, "Filtered"); ColumnStatusDefine("P"); }}>Amend {Status == "P" ? "(" + PdeScrutinyListData.length + ")" : ""}</button></Nav.Link>
                            </Nav.Item> */}
                            <Nav.Item>
                              <Nav.Link eventKey="refuse"></Nav.Link>
                            </Nav.Item>
                          </Nav>
                        </Col>
                        <Col lg={4} md={6} sm={12}></Col>
                        <Col lg={4} md={6} sm={12} className="d-flex">
                          <div className={styles.searchdropdown}>
                            <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                          </div>
                          <div className={styles.searchBar}>
                            <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                          </div>
                        </Col>
                      </Row>
                      <PendingTable columns={columns} data={filteredData} />
                    </div>
                  </div>
                </Tab.Container>
              </div>
              {/* <div className="modal fade modal-lg modal-heightt" id="viewdetails" aria-labelledby="viewdetails" aria-hidden="true">
              <div className="modal-dialog pdeModal">
                <div className="modal-content">
                  <div className="d-flex align-items-end flex-column pt-4">
                    <button type="button" className="btn-close px-5" data-bs-dismiss="modal" aria-label="Close">
                      <Image width={20} height={20} src="/card/images/popup-close.svg" alt="PopupClose" />
                    </button>
                  </div>
                  <div className="modal-body modalCheckSlip">
                    <Tabs defaultActiveKey="Check Slip Report" id="justify-tab-example" className="mb-3" justify>
                      <Tab eventKey="Check Slip Report" title="Check Slip Report" className="text-center scrollable">
                        <Image width={500} height={800} src="/card/images/checkslip.svg" alt="checkslip" />
                      </Tab>
                      <Tab eventKey="Slot Booking Slip" title="Slot Booking Slip" className="text-center scrollable">
                        <Image width={800} height={1000} src="/card/images/form60.svg" alt="slotbooking" />
                      </Tab>
                      <Tab eventKey="Acknowledgement Slip" title="Acknowledgement Slip" className="text-center scrollable">
                        <Image width={800} height={500} src="/card/images/acknowledgement.svg" alt="AcknowledgementSlip" />
                      </Tab>
                      <Tab eventKey="Form 60/61" title="Form 60/61" className="text-center scrollable">
                        <Image width={800} height={500} src="/card/images/form60.svg" alt="Form60/61" />
                      </Tab>
                    </Tabs>
                  </div>
                </div>view
              </div>
            </div> */}
              {/* //checkslip modal */}{/* refuse icon popups modal */}{/* Nature of document modal */}
              {/* <div className="modal fade modal-lg modal-heightt" id="view" aria-labelledby="view" aria-hidden="true">
              <div className="modal-dialog pdeModal">
                <div className="modal-content">
                  <div className="modal-header">
                    <h1 className="modal-title" id="exampleModalLabel">Check Slip Report</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                      <Image width={20} height={20} src="/card/images/popup-close.svg" alt="close" />
                    </button>
                  </div>
                  <div className="modal-body modalCheckSlip text-center">
                    <div className="scrollable">
                      <Image width={500} height={800} src="/card/images/checkslip.svg" alt="checkslip" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal fade modal-lg modal-heightt" id="natureDocumnet" aria-labelledby="natureDocument" aria-hidden="true">
              <div className="modal-dialog pdeModal">
                <div className="modal-content">
                  <div className="modal-header">
                    <h1 className="modal-title" id="exampleModalLabel">Document Generation - Sale Deed</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                      <Image width={20} height={20} src="/card/images/popup-close.svg" alt="close" />
                    </button>
                  </div>
                  <div className="modal-body modalCheckSlip text-center">
                    <div className="scrollable">
                      <Image width={800} height={500} src="/card/images/saledeed.svg" alt="Nature Document" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal fade modal-md" id="refusedetails" aria-labelledby="refusedetails" aria-hidden="true">
              <div className="modal-dialog pdeModal">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel">Application List Refuse</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                      <Image alt="Image" width={20} height={20} src="/card/images/popup-close.svg" />
                    </button>
                  </div>
                  <div className="modal-body">
                    <Row>
                      <select className="form-select form-select form-data mb-3">
                        <option selected>Select Reason</option>
                        <option value="1">Fake Documents</option>
                        <option value="2">Third party Person</option>
                        <option value="3">Property tax receipts</option>
                        <option value="4">Others</option>
                      </select>
                    </Row>
                    <Row>
                      <textarea className="form-control form-select inputcomment" rows={5} id="comment" placeholder="comments" />
                    </Row>
                    <Row>
                      <Col>
                        <div className="d-flex justify-content-center mt-3">
                          <button data-bs-toggle="modal" data-bs-target="#checkdetails" type="button" className="bluebuttonclass">Submit</button>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal fade modal-md" id="checkdetails" aria-labelledby="checkdetails" aria-hidden="true">
              <div className="modal-dialog pdeModal">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel">Application No: 456787654</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                      <Image alt="Image" width={20} height={20} src="/card/images/popup-close.svg" />
                    </button>
                  </div>
                  <div className="modal-body">
                    <Row>
                      <div className="text-center">
                        <div><Image alt="Image" width={80} height={80} src="/card/images/accept1.svg" /></div>
                        <h5>Acknowledgement No: <strong>345</strong></h5>
                      </div>
                      <div className="text-center">
                        <h5>Check Slip No: <strong>212</strong></h5>
                      </div>
                      <div className="text-center">
                        <h5>has been generated successfully.</h5>
                      </div>
                    </Row>
                    <div className="table-responsive">
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
              {/* <div style={{ height: '102px' }}></div> */}
            </div>
          </div>
          {/* Slotbooking */}
        </div>

        {mBox && <Container>
          <div className={PopStyles.reportPopup}>
            <div className={PopStyles.container}>
              <div className={`${PopStyles.Messagebox} ${PopStyles.MessageboxCon}`}>
                <div className={PopStyles.header}>

                  <div className={PopStyles.letHeader} >
                    <p className={PopStyles.text}>Presenter</p>
                  </div>
                  <div>
                    <ImCross onClick={OnCancelAction} className={PopStyles.crossButton} />
                  </div>
                </div>

                <div>
                  {/* <ImCross onClick={OnCancelAction} className={styles.crossButton} /> */}
                </div>


                <div className={` ${PopStyles.popupBox} ${PopStyles.slotContainer} `}>
                  <Row>
                    <Col lg={12} md={12} xs={12}>
                      {/* {PopupMemory.type ? */}
                      <div className={`${PopStyles.SuccessImg} m-0`}>
                        {/* <Image alt='' width={60} height={60} className={styles.sImage} src="/PDE/images/success-icon.png" /> */}

                        <div className={PopStyles.docText}>

                        </div>
                        {!otpVerify ? <div >
                          <div className={PopStyles.docText}>
                            Please Verify the Slot
                          </div>
                          <Row className={PopStyles.dropdownCon}>
                            <Col lg={12} md={12} xs={12}>
                              <TableText label={"Select"} required={true} LeftSpace={false} />
                              {/* <TableDropdownSRO required={true} options={DistrictList} name={"sroDistrict"} value={SlotBookingDetails.sroDistrict} onChange={onChange} /> */}
                              <TableDropdown required={true} options={DropdownList.list} name={"otpType"} value={otpList.otpType} onChange={otpOnchange} />
                            </Col>
                          </Row>
                          {otpList.otpType && <><Row>
                            <Col lg={12} md={12} xs={12}>
                              <div className={PopStyles.presenterDetails}>
                                <TableText label={"Presenter Name"} required={false} LeftSpace={false} /><span>: {PresenrData.name}</span>
                              </div>
                              {/* <TableDropdownSRO required={true} options={DistrictList} name={"sroDistrict"} value={SlotBookingDetails.sroDistrict} onChange={onChange} /> */}
                              {/* <TableInputText disabled={GetstartedDetails.sroDistrict != "" ? true : false} type='email' placeholder='' required={true} name={'sroDistrict'} value={SlotBookingDetails.sroDistrict} onChange={onChange} /> */}
                            </Col>
                          </Row>
                            <Row className={PopStyles.dropdownCon}>
                              <Col lg={12} md={12} xs={12}>
                                <TableText label={otpList.otpType == "Mobile" ? 'Mobile Number' : "Aadhar Number"} required={true} LeftSpace={false} />
                                {/* <TableDropdownSRO required={true} options={DistrictList} name={"sroDistrict"} value={SlotBookingDetails.sroDistrict} onChange={onChange} /> */}
                                <TableInputText disabled={true} type='email' required={true} name={'Numer'} value={otpList.otpType == "Mobile" ? "XXX XXX " + String(PresenrData.phone).substring(6, 10) : "XXXX XXXX " + String(PresenrData.aadhaar).substring(8, 12)} onChange={onslotChange} label={""} errorMessage={""} />
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={12} md={12} xs={12} className='text-center'>
                                <button className={`${PopStyles.yesBtn} ${PopStyles.subBtn}`} onClick={() => SendOTP()}>Send OTP</button>
                              </Col>
                            </Row>
                          </>}
                          {/* <button className={styles.yesBtn} onClick={()=>onClickDocs('Y')}>YES</button>
                                                        <button className={styles.noBtn} onClick={()=>onClickDocs('N')}>NO</button> */}
                        </div>
                          : <>
                            <div className={PopStyles.docText}>
                              Verify the Slot
                            </div>
                            <Row>
                              <Col lg={12} md={12} xs={12}>
                                <TableText label={"OTP"} required={true} LeftSpace={false} />
                                {/* <TableDropdownSRO required={true} options={DistrictList} name={"sroDistrict"} value={SlotBookingDetails.sroDistrict} onChange={onChange} /> */}
                                <TableInputText disabled={false} type='number' maxLength={6} required={true} name={'otp'} value={otpList.otp} onChange={otpOnchange} label={""} errorMessage={""} />
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={12} md={12} xs={12} className='text-center'>
                                <button className={`${PopStyles.yesBtn} ${PopStyles.subBtn}`} disabled={!(String(otpList.otp).length == 6)} onClick={() => verifyOTP()}>Verify</button>
                              </Col>
                            </Row>
                          </>
                        }
                      </div>
                      {/* // <MdOutlineDoneOutline style={{ width: '50px', height: '50px', marginTop: '2rem', color: 'green', marginBottom: '1rem' }} /> */}
                      {/* // <ImCross className={styles.crossIcon} />
                                            } */}
                      <p className={PopStyles.message}></p>
                    </Col>
                  </Row>

                </div>
              </div>
            </div>
          </div>


        </Container>}


        <Modal show={showsection89} onHide={handlecloseSection89} className="modal-path-assigning">
          <Modal.Header closeButton>
            <Modal.Title className="text-center">Confirmation Message</Modal.Title>
          </Modal.Header>
          <Modal.Body className="justify-content-center text-center">
            <TableInputRadio defaultValue={selectedOption89} required={true} options={[{ label: "Filing under Section 89", value: "yes" }, { label: "Registration", value: "no" }]} name={"stampOptions"} onChange={handleRadioChange} keyName={"label"} keyValue={"value"} />
            {selectedOption89 === 'yes' && (
              <><TableInputText type='text' label={"WP No."} splChar={false} allowNeg={false} maxLength={10} name="wpNumber" errorMessage={''} autoComplete={false} onChange={handleWPnumber} onBlurCapture={validateWPnumber} />
                <button style={{ marginLeft: '5px', marginTop: '5px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="Verifybtn" onClick={submitSection89}>
                  submit
                </button></>

            )}
            {selectedOption89 === 'no' && (
              <button style={{ marginLeft: '5px' }} data-bs-toggle="modal" data-bs-target="#viewdetails" className="Verifybtn" onClick={handleSection89ButtonClick}>
                Proceses
              </button>
            )

            }



          </Modal.Body>
          <Modal.Footer className="justify-content-center ">

          </Modal.Footer>
        </Modal>
        <Modal show={showSectionConfirm} onHide={handlecloseconfirmSection89} className="modal-path-assigning">
          <Modal.Header closeButton>
            <Modal.Title className="text-center">Confirmation Message</Modal.Title>
          </Modal.Header>
          <Modal.Body className="justify-content-center text-center">Are you sure that entered WP No.{wpNumber} Is Valid or not?</Modal.Body>
          <Modal.Footer className="justify-content-center ">
            <Button onClick={handleSection89ButtonClick} type={"submit"}>YES</Button>
            <Button onClick={handlecloseconfirmSection89} type={"submit"}>No</Button>
          </Modal.Footer>
        </Modal>






        {/* <pre>{Status}</pre> */}
        {/* <pre style={{textAlign:"center"}}>{JSON.stringify(PdeScrutinyListData, null, 2)}</pre>  */}
        {/* <pre style={{textAlign:"center"}}>{JSON.stringify(filteredData,null,2)}</pre>  */}
      </div>
    </div>
  );


};

export default PdeScrutinyList;