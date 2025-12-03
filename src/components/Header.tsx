import { useRouter } from "next/router";
import Image from "next/image";
import styles from "../styles/components/header.module.scss";
import { Navbar, Container, Nav, Dropdown, Row, Col } from "react-bootstrap";
// import Link from "next/link";
import Notification from "./Notification";
import { useEffect, useState } from "react";
import { useAppSelector } from "../redux/hooks";
import { UseGetAnywhereAuthorization, UseGetSROEmployeeId, UseGetSroBasedSlotBookingModuleStatus, getCurrentTime } from '../axios'
import { ClearConfirmAlert, ImageComponent, ShowConfirmAlert, ShowInputPopup, CallingAxios, Sort, ClearInputPopup, DateFormator, CheckStorageData, HandOvertoManual, RedirectAction, convertUTCtoIST, calculateTimeElapsed, ShowAlert, RedirectToECSearch } from "../GenericFunctions";
// import { Officers } from "../officer";
// import * as CryptoJS from "crypto-js";
import LoginHeader from "./LoginHeader";
import { ImHome } from "react-icons/im";
import { useDispatch } from "react-redux";
import { NotificationAction } from "../redux/commonSlice";
import { Console } from "console";

const Header = () => {

  const router = useRouter();
  const dispatch = useDispatch();
  let headerimage: string = '';
  let headerclassname = {};
  let loginheaderclass = {};
  let pagesNav = '';
  let InitialLoginDetails = useAppSelector(state => state.common.loginDetails);
  const showDetails = useAppSelector(state => state.docUsers.showElements);
  const NotificationMemory: any = useAppSelector((state) => state.common.NotificationMemory);
  let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory)
  const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);
  const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
  const [EmployeeList, setEmployeeList] = useState([]);
  const anywhereblockList: any = ["/", "/card", "/AnywhereAuthorization", "/Employee", "/AssignSRO", "/Manual/PPNotify", "/otherMenu/CheckSlip", "/otherMenu/DeclareCopy", "/otherMenu/DocStatus", "/GetAdangalDetails", "/CDMADetails", "/otherMenu/MutationCertificate", "/CertifiedCopi", "/ChallanDetails", "/UpdatePassword", "/dashboard"]
  const anywhereBlockedList: any = ["/pdeScrutinyList", "/ekycLandingPage", "/ekyc/[applicationId]", "/cashReceiptLanding", "/subDiv", "/assigningVerification", "/assigning", "/endorsementLanding", "/admissionofExecution", "/imagingExecutant", "/CORList", "/scanLanding", "/SignList", "/PAISignList", "/Mutation", "/documentHandoverLanding"]
  let interval = parseInt(process.env.notificationInterval);

  const [show, setShow] = useState(false);
  const [showSubMenu, setShowSubMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);
  const [Slotstatus, setSlotstatus] = useState(0)

  const handleMouseEnter = (dropdown, isSub = false) => {
    if (isSub) {
      setOpenSubDropdown(dropdown);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  const handleMouseLeave = (isSub = false) => {
    if (isSub) {
      setOpenSubDropdown(null);
    } else {
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "EmployeeList"])
    let login = Memory[0]
    if (login) {
      if (Memory[1]) { setEmployeeList(Memory[1]); }
      setLoginDetails(login);
      getSlotBookingVer(Memory[0].SR_CODE);
      if (anywhereBlockedList.includes(router.pathname) && (login.role == "SRO" || login.role == "STAFF") && login.Status != 'ITINER') {
        CallAnywhereAuthorization(login);
      }
    }
  }, [InitialLoginDetails, router.pathname])

  const getSlotBookingVer = async (SR_CODE) => {
    try {
      const response = await CallingAxios(UseGetSroBasedSlotBookingModuleStatus(SR_CODE));
      setSlotstatus(response.data);
    } catch (error) {
      console.error("Error fetching options:", error);
    }
  }

  // this code enables the code of notification
  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    const intervalId = setInterval(() => {
      if (Memory[0] && (Memory[0].role == "SRO" || Memory[0].role == "STAFF") && Memory[0].Status != "ITINER") {
        CallAnywhereNotification(Memory[0])
      }
    }, interval); // 60000 milliseconds = 1 minute

    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [router.pathname]);

  const CallAnywhereNotification = async (login) => {
    console.log("anywhere check .....")
    if (router.pathname != "/AnywhereAuthorization" && router.pathname != "/Login/loginPage") {
      let oldDataLength = await Number(localStorage.getItem("anyWhereLength"))
      let result = await UseGetAnywhereAuthorization(login.SR_CODE);
      if (result.status) {
        let newDataLength = result.data.length ? result.data.length : 0
        let difference = newDataLength - oldDataLength
        // console.log(newDataLength)
        // console.log(oldDataLength)
        // console.log(difference)
        if (difference > 0) {
          let newList = [];
          if (oldDataLength == 0) {
            difference = 2
          }
          for (let i = 0; i < difference; i++) {
            let application: any = { ...result.data[result.data.length - 1 - i] }
            application.message = "Application :" + application?.ID + " has been added in the Anywhere List."
            if (application?.ID != undefined) {
              newList.push(application);
            }
          }
          dispatch(NotificationAction({ ...NotificationMemory, enable: true, auto: true, List: newList }))
        }
        // console.log("pushing = " + newDataLength)
        await localStorage.setItem("anyWhereLength", String(newDataLength))
      }
    }
    else {
      if (NotificationMemory.auto == true) {
        dispatch(NotificationAction({ ...NotificationMemory, enable: false, auto: true, List: [] }))
      }
    }
  }

  useEffect(() => {
    if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "Assign") {
      let result = InputPopupMemory.result;
      ClearInputPopup();
      let empDetails: any = EmployeeList.find(x => x.EMPL_ID == result.EMPL_ID)
      empDetails = { ...empDetails, date: DateFormator(result.date, "dd-mm-yyyy") }
      // window.alert(JSON.stringify(empDetails, null, 2))
    }
  }, [InputPopupMemory])

  useEffect(() => {
    if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "logout") {
      localStorage.clear();
      ClearConfirmAlert();
      router.push("/");
    }
  }, [ConfirmPopup])


  const CallAnywhereAuthorization = async (login) => {
    if (router.pathname != "/AnywhereAuthorization" && router.pathname != "/pdeScrutinyList") {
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
            ShowAlert(false, "Anywhere documents are getting delayed more than 1 hour. Please check on priorty !", redirect, 5000)
            localStorage.setItem("Vtab", "Anywhere Authorization");
          }
        })
      }
      else {
        ShowAlert(false, result.message, "");
      }
    }
  }

  if (router.pathname === '/dashboard') {
    headerimage = '/card/images/Landingandpde.png';
    headerclassname = 'mainheader-space';
  }
  else if (router.pathname === '/' || router.pathname === '/Login/loginPage' || router.pathname === '/Login/loginOtp' || router.pathname === '/Login/welcomePage') {
    headerimage = 'loginimg';
    <LoginHeader />
    // headerclassname = 'loginheaderspace';
    loginheaderclass = 'headernone';
  }
  else {
    headerimage = '/card/images/Landingandpde.png';
    headerclassname = 'header-space';
  }
  if (router.pathname === '/Login/loginPage' || router.pathname === '/Login/loginOtp' || router.pathname === '/Login/welcomePage') {
    pagesNav = 'loginPage'
  }

  const OnclickAssign = async () => {
    let empList = await CallGetSROEmployeeId(LoginDetails.SR_CODE);
    if (empList) {
      let inputs = [
        { name: "EMPL_ID", type: "select", label: "Employee List", options: empList, keyName: "EMPL_NAME", keyValue: "EMPL_ID", required: true },
        { name: "fromDate", type: "date", label: "From Date", required: true },
        { name: "toDate", type: "date", label: "To Date", required: true },
        // { name: "upload", type: "button", label: "Upload" },
      ];
      ShowInputPopup("Assign", inputs, "Assign", "");
    }
  }
  const LogOutAction = () => {
    ShowConfirmAlert("Are You Sure You Wish To Logout?", ["YES", "NO"], "logout", "");
  }
  // const HandOvertoManual = (type) => {
  //   let officer = Officers.find(x => x.sroNumber == LoginDetails.SR_CODE)
  //   let NewDetails = {
  //     EMPL_ID: LoginDetails.EMPL_ID,
  //     EMPL_NAME: LoginDetails.EMPL_NAME,
  //     loginEmail: officer.loginEmail,
  //     loginPassword: officer.loginPassword,
  //     photo: LoginDetails.photo,
  //     SR_NAME: LoginDetails.SR_NAME,
  //     RETURN_PATH: router.pathname,
  //     VILLAGE_CODE: LoginDetails.VILLAGE_CODE,
  //     VILLAGE_NAME: LoginDetails.VILLAGE_NAME,
  //     role: LoginDetails.role,
  //     ENTRY_TYPE: type
  //   }
  //   let cryptoKey = "IGRS@123#"
  //   let hash = encryptTheValue(NewDetails, cryptoKey)
  //   window.location.href = `${process.env.MANUAL_FRONTEND_URL}/LoginSroPage?data=${hash}`;
  // };

  // function encryptTheValue(word, key = 'yourkey') {
  //   const encJson = CryptoJS.AES.encrypt(JSON.stringify(word), key).toString();
  //   const encData = CryptoJS.enc.Base64.stringify(
  //     CryptoJS.enc.Utf8.parse(encJson)
  //   );
  //   return encData;
  // }
  const CallGetSROEmployeeId = async (sroCode: string) => {
    let result = await CallingAxios(UseGetSROEmployeeId(sroCode));
    if (result.status) {
      let empList: any = []
      result.data.filter(f => !f.EMP_STATUS || f.EMP_STATUS === 'C').map((e) => {
        const Obj = {
          EMPL_ID: e.EMPL_ID,
          EMPL_NAME: e.EMPL_NAME,
          role: e.role
        }
        empList = [...empList, Obj];
      })
      setEmployeeList(Sort(empList, "EMPL_NAME"));
      return Sort(empList, "EMPL_NAME")
    }
    else {
      return false
    }
  }

  // const RedirectAction = ()=>{
  //   let location = "/";
  //   let tab = ""
  //   if(LoginDetails.access.SCRUTINY){location="/pdeScrutinyList"; tab="SCRUTINY"}
  //   else if(LoginDetails.access.EKYC){location="/ekycLandingPage" , tab="EKYC"}
  //   else if(LoginDetails.access.CASH_RECEIPT){location="/cashReceiptLanding" , tab="CASH RECEIPT"}
  //   else if(LoginDetails.access.ASSIGNING){location="/assigningVerification" , tab="ASSIGNING"}
  //   else if(LoginDetails.access.ENDORSEMENT_BUNDLING){location="/endorsementLanding" , tab="ENDORSEMENT & BUNDLING"}
  //   else if(LoginDetails.access.ESIGN){location="/admissionofExecution" , tab="ESIGN"}
  //   else if(LoginDetails.access.DIGITAL_SIGN){location="/scanningUpload" , tab="DIGITAL SIGN"}
  //   else if(LoginDetails.access.DOC_HANDOVER){location="/documentHandoverLanding" , tab="DOCUMENT HANDOVER"}
  //   localStorage.setItem("tab",tab);
  //   router.push(location);
  // }
  return (
    <>
      <div className={`mainHeader ${headerclassname}${pagesNav}`} style={{ display: showDetails ? 'block' : 'none' }}>
        {headerimage == 'loginimg' ? null : <div className={`fixed-top ${headerclassname}`}><img src={headerimage} width="100%" alt="header"></img><header className={styles.header_body}>
          <Navbar className={`navigation bg-primary ${loginheaderclass}`} bg="light" expand="lg">
            <Container className="headerNavContainer">
              <Col lg={6} md={6} sm={4} xs={12}>
                <div className="header-main-nav d-flex justify-content-space">
                  <Navbar.Toggle aria-controls="basic-navbar-nav" />
                  <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="headerNavList navbar-nav me-auto">
                      {router.pathname != "/dashboard" ? <Nav.Link
                        className={router.pathname == "/" ? "active homeMenu" : "homeMenu px-1"}
                        onClick={() => { router.push("/dashboard") }}
                      >
                        <ImHome style={{ width: '22px', height: '14px' }} />
                        {/* <Image width={25} height={23} src="/images/Home.svg" alt="homeicon" /> */}
                      </Nav.Link> : null}

                      {(LoginDetails?.access?.MANUAL_ENTRY || LoginDetails?.access?.POST_MANUAL_ENTRY || LoginDetails?.access?.ASSIGNING || LoginDetails?.access?.ANY_AUTH || LoginDetails?.access?.SCRUTINY || LoginDetails?.access?.PENDING_DOCUMENT || LoginDetails?.access?.REFUSE_DOCUMENT || LoginDetails?.access?.SCRUTINY || LoginDetails?.access?.EKYC || LoginDetails?.access?.CASH_RECEIP || LoginDetails?.access?.DIGITAL_SIGN || LoginDetails?.access?.PAI_DIGITAL_SIGN || LoginDetails?.access?.E_SIGN || LoginDetails?.access?.ENDORSEMENT_BUNDLING || LoginDetails?.access?.DOC_HANDOVER) ? <li className="nav-item dropdown">
                        <div className="dropdown-hover1">

                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            Registration
                          </div>
                          <div className="dropdown-menu1" style={{ fontSize: "13px" }}>
                            {/* {LoginDetails?.access?.MANUAL_ENTRY ? <Dropdown.Item onClick={() => { HandOvertoManual("M", LoginDetails, router.pathname, "") }}>Manual Entry</Dropdown.Item> : null} */}
                            {/* {LoginDetails?.access?.POST_MANUAL_ENTRY ? <Dropdown.Item onClick={() => { HandOvertoManual("P", LoginDetails, router.pathname, "") }}>Post Manual Entry</Dropdown.Item> : null} */}
                            {(LoginDetails?.access?.ANY_AUTH && LoginDetails?.Status != 'ITINER') ? <Dropdown.Item href="/card/AnywhereAuthorization">Anywhere Authorization</Dropdown.Item> : null}
                            {LoginDetails?.access?.SCRUTINY || LoginDetails?.access?.EKYC || LoginDetails?.access?.SCRUTINY || LoginDetails?.access?.CASH_RECEIP || LoginDetails?.access?.DIGITAL_SIGN || LoginDetails?.access?.PAI_DIGITAL_SIGN || LoginDetails?.access?.E_SIGN || LoginDetails?.access?.ENDORSEMENT_BUNDLING || LoginDetails?.access?.DOC_HANDOVER ? <Dropdown.Item onClick={() => RedirectAction(LoginDetails, router)} >Document Registration</Dropdown.Item> : null}
                            {(LoginDetails?.access?.PENDING_DOCUMENT && LoginDetails?.Status != 'ITINER') ? <Dropdown.Item href="/card/PendingDocuments">Pending Documents</Dropdown.Item> : null}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseDocumentLanding">Refuse Documents</Dropdown.Item> : null} */}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseCertificateLandingpage">Refuse Certificate</Dropdown.Item> : null} */}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseadmissionofExecution">Refuse eSign</Dropdown.Item> : null} */}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseScanLanding">Refusal Scan</Dropdown.Item> : null} */}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseDocuments">Refusal-Representation</Dropdown.Item> : null} */}
                            {(LoginDetails.role == "VSWS" && LoginDetails?.Status != 'ITINER') ? <Dropdown.Item href="/card/AssignRegularDocNo">Request Regular No</Dropdown.Item> : null}
                            {/* {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseScanLanding">Refusal Scan</Dropdown.Item> : null} */}
                            {/* {LoginDetails.role == "SRO" ? <Dropdown.Item href="/card/AssignRegularDocNo  AssignRegularDocNo">Allot Regular No.</Dropdown.Item> : null} */}
                            {(LoginDetails.role == "SRO" && LoginDetails?.Status != 'ITINER') ? <Dropdown.Item href="/card/AssignRegularDocNo">Allot Regular No.</Dropdown.Item> : null}
                            {((LoginDetails.role == "SRO" || LoginDetails.role == "STAFF") && LoginDetails?.Status != 'ITINER') ? <Dropdown.Item href="/card/MiscellaneousCashReceipt">Miscellaneous Cash Receipt</Dropdown.Item> : null}
                          </div>
                        </div>
                      </li> : null}

                      {/* {(LoginDetails?.access?.SCAN) ?
                        <li className="nav-item dropdown">
                          <a className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" >Scan</a>
                        </li> : null}
                      {(LoginDetails?.access?.DIGITAL_SIGN) ?
                        <li className="nav-item dropdown">
                          <a className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" >Digital Sign</a>
                        </li> : null} */}

                      {/* {(LoginDetails.role == "STAFF" || LoginDetails.role == "SRO" || LoginDetails.role == "VSWS") ? <li className="nav-item dropdown">
                        <Dropdown>
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                            Document Entry
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            {true?<Dropdown.Item onClick={() => { HandOvertoManual("M") }}>Manual Entry</Dropdown.Item>:null}
                            {true?<Dropdown.Item onClick={() => { HandOvertoManual("P") }}>Post Manual Entry</Dropdown.Item>:null}
                          </Dropdown.Menu>
                        </Dropdown>
                      </li> : null} */}
                      {/* stamps SRO */}
                      {/* {
                        LoginDetails.role == "SRO" ?
                          <Dropdown>
                            {LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG" ? null :
                              <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                                Stamps
                              </Dropdown.Toggle>
                            }
                            <Dropdown.Menu className="subMenu">
                            <Dropdown className="dropdown-submenu gsoMenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Indent Form
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SROIndentform">Indent Form</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                              <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Sales
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="subMenu">
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown className="dropdown-submenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Vender
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/SerialVenderDistribution">Distribution</Dropdown.Item>
                                              <Dropdown.Item href="/card/SROstamps/SerialVenderDistributionDeletion">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown className="dropdown-submenu gsoMenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/SerialCitizenDistribution">Distribution</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      without Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu"> */}
                      {/* <Dropdown className="dropdown-submenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Vender
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Blocked Stamp List
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/BlockedStamplist">Blocked list</Dropdown.Item>

                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown> */}
                      {/* <Dropdown className="dropdown-submenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/WithoutserialCitizenDistribution"> Distribution</Dropdown.Item>

                                            </Dropdown.Menu>
                                          </Dropdown>

                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown>
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      Reports
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          With Serial
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SROserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/SRtranstionreport">Transtation Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/WithSerialnoCitizendisrtribition">Citizen Transtation Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Without Serial
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SROwithoutserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/WithoutSeialnoCitizendistri">Citizen Transaction Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>

                                    </Dropdown.Menu>
                                  </Dropdown>

                                </Dropdown.Menu>



                              </Dropdown> */}
                      {/* <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Reports(New)
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Stock</Dropdown.Item>


                                  </Dropdown>
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      Serial No
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown className="dropdown-submenu">

                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Transasction</Dropdown.Item>
                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Emp Stock</Dropdown.Item>
                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Search</Dropdown.Item>
                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Citizen Sales</Dropdown.Item>





                                      </Dropdown>
                                      <Dropdown className="dropdown-submenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/StampwithoutserialdistributionEntry"> Distribution</Dropdown.Item>

                                            </Dropdown.Menu>
                                          </Dropdown>

                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      No Serial No
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown className="dropdown-submenu">

                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Transasction</Dropdown.Item>
                                        <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Emp Stock</Dropdown.Item>
                                      </Dropdown>
                                      <Dropdown className="dropdown-submenu">
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/StampwithoutserialdistributionEntry"> Distribution</Dropdown.Item>

                                            </Dropdown.Menu>
                                          </Dropdown>

                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Day wise abstract report</Dropdown.Item>

                                </Dropdown.Menu>
                              </Dropdown> */}
                      {/* <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Reports(Old)
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Stock</Dropdown.Item>
                                    <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Sales Registres</Dropdown.Item>
                                    <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Sale Abstract</Dropdown.Item>


                                  </Dropdown>



                                </Dropdown.Menu>

                              </Dropdown> */}



                      {/* </Dropdown.Menu>
                          </Dropdown> : null
                      } */}

                      <div>

                        {(LoginDetails.role === "SRO" || LoginDetails.role === "STAFF" && LoginDetails?.Status != 'ITINER') && (
                          <Dropdown
                            onMouseEnter={() => handleMouseEnter('stamps')}
                            onMouseLeave={() => handleMouseLeave()}
                            show={openDropdown === 'stamps'}
                          >
                            {(LoginDetails.role !== "DR(MV-A)" && LoginDetails.role !== "DIG") && (
                              <Dropdown.Toggle
                                variant="secondary"
                                id="mis-dropdown-toggle"
                                style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }}
                                className="nav-link dropdown-toggle"
                              >
                                Stamps
                              </Dropdown.Toggle>
                            )}
                            <Dropdown.Menu className="subMenu mt-0">
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('indentform', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'indentform'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Indent Form
                                </Dropdown.Toggle>


                                <Dropdown.Menu className="subMenu">
                                  <Dropdown.Item href="/card/SROstamps/SROIndentform">Indent Form</Dropdown.Item>
                                </Dropdown.Menu>
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                              </Dropdown>
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('sales', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'sales'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Sales
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown
                                    className="dropdown-submenu"
                                    onMouseEnter={() => handleMouseEnter('serialNumberStamps', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'serialNumberStamps'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('vendor', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'vendor'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Vendor
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/vendorAadharSeeding">Aadhaar Feed</Dropdown.Item>
                                              <Dropdown.Item href="/card/SROstamps/SerialVenderDistribution">Distribution</Dropdown.Item>
                                              <Dropdown.Item href="/card/SROstamps/SerialVenderDistributionDeletion">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter('citizen', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'citizen'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SerialCitizenDistribution">Distribution</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown
                                    className="dropdown-submenu gsoMenu"
                                    onMouseEnter={() => handleMouseEnter('withoutSerialNumberStamps', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'withoutSerialNumberStamps'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Without Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('citizen', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'citizen'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Citizen
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/WithoutserialCitizenDistribution"> Distribution</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('vendor', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'vendor'}
                                      >

                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Vendor
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown>
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/SROstamps/WithoutserialVendordiDIstribution"> Distribution</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown
                                    className="dropdown-submenu gsoMenu"
                                    onMouseEnter={() => handleMouseEnter('reports', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'reports'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Reports
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('withserial', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'withserial'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          With Serial
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SROserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/SRtranstionreport">Transaction Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/WithSerialnoCitizendisrtribition">Citizen Transaction Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/SrAbstractReports">Abstract Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter('withoutserial', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'withoutserial'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Without Serial
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/SROstamps/SROwithoutserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/SROstamps/WithoutSeialnoCitizendistri">Citizen Transaction Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </Dropdown.Menu>
                              </Dropdown>
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('verifyindentform', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'verifyindentform'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Verify Vendor Indent
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown.Item href="/card/SROstamps/VerifyvendorIndentform">Verify Vendor Indent Form</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </Dropdown.Menu>
                          </Dropdown>
                        )}
                      </div>
                      {(LoginDetails?.access?.DUTY_FEE && LoginDetails?.Status != 'ITINER') ? <li className="nav-item dropdown">
                        <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => { HandOvertoManual("C", LoginDetails, router.pathname, "") }}
                        >Duty Fee</div>
                      </li> : null}

                      {/* {LoginDetails?.access?.EMPLOYEE ?
                        <li className="nav-item dropdown">
                          <div style={{ cursor: 'pointer' }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                            onClick={() => router.push("/Employee")}
                          >Employee</div>
                        </li> : null} */}
                      {(LoginDetails?.access?.EMPLOYEE && LoginDetails?.Status != 'ITINER') ?
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            {LoginDetails.role === "DR(MV-A)" ? "HOME" : "Employee"}
                          </div>
                          <div className="dropdown-menu1">
                            <a href="/card/Employee">User Management</a>
                            {(LoginDetails.role === "SRO" || LoginDetails.role === "DR") && (
                              <a href="/card/AssignSRO">Assign SRO</a>
                            )}
                          </div>
                        </div> : null
                      }
                      {(LoginDetails?.access?.NOTIFY && LoginDetails?.Status != 'ITINER') ?
                        <div className="dropdown-hover">
                          <li className="nav-item dropdown" style={{ fontSize: "13px" }}>
                            {LoginDetails.role === "DR(MV-A)" ?
                              <div style={{ cursor: 'pointer' }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                                onClick={() => router.push("/Manual/PPNotify")}
                              >AUDIT PLAN</div> :
                              <div className="dropdown-hover1">
                                {(LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG") || (
                                  <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                                    Notify
                                  </div>
                                )}
                                <div className="dropdown-menu1">
                                  <a style={{ cursor: 'pointer', fontSize: "13px" }} href="/card/Manual/PPNotify">Notify</a>
                                  <a style={{ cursor: 'pointer', fontSize: "13px" }} href="/card/Manual/PPNotifyUpdate">Notify Update</a>
                                  <a style={{ cursor: 'pointer', fontSize: "13px" }} href="/card/Manual/PPExtent">Notify Extent Update</a>
                                </div>
                              </div>}
                          </li>
                        </div> : null}

                      {/* <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                                onClick={() => router.push("/Manual/PPNotify")}
                              >Notify</div> */}
                      {/* {
                        LoginDetails.role == "DR" ?
                          <Dropdown>

                            <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                              Stamps
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="subMenu">
                              <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Indent Form
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown.Item href="/card/DRstamps/DRIndentform">Indent Form</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                              <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Distribution Register
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Forms
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DrserialDistribution">Distribution</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DrserialDistributionDeletion">Delete</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Reports
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DRserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DRserialtransactionReport">Transaction Report</Dropdown.Item>

                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                      Without Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Forms
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DrwithoutserialDistribution"> Distribution</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DrwithoutserialDistributionDeletion">Delete</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown>
                                        <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                          Reports
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DRwithoutserialstockReport">Without Serial Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DRwithoutStransactionReport">Transaction Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </Dropdown.Menu>

                                <Dropdown>
                                  <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                    Vendor Access
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu className="subMenu">
                                    <Dropdown.Item href="/card/DRstamps/AddVendor">Add Vendor</Dropdown.Item>
                                    <Dropdown.Item href="/card/DRstamps/Vendormanagement">Block</Dropdown.Item>
                                    <Dropdown.Item href="/card/DRstamps/VenderUnBlock">Unblock</Dropdown.Item>

                                  </Dropdown.Menu>
                                </Dropdown>
                              </Dropdown>
                            </Dropdown.Menu>

                          </Dropdown> : null
                      } */}
                      <div>
                        {LoginDetails.role == "DR" &&
                          <Dropdown
                            onMouseEnter={() => handleMouseEnter('stamps')}
                            onMouseLeave={() => handleMouseLeave()}
                            show={openDropdown === 'stamps'}
                          >
                            <Dropdown.Toggle
                              variant="secondary"
                              id="mis-dropdown-toggle"
                              style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }}
                              className="nav-link dropdown-toggle"
                            >
                              Stamps
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="subMenu mt-0">
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('indentform', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'indentform'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Indent Form
                                </Dropdown.Toggle>


                                <Dropdown.Menu className="subMenu">
                                  <Dropdown.Item href="/card/DRstamps/DRIndentform">Indent Form</Dropdown.Item>
                                </Dropdown.Menu>
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                              </Dropdown>


                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('Distribution Register', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'Distribution Register'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Distribution Register
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown
                                    className="dropdown-submenu"
                                    onMouseEnter={() => handleMouseEnter('serialNumberStamps', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'serialNumberStamps'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('forms', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'forms'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Forms
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DrserialDistribution">Distribution</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DrserialDistributionDeletion">Delete</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter('reports', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'reports'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Reports
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DRserialAbstractReport">Abstract Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DRserialstockReport">Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DRserialtransactionReport">Transaction Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown
                                    className="dropdown-submenu gsoMenu"
                                    onMouseEnter={() => handleMouseEnter('withoutSerialNumberStamps', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'withoutSerialNumberStamps'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      without Serial Number Stamps
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('forms', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'forms'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Forms
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DrwithoutserialDistribution"> Distribution</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DrwithoutserialDistributionDeletion">Delete</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter('reports', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'reports'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Reports
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown.Item href="/card/DRstamps/DRwithoutserialstockReport">Without Serial Balance Stock Report</Dropdown.Item>
                                          <Dropdown.Item href="/card/DRstamps/DRwithoutStransactionReport">Transaction Report</Dropdown.Item>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </Dropdown.Menu>
                              </Dropdown>
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('vendoraccess', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'vendoraccess'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  Vendor Access
                                </Dropdown.Toggle>
                                {/* <Dropdown.Menu className="subMenu"> */}
                                {/* <Dropdown
            className="dropdown-submenu"
            onMouseEnter={() => handleMouseEnter('serialNumberStamps', true)}
            onMouseLeave={() => handleMouseLeave(true)}
            show={openSubDropdown === 'serialNumberStamps'}
          > */}
                                {/* <Dropdown.Menu className="subMenu"> */}
                                {/* <Dropdown
                className="dropdown-submenu gsoMenu"
                onMouseEnter={() => handleMouseEnter('reports', true)}
                onMouseLeave={() => handleMouseLeave(true)}
                show={openSubDropdown === 'reports'}
              > */}
                                {/* <Dropdown.Toggle className="subToggle">
                  <span className='subArrow'>
                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                  </span>
                  Reports
                </Dropdown.Toggle> */}
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown.Item href="/card/DRstamps/AddVendor">Add Vendor</Dropdown.Item>
                                  <Dropdown.Item href="/card/DRstamps/Vendormanagement">Block</Dropdown.Item>
                                  <Dropdown.Item href="/card/DRstamps/VenderUnBlock">Unblock</Dropdown.Item>
                                </Dropdown.Menu>
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                                {/* </Dropdown> */}
                                {/* </Dropdown.Menu> */}
                              </Dropdown>
                            </Dropdown.Menu>
                          </Dropdown>
                        }
                      </div>
                      {(LoginDetails.role == "SRO" && LoginDetails?.Status != 'ITINER') ? <li className="nav-item dropdown">
                        <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => router.push("/marketValue")}
                        >Market Value</div>
                      </li> : null}
                      {LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG" || LoginDetails.role === 'NODAL' || (LoginDetails.role === "IG" && LoginDetails.EMPL_NAME === "IGRS-ADMIN") ?
                        null :
                        LoginDetails?.Status != 'ITINER' ? <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => router.push("/NameSearch/AgreementPage")}
                        >Name Search</div> : null}
                      {(LoginDetails.role == "DR" && LoginDetails?.Status != 'ITINER') ? <li className="nav-item dropdown">
                        <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => router.push("/marketValueDR")}
                        >Market Value</div>
                      </li> : null}
                      {/* {LoginDetails.role == 'DR' && <Dropdown.Item href="/card/marketValueDR">Market Value</Dropdown.Item>} */}

                      {(LoginDetails?.access?.DENOTIFY && LoginDetails?.Status != 'ITINER') ?
                        <li className="nav-item dropdown">
                          {LoginDetails.role === "DR(MV-A)" ?
                            <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                              onClick={() => router.push("/Manual/PPDenotify")}
                            >AUDIT REMARKS & FURTHER ACTION</div> :
                            <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                              onClick={() => router.push("/Manual/PPDenotify")}
                            >Denotify</div>}
                        </li> : null}
                      {/* {LoginDetails.role !== 'IG' && LoginDetails.role != 'NODAL' && <Dropdown>
                        {LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG" ||
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">

                            Assistance

                          </Dropdown.Toggle>}

                        <Dropdown.Menu>


                          <Dropdown.Item href="/card/otherMenu/CheckSlip">Check Slip</Dropdown.Item>

                          <Dropdown.Item href="/card/otherMenu/DeclareCopy">Declare Copied</Dropdown.Item>

                          <Dropdown.Item href="/card/otherMenu/DocStatus">Document Status</Dropdown.Item>

                          <Dropdown.Item href="/card/GetAdangalDetails">View Adangal</Dropdown.Item>

                          <Dropdown.Item href="/card/CDMADetails">View CDMA</Dropdown.Item>

                          <Dropdown.Item href="/card/otherMenu/MutationCertificate">Rural Mutation Report</Dropdown.Item>

                          <Dropdown.Item href="/card/CertifiedCopi">Certified Copies</Dropdown.Item>

                          <Dropdown.Item onClick={() => { RedirectToECSearch("M", LoginDetails, router.pathname) }}>Encumbrance Statement(EC)</Dropdown.Item>

                          <Dropdown.Item href="/card/ChallanDetails">Challan Details</Dropdown.Item>

                          <Dropdown.Item href="/card/ChallanCheck">CFMS Challan Status</Dropdown.Item>

                          <Dropdown.Item href="/card/ChallanSyncService"> CFMS Sync Service </Dropdown.Item>

                          <Dropdown.Item href="/card/ChallanAMCheack">CFMS AM Challan Status</Dropdown.Item>

                          <Dropdown.Item href="/card/ChallanAMSyncService"> CFMS AM Sync Service </Dropdown.Item>

                          <Dropdown.Item href="/card/RequestForRescan">Rescan </Dropdown.Item>

                          <Dropdown.Item href="/card/misFormReport"> MIS Reports </Dropdown.Item>

                          <Dropdown.Item href="/card/postRegistrationEvent">Post Registration Events</Dropdown.Item>

                          <Dropdown.Item href="/card/moveToAssign"> Move To Assign </Dropdown.Item>
                          <Dropdown.Item href="/card/ThumbImpression"> Thumb Impression </Dropdown.Item>
                        </Dropdown.Menu>

                     </Dropdown>} */}
                      {/* </Dropdown>} */}
                      {LoginDetails.role !== 'IG' && LoginDetails.role != 'NODAL' && LoginDetails?.Status != 'ITINER' && (
                        <div className="dropdown-hover1">
                          {(LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG") || (
                            <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                              Assistance
                            </div>
                          )}
                          <div className="dropdown-menu1">
                            {(LoginDetails.role === 'DR' || LoginDetails.role === 'SRO') && (<a href="/card/reports/SlotBookingReport">Check Slots</a>)}
                            <a href="/card/otherMenu/CheckSlip">Check Slip</a>
                            <a href="/card/otherMenu/DeclareCopy">Declare Copied</a>
                            <a href="/card/otherMenu/DocStatus">Document Status</a>
                            <a href="/card/GetAdangalDetails">View Adangal</a>
                            <a href="/card/CDMADetails">View CDMA</a>
                            <a href="/card/otherMenu/MutationCertificate">Rural Mutation Report</a>
                            <a href="/card/CertifiedCopi">Certified Copies</a>
                            <a onClick={() => { RedirectToECSearch("M", LoginDetails, router.pathname) }}>Encumbrance Statement(EC)</a>
                            <a href="/card/ChallanDetails">Challan Details</a>
                            <a href="/card/ChallanCheck">CFMS Challan Status</a>
                            <a href="/card/ChallanSyncService"> CFMS Sync Service </a>
                            <a href="/card/ChallanAMCheack">CFMS AM Challan Status</a>
                            <a href="/card/ChallanAMSyncService"> CFMS AM Sync Service </a>
                            <a href="/card/RequestForRescan">Rescan </a>
                            <a href="/card/misFormReport"> MIS Reports </a>
                            <a href="/card/postRegistrationEvent">Post Registration Events</a>
                            <a href="/card/moveToAssign"> Move To Assign </a>
                            <a href="/card/ThumbImpression"> Thumb Impression</a>
                            {Slotstatus > 0 ? <a href="/card/QRcodescanningpage"> QR Code</a> : null}
                            {LoginDetails.role === 'SRO' && <a href="/card/otherMenu/AnywhereDocStatus">Anywhere Document Status</a>}
                            {LoginDetails.role === 'SRO' && <a href="/card/otherMenu/ResubmitAnywhereDoc">ReSubmit Anywhere Document</a>}
                            {LoginDetails.role === 'SRO' && <a href="/card/otherMenu/VerifyEKYCDetails">Verify e-KYC Details</a>}
                            <a href="/card/otherMenu/searchassessmentwithdoornumber">Assessment Search</a>
                            <a href="/card/otherMenu/MutationCertificate" onClick={() => { localStorage.removeItem('preData'); }}>Mutation Certificate</a>
                          </div>
                        </div>
                      )}
                      {LoginDetails.role !== 'IG' && LoginDetails.role != 'NODAL' && LoginDetails?.Status != 'ITINER' && (
                        <div className="dropdown-hover1">
                          {(LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG") || (
                            <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                              Refusal
                            </div>
                          )}
                          <div className="dropdown-menu1">
                            <a href="/card/RefuseDocumentLanding">Refuse Documents</a>
                            <a href="/card/RefuseCertificateLandingpage">Refuse Certificate</a>
                            <a href="/card/RefusalDocumentPage">Refusal Re-Presentation</a>
                            <a href="/card/RefuseadmissionofExecution">Refusal eSign by SRO</a>
                          </div>
                        </div>
                      )}
                      {/* {LoginDetails.role !== 'IG' && LoginDetails.role != 'NODAL' &&
                                              <div className="dropdown-hover">
                       <Dropdown>
                        {LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG" ||
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none", fontSize: '13px' }} className="nav-link dropdown-toggle">
                            Refusal
                          </Dropdown.Toggle>}
                        <Dropdown.Menu style={{fontSize: 'small'}}>
                          {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseDocumentLanding">Refuse Documents</Dropdown.Item> : null}
                          {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseCertificateLandingpage">Refuse Certificate</Dropdown.Item> : null}
                          {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefusalDocumentPage">Refusal Re-Presentation</Dropdown.Item> : null}
                          {LoginDetails?.access?.REFUSE_DOCUMENT ? <Dropdown.Item href="/card/RefuseadmissionofExecution">Refusal eSign by SRO</Dropdown.Item> : null}
                        </Dropdown.Menu>
                      </Dropdown>
                      </div>
                      } */}
                      {LoginDetails.role == "SRO" && LoginDetails?.Status != 'ITINER' ?
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            SRO Jobs
                          </div>
                          <div className="dropdown-menu1">
                            <a href="/card/SROScreens/RequestToDREdit">Request For Edit Index</a>
                            <a href="/card/SROScreens/EditIndexOld_83_98">Edit Index (1983 - 2003)</a>
                            {/* <Dropdown.Item href="/card/SROScreens/ChangeRegularDocNo">Change Regular Document Number </Dropdown.Item> */}
                            {/* <Dropdown.Item href="/card/SROScreens/SwapRegularDocumentNo">Swap Regular Document Number</Dropdown.Item> */}
                            <a href="/card/SROScreens/RequestToDRRescan">Request For Rescan</a>
                            <a href="/card/DR(AUDIT)/AuditscheduleSro">Audit Schedule</a>
                            <a href="/card/DR(AUDIT)/AuditRemarksSro">Audit Remarks & Further Action</a>
                            <a href="/card/DR(AUDIT)/Srauditreport">Audit Reports</a>
                            <a href="/card/Section47ADocuments">Section 47A Documents</a>
                          </div>
                        </div>
                        : null}
                      {LoginDetails.role == "DR" ?
                        <div className="dropdown-hover1">
                          {LoginDetails.role !== "DR(MV-A)" && (
                            <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                              Card Masters
                            </div>
                          )}
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/DRMasters">DR Masters</a>
                            <a href="/card/SRMasters">SR Masters</a>
                            <a href="/card/prohibition">Prohibition</a>
                            <a href="/card/Localbody">Local Body</a>
                            <a href="/card/Landuse">Land Use</a>
                            <a href="/card/Jobs">Jobs</a>
                            <a href="/card/Major">Nature Of Documents</a>
                          </div>
                        </div>
                        : null}
                      {LoginDetails.role !== 'IG' && LoginDetails.role != 'NODAL' && LoginDetails?.Status != 'ITINER' &&
                        <div className="dropdown-hover1">
                          {LoginDetails.role === "DR(MV-A)" || LoginDetails.role === "DIG" ? null :
                            <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                              MIS Reports
                            </div>
                          }
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/reports/Misfinalreport">Document Status Report</a>
                            <a href="/card/misFormReport">Market Value Report</a>
                            <a href="/card/prohibitedProperty">Prohibited Property Report</a>
                            <a href="/card/prohibitedPropertyDenotify">Prohibited Property Denotify Report</a>
                            <a href="/card/MISAnywhere/Anywhere">Anywhere Document Report</a>
                            <a href="/card/MISAnywhere/Prohb">Grant Approval Report</a>
                            {LoginDetails.role == 'DR' && <a href="/card/DRJobs/EditIndexMisReport">EditIndex MisReport</a>}
                            <a href="/card/fileName">Dashboard</a>
                            <a href="/card/accountReports">Account Reports</a>
                            {/* {LoginDetails.role == 'DR' && <a href="/card/DutyfeeExamptionreport">Duty Fee Examption DR Report</a>} */}
                            {LoginDetails.role == 'SRO' && <a href="/card/DutyfeeExamptionreport">Duty Fee Examption Report</a>}
                            {LoginDetails.role == 'SRO' && <a href="/card/TdAllocationReports">TD Allocation Reports</a>}
                          </div>
                        </div>
                      }
                      {/* {LoginDetails.role !== 'IG' && */}
                      {/* {LoginDetails.role === 'NODAL' ?
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            Stamps
                          </Dropdown.Toggle>
                          <Dropdown.Menu className="subMenu">
                            <Dropdown className="dropdown-submenu gsoMenu">
                              <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                GSO
                              </Dropdown.Toggle>
                              <Dropdown.Menu className="subMenu">
                                <Dropdown className="dropdown-submenu">
                                  <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                    Main Stock Register
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu className="subMenu">
                                    <Dropdown className="dropdown-submenu">
                                      <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                        Serial Number Stamps
                                      </Dropdown.Toggle>
                                      <Dropdown.Menu className="subMenu">
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Forms
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/GSOEntrywithSerialno">Entry</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/GSODeletionwithserialno">Delete</Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Reports
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/GSOStockregister">Main Stock</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/GSOTransactionregister">Transaction</Dropdown.Item> */}
                      {/* </Dropdown.Menu>
                                        </Dropdown>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                    <Dropdown className="dropdown-submenu gsoMenu">
                                      <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                        Without Serial Number Stamps
                                      </Dropdown.Toggle>
                                      <Dropdown.Menu className="subMenu">
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Forms
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/GSOEntrywithoutSerialno">Entry</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/GSODeletionwithoutserialno">Delete</Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Reports
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/GSONoSerialStockregister">Without Serial Main Stock</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/GSONoserialTransactionregister">Transaction</Dropdown.Item> */}
                      {/* </Dropdown.Menu>
                                        </Dropdown>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                  </Dropdown.Menu>
                                </Dropdown>
                                <Dropdown className="dropdown-submenu">
                                  <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                    Distribution Register
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu className="subMenu">
                                    <Dropdown className="dropdown-submenu">
                                      <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                        Serial Number Stamps
                                      </Dropdown.Toggle>
                                      <Dropdown.Menu className="subMenu">
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Forms
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Distribution</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionDeletion">Delete</Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Reports
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/DistributionserialstockReport">Balance Stock Report</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/DistributionserialTransactionReport">Transaction Report</Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                    <Dropdown className="dropdown-submenu">
                                      <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                        Without Serial Number Stamps
                                      </Dropdown.Toggle>
                                      <Dropdown.Menu className="subMenu">
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Forms
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/StampwithoutserialdistributionEntry"> Distribution</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/StampWithoutSerialdistributionDeletion">Delete</Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                        <Dropdown>
                                          <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                            Reports
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="subMenu">
                                            <Dropdown.Item href="/card/Stamps/GSOwithoutserialbalanceStockReport">Without Serial Balance Stock Report</Dropdown.Item>
                                            <Dropdown.Item href="/card/Stamps/GSOReportTransaction">Transaction Report</Dropdown.Item>

                                          </Dropdown.Menu>
                                        </Dropdown>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </Dropdown.Menu>
                            </Dropdown>
                          </Dropdown.Menu>
                        </Dropdown>
                        : null
                      }
                      */}
                      <div>
                        {LoginDetails.role === "NODAL" && (
                          <Dropdown
                            onMouseEnter={() => handleMouseEnter('stamps')}
                            onMouseLeave={() => handleMouseLeave()}
                            show={openDropdown === 'stamps'}
                          >
                            {(LoginDetails.role !== "DR(MV-A)" && LoginDetails.role !== "DIG") && (
                              <Dropdown.Toggle
                                variant="secondary"
                                id="mis-dropdown-toggle"
                                style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }}
                                className="nav-link dropdown-toggle"
                              >
                                Stamps
                              </Dropdown.Toggle>
                            )}
                            <Dropdown.Menu className="subMenu mt-0">
                              <Dropdown
                                className="dropdown-submenu gsoMenu"
                                onMouseEnter={() => handleMouseEnter('GSO', true)}
                                onMouseLeave={() => handleMouseLeave(true)}
                                show={openSubDropdown === 'GSO'}
                              >
                                <Dropdown.Toggle className="subToggle">
                                  <span className='subArrow'>
                                    <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                  </span>
                                  GSO
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown
                                    className="dropdown-submenu"
                                    onMouseEnter={() => handleMouseEnter('Main Stock Register', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'Main Stock Register'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Main Stock Register
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('Serial Number Stamps', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'Serial Number Stamps'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Serial Number Stamps
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown
                                            className="dropdown-submenu"
                                            onMouseEnter={() => handleMouseEnter('forms', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'forms'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/GSOEntrywithSerialno">Entry</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/GSODeletionwithserialno">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                          <Dropdown
                                            className="dropdown-submenu gsoMenu"
                                            onMouseEnter={() => handleMouseEnter('reports', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'reports'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Reports
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/GSOStockregister">Main Stock</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/NodalAbstractSerial">Abstract Report</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter(' Without Serial Number Stamps', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === ' Without Serial Number Stamps'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Without Serial Number Stamps
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown
                                            className="dropdown-submenu"
                                            onMouseEnter={() => handleMouseEnter('forms', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'forms'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/GSOEntrywithoutSerialno">Entry</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/GSODeletionwithoutserialno">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                          <Dropdown
                                            className="dropdown-submenu gsoMenu"
                                            onMouseEnter={() => handleMouseEnter('reports', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'reports'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Reports
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/GSONoSerialStockregister">Without Serial Main Stock</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                  <Dropdown
                                    className="dropdown-submenu gsoMenu"
                                    onMouseEnter={() => handleMouseEnter('Distributionregister', true)}
                                    onMouseLeave={() => handleMouseLeave(true)}
                                    show={openSubDropdown === 'Distributionregister'}
                                  >
                                    <Dropdown.Toggle className="subToggle">
                                      <span className='subArrow'>
                                        <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                      </span>
                                      Distribution Register
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="subMenu">
                                      <Dropdown
                                        className="dropdown-submenu"
                                        onMouseEnter={() => handleMouseEnter('Serial Number Stamps', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === 'Serial Number Stamps'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Serial Number Stamps
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown
                                            className="dropdown-submenu"
                                            onMouseEnter={() => handleMouseEnter('forms', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'forms'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionEntry">Distribution</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/StampWithSerialdistributionDeletion">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                          <Dropdown
                                            className="dropdown-submenu gsoMenu"
                                            onMouseEnter={() => handleMouseEnter('reports', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'reports'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Reports
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/DistributionserialstockReport">Balance Stock Report</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/DistributionserialTransactionReport">Transaction Report</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                      <Dropdown
                                        className="dropdown-submenu gsoMenu"
                                        onMouseEnter={() => handleMouseEnter(' Without Serial Number Stamps', true)}
                                        onMouseLeave={() => handleMouseLeave(true)}
                                        show={openSubDropdown === ' Without Serial Number Stamps'}
                                      >
                                        <Dropdown.Toggle className="subToggle">
                                          <span className='subArrow'>
                                            <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                          </span>
                                          Without Serial Number Stamps
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="subMenu">
                                          <Dropdown
                                            className="dropdown-submenu"
                                            onMouseEnter={() => handleMouseEnter('forms', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'forms'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Forms
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/StampwithoutserialdistributionEntry"> Distribution</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/StampWithoutSerialdistributionDeletion">Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                          <Dropdown
                                            className="dropdown-submenu gsoMenu"
                                            onMouseEnter={() => handleMouseEnter('reports', true)}
                                            onMouseLeave={() => handleMouseLeave(true)}
                                            show={openSubDropdown === 'reports'}
                                          >
                                            <Dropdown.Toggle className="subToggle">
                                              <span className='subArrow'>
                                                <svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg>
                                              </span>
                                              Reports
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="subMenu">
                                              <Dropdown.Item href="/card/Stamps/GSOwithoutserialbalanceStockReport">Without Serial Balance Stock Report</Dropdown.Item>
                                              <Dropdown.Item href="/card/Stamps/GSOReportTransaction">Transaction Report</Dropdown.Item>
                                            </Dropdown.Menu>
                                          </Dropdown>
                                        </Dropdown.Menu>
                                      </Dropdown>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </Dropdown.Menu>
                              </Dropdown>
                            </Dropdown.Menu>
                          </Dropdown>
                        )}
                      </div>
                      <div style={{ paddingTop: '4px' }}>
                        {LoginDetails.role === 'NODAL' && (
                          <a
                            href="/card/Stamps/stampsReport"
                            style={{ color: '#fff', fontSize: '13px', fontWeight: 600, textDecoration: 'none' }}
                          >
                            Stamps Stock Report
                          </a>
                        )}
                      </div>
                      {/* {LoginDetails.role == "DR" ?
                        <Dropdown>
                          {LoginDetails.role === "DR(MV-A)" ?
                            null :
                            <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                              DR Jobs
                            </Dropdown.Toggle>}
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/DRJobs/Rescan">Rescan</Dropdown.Item>
                            <Dropdown.Item href="/card/DRJobs/EditIndex">Edit Index</Dropdown.Item>
                            <Dropdown.Item href="/card/DR(AUDIT)/Report">AUDIT REPORT</Dropdown.Item> */}

                      {/* <Dropdown.Item href="/card/DRJobs/Swap">Swap Regular Document</Dropdown.Item> */}
                      {/* <Dropdown.Item href="/card/DRJobs/ChangeRegulardocument">Change Regular Document</Dropdown.Item> */}

                      {/* </Dropdown.Menu>
                        </Dropdown> : null} */}
                      {LoginDetails.role == "DR" ?
                        <div className="dropdown-hover1">
                          {LoginDetails.role !== "DR(MV-A)" && (
                            <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                              DR Jobs
                            </div>
                          )}
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/DRJobs/Rescan">Rescan</a>
                            <a href="/card/DRJobs/EditIndex">Edit Index</a>
                            <a href="/card/DRJobs/EditIndex_DR_83_03">Edit Index (1983 - 2003)</a>
                            <a href="/card/DR(AUDIT)/Report">AUDIT REPORT</a>
                            <a href="/card/DR47Afile">Section 47A Documents </a>
                          </div>
                        </div>
                        : null}
                      {(LoginDetails.role == "DR" && LoginDetails?.Status != 'ITINER') ? <li className="nav-item dropdown">
                        <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => router.push("/FrankingPage")}
                        >Franking</div>
                      </li> : null}
                      {LoginDetails.role == "DR(MV-A)" ?
                        <div className="dropdown-hover">
                          <Dropdown>
                            <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                              DR(MV & A)
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item href="/card/DR(AUDIT)/DRAudit">DR-AUDIT</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                        : null}
                      {LoginDetails.role == "DR(MV-A)" ?
                        <div className="dropdown-hover">
                          <Dropdown>
                            {/* <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                            AUDIT REMARKS
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item
                              href="/card/DR(AUDIT)"
                              onMouseEnter={() => setShowSubMenu(true)}
                              onMouseLeave={() => setShowSubMenu(false)}
                            >
                              Add Audit Remarks
                              {showSubMenu && (
                                <Dropdown.Menu
                                  style={{
                                    display: 'block',
                                    position: 'absolute',
                                    top: 0,
                                    left: '103%',
                                    minWidth: '200px',
                                    backgroundColor: 'white',
                                    border: '1px solid #e5e5e5',
                                    zIndex: 1000,
                                    borderRadius: '0.25rem',
                                    boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.175)',
                                  }}
                                  onMouseEnter={() => setShowSubMenu(true)}
                                  onMouseLeave={() => setShowSubMenu(false)}
                                >
                                  <Dropdown.Item href="/card/DR(AUDIT)/auditRemarks">Document wise</Dropdown.Item>
                                  <Dropdown.Item href="/card/DR(AUDIT)/OtherthanDocuments">Other than Documents</Dropdown.Item>

                                </Dropdown.Menu>
                              )}
                            </Dropdown.Item>
                            <Dropdown.Item href="/card/DR(AUDIT)/ShowAudit">Show Audit Remarks</Dropdown.Item>
                          </Dropdown.Menu> */}

                            <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }} className="nav-link dropdown-toggle">
                              AUDIT REMARKS
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="subMenu">
                              <Dropdown className="dropdown-submenu gsoMenu">
                                <Dropdown.Toggle className="subToggle"><span className='subArrow'><svg className="svg-inline--fa fa-caret-right float-end d-lg-inline" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="caret-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512" data-fa-i2svg=""><path fill="currentColor" d="M118.6 105.4l128 127.1C252.9 239.6 256 247.8 256 255.1s-3.125 16.38-9.375 22.63l-128 127.1c-9.156 9.156-22.91 11.9-34.88 6.943S64 396.9 64 383.1V128c0-12.94 7.781-24.62 19.75-29.58S109.5 96.23 118.6 105.4z"></path></svg></span>
                                  Add Audit Remarks
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="subMenu">
                                  <Dropdown className="dropdown-submenu">
                                    <Dropdown.Item href="/card/DR(AUDIT)/auditRemarks">Document wise</Dropdown.Item>
                                    <Dropdown.Item href="/card/DR(AUDIT)/OtherthanDocuments">Other than Documents</Dropdown.Item>
                                  </Dropdown>
                                </Dropdown.Menu>
                              </Dropdown>
                              <Dropdown>
                                <Dropdown.Toggle className="subToggle">
                                  <Dropdown.Item href="/card/DR(AUDIT)/ShowAudit">Show Audit Remarks</Dropdown.Item>
                                </Dropdown.Toggle>
                              </Dropdown>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div> : null}
                      {LoginDetails.role == "DIG" ?
                        <Dropdown>
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                            AUDIT REMARKS
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/DR(AUDIT)/Digauditview">DIG AUDIT VIEW</Dropdown.Item>
                            <Dropdown.Item href="/card/DR(AUDIT)/DigauditRemarks">DIG AUDIT REMARKS</Dropdown.Item>
                            <Dropdown.Item href="/card/DR(AUDIT)/Digreport"> AUDIT REPORT</Dropdown.Item>
                          </Dropdown.Menu>


                        </Dropdown>

                        : null}
                      {LoginDetails.role == "DR(MV-A)" ?
                        <Dropdown>
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                            REPORTS
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/DR(AUDIT)/Report">Document Report</Dropdown.Item>
                            <Dropdown.Item href="/card/DR(AUDIT)/CertifiedCopi">Certified Copy</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown> : null}
                      {/* <Dropdown>
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none" }} className="nav-link dropdown-toggle">
                            Reports
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                          <Dropdown.Item href="/card/card/districtwiseData">District wise Data</Dropdown.Item>                          
                          </Dropdown.Menu>
                        </Dropdown> */}
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        // <div className="dropdown-hover">
                        // <Dropdown>
                        //   <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none", fontSize: "13px" }} className="nav-link dropdown-toggle">
                        //     Card Masters
                        //   </Dropdown.Toggle>
                        //   <Dropdown.Menu style={{fontSize: "13px"}}>
                        //     <Dropdown.Item href="/card/DRMasters">DR Masters</Dropdown.Item>
                        //     <Dropdown.Item href="/card/SRMasters">SR Masters</Dropdown.Item>
                        //     <Dropdown.Item href="/card/prohibition">Prohibition</Dropdown.Item>
                        //     <Dropdown.Item href="/card/Localbody">Local Body</Dropdown.Item>
                        //     <Dropdown.Item href="/card/Landuse">Land Use</Dropdown.Item>
                        //     <Dropdown.Item href="/card/Jobs">Jobs</Dropdown.Item>
                        //     <Dropdown.Item href="/card/Major">Nature Of Documents</Dropdown.Item>
                        //   </Dropdown.Menu>
                        // </Dropdown>
                        // </div>
                        <div className="dropdown-hover1">
                          {/* {LoginDetails.role !== "DR(MV-A)" && ( */}
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            Card Masters
                          </div>
                          {/* )} */}
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/DRMasters">DR Masters</a>
                            <a href="/card/SRMasters">SR Masters</a>
                            <a href="/card/prohibition">Prohibition</a>
                            <a href="/card/Localbody">Local Body</a>
                            <a href="/card/Landuse">Land Use</a>
                            <a href="/card/Jobs">Jobs</a>
                            <a href="/card/Major">Nature Of Documents</a>
                          </div>
                        </div>
                      }
                      {/* {LoginDetails.role === "IG" && 
<div className="dropdown-hover1">
<div className="nav-link dropdown-toggle" style={{fontSize: "13px"}}>
MIS Reports
</div>
  <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
    <a href="/card/reports/Misfinalreport">Document Status Report</a>
    <a href="/card/misFormReport">Market Value Report</a>
    <a href="/card/prohibitedProperty">Prohibited Property Report</a>
    <a href="/card/MISAnywhere/Anywhere">Anywhere Document Report</a>
    <a href="/card/MISAnywhere/Prohb">Grant Approval Report</a>
</div>
</div>
} */}
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            MIS Reports

                          </div>

                          <Dropdown.Menu>

                            <Dropdown.Item href="/card/reports/Misfinalreport">Document Status Report</Dropdown.Item>

                            <Dropdown.Item href="/card/misFormReport">Market Value Report</Dropdown.Item>

                            <Dropdown.Item href="/card/prohibitedProperty">Prohibited Property Notify Report</Dropdown.Item>

                            <Dropdown.Item href="/card/prohibitedPropertyDenotify">Prohibited Property Denotify Report</Dropdown.Item>

                            <Dropdown.Item href="/card/prohibitedDenotifyPractice">Prohibited Denotify Practice</Dropdown.Item>

                            <Dropdown.Item href="/card/MISAnywhere/Anywhere">Anywhere Document Report</Dropdown.Item>

                            <Dropdown.Item href="/card/MISAnywhere/Prohb">Grant Approval Report</Dropdown.Item>



                          </Dropdown.Menu>

                        </div>
                      }
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME === "IGRS-ADMIN" &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" onClick={() => router.push("/IGadminMiscellaneous")} style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            Miscellaneous Cash Receipt
                          </Dropdown.Toggle>
                        </Dropdown>

                      }
                      {/* {LoginDetails.role === "IG" &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            Document Details
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/documentDetailsReport">Document Details Report</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      } */}
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            Document Details
                          </div>
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/documentDetailsReport">Document Details Report</a>
                          </div>
                        </div>
                      }
                      {/* {LoginDetails.role === "IG" &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            User Login
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/departmentLogin">Create New User Login</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      } */}
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            User Login
                          </div>
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/departmentLogin">Create New User Login</a>
                          </div>
                        </div>
                      }
                      {/* {LoginDetails.role === "IG" &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            TopN Document
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="/card/topNDocuments" >TopN document Report</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      } */}
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        <div className="dropdown-hover1">
                          <div className="nav-link dropdown-toggle" style={{ fontSize: "13px" }}>
                            TopN Document
                          </div>
                          <div className="dropdown-menu1" style={{ fontSize: 'small' }}>
                            <a href="/card/topNDocuments" >TopN document Report</a>
                          </div>
                        </div>
                      }
                      {(LoginDetails.role === "IG" || LoginDetails.role === "DIG" || LoginDetails.role === "DR") &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" onClick={() => router.push("/challanReport")} style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }} className="nav-link dropdown-toggle">
                            Challan Report
                          </Dropdown.Toggle>
                        </Dropdown>
                      }
                      {(LoginDetails.role == "DR") && <li className="nav-item dropdown">
                        <div style={{ cursor: 'pointer', fontSize: "13px" }} className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
                          onClick={() => router.push("/IncreaseSlots")}
                        >Increase Slots</div>
                      </li>}
                      {(LoginDetails.DIG_CD === "99") &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" onClick={() => router.push("/esigSkip")} style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }} className="nav-link dropdown-toggle">
                            E-Sign Process
                          </Dropdown.Toggle>
                        </Dropdown>
                      }
                      {(LoginDetails.role === "DIG") &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" onClick={() => router.push("/reports/SlotBookingReport")} style={{ border: "none", backgroundColor: "#274C77", fontSize: "13px" }} className="nav-link dropdown-toggle">
                            Slot Booking Report
                          </Dropdown.Toggle>
                        </Dropdown>
                      }
                      {LoginDetails.role === "IG" && LoginDetails.EMPL_NAME != "IGRS-ADMIN" &&
                        <Dropdown>
                          <Dropdown.Toggle variant="secondary" id="mis-dropdown-toggle" onClick={() => router.push("/NoticePage")} style={{ border: "none", backgroundColor: "#274C77" }} className="nav-link dropdown-toggle">
                            Public Notice
                          </Dropdown.Toggle>
                        </Dropdown>
                      }
                    </Nav>
                  </Navbar.Collapse>
                </div>
              </Col>
              <Col lg={2} md={6} sm={8} xs={12}>
                <div className="justify-content-center align-items-center my-auto">
                  <div className="">
                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', maxWidth: '100%' }}>
                      <Notification />
                      {!!LoginDetails.photo && <ImageComponent base64Data={LoginDetails.photo} width={30} height={30} radius='' />}
                      <div className="dropdown-hover">
                        <Dropdown style={{ top: '2px', left: '10px' }}>
                          <Dropdown.Toggle id="" variant="secondary" style={{ backgroundColor: '#274C77', border: "none", whiteSpace: 'normal', maxWidth: '263px', fontSize: '13px', padding: '2px' }}>
                            {LoginDetails.role}-{LoginDetails.SR_CODE}                          </Dropdown.Toggle>
                          <Dropdown.Menu style={{ left: "-220px", fontSize: "small" }}>
                            <Dropdown.Item>{router.pathname == "/dashboard" ? LoginDetails.SR_NAME : LoginDetails.EMPL_NAME + "-" + LoginDetails.role}</Dropdown.Item>
                            {LoginDetails.LAST_LOGIN ? <Dropdown.Item>Last Login: {convertUTCtoIST(LoginDetails.LAST_LOGIN)}</Dropdown.Item> : null}
                            <Dropdown.Item onClick={() => { router.push('/UpdatePassword') }}>Update Password</Dropdown.Item>
                            <Dropdown.Item onClick={() => LogOutAction()}>Logout</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            </Container>
          </Navbar>
        </header>
        </div>}
        <div className={`header-space ${loginheaderclass}`}></div>
      </div>
      {/* <pre style={{ marginTop: '100px' }}>{JSON.stringify(LoginDetails, null, 2)}</pre> */}
    </>
  );
};
export default Header;