import { Container, Col, Row, Form, Button, Modal } from "react-bootstrap"
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import React from "react";
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown";
import TableSelectDate from "../components/TableSelectDate";
import moment from "moment";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, Sort, decryptWithAES_aadhaar } from "../GenericFunctions";
import { UseCreateEmployee, UseGetEmpAccess, UseGetEmployeeDetails, UseGetSROEmployeeId, UseGetSROListbyDR, UseSaveUserAccess, UseUpdateEmployee, getAssignSroList, useGetDRList } from "../axios";
import { useRouter } from "next/router";

const InitialOperationList = [
    { title: "Create New", code: 1 },
    { title: "Deputation", code: 2 },
    { title: "Transfer", code: 3 },
    { title: "Death", code: 4 },
    { title: "retire", code: 5 },
    { title: "Suspended", code: 6 },
    { title: "Rejoin", code: 7 },
]

const EmpAccess = [
    { key: "ANY_AUTH", label: "ANYWHERE AUTHORIZATION" },
    // { key: "ASSIGNING", label: "ASSIGNING" },
    { key: "CASH_RECEIPT", label: "CASH RECEIPT" },
    { key: "CC", label: "CC" },
    { key: "DIGITAL_SIGN", label: "DIGITAL SIGN" },
    { key: "PAI_DIGITAL_SIGN", label: "PAI-DIGITAL SIGN" },
    // { key: "DENOTIFY", label: "DENOTIFY" },
    { key: "DUTY_FEE", label: "DUTY FEE" },
    { key: "DOC_HANDOVER", label: "DOCUMENT HANDOVER" },
    { key: "E_SIGN", label: "E SIGN" },
    { key: "EC", label: "EC" },
    { key: "EKYC", label: "e-KYC" },
    { key: "EMPLOYEE", label: "EMPLOYEE" },
    { key: "ENDORSEMENT_BUNDLING", label: "ENDORSEMENT & BUNDLING" },
    { key: "MARKET_VALUE", label: "MARKET VALUE" },
    { key: "MANUAL_ENTRY", label: "MANUAL_ENTRY" },
    { key: "NOTIFY", label: "NOTIFY" },
    { key: "PENDING_DOCUMENT", label: "PENDING DOCUMENT" },
    { key: "POST_MANUAL_ENTRY", label: "POST MANUAL ENTRY" },
    { key: "REFUSE_DOCUMENT", label: "REFUSE DOCUMENT" },
    { key: "SCAN", label: "SCAN" },
    { key: "SCRUTINY", label: "SCRUTINY" }
]
const initialAccessFields = {
    ANY_AUTH: false, ASSIGNING: false, CASH_RECEIPT: false, EKYC: false, CC: false, DIGITAL_SIGN: false, PAI_DIGITAL_SIGN: false, DUTY_FEE: false,
    DOC_HANDOVER: false, E_SIGN: false, ENDORSEMENT_BUNDLING: false, EC: false, MANUAL_ENTRY: false, MARKET_VALUE: false,
    POST_MANUAL_ENTRY: false, PENDING_DOCUMENT: false, REFUSE_DOCUMENT: false, SCAN: false, SCRUTINY: false, NOTIFY: false, DENOTIFY: false, EMPLOYEE: false
}

