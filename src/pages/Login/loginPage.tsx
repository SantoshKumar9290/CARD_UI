import { Button, Col, Row, Container } from "react-bootstrap";
import { useEffect, useState } from "react";
import Head from "next/head";
import TableInputRadio from "../../components/TableInputRadio";
import TableDropDown from "../../components/TableDropDown";
import { AadharKycWithPID, UseGetSROEmployeeId, UseGetDREmployeeId, UseLogin, useGetDRList, UseGetCGIEmployeeId, useGetSroList, UseGetVSWSVillagebySRO, UseGetVSWSMList, getOfficeIPCodes, getMyIpAdress, UseGetEmpAccess, loginWithPassword, getEmployeesDIG, getAuditDrlist, getDiglist, UseGetNodal, getScrollText, useGetAuditDRList } from "../../axios";
import { CallingAxios, CaptureFingerPrint, ShowAlert, Sort, RedirectAction, encryptId, decryptWithAES_aadhaar, encryptWithAES } from "../../GenericFunctions";
import styles from '../../styles/Mixins.module.scss';
import { useRouter } from "next/router";

// import {internalIpV4} from 'internal-ip';
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { LoginAction } from "../../redux/commonSlice";
import LoginHeader from "../../components/LoginHeader";
import { getYears } from "../../util/CommonFunctions";
import { initialAccessFieldsDR, initialAccessFieldsFalse, initialAccessFieldsSRO } from "../../MasterData";
import { startekPIDService } from "../../KycAxios";
import TableInputText from "../../components/TableInputText";
import { } from "../../pages/NoticePage";

const initialLogDet = { role: "", OFFICE_NAME: "", EMPL_ID: "", EMPL_NAME: "", EMPL_Data: { AADHAR: "", MOBILE_NO: "" }, userInfo: {}, VILLAGE_NAME: "", radio: "Aadhar", PASSWRD: "" };

const LoginPage = () => {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const [LoginDetails, setLoginDetails] = useState<any>({ ...initialLogDet });
    const [EmployeeList, setEmployeeList] = useState([]);
    const [OfficeList, setOfficeList] = useState([]);
    const [clientIP, setClientIP] = useState("");
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const DeviceStatus = useAppSelector(state => state.KYC.DeviceStatus);
    const StartekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const Startek_Details = useAppSelector(state => state.KYC.Startek_Details);
    const [VillageList, setVillageList] = useState([]);
    const [IPCodes, setIPCodes] = useState([]);
    const [myIP, setMyIP] = useState('');
    const [text, setText] = useState<any>({})

    // const getIpAddress =  () => {
    //     const nets =  os.networkInterfaces();

    //     for (const name of Object.keys(nets)) {
    //       for (const net of nets[name]) {
    //         // Retrieve only IPv4 addresses
    //         if (net.family === "IPv4" && !net.internal) {
    //           return net.address;
    //         }
    //       }
    //     }
    //   };

    // const getIpAddress = async() => {
    //     const ipAddress = await ipinfo.get();
    //     return ipAddress.ip;
    // }

    // const gg = () => {
    //     window.RTCPeerConnection = window.RTCPeerConnection;   //compatibility for firefox and chrome

    // var pc = new RTCPeerConnection({iceServers:[]}), noop = function(){};      

    // pc.createDataChannel("");    //create a bogus data channel

    // pc.createOffer(pc.setLocalDescription.bind(pc), noop);    // create offer and set local description

    // pc.onicecandidate = function(ice){  //listen for candidate events

    //     if(!ice || !ice.candidate || !ice.candidate.candidate)  return;
    //     var myIP = ice.candidate.candidate;
    //     // var myIP = /([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/.exec(ice.candidate.candidate)[1];

    //     // document.write('IP: ', myIP);
    //     console.log(myIP);  

    //     pc.onicecandidate = noop;

    // };
    // }
    const [AccessFields, setAccessFields] = useState(initialAccessFieldsFalse);

    useEffect(() => {
        localStorage.clear();
    }, []);

    useEffect(() => {
        const disableBackButton = (e) => {
            e.preventDefault();
            window.history.forward();
        };

        window.history.pushState(null, null, window.location.href);
        window.addEventListener('popstate', disableBackButton);

        return () => {
            window.removeEventListener('popstate', disableBackButton);
        };
    }, []);

    // const getIpAddress = async () => {
    //     const command = 'ip route | grep default';
    //     const filterRE = /\/([^\s]+)/g;

    //     const { stdout } = await exec(command);
    //     console.log(stdout);
    //   };

    useEffect(() => {
        (async () => {
            // gg();
            // let result = await CallingAxios(getMyIpAdress());
            // if(result.status){
            //     setMyIP(result.ip);
            // } else{
            //     ShowAlert(false, result.message, '');
            // }
            // try{
            //     let result = await internalIpV4();
            //     setMyIP(result);
            // } catch (err){
            //     console.log(err);
            //     ShowAlert(false, 'Please provide permission for microphone', '');
            // }

            // let result = getIPAddress();
            // console.log(result);

            // let result = localIpUrl('private', 'ipv4');
            // console.log(result);

            // let result = getIpAddress();
            // console.log(result);
            // gg();
        })()
    }, [])

    useEffect(() => {
        getScrollText()
            .then((response) => {
                const result = response.data[0];
                setText(result);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);




    const onChange = (e: any) => {
        let AddName = e.target.name;
        let AddValue = e.target.value;
        let TempDetails: any = { ...LoginDetails }

        if (AddName == "role") {
            setEmployeeList([]);
            setOfficeList([]);
            TempDetails = { ...initialLogDet, OFFICE_NAME: "", EMPL_ID: "", EMPL_NAME: "", EMPL_Data: { AADHAR: "", MOBILE_NO: "" }, userInfo: {}, VILLAGE_NAME: "", radio: LoginDetails.radio }
            if (AddValue == "SRO" || AddValue == "STAFF" || AddValue == "VSWS") { CallSROList(); }
            else if (AddValue == "DR") { CallDRList(); }
            else if (AddValue == "DR(MV-A)" ){CallAuditDRList();}
            else if (AddValue == "DIG") { CallDIGList(); }
            else if (AddValue == "IG") { CallCGIEmployeeId(); }
            else if (AddValue == "NODAL") { CallNodal(); }



            else {
                TempDetails = { ...TempDetails, OFFICE_NAME: "", EMPL_ID: "", EMPL_NAME: "", EMPL_Data: { AADHAR: "", MOBILE_NO: "" }, userInfo: {} };
                // setEmployeeList([]);
                // setOfficeList([]);
            }
        }
        else if (AddName == "OFFICE_NAME") {
            let SelectedDetails = OfficeList.find(x => x.CODE == AddValue);
           
            
            AddValue = SelectedDetails.OFFICE_NAME;
            
            // getIPCodes(SelectedDetails.SR_CD);
            if (LoginDetails.role == "SRO" || LoginDetails.role == "STAFF") { 
                if(clientIP.indexOf(SelectedDetails.IP_ADDRESS)>-1 || clientIP == '10.97.252.4'){
                    if(clientIP == '10.97.252.4'){
                        CallGetSROEmployeeId(SelectedDetails.SR_CD, LoginDetails.role) 
                    }else{
                    let ipLast = parseInt(clientIP.replace(SelectedDetails.IP_ADDRESS + '.' , ''));
                    let ipFrom = parseInt(SelectedDetails.IP_FROM);
                    let ipTo = parseInt(SelectedDetails.IP_TO);
                    if(ipLast <= ipTo && ipLast >= ipFrom ){
                        CallGetSROEmployeeId(SelectedDetails.SR_CD, LoginDetails.role) 
                    }else{
                        setEmployeeList([]);
                        ShowAlert(false, "You are not authorized to access this SRO", "");
                    }
                }                                    
                }else {
                    setEmployeeList([]);
                    ShowAlert(false, "You are not authorized to access this SRO", "");
                }                
            }
            else if (LoginDetails.role == "DR") { CallGetDREmployeeId(SelectedDetails.DR_CD) }
            else if (LoginDetails.role == "DR(MV-A)") { CallGetDRAuditEmployeeId(SelectedDetails.CODE) }
            else if (LoginDetails.role == "DIG") { CallGetDIGAuditEmployeeId(SelectedDetails.DIG_CD) }
            else if (LoginDetails.role == "VSWS") { CallGetVSWSVillageList(SelectedDetails.SR_CD) }
            TempDetails = { ...TempDetails, SelectedOffice: SelectedDetails, VILLAGE_NAME: "", VILLAGE_CODE: "", EMPL_NAME: "" }
        }
        else if (AddName == "VILLAGE_NAME") {
            let SelectedDetails = VillageList.find(x => x.VILLAGE_CODE == AddValue);
            AddValue = SelectedDetails.VILLAGE_NAME;
            CallVSWSEmployeeList(SelectedDetails.VILLAGE_CODE);
            TempDetails = { ...TempDetails, EMPL_NAME: "", VILLAGE_CODE: SelectedDetails.VILLAGE_CODE }
        }
        else if (AddName == "EMPL_NAME") {
            let data = EmployeeList.find(x => x.EMPL_NAME == AddValue);
            data.AADHAR = data.AADHAR ? decryptWithAES_aadhaar(`${data.AADHAR}`) : '';
            data.MOBILE_NO = btoa(data.MOBILE_NO);
            TempDetails = { ...TempDetails, EMPL_Data: data, EMPL_ID: data.EMPL_ID }
        }
        setLoginDetails({ ...TempDetails, [AddName]: AddValue });
    };


    const getIPCodes = async (id) => {
        let result = await CallingAxios(getOfficeIPCodes(id));
        if (result.status && result.data.length) {
            let d = result.data[0];
            let ip = d.IP_ADDRESS + '.';
            let numbers = getYears(d.IP_FROM, d.IP_TO);
            let codes = numbers.map(n => ip + n);
            setIPCodes(codes);
        } else {
            setIPCodes([]);
            ShowAlert(false, result.message ? result.message : 'Data not found', '')
        }
    }

    const CallVSWSEmployeeList = async (villageCode) => {
        let result = await CallingAxios(UseGetVSWSMList(villageCode));
        if (result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
    }
    const CallGetVSWSVillageList = async (SR_CD) => {
        let result = await CallingAxios(UseGetVSWSVillagebySRO(SR_CD));
        if (result.status) {
            setVillageList(Sort(result.data, "VILLAGE_NAME"));
        } else {
            setVillageList([]);
        }
    }
    const CallGetSROEmployeeId = async (sroCode: string, role) => {
        let result = await CallingAxios(UseGetSROEmployeeId(sroCode));
        if (result && result.status) {
            let newValue = [];
            if (role == "SRO") {
                result.data.map(x => {
                    if (x.DESIGNATION == "Sub-Registrar") {
                        newValue.push(x)
                    }
                })
            }
            else if (role == "STAFF") {
                result?.data?.map((x: any) => {
                    if (x?.DESIGNATION != "Sub-Registrar" && x?.DESIGNATION != "District Registrar" && x?.DESIGNATION != 'PANCHYAT SECRETARY') {
                        newValue?.push(x)
                    }
                })
            }
            setEmployeeList(Sort(newValue.filter(f => !f.EMP_STATUS || f.EMP_STATUS === 'C'), "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetDREmployeeId = async (DR_CD: string) => {
        let result = await CallingAxios(UseGetDREmployeeId(DR_CD));
        if (result && result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    const CallGetDRAuditEmployeeId = async (DR_CD: string) => {
        
        
        let result = await CallingAxios(getAuditDrlist(DR_CD));
        if (result && result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    const CallGetDIGAuditEmployeeId = async (DIG_CD: string) => {
        let result = await CallingAxios(getEmployeesDIG(DIG_CD));
        if (result && result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallSROList = async () => {
        let result = await CallingAxios(useGetSroList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.SR_NAME;
                x.CODE = x.SR_CD;
            })
            setOfficeList(Sort(result.data, "SR_NAME"));
            setClientIP(result.client);
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }


    const CallDRList = async () => {
        let result = await CallingAxios(useGetDRList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DR_NAME;
                // x.OFFICE_NAME = x.CIG;
                x.CODE = x.DR_CD;
            })
            setOfficeList(Sort(result.data, "DR_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const CallAuditDRList = async () => {
        let result = await CallingAxios(useGetAuditDRList());
        console.log(result,"result987");
        
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DR_NAME;
                // x.OFFICE_NAME = x.CIG;
                x.CODE = x.DR_CODE;
            })
            setOfficeList(Sort(result.data, "DR_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const CallDIGList = async () => {
        let result = await CallingAxios(getDiglist());

        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DIG_NAME;
                x.CODE = x.DIG_CD;
            })
            setOfficeList(Sort(result.data, "DIG_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const CallCGIEmployeeId = async () => {
        let result = await CallingAxios(UseGetCGIEmployeeId());
        if (result && result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const CallNodal = async () => {
        let result = await CallingAxios(UseGetNodal());
        if (result && result.status) {
            setEmployeeList(Sort(result.data, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const onSubmit = (e: any) => {
        e.preventDefault();
        if (LoginDetails.radio !== 'Aadhar') {
            CallLogin(JSON.parse(JSON.stringify(LoginDetails)));
        }
    }

    const LoginProcess = async () => {
        // CallLogin(LoginDetails);
        // return
        if (StartekStatus === 'Startek Connected') {
            let result: any = await CallingAxios(startekPIDService(Startek_Details));
            if (result.status) {
                CallAdharKYCVerification(result.data);
            } else {
                ShowAlert(false, result.message, "");
            }
        } else {
            let result: any = await CallingAxios(CaptureFingerPrint(MachineDetails));
            if (result && `${result}`.includes('errCode="0"')) {
                CallAdharKYCVerification(result);
            } else {
                ShowAlert(false, "capture finger print failed", "");
            }
        }
    }

    const CallAdharKYCVerification = async (PidRes: any) => {
        let data: any = {
            "aadharNumber": encryptId(`${LoginDetails.EMPL_Data.AADHAR}`),
            // "aadharNumber": btoa("694360916595"),
            "pidData": btoa(PidRes)
        }
        let Result = await CallingAxios(AadharKycWithPID(data));
        if (Result && !Result.status) {
            ShowAlert(false, Result.message, "");
        }
        // console.log(Result.userInfo);
        else if (!Result || Result.status == "Failure" || Result == "Aadhar should be 12 digit number.") {
            // CallLogin(LoginDetails);
            ShowAlert(false, "Not a Valid Finger Print", "");
        }
        else {
            if ((Result?.userInfo?.name) && (Result?.transactionNumber)) {
                let LogDetails = { ...LoginDetails, userInfo: Result.userInfo }
                setLoginDetails(LogDetails)
                CallLogin(LogDetails);
            }
            else {
                ShowAlert(false, "Verification Failed", "");
            }
        }
    }

    const CallLogin = async (LoginDetails) => {
        let data;
        if (LoginDetails.role == "SRO" || LoginDetails.role == "STAFF" || LoginDetails.role == "VSWS") {
            data = {
                "role": LoginDetails.role,
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "SR_NAME": LoginDetails.OFFICE_NAME,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "VILLAGE_NAME": LoginDetails.VILLAGE_NAME,
                "VILLAGE_CODE": LoginDetails.VILLAGE_CODE,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.CFMS_ID,
                    "AADHAR": LoginDetails.AADHAR,
                    "MOBILE_NO": LoginDetails.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_NAME,
                    "DESIGNATION": LoginDetails.DESIGNATION,
                    "STATUS" : LoginDetails.EMPL_Data.VILL_CODE
                },
            }
        }
        else if (LoginDetails.role == "DR(MV-A)") {
            data = {
                "role": "DR(MV-A)",
                "SR_NAME": LoginDetails.OFFICE_NAME,
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "DR_CD": LoginDetails.DR_CODE,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.EMPL_Data.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.EMPL_Data.CFMS_ID,
                    "AADHAR": LoginDetails.EMPL_Data.AADHAR,
                    "MOBILE_NO": LoginDetails.EMPL_Data.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_Data.EMPL_NAME,
                    "DESIGNATION": LoginDetails.EMPL_Data.DESIGNATION
                }
            }
        }
        else if (LoginDetails.role == "DIG") {
            data = {
                "role": "DIG",
                "SR_NAME": LoginDetails.OFFICE_NAME,
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "DIG_CD": LoginDetails.DIG_CD,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.EMPL_Data.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.EMPL_Data.CFMS_ID,
                    "AADHAR": LoginDetails.EMPL_Data.AADHAR,
                    "MOBILE_NO": LoginDetails.EMPL_Data.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_Data.EMPL_NAME,
                    "DESIGNATION": LoginDetails.EMPL_Data.DESIGNATION
                }
            }
        }
        else if (LoginDetails.role == "DR") {
            data = {
                "role": "DR",
                "SR_NAME": LoginDetails.OFFICE_NAME,
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "DR_CD": LoginDetails.SelectedOffice.DR_CD,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.EMPL_Data.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.EMPL_Data.CFMS_ID,
                    "AADHAR": LoginDetails.EMPL_Data.AADHAR,
                    "MOBILE_NO": LoginDetails.EMPL_Data.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_Data.EMPL_NAME,
                    "DESIGNATION": LoginDetails.EMPL_Data.DESIGNATION
                }
            }
        }

        else if (LoginDetails.role == "IG") {
            data = {
                "role": "IG",
                "SR_NAME": 'IG OFFICE',
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "DR_CD": LoginDetails.DR_CD,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.EMPL_Data.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.EMPL_Data.CFMS_ID,
                    "AADHAR": LoginDetails.EMPL_Data.AADHAR,
                    "MOBILE_NO": LoginDetails.EMPL_Data.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_Data.EMPL_NAME,
                    "DESIGNATION": LoginDetails.EMPL_Data.DESIGNATION
                }
            }
        }
        else if (LoginDetails.role == "NODAL") {
            data = {
                "role": "NODAL",
                "SR_NAME": 'NODAL OFFICER',
                "SRO_CODE": LoginDetails.EMPL_Data.SR_CODE,
                "EMPL_ID": LoginDetails.EMPL_ID,
                "EMPL_NAME": LoginDetails.EMPL_NAME,
                "DR_CD": LoginDetails.DR_CD,
                "EMPL_Data": {
                    "SR_CODE": LoginDetails.EMPL_Data.SR_CODE,
                    "EMPL_ID": LoginDetails.EMPL_ID,
                    "CFMS_ID": LoginDetails.EMPL_Data.CFMS_ID,
                    "AADHAR": LoginDetails.EMPL_Data.AADHAR,
                    "MOBILE_NO": LoginDetails.EMPL_Data.MOBILE_NO,
                    "EMPL_NAME": LoginDetails.EMPL_Data.EMPL_NAME,
                    "DESIGNATION": LoginDetails.EMPL_Data.DESIGNATION
                }
            }
        }
        console.log(data);
        let result = LoginDetails.radio === 'Aadhar' ? await CallingAxios(UseLogin(data)) : await CallingAxios(loginWithPassword({ ...data, PASSWRD: encryptWithAES(LoginDetails.PASSWRD) }));
        if (result.status) {
            let details = { ...result.data }
            details.photo = LoginDetails?.userInfo?.encodedPhoto;
            details.OFFICE_NAME = LoginDetails.OFFICE_NAME;
            if (LoginDetails.role !== 'NODAL' && LoginDetails.role !== 'IG') {
                details.EMAIL = LoginDetails.SelectedOffice.SR_EMAIL;
            }

            if (LoginDetails.role == "DR") {
                details.DR_CD = LoginDetails.SelectedOffice.DR_CD
                details.EMAIL = LoginDetails.SelectedOffice.DR_EMAIL
            }
            else if (LoginDetails.role == "VSWS") {
                details.VILLAGE_NAME = LoginDetails.VILLAGE_NAME,
                    details.VILLAGE_CODE = LoginDetails.VILLAGE_CODE
                details.EMAIL = LoginDetails.SelectedOffice.SR_EMAIL
            }
            else if (LoginDetails.role == "DR(MV-A)") {
                details.DR_CD = LoginDetails.SelectedOffice.DR_CODE
                details.EMAIL = LoginDetails.SelectedOffice.DR_EMAIL
            }
            else if (LoginDetails.role == "DIG") {
                details.DIG_CD = LoginDetails.SelectedOffice.DIG_CD
                details.EMAIL = LoginDetails.SelectedOffice.DR_EMAIL
            }
            // dispatch(LoginAction(details));
            // localStorage.setItem("loginDetails", JSON.stringify(details))
            // ShowAlert(true, "Logged in Successfully", "/dashboard")

            let NewField;
            if (details.role == "SRO") { NewField = initialAccessFieldsSRO }
            else if (details.role == "DR") { NewField = initialAccessFieldsDR; }
            else { NewField = await CallingAxios(CallGetEmpAccess(details.EMPL_ID)); }
            setAccessFields(NewField);
            details = { ...details, access: NewField, LAST_LOGIN: LoginDetails.EMPL_Data.LAST_LOGIN }

            localStorage.setItem("loginDetails", JSON.stringify(details));
            setLoginDetails(details);
            dispatch(LoginAction(details));
            if (details.role == "SRO") {
                localStorage.setItem("tab", "");
                localStorage.setItem("Vtab", "Anywhere Authorization");
                if (LoginDetails.radio != 'Aadhar' && LoginDetails.PASSWRD == "Igrs@123") {
                    router.push("/UpdatePassword");
                } else {
                    router.push("/AnywhereAuthorization")
                }

            }
            else if (details.role == "IG") {
                if (LoginDetails.radio != 'Aadhar' && LoginDetails.PASSWRD == "Igrs@123") {
                    router.push("/UpdatePassword");
                } 
                else if(LoginDetails.EMPL_NAME === "IGRS-ADMIN"){
                    router.push("/dashboard")
                }
                else {
                    router.push("/dashBoardfile")
                }

            }
            else {
                if (LoginDetails.radio != 'Aadhar' && LoginDetails.PASSWRD == "Igrs@123") {
                    router.push("/UpdatePassword");
                } else {
                    RedirectAction(details, router)
                }
            }
        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetEmpAccess = async (id) => {
        let result = await CallingAxios(UseGetEmpAccess(id));
        if (result.status) {
            let AccessList = result.data;
            let tempDetails = { ...AccessFields }
            AccessList.map(x => {
                tempDetails[x.PRIVELEGE] = true;
            })
            return tempDetails;
        }
    }
    // const handleKeypress = (event) => {
    //     if (event.key === '*') {
    //         let userInfo = {
    //             "co": "S/O: Test Relation Name",
    //             "country": "India",
    //             "dist": "Krishna",
    //             "house": "Dummy Address",
    //             "lm": "OPP. POLICE GROUND",
    //             "loc": "Vijayawada",
    //             "pc": "500030",
    //             "state": "AndhraPradesh",
    //             "street": "ABC ROAD",
    //             "vtc": "Vijayawada",
    //             "dob": "01-01-1992",
    //             "gender": "M",
    //             "name": "Test Person Name",
    //             "encodedPhoto": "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"
    //         }
    //         let LogDetails = { ...LoginDetails, userInfo: userInfo }
    //         setLoginDetails(LogDetails)
    //         CallLogin(LogDetails);
    //     }
    // }

    return (
        <div>
            <Head>
                <title>Login - CARD</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>
            <LoginHeader />
            <Container fluid>
                <Row>
                    {/* <Col lg={12} md={12} xs={12}>
                        <div className={styles.scroolText}><div className={styles.scroolTextInfo}><h5><span>Note:</span>{text.NOTE}</h5></div></div>
                    </Col> */}
                    <Col lg={12} md={12} xs={12}>
                        <div className={styles.scrollText}>
                            <div className={styles.scrollTextInfo}>
                                <h5><span>Note: </span>{text.NOTE}</h5>
                            </div>
                        </div>
                    </Col>

                </Row>
            </Container>
            <Container>
                <div className={styles.LoginMargin}>

                    <div className={styles.LoginPage}>
                        <div className="mb-5">
                            <Row className={styles.mainContainer}>
                                <Col lg={7} md={7} xs={12} className={styles.regImage}></Col>
                                <Col lg={5} md={5} xs={12}>
                                    <div className={styles.loginBody}>
                                        <Row>
                                            <Col lg={12} md={12} xs={12}>
                                                <h2 className={styles.titleText}>Hi, Welcome Back!</h2>
                                            </Col>
                                        </Row>
                                        <form onSubmit={onSubmit}>
                                            <Row>
                                                <Col lg={12} className="mb-4">
                                                    <TableInputRadio defaultValue={LoginDetails.radio} required={true} options={[{ label: "Aadhar" }, { label: "Password" }]} name={"radio"} onChange={onChange} keyName={"label"} keyValue={"label"} />
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={12} className="mb-4">
                                                    <TableInputRadio defaultValue={LoginDetails.role} required={true} options={[{ label: "IG", value: "IG" }, { label: "DIG", value: "DIG" }, { label: "DR", value: "DR" }, { label: "DR/SR(MV & A)", value: "DR(MV-A)" }, { label: "SRO", value: "SRO" }, { label: "STAFF", value: "STAFF" }, { label: "VSWS", value: "VSWS" }, { label: "NODAL OFFICE", value: "NODAL" }]} name={"role"} onChange={onChange} keyName={"label"} keyValue={"value"} />
                                                </Col>
                                            </Row>
                                            {LoginDetails.role !== 'IG' && LoginDetails.role !== 'NODAL' && <Col lg={11} md={10} xs={12} className="mb-3">
                                                <TableDropDown required={true} onChange={onChange} options={OfficeList} name={"OFFICE_NAME"} keyName={"OFFICE_NAME"} label={"Office/Location"} errorMessage={""} keyValue={"CODE"} value={LoginDetails.SelectedOffice ? LoginDetails.SelectedOffice.CODE : ''} />
                                            </Col>}
                                            {LoginDetails.role == "VSWS" ? <Col lg={11} md={10} xs={12} className="mb-3">
                                                <TableDropDown required={true} onChange={onChange} options={VillageList} name={"VILLAGE_NAME"} keyName={"VILLAGE_NAME"} label={"Villages"} errorMessage={""} keyValue={"VILLAGE_CODE"} value={LoginDetails.VILLAGE_CODE} />
                                            </Col> : null}
                                            <Col lg={11} md={10} xs={12} className="mb-4">
                                                <TableDropDown required={true} onChange={onChange} options={EmployeeList} name={"EMPL_NAME"} keyName={"EMPL_NAME"} label={"Employee Name"} errorMessage={""} keyValue={"EMPL_NAME"} value={LoginDetails.EMPL_NAME} />
                                            </Col>
                                            {
                                                // !!myIP && IPCodes.includes(myIP) &&
                                                LoginDetails.radio == 'Aadhar' ?
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12}></Col>
                                                        <Col lg={4} md={4} xs={12}>
                                                            <Button disabled={(
                                                                (DeviceStatus.status == "Device Connected" || StartekStatus === 'Startek Connected') &&
                                                                LoginDetails.EMPL_ID) ? false : true} className="loginbuttonclass my-3" onClick={LoginProcess}>Capture</Button>
                                                        </Col>
                                                    </Row>
                                                    :
                                                    <>
                                                        <Row>
                                                            <Col lg={11} md={10} xs={12} className={`mb-3 ${styles.InputStyle}`}>
                                                                <TableInputText name="PASSWRD" value={LoginDetails.PASSWRD} onChange={onChange} label="Password" type="password" errorMessage="" required={true} maxLength={50} />
                                                            </Col>
                                                        </Row>
                                                        <Row>
                                                            <Col lg={6} md={6} xs={12}></Col>
                                                            <Col lg={4} md={4} xs={12}>
                                                                <Button className="loginbuttonclass my-3" disabled={!LoginDetails.PASSWRD || !LoginDetails.EMPL_NAME} type="submit">Login</Button>
                                                            </Col>
                                                        </Row>
                                                    </>
                                            }
                                        </form>

                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </div>
                </div>
                {/* <button onClick={ShowAadharPopup}>demo</button> */}
            </Container>
            {/* <pre>{JSON.stringify(LoginDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(EmployeeList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(OfficeList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(VillageList,null,2)}</pre> */}
        </div >
    )
}
export default LoginPage;