const RoleBasedLogin = ["Sub-Registrar", "SENIOR ASSISTANT", "JUNIOR ASSISTANT", "Shroff"]
const Employee = () => {
    let router = useRouter();
    const [LoginData, setLoginData] = useState<any>({})
    const [SROList, setSROList] = useState([]);
    const [DRList, setDRList] = useState([]);
    const [AssignLocationList, setAssignLocationList] = useState([]);
    const [EmployeeDetails, setEmployeeDetails] = useState({ SR_CODE: "", SR_NAME: "" });
    const [OperationList, setOperationList] = useState(InitialOperationList)
    const [RoleList, setRoleList] = useState([])
    const [EmployeeList, setEmployeeList] = useState([]);
    const [UserDetails, setUserDetails] = useState({ Operation: "", id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "", SR_CODE: "", SR_NAME: "", CFMS_ID: "", EMP_STATUS: "", ASSIGN_SR_CODE: "" })
    const [SelectedOperation, setSelectedOperation] = useState({ op: 0, id: false, name: false, p_num: false, aadhar: false, mobile: false, role: false, SROLocation: false, AssignLocation: false, p_date: false, endDate: false, access: false, AssignDate: false, label: "Submit" })
    const [OperationAccess, setOperationAccess] = useState([
        { op: 1, id: false, name: true, p_num: true, aadhar: true, mobile: true, role: true, SROLocation: false, AssignLocation: true, p_date: true, endDate: false, access: false, AssignDate: true, label: "Create" },
        { op: 2, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: true, p_date: true, endDate: true, access: false, AssignDate: true, label: "Deputate" },
        { op: 3, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: true, p_date: true, endDate: true, access: false, AssignDate: true, label: "Apply Transfer" },
        { op: 4, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: false, p_date: true, endDate: true, access: false, AssignDate: false, label: "Death" },
        { op: 5, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: false, p_date: true, endDate: true, access: false, AssignDate: false, label: "Retire" },
        { op: 6, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: false, p_date: true, endDate: true, access: false, AssignDate: false, label: "Suspended" },
        { op: 7, id: true, name: false, p_num: true, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: true, p_date: true, endDate: false, access: false, AssignDate: true, label: "Rejoin" },
        { op: 8, id: true, name: false, p_num: false, aadhar: false, mobile: false, role: true, SROLocation: true, AssignLocation: false, p_date: false, endDate: false, access: true, AssignDate: false, label: "Update Access" },

    ])
    const [ReceivedUser, setReceivedUser] = useState<any>({})
    const [AccessFields, setAccessFields] = useState(initialAccessFields)


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            let login = Memory[0];
            setLoginData(login);
            if(Memory[0].Status != 'ITINER') {
            if (login.role == "DR") {
                CallGetSRList(login.DR_CD)
            }
            else {
                let newList = [...OperationList]
                newList.push({ title: "Access", code: 8 });
                setOperationList(newList)
                setRoleList(["SENIOR ASSISTANT", "JUNIOR ASSISTANT", "PANCHYAT SECRETARY", "Shroff"]);
                setUserDetails({ ...UserDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME })
            }
        }
        else {
            router.push("/pdeScrutinyList");
        }
        }
    }, [])

    const CallGetSRList = useMemo(() => async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            let value = Sort(result.data, "SR_NAME");
            setSROList(value);
            return value;
        }
        else {
            ShowAlert(false, result.message, "")
            return false
        }
    }, [LoginData.DR_CD]);

    const CallDRList = async () => {
        let result = await CallingAxios(useGetDRList());
        if (result.status) {
            let value = Sort(result.data, "DR_NAME");
            setDRList(value);
            return value;
        }
        else {
            ShowAlert(false, result.message, "")
            return false
        }
    }

    const CallGetEmployeeDetails = async (EMPL_ID, SR_CODE) => {
        let data = {
            EMPL_ID: EMPL_ID,
            SR_CODE: SR_CODE
        }
        let result = await CallingAxios(UseGetEmployeeDetails(data));
        if (result.status) {
            setReceivedUser(result.data[0]);
            // window.alert(JSON.stringify(result.data[0], null, 2))
            return result.data[0];
        }
        else {
            ShowAlert(false, result.message, "")
            return false
        }
    }

    // const OnChange = async (e: any) => {
    //     let addName = e.target.name;
    //     let addValue = e.target.value;
    //     let TempDetails = { ...UserDetails };
    //     if (addName == "Operation") {
    //         setAssignLocationList([]);
    //         setEmployeeList([]);
    //         if (LoginData.role == "DR") {
    //             setRoleList([]);
    //             if (addValue == "1") {
    //                 setRoleList(RoleBasedLogin);
    //             }
    //             TempDetails = { ...TempDetails, id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "", SR_CODE: "", SR_NAME: "" }
    //         }
    //         else {
    //             if (addValue == "1") {
    //                 setRoleList(["SENIOR ASSISTANT", "JUNIOR ASSISTANT", "PANCHYAT SECRETARY", "Shroff"]);
    //             }
    //             TempDetails = { ...TempDetails, id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "" }

    //         }
    //         let result: any = OperationAccess.find(x => x.op == addValue)
    //         setSelectedOperation(result);

    //     }
    //     else if (addName == "SR_NAME") {
    //         let selected = SROList.find(x => x.SR_NAME == addValue);
    //         setAssignLocationList([]);
    //         setRoleList(RoleBasedLogin);
    //         TempDetails = { ...TempDetails, id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "", SR_CODE: selected.SR_CD, SR_NAME: "" }
    //     }
    //     else if (addName == "role") {
    //         if ((addValue == "Sub-Registrar" || addValue == "SENIOR ASSISTANT" || addValue == "JUNIOR ASSISTANT" || addValue == "Shroff") && TempDetails.Operation == "1") {
    //             let list: any = await CallGetSRList(LoginData.DR_CD);
    //             let NewResult = []
    //             if (list?.length) {
    //                 list.map(x => { NewResult.push(x.AssignLocation = x.SR_NAME) })
    //                 setAssignLocationList(NewResult)
    //             }
    //         }
    //         else if ((addValue == "Sub-Registrar" || addValue == "SENIOR ASSISTANT" || addValue == "JUNIOR ASSISTANT" || addValue == "PANCHYAT SECRETARY" || addValue == "Shroff")) {
    //             let list: any = await CallGetSRList(LoginData.DR_CD);
    //             let NewResult = []
    //             if (list?.length && TempDetails.Operation != "7") {
    //                 list.map(x => { if (x.SR_NAME != UserDetails.SR_NAME) { NewResult.push(x.AssignLocation = x.SR_NAME) } })
    //                 setAssignLocationList(NewResult)
    //             }
    //             else if (list?.length) {
    //                 list.map(x => { NewResult.push(x.AssignLocation = x.SR_NAME) })
    //                 setAssignLocationList(NewResult)
    //             }
    //             CallEmployeeList(TempDetails.SR_CODE, addValue);
    //         }
    //         else if (addValue == "DR") {
    //             let list: any = await CallDRList();
    //             let NewResult = []
    //             if (list?.length) {
    //                 list.map(x => { NewResult.push(x.AssignLocation = x.DR_NAME) })
    //                 setAssignLocationList(NewResult)
    //             }
    //         }
    //         else {
    //             setEmployeeList([]);
    //             TempDetails = { ...TempDetails, id: "", name: "", p_num: "", aadhar: "", mobile: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "" }
    //         }
    //     }
    //     else if (addName == "name") {
    //         let Selectd = EmployeeList?.find(x => x?.EMPL_NAME == addValue);
    //         if (Selectd) {
    //             let receivedData: any = await CallGetEmployeeDetails(Selectd.EMPL_ID, UserDetails.SR_CODE)
    //             if (receivedData) {
    //                 CallGetEmpAccess(Selectd.EMPL_ID);
    //                 TempDetails = { ...TempDetails, id: Selectd.EMPL_ID, aadhar: receivedData.AADHAR ? decryptWithAES_aadhaar(`${receivedData.AADHAR}`) : '', mobile: receivedData.MOBILE_NO, CFMS_ID: receivedData.CFMS_ID, p_num: receivedData.PROCEEDING_NO, p_date: receivedData.PROCEEDING_DATE, AssignDate: receivedData.FROM_DATE, endDate: receivedData.TO_DATE, EMP_STATUS: receivedData.EMP_STATUS }
    //             }
    //             else {
    //                 TempDetails = { ...TempDetails, id: Selectd.EMPL_ID }
    //             }

    //         }
    //     }
    //     else if (addName == "AssignLocation") {
    //         let selected = SROList.find(x => x.SR_NAME == addValue);
    //         TempDetails = { ...TempDetails, ASSIGN_SR_CODE: selected.SR_CD }
    //     }

    //     setUserDetails({ ...TempDetails, [addName]: addValue })
    // }

    const OnChange = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...UserDetails };

        if (addName == "Operation") {
            setAssignLocationList([]);
            setEmployeeList([]);
            if (LoginData.role == "DR") {
                setRoleList([]);
                if (addValue == "1") {
                    setRoleList(RoleBasedLogin);
                }
                TempDetails = {
                    ...TempDetails,
                    id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "",
                    AssignLocation: "", p_date: "", endDate: "", AssignDate: "",
                    SR_CODE: "", SR_NAME: ""
                }
            } else {
                if (addValue == "1") {
                    setRoleList(["SENIOR ASSISTANT", "JUNIOR ASSISTANT", "PANCHYAT SECRETARY", "Shroff"]);
                }
                TempDetails = {
                    ...TempDetails,
                    id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "",
                    AssignLocation: "", p_date: "", endDate: "", AssignDate: ""
                }
            }

            let result: any = OperationAccess.find(x => x.op == addValue);
            setSelectedOperation(result);

        } else if (addName == "SR_NAME") {
            let selected = SROList.find(x => x.SR_NAME == addValue);
            setAssignLocationList([]);
            setRoleList(RoleBasedLogin);
            TempDetails = {
                ...TempDetails,
                id: "", name: "", p_num: "", aadhar: "", mobile: "", role: "",
                AssignLocation: "", p_date: "", endDate: "", AssignDate: "",
                SR_CODE: selected.SR_CD, SR_NAME: ""
            }

        } else if (addName == "role") {
            if ((addValue == "Sub-Registrar" || addValue == "SENIOR ASSISTANT" || addValue == "JUNIOR ASSISTANT" || addValue == "Shroff") && TempDetails.Operation == "1") {
                // let list: any = await CallGetSRList(LoginData.DR_CD);
                // window.alert("11111111111")
                // let NewResult = [];
                // if (list?.length) {
                //     list.map(x => { NewResult.push(x.AssignLocation = x.SR_NAME) });                    
                //     setAssignLocationList(NewResult);
                // }
                try {
                    const assignSroList = await getAssignSroList();
                    if (assignSroList.status) {
                        const newAssignLocationList = assignSroList.data.map((item: any) => ({
                            SR_CD: item.SR_CD,
                            SR_NAME: item.SR_NAME,
                        }));
                        setAssignLocationList(newAssignLocationList);
                    } else {
                        console.error("Error fetching SRO list: ", assignSroList.message);
                    }
                } catch (error) {
                    console.error("Failed fetching SRO list: ", error);
                }
            } else if ((addValue == "Sub-Registrar" || addValue == "SENIOR ASSISTANT" || addValue == "JUNIOR ASSISTANT" || addValue == "PANCHYAT SECRETARY" || addValue == "Shroff")) {
                let list: any = await CallGetSRList(LoginData.DR_CD);
                let NewResult = [];
                if (list?.length && TempDetails.Operation != "7") {
                    list.map(x => { if (x.SR_NAME != UserDetails.SR_NAME) { NewResult.push(x.AssignLocation = x.SR_NAME); } });
                    setAssignLocationList(NewResult);
                } else if (list?.length) {
                    list.map(x => { NewResult.push(x.AssignLocation = x.SR_NAME); });
                    setAssignLocationList(NewResult);
                }
                CallEmployeeList(TempDetails.SR_CODE, addValue);
                try {
                    const assignSroList = await getAssignSroList();
                    if (assignSroList.status) {
                        const newAssignLocationList = assignSroList.data.map((item: any) => ({
                            SR_CD: item.SR_CD,
                            SR_NAME: item.SR_NAME,
                        }));
                        setAssignLocationList(newAssignLocationList);
                    } else {
                        console.error("Error fetching SRO list: ", assignSroList.message);
                    }
                } catch (error) {
                    console.error("Failed fetching SRO list: ", error);
                }

            } else if (addValue == "DR") {
                let list: any = await CallDRList();
                let NewResult = [];
                if (list?.length) {
                    list.map(x => { NewResult.push(x.AssignLocation = x.DR_NAME); });
                    setAssignLocationList(NewResult);
                }
            } else {
                setEmployeeList([]);
                TempDetails = { ...TempDetails, id: "", name: "", p_num: "", aadhar: "", mobile: "", AssignLocation: "", p_date: "", endDate: "", AssignDate: "" };
            }
        } else if (addName == "name") {
            let Selectd = EmployeeList?.find(x => x?.EMPL_NAME == addValue);
            if (Selectd) {
                let receivedData: any = await CallGetEmployeeDetails(Selectd.EMPL_ID, UserDetails.SR_CODE);
                if (receivedData) {
                    CallGetEmpAccess(Selectd.EMPL_ID);
                    TempDetails = {
                        ...TempDetails,
                        id: Selectd.EMPL_ID, aadhar: receivedData.AADHAR ? decryptWithAES_aadhaar(`${receivedData.AADHAR}`) : '',
                        mobile: receivedData.MOBILE_NO, CFMS_ID: receivedData.CFMS_ID, p_num: receivedData.PROCEEDING_NO,
                        p_date: receivedData.PROCEEDING_DATE, AssignDate: receivedData.FROM_DATE, endDate: receivedData.TO_DATE,
                        EMP_STATUS: receivedData.EMP_STATUS
                    };
                } else {
                    TempDetails = { ...TempDetails, id: Selectd.EMPL_ID };
                }
            }
        } else if (addName == "AssignLocation") {
            let selected = AssignLocationList.find(x => x.SR_NAME == addValue);
            TempDetails = { ...TempDetails, ASSIGN_SR_CODE: selected?.SR_CD };
        }

        setUserDetails({ ...TempDetails, [addName]: addValue });
    }

    const CallEmployeeList = async (sroCode: string, role) => {
        let result = await CallingAxios(UseGetSROEmployeeId(sroCode));
        if (result.status) {
            let newValue = [];
            result.data.map(x => {
                if (x.DESIGNATION?.toLowerCase() == role?.toLowerCase()) {
                    newValue.push(x)
                }
            });
            setEmployeeList(Sort(newValue, "EMPL_NAME"));
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }
    // const CallCreateEmployee = async (sroCode, ShowResult) => {
    //     let data = {
    //         SR_CODE: ShowResult && LoginData.role === 'SRO' ? LoginData.SR_CODE : Number(sroCode),
    //         EMPL_ID: Number(UserDetails.id),
    //         CFMS_ID: Number(UserDetails.id),
    //         AADHAR: Number(UserDetails.aadhar),
    //         MOBILE_NO: Number(UserDetails.mobile),
    //         EMPL_NAME: UserDetails.name,
    //         DESIGNATION: UserDetails.role,
    //         PROCEEDING_NO: Number(UserDetails.p_num),
    //         PROCEEDING_DATE: DateFormator(UserDetails.p_date, "dd-mm-yyyy"),
    //         FROM_DATE: DateFormator(UserDetails.AssignDate, "dd-mm-yyyy"),
    //         EMP_STATUS: "C",
    //         PASSWRD: "Igrs@123",
    //         createNew: ShowResult,
    //         SR_NAME: SR_NAME, // Include the fetched SR_NAME
    //     }
    //     let result = await UseCreateEmployee(data)
    //     if (result.status) {
    //         if (ShowResult) {
    //             ShowAlert(true, "New Employee Created Successfully", "");
    //             setTimeout(() => { window.location.reload() }, 100000);
    //         }
    //     }
    //     else {
    //         ShowAlert(false, result.message, "");
    //     }
    // }
    // Function to call employee creation


    const CallCreateEmployee = async (sroCode, ShowResult) => {
        let SR_NAME = "";
        let DR_CD = "";
        
        try {
            const assignSroList = await getAssignSroList();
            if (assignSroList.status) {
                SR_NAME = assignSroList.data.find(item => item.SR_CD === sroCode)?.SR_NAME || SR_NAME;
            } else {
                console.error("SRO List Fetch Error", assignSroList.message);
            }
        } catch (error) {
            console.error("Failed Fetching ", error);
        }

        if (LoginData && LoginData.role == 'DR' && LoginData.DR_CD) {
            DR_CD = LoginData.DR_CD;           
        } else {
            console.error("DR_CD not found in LoginData");
        }

        let data = {
            SR_CODE: ShowResult && LoginData.role === 'SRO' ? LoginData.SR_CODE : Number(sroCode),
            EMPL_ID: Number(UserDetails.id),
            CFMS_ID: Number(UserDetails.CFMS_ID),
            AADHAR: Number(UserDetails.aadhar),
            MOBILE_NO: Number(UserDetails.mobile),
            EMPL_NAME: UserDetails.name,
            DESIGNATION: UserDetails.role,
            PROCEEDING_NO: Number(UserDetails.p_num),
            PROCEEDING_DATE: DateFormator(UserDetails.p_date, "dd-mm-yyyy"),
            FROM_DATE: DateFormator(UserDetails.AssignDate, "dd-mm-yyyy"),
            EMP_STATUS: "C",
            PASSWRD: "Igrs@123",
            createNew: ShowResult,
            SR_NAME: SR_NAME,
            DR_CD: LoginData.DR_CD
        };

        let result = await UseCreateEmployee(data);
        if (result.status) {
            if (ShowResult) {
                ShowAlert(true, "New Employee Created Successfully", "");
                setTimeout(() => { window.location.reload(); }, 2000);
            }
        } else {
            ShowAlert(false, result.message, "");
        }
    };
    const CallUpdateEmployee = async (sroCode, status, AssignDate, endDate) => {
        let data = {
            SR_CODE: Number(sroCode),
            EMPL_ID: Number(UserDetails.id),
            PROCEEDING_NO: Number(UserDetails.p_num),
            PROCEEDING_DATE: DateFormator(UserDetails.p_date, "dd-mm-yyyy"),
            FROM_DATE: DateFormator(AssignDate, "dd-mm-yyyy"),
            TO_DATE: DateFormator(endDate, "dd-mm-yyyy"),
            EMP_STATUS: status
        }
        let result = await CallingAxios(UseUpdateEmployee(data))
        if (result.status) {
            ShowAlert(true, "Employee Transferred Successfully", "");
            setTimeout(() => { window.location.reload() }, 2000);
            return true;
        }
        else {
            ShowAlert(false, result.message, "");
            return false;
        }
    }


    const OnSubmit = async (e) => {
        e.preventDefault();
        if (UserDetails.Operation == "1") {
            await CallCreateEmployee(UserDetails.ASSIGN_SR_CODE, true);
        }
        else if (UserDetails.Operation == "2" || UserDetails.Operation == "3") {
            let status = UserDetails.Operation == "2" ? "D" : "T";
            let flag = await CallUpdateEmployee(UserDetails.SR_CODE, status, null, UserDetails.endDate);
            if (flag) {
                await CallCreateEmployee(UserDetails.ASSIGN_SR_CODE, false);
            }
        }
        else if (UserDetails.Operation == "4" || UserDetails.Operation == "5" || UserDetails.Operation == "6") {
            let status = "";
            switch (UserDetails.Operation) {
                case "4": status = "H"; break;
                case "5": status = "R"; break;
                case "6": status = "S"; break;
                default: break;
            }
            await CallUpdateEmployee(UserDetails.SR_CODE, status, null, UserDetails.endDate)
        }
        else if (UserDetails.Operation == "7") {
            await CallUpdateEmployee(UserDetails.SR_CODE, "J", UserDetails.AssignDate, null)
        }
        else if (UserDetails.Operation == "8") {
            let PRIVELEGE = [];
            EmpAccess.map(x => {
                if (AccessFields[x.key]) {
                    PRIVELEGE.push(x.key);
                }
            })
            console.log(PRIVELEGE);
            // window.alert(JSON.stringify(PRIVELEGE,null,2));
            await CallSaveUserAccess(PRIVELEGE);
        }
    }

    const CallSaveUserAccess = async (PRIVELEGE) => {
        let data = {
            EMPL_ID: UserDetails.id,
            LOGIN_NAME: UserDetails.id,
            PRIVELEGE: PRIVELEGE,
            SR_CODE: UserDetails.SR_CODE
        }
        let result = await CallingAxios(UseSaveUserAccess(data));
        if (result.status) {
            ShowAlert(true, "Employee Access has been updated successfully", "");
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const StatusIdentifier = (key) => {
        switch (key) {
            case "C": return "Active";
            case "D": return "Deputed";
            case "T": return "Transfered";
            case "H": return "RIP";
            case "R": return "Retired";
            case "S": return "Suspended";
            case "J": return "Rejoined";
            case "N": return "Create New"
            default: return "";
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
            setAccessFields(tempDetails);
        }
    }

    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>User Management</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div>
                    <div className="mainWrapper mt-2 mx-3">
                        <div className="wrapperInner">
                            <div className="pageTableContainer">
                                <div className="acknowledgement">
                                    <button className="active imaging px-2">User Management</button>
                                </div>
                                <form onSubmit={OnSubmit}>
                                    {/* <Row>
                                        <Col sm={4}><h4>Sro Office</h4></Col>
                                        <Col sm={8}></Col>
                                    </Row> */}
                                    <Row className="mb-3 mt-2 ">
                                        <Col lg={4}><TableDropDown required={true} onChange={OnChange} options={OperationList} name={"Operation"} keyName={"title"} label={"Action"} errorMessage={""} keyValue={"code"} value={UserDetails.Operation} /></Col>
                                        <Col lg={4} mg={4}></Col>
                                        {!!UserDetails.EMP_STATUS && <Col lg={2} mg={2} style={{ display: 'flex' }} >Status :<p style={{ color: 'red', marginLeft: '5px' }} > {StatusIdentifier(UserDetails.EMP_STATUS)}</p></Col>}
                                    </Row>
                                    {SelectedOperation.SROLocation ? <Row className="mb-3 mt-2 ">
                                        <Col lg={4}><TableDropDown disabled={LoginData.role == "DR" ? false : true} required={true} onChange={OnChange} options={SROList} name={"SR_NAME"} value={UserDetails.SR_NAME} keyName={"SR_NAME"} label={"SRO Office"} errorMessage={""} keyValue={"SR_NAME"} /></Col>
                                    </Row> : null}
                                    <Row className="mb-3 mt-2">
                                        {SelectedOperation.role ? <Col lg={4} className="mt-2"><TableDropDown required={true} onChange={OnChange} options={RoleList} name={"role"} keyName={""} label={"Role"} errorMessage={""} keyValue={""} value={UserDetails.role} /></Col> : null}
                                        {SelectedOperation.name ? <Col lg={4} className="mt-2"> <TableInputText type="text" splChar={false} name="name" value={UserDetails.name} label={"Employee Name"} txtNum={false} errorMessage={""} required={true} disabled={false} dot={false} onChange={OnChange} maxLength={100} /></Col> : null}
                                        {!SelectedOperation.name && UserDetails.Operation != "" ? <Col lg={4} className="mt-2"><TableDropDown required={true} onChange={OnChange} name={"name"} keyName={"EMPL_NAME"} label={"Employee Name"} errorMessage={""} keyValue={"EMPL_NAME"} value={UserDetails.name} options={EmployeeList} /></Col> : null}
                                        {UserDetails.Operation != "" ? <Col lg={4} className="mt-2"><TableInputText disabled={SelectedOperation.id} type="number" splChar={false} name="id" value={UserDetails.id} label={"Employee Id"} errorMessage={""} required={true} dot={false} onChange={OnChange} maxLength={16} /></Col> : null}
                                        {/* {SelectedOperation.AssignLocation && (LoginData.role == 'DR' || (LoginData.role === 'SRO' && ![1, 7].includes(SelectedOperation.op))) ? <Col lg={4} className="mt-2"><TableDropDown required={true} onChange={OnChange} name={"AssignLocation"} keyName={""} label={"Assigning Of Location"} errorMessage={""} keyValue={""} value={UserDetails.AssignLocation} options={AssignLocationList} /></Col> : null} */}
                                        {SelectedOperation.AssignLocation && (LoginData.role == 'DR' || (LoginData.role === 'SRO' && ![1, 7].includes(SelectedOperation.op))) ? <Col lg={4} className="mt-2"> <TableDropDown required={true} onChange={OnChange} name={"AssignLocation"} keyName={""} label={"Assigning of Location"} errorMessage={""} keyValue={""} value={UserDetails.AssignLocation} options={AssignLocationList.map(item => item.SR_NAME)} /></Col> : null}
                                        {SelectedOperation.aadhar ? <Col lg={4} className="mt-2"> <TableInputText type="number" name="aadhar" value={UserDetails.aadhar} label={"Aadhaar Number"} splChar={false} maxLength={12} errorMessage={""} required={true} disabled={false} dot={false} onChange={OnChange} /></Col> : null}
                                        {SelectedOperation.mobile ? <Col lg={4} className="mt-2"> <TableInputText type="number" name="mobile" value={UserDetails.mobile} label={"Mobile Number"} splChar={false} maxLength={10} errorMessage={""} required={true} disabled={false} dot={false} onChange={OnChange} /></Col> : null}
                                        {SelectedOperation.endDate ? <Col lg={4} className="mt-2"><TableSelectDate name="endDate" value={UserDetails.endDate} required={true} disabled={false} onChange={OnChange} errorMessage={""} placeholder={""} label={"Exit Date "} /></Col> : null}
                                        {SelectedOperation.AssignDate ? <Col lg={4} className="mt-2"><TableSelectDate name="AssignDate" value={UserDetails.AssignDate} required={true} disabled={false} onChange={OnChange} errorMessage={""} placeholder={""} label={"Charge Assign Date "} /></Col> : null}
                                        {SelectedOperation.p_num ? <Col lg={4} className="mt-2"> <TableInputText type="text" name="p_num" value={UserDetails.p_num} label={"proceeding Number"} splChar={true} errorMessage={""} required={true} disabled={false} dot={true} onChange={OnChange} maxLength={200} /></Col> : null}
                                        {SelectedOperation.p_date ? <Col lg={4} className="mt-2"><TableSelectDate name="p_date" value={UserDetails.p_date} required={true} disabled={false} onChange={OnChange} errorMessage={""} placeholder={""} label={"proceeding Date "} /></Col> : null}

                                    </Row>
                                    {SelectedOperation.access ? <div>
                                        <Row>
                                            {
                                                EmpAccess.map((singleAccess, index) => {
                                                    if ((singleAccess.key == "ANY_AUTH" || singleAccess.key == "EMPLOYEE" || singleAccess.key == "NOTIFY" || singleAccess.key == "DENOTIFY" || singleAccess.key == "ASSIGNING") && (UserDetails.role == "PANCHYAT SECRETARY" || UserDetails.role == "SENIOR ASSISTANT" || UserDetails.role == "JUNIOR ASSISTANT" || UserDetails.role == "Shroff")) {
                                                        return null;
                                                    }
                                                    if (singleAccess.key == "DENOTIFY" && UserDetails.role == "Sub-Registrar") {
                                                        return null;
                                                    }
                                                    return (
                                                        <Col lg={3} key={index}><span ><input type="checkbox" onChange={(e) => { setAccessFields({ ...AccessFields, [e.target.name]: !AccessFields[e.target.name] }) }} checked={AccessFields[singleAccess.key]} className="me-2" name={singleAccess.key} />{singleAccess.label}</span></Col>
                                                    )
                                                })
                                            }
                                        </Row>
                                    </div> : null}

                                    {UserDetails.Operation != "" ? <Row>
                                        <Col lg={10}></Col>
                                        {
                                            StatusIdentifier(UserDetails.EMP_STATUS) == 'Active' || StatusIdentifier(UserDetails.EMP_STATUS) == "" ?
                                                <Col lg={2}>
                                                    <button className='digital-sign-btn-enable'>{SelectedOperation.label}</button>
                                                </Col> : null
                                        }
                                    </Row> : null}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <pre> {StatusIdentifier(UserDetails.EMP_STATUS) === 'Active' ? "true" : "false"} </pre> */}
            {/* <pre> {StatusIdentifier(UserDetails.EMP_STATUS) =="" ? "true":"false"} </pre> */}
            {/* <pre> {SelectedOperation.label} </pre> */}
            {/* <pre>{JSON.stringify(AccessFields, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(UserDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(ReceivedUser, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(AssignLocationList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(EmployeeList, null, 2)}</pre> */}

        </>
    );
};
export default Employee;