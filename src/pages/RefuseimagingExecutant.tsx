import { useRouter } from "next/router"
import { useEffect, useMemo, useState } from "react";
import styles from '../styles/common.module.scss';
import styles2 from '../styles/pages/ekyc.module.scss';
import Button from "../components/Button";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { getEkycListByRefusalAadhaarNumbers, getSROsList, getrefusalUsersList, getRefusalWitnessList, resetRefusalEKYCListData, resetSroList, resetUsersRefusalList, resetRefuseWitnessList, setGetUsersReqParams, getrefusalDoctstatus } from "../redux/docUsersSlice";
import { get } from 'lodash';
import Image from "next/image";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, ClearInputPopup, Loading, ShowAlert, ShowInputPopup, decryptId, openPdfInNewTab } from "../GenericFunctions";
import { UseGetDocExemptionDetails, UseGetExemptionDetails, getESignBase64, onClickOfrefusalEsignWithoutBundle, onClickOfEsignWithoutBundle, UseGetEndorseSRNames, UseBundlingReport, UseRefuseBundlingReport } from "../axios";
import { Col, Modal, Row } from "react-bootstrap";
import {  DOC_STATUS, PRESENTER_CODES } from "../util/Constants";
import TableInputRadio from "../components/TableInputRadio";
import regType from "../regTypes";
import CheckBox from "../components/CheckBox";
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown";
 
const RefuseEsignforApplication = () => {
 
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const [xmlValue, setXMLValue] = useState('');
    const [show, setShow] = useState(false);
 
    const tabHeaders = ['Presenter', 'Witnesses', 'SRO'];
    const getUsersReqParams = useAppSelector(state => state.docUsers.getUsersReqParams);
    const usersrefusalList = useAppSelector(state => state.docUsers.usersrefusalList);
    const usersrefusalListLoading = useAppSelector(state => state.docUsers.usersrefusalListLoading);
    const usersrefusalListMsg = useAppSelector(state => state.docUsers.usersrefusalListMsg);
    const usersrefusaldoctList = useAppSelector(state => state.docUsers.usersrefusaldoctList);
    const usersrefusaldoctListLoading = useAppSelector(state => state.docUsers.usersrefusaldoctListLoading);
    const usersrefusaldoctListMsg = useAppSelector(state => state.docUsers.usersrefusaldoctListMsg);

    const DeviceStatus = useAppSelector(state => state.KYC.DeviceStatus);
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const loading = useAppSelector((state) => state.common.Loading);
    const witnessrefusalList = useAppSelector(state => state.docUsers.witnessrefusalList);
    const witnessrefusalListLoading = useAppSelector(state => state.docUsers.witnessrefusalListLoading);
    const witnessrefusalListMsg = useAppSelector(state => state.docUsers.witnessrefusalListMsg);
    const sroList = useAppSelector(state => state.docUsers.sroList);
    const sroListLoading = useAppSelector(state => state.docUsers.sroListLoading);
    const sroListMsg = useAppSelector(state => state.docUsers.sroListMsg);
    const getEkycrefusalDataList = useAppSelector(state => state.docUsers.getEkycrefusalDataList);
    const getEkycrefusalDataLoading = useAppSelector(state => state.docUsers.getEkycrefusalDataLoading);
    const getEkycDataMsg = useAppSelector(state => state.docUsers.getEkycDataMsg);
    const [isIRIS, setIsIRIS] = useState("FINGER");
    const [showModal, setShowModal] = useState<any>(false);
    const [esignUrl, setEsignUrl] = useState("");
    const igrsEsign = true;
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
 
    // const [ExemptionStatus, setExemptionStatus] = useState<any>(null);
    const [ExemptionAction, setExemptionAction] = useState<any>({ presenter: false,  witness: false });
    const SelectedKYCDetails = useAppSelector(state => state.KYC.SelectedKYCDetails);
    const [Generated, setGenerated] = useState(false);
    const [SRNameList, setSRNameList] = useState([])
    const [selectEndorsementDetails, setSelectEndorsementDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", P_NAME: "", TRANDESC: "", RDOCT_NO: "", SUBREGISTRAR_NAME: "", SR_CODE: "", APP_ID: "", DESIGNATION: "", DOC_TYPE: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", secType: "", DOC_ASSIGN: '', DOC_PEND: '' })
    const handleClose2 = () => setShowModal(false);
    const handleShow2 = (ob) => setShowModal(ob);
 
 
    const getTabCounts = (list, arr) => (arr.map(d => list.filter(o => {
        const sym = o.CODE.split('-')[0];
        return d.includes(sym)
    }).length));
    const tabCounts = useMemo(() => getTabCounts(usersrefusalList,PRESENTER_CODES), [usersrefusalList]);
    const tabCount2 = useMemo(() => witnessrefusalList.length, [witnessrefusalList]);
    const tabCount3 = useMemo(() => sroList.length, [sroList]);
    const successEKYC = useMemo(() => <div className={styles2.EKYCDone}><Image alt="Image" src={'/card/images/checkmark.svg'} height={24} width={24} /><span>eSign Done</span></div>, []);
    const [FieldName, setFieldName] = useState("esignRequest");
 
    console.log(tabCounts);
   
    const dispatch = useAppDispatch();
 
    const redirect = (path) => {
        setTimeout(() => {
            router.push(`/${path}`);
        }, 0);
    }
    // console.log(req.query,'oiuytrsdfgcvcvcv' )
 
    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "VSWSDetails") {
            let data: any = { ...InputPopupMemory.passData };
            data['aadharNo'] = InputPopupMemory.result.aadhar;
            console.log(data);
 
            handleShow2(data);
            ClearInputPopup();
        }
    }, [InputPopupMemory])
 
    useEffect(() => {
        if (Object.keys(getUsersReqParams).length) {
            dispatch(getrefusalUsersList(getUsersReqParams));
            dispatch(getRefusalWitnessList(getUsersReqParams));
            dispatch(getSROsList(getUsersReqParams.SR_CODE));
            dispatch(getEkycListByRefusalAadhaarNumbers(getUsersReqParams));
            dispatch(getrefusalDoctstatus(getUsersReqParams));
        } else { redirect('RefuseadmissionofExecution') }
 
        return () => {
            dispatch(setGetUsersReqParams({}));
            dispatch(resetUsersRefusalList());
            dispatch(resetRefuseWitnessList());
            dispatch(resetSroList());
            dispatch(resetRefusalEKYCListData());
        }
    }, []);
 
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
 
    useEffect(() => {
        if (witnessrefusalListMsg) {
            if (witnessrefusalListMsg !== 'success') {
                ShowAlert(false, witnessrefusalListMsg, '');
            }
        }
    }, [witnessrefusalListMsg])
 
    useEffect(() => {
        if (usersrefusalListMsg) {
            if (usersrefusalListMsg !== 'success') {
                ShowAlert(false, usersrefusalListMsg, '');
            }
        }
    }, [usersrefusalListMsg])
 
    useEffect(() => {
        if (witnessrefusalListLoading || usersrefusalListLoading || sroListLoading || getEkycrefusalDataLoading) {
            if (!loading.enable) {
                Loading(true);
            }
        } else {
            if (loading.enable) {
                Loading(false);
            }
        }
    }, [witnessrefusalListLoading, usersrefusalListLoading, sroListLoading, getEkycrefusalDataLoading]);
 
    useEffect(() => {
        if (xmlValue) {
            if (igrsEsign) {
                let ID: any = document.getElementById('igrs_input');
                ID.click();
            } else {
                let ID = document.getElementById('xmlInput');
                ID.click();
            }
        }
    }, [xmlValue])
 
    // const getESignData = async (userData: any) => {
    //     Loading(true);
    //     handleClose2();
    //     let data: any = {
    //         'sroCode': getUsersReqParams.SR_CODE,
    //         'bookNo': getUsersReqParams.BOOK_NO,
    //         'documentNo': getUsersReqParams.DOCT_NO,
    //         'registedYear': getUsersReqParams.REG_YEAR,
    //         'code': userData.WITNESS_NAME ? 'WT' : userData.CODE ? userData.CODE : 'OF',
    //         'ec_number': userData.WITNESS_NUMBER ? userData.WITNESS_NUMBER : userData.EC_NUMBER,
    //         'authmode': isIRIS === 'FINGER' ? 2 : 3,
    //         'name': userData.WITNESS_NAME ? userData.WITNESS_NAME : userData.NAME ? userData.NAME : userData.SUBREGISTRAR_NAME,
    //         'location': CheckStorageData(['loginDetails'])[0].SR_NAME,
    //         'igrsEsign': igrsEsign,
    //         'applicationId': JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID
    //     };
    //     if (data.code === 'OF') {
    //         data['emplId'] = userData.EMPL_ID;
    //     }
    //     if (userData.DESIGNATION == "PANCHYAT SECRETARY") {
    //         data['aadharNo'] = userData.aadharNo;
    //     }
    //     let ar = CheckStorageData(["SelectedPendingEsign"]);
    //     const result: any = await onClickOfrefusalEsignWithoutBundle(data);
    //     console.log(result,"result")
    //     if (result.message) {
    //         ShowAlert(false, result.message, '');
    //     }
 
    //     else {
    //         if (igrsEsign) {
    //             let a: any = decryptId(result.data.data.esignRequestData);
    //             // let a: any = RefusaldecryptId(result?.data?.data?.esignRequestData);
    //             a = JSON.parse(a);
    //             data.txnid = a.rrn;
    //             setEsignUrl(result.data.data.esignUrl);
    //             setXMLValue(result.data.data.esignRequestData);
    //             // setTimeout(() => {
    //             //     let ID:any = document.getElementById('igrs_input');
    //             //     alert(result.data.data);
    //             //     alert(`${xmlValue}`);
    //             //     ID.click();
    //             // }, 0);
    //         } else {
    //             console.log(result)
    //             data.rrn = result.data.data.rrn;
    //             data.txnid = result.data.data.txnid;
    //             setXMLValue(atob(result.data.data.esignrequest));
    //             // setTimeout(() => {
    //             //     let ID = document.getElementById('xmlInput');
    //             //     ID.click();
    //             // }, 0)
    //         }
    //         localStorage.setItem('esignData', JSON.stringify(data));
 
    //     }
 
    //     Loading(false);
    // }
    const getESignData = async (userData: any) => {
        Loading(true);
        handleClose2();
        let data: any = {
            'sroCode': getUsersReqParams.SR_CODE,
            'bookNo': getUsersReqParams.BOOK_NO,
            'documentNo': getUsersReqParams.DOCT_NO,
            'registedYear': getUsersReqParams.REG_YEAR,
            'code': userData.WITNESS_NAME ? 'WT' : userData.CODE ? userData.CODE : 'OF',
            'ec_number': userData.WITNESS_NUMBER ? userData.WITNESS_NUMBER : userData.EC_NUMBER,
            'authmode': isIRIS === 'FINGER' ? 2 : 3,
            'name': userData.WITNESS_NAME ? userData.WITNESS_NAME : userData.NAME ? userData.NAME : userData.SUBREGISTRAR_NAME,
            'location': CheckStorageData(['loginDetails'])[0].SR_NAME,
            'igrsEsign': igrsEsign,
            'applicationId': JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID
        };
        if (data.code === 'OF') {
            data['emplId'] = userData.EMPL_ID;
        }
        if (userData.DESIGNATION == "PANCHYAT SECRETARY") {
            data['aadharNo'] = userData.aadharNo;
        }
        let ar = CheckStorageData(["SelectedPendingEsign"]);
        const result: any = ar[0].DOC_BUNDLE === 'Y' ? await getESignBase64(data) : await onClickOfrefusalEsignWithoutBundle(data);
        if (result.message) {
            ShowAlert(false, result.message, '');
        } else {
            console.log("API RESP =", result.data);
            // window.alert(JSON.stringify(result.data,null,2));
            if (ar[0].DOC_BUNDLE === 'Y') {
                if (igrsEsign) {
                    let a: any = decryptId(result.data.data.esignRequestData);
                    a = JSON.parse(a);
                    data.txnid = a.rrn;
                    setEsignUrl(result.data.data.esignUrl);
                    setXMLValue(result.data.data.esignRequestData);
                    // setTimeout(() => {
                    //     let ID:any = document.getElementById('igrs_input');
                    //     alert(result.data.data);
                    //     alert(`${xmlValue}`);
                    //     ID.click();
                    // }, 0);
                } else {
                    // console.log(result)
                    data.rrn = result.data.data.rrn;
                    data.txnid = result.data.data.txnid;
                    setXMLValue(atob(result.data.data.esignrequest));
                    // setTimeout(() => {
                    //     let ID = document.getElementById('xmlInput');
                    //     ID.click();
                    // }, 0)
                }
            } else {
                if (igrsEsign) {
                    setEsignUrl(result?.data?.data?.esignPostUrl);
                    setXMLValue(result?.data?.data?.eSignRequest);
                    data.txnid = result?.data?.data?.txnid;
                    setFieldName(result?.data?.data?.fieldName);
                } else {
                    data.txnid = result?.data?.txnid;
                    setXMLValue(atob(result?.data?.eSignRequest));
                    setFieldName(result?.data?.data?.fieldName);
                }
            }
            localStorage.setItem('esignData', JSON.stringify(data));
            sessionStorage.setItem('esignData', JSON.stringify(data));
 
 
        }
 
        Loading(false);
    }
 
    const IsatList1PartyVerified = (TRAN_MAJ_CODE: string, PartyType: string) => {
        // console.log("===================================starting==========================");
 
        // console.log("TRAN_MAJ_CODE", TRAN_MAJ_CODE);
        // console.log("PartyType", PartyType);
 
        let RegType: any = regType?.WithoutDoc?.find(x => x.TRAN_MAJ_CODE == TRAN_MAJ_CODE);
        // console.log("RegType", RegType);
 
        let partyCode = PartyType == "1" ? RegType?.PARTY1_CODE : RegType?.PARTY2_CODE;
        // console.log("partyCode", partyCode);
        // console.log("usersList length", usersList?.length);
        // console.log("getEkycrefusalDataList length", getEkycrefusalDataList?.length);
 
        let status = false;
        usersrefusalList?.map((singleUser: any, i: number) => {
            // console.log("userIndex:", i);
            const singleUserPARTY_TYPE = singleUser?.CODE?.split('-')[0];
            if (singleUserPARTY_TYPE == partyCode) {
                getEkycrefusalDataList?.map((singleEkycData: any, j: number) => {
                    // console.log("dataIndex: ", `${i}.${j}`);
 
                    if (singleEkycData?.AADHAR == singleUser?.AADHAR) {
                        // console.log("caught it Ekyc");
                        status = true;
                    }
                })
 
            }
        })
        // console.log("===================================ended==========================");
        // console.log("returning", status);
 
        return status;
    }
 
    const IsatList1WitnessVerified = () => {
        // console.log("===================================starting==========================");
 
        let status = false;
        witnessrefusalList?.map((singleUser: any, i: number) => {
            // console.log("userIndex:", i);
            getEkycrefusalDataList?.map((singleEkycData: any, j: number) => {
                // console.log("dataIndex: ", `${i}.${j}`);
                if (singleEkycData?.AADHAR == singleUser?.AADHAR) {
                    // console.log("caught it");
                    status = true;
                }
            })
        })
        // console.log("===================================ended==========================");
        return status;
    }
 
    const logicToShowSave = (wList, uList, EList) => {
        const officerCheck = !!EList.filter(e => e.SR_ESIGN === 'Y').length;
        const witnessCheck = ExemptionAction.witness == true ? true : wList.every(e => EList.filter(w => `${w.AADHAR}` == `${e.AADHAR}` && w.ESIGN === 'Y').length);
        let RegType: any = regType?.WithoutDoc?.find(x => x.TRAN_MAJ_CODE == SelectedKYCDetails.TRAN_MAJ_CODE);
        // const usersCheck = uList.map(e => {
        //     if ((e.PARTY_TYPE == RegType?.PARTY1_CODE && ExemptionAction.executant) || (e.PARTY_TYPE == RegType?.PARTY2_CODE && ExemptionAction.claimants)) {
        //         //bypasses the execumted user. dont do anything here. kept condition for future changes.
        //     }
        //     else {
        //         EList.filter(w => `${w.AADHAR}` == `${e.AADHAR}` && w.ESIGN === 'Y' && w.CODE === e.CODE && w.EC_NUMBER == e.EC_NUMBER).length
        //     }
        // });
        let userLength = 0;
        uList.map((singleUser: any) => {
            const singleUserPARTY_TYPE = singleUser?.CODE?.split('-')[0];
            if ((singleUserPARTY_TYPE == RegType?.PARTY1_CODE && ExemptionAction.presenter) || (singleUserPARTY_TYPE == RegType?.PARTY2_CODE && ExemptionAction.presenter)) {
                //dont count that user
            } else {
                userLength = userLength + 1;
            }
        })
        let witnessLength = 0;
        if (ExemptionAction.witness == false || IsatList1WitnessVerified()) {
            witnessLength = wList.filter(w => w.WITNESS_NAME).length
        }
        let usersCheck = ((userLength + witnessLength) <= EList.length) ? true : false;
        return officerCheck && witnessCheck && usersCheck
    }
 
    const showSave = useMemo(() => logicToShowSave(witnessrefusalList, usersrefusalList, getEkycrefusalDataList), [witnessrefusalList, getEkycrefusalDataList, usersrefusalList, ExemptionAction]);
 
    useEffect(() => {
        if (show) {
            console.log('qwertyuiop');
                                   
            // window.open(`${process.env.BACKEND_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/signedRefusalCor.pdf`, '_blank'); 
            if (usersrefusalList[0].ESIGN=='Y' || usersrefusalList[1].ESIGN=='Y' || usersrefusalList[2].ESIGN=='Y'){
                window.open(`${process.env.BACKEND_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/signedRefusalCor.pdf`, '_blank');
            } 
            else{
                window.open(`${process.env.BACKEND_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/refusalCor.pdf`, '_blank');
            }
                setTimeout(() => {
                handleClose();
            }, 0)
        }
    }, [show])
 
    useEffect(() => {
        if (SelectedKYCDetails?.TRAN_MAJ_CODE) {
            CallDocExemptionDetails(SelectedKYCDetails.APP_ID);
        }
 
        // if (SelectedKYCDetails?.TRAN_MAJ_CODE) {
        //     CallExemptionDetails(SelectedKYCDetails);
        // }
 
        // if ((((SelectedKYCDetails?.TRAN_MAJ_CODE == "01" || SelectedKYCDetails?.TRAN_MAJ_CODE == "02")&&SelectedKYCDetails?.OPERATOR == "TIDCO")||(SelectedKYCDetails?.TRAN_MAJ_CODE != "01" && SelectedKYCDetails?.TRAN_MAJ_CODE != "02")))
        // {
        //     CallExemptionDetails(SelectedKYCDetails);
        // }
    }, [SelectedKYCDetails]);
 
    const CallDocExemptionDetails = async (data: any) => {
        // window.alert(JSON.stringify(data,null,2));
        console.log("calling", data);
        let result = await UseGetDocExemptionDetails(data);
        console.log("received", result);
 
        if (result.status) {
            // setExemptionStatus(result.data)
            setExemptionAction(result.data)
        }
    }
 
    const CallExemptionDetails = async (data: any) => {
        // window.alert(JSON.stringify(data,null,2));
        console.log("calling", data);
        let result = await UseGetExemptionDetails(data);
        console.log("received", result);
 
        if (result.status) {
            // setExemptionStatus(result.data)
        }
    }
 
    const ShowAadharInputBox = async (passData: any) => {
        let inputs = [
            { type: "label", label: "VSWS Name :" + passData.SUBREGISTRAR_NAME, },
            { name: "aadhar", type: "aadhar", label: "Aadhar Number", required: true, maxLength: 12 },
            //   { name: "name", type: "text", label: "Nominee Name", maxLength: 50, required: true, txtNum: false, splChar:false, dot:false },
        ];
        ShowInputPopup("VSWS Details", inputs, "VSWSDetails", passData);
    }
    // const CallUseGetEndorseSRNames = async (SR_CODE) => {
    //     let data = {
    //         sr_code: SR_CODE
    //     }
    //     let result = await CallingAxios(UseGetEndorseSRNames(data));
    //     if (result.status) {
    //         setSRNameList(result.data)
    //     }
    // }
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...sroList }
        if (addname == "SUBREGISTRAR_NAME") {
            let selected = sroList.find(x => x.SUBREGISTRAR_NAME == addValue)
            TempDetails = { ...TempDetails, DESIGNATION: selected.DESIGNATION }
            setGenerated(false);
        }
        setSelectEndorsementDetails({ ...TempDetails, [addname]: addValue });
    }
 
    const CallBundlingReport = async () => {
        let data: any = {
            sroCode: getUsersReqParams.SR_CODE,
            documentNo: getUsersReqParams.DOCT_NO,
            registedYear: getUsersReqParams.REG_YEAR,
            bookNo: getUsersReqParams.BOOK_NO,
            registrarType: selectEndorsementDetails.DESIGNATION,
            registrarName: selectEndorsementDetails.SUBREGISTRAR_NAME,
            applicationId: selectEndorsementDetails.APP_ID,
            secType: "none"
        }
        let result: any = await CallingAxios(UseRefuseBundlingReport(data));
 
        if (result.status) {
            setGenerated(true)
            let base64Data = result.data.dataBase64;
            // await CallUpdateCashApplicationStatus(selectEndorsementDetails, "Status Update Failed", "B", "The Bundling Process has been Successfully Completed", "/admissionofExecution");
            // setTimeout(() => {
            openPdfInNewTab(base64Data);
            dispatch(getrefusalDoctstatus(getUsersReqParams));

            // }, 4000);
 
        }
    }
 
 
//     const [testesign,setTestEsign]=useState('');
// let esignstatustest=localStorage.getItem('esignstatus');
// if(esignstatustest){
//     setTestEsign(esignstatustest);
//     localStorage.removeItem('esignstatus');
   
// }
// console.log(testesign,'poiuytrertyui');
 
    return (
        <div style={{ display: 'flex', width: '100%' }}>
            {/* <MyVTab /> */}
            <Modal show={!!showModal} onHide={handleClose2} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Device Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
 
                    {
                        !!showModal && <div className={styles2.formstyle}>
                            <TableInputRadio options={[
                                { 'label': 'IRIS', 'value': "IRIS" },
                                { 'label': 'Finger Print', 'value': "FINGER" }]} name='isIRIS' onChange={(e) => setIsIRIS(e.target.value)} keyName="label" keyValue="value" required={false} defaultValue={isIRIS} />
                            <div className={styles2.buttonDiv}>
                                <Button btnName="Capture" onClick={() => {
                                    getESignData({ ...showModal });
 
                                }} type="button" />
                                <Button btnName="Cancel" onClick={handleClose2} type="button" />
                            </div>
                        </div>
                    }
                    <div>
                    </div>
                </Modal.Body>
            </Modal>
            <div style={{ width: '100%' }}>
                {/* <MyTab /> */}
                <div className={`pageMainWrap innerpage ${loading.enable ? styles.disableContainer : ''}`} style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                            {!(usersrefusaldoctList[0]?.DOC_RCORS =="Y") ? <h4>Refusal Endorsement</h4>: <h4>Refusal eSign</h4>}
                            </div>
                            {/* <div style={{ marginLeft: '10px' }}>
                                {ExemptionStatus && ExemptionStatus?.executants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "1") == false ? <CheckBox checked={ExemptionAction.executants} label={"Excemption of Executants"} name={"executants"} onChange={() => { setExemptionAction({ ...ExemptionAction, executants: !ExemptionAction.executants }); setActiveTab(0) }} /> : null}
                                {ExemptionStatus && ExemptionStatus?.claimants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2") == false ? <CheckBox checked={ExemptionAction.claimants} label={"Excemption of Claimants"} name={"claimants"} onChange={() => { setExemptionAction({ ...ExemptionAction, claimants: !ExemptionAction.claimants }); setActiveTab(0) }} /> : null}
                                {ExemptionStatus && ExemptionStatus?.witness == false &&  IsatList1WitnessVerified() == false ? <CheckBox checked={ExemptionAction.witness} label={"Excemption of Witnesses"} name={"witness"} onChange={() => { setExemptionAction({ ...ExemptionAction, witness: !ExemptionAction.witness }); setActiveTab(0) }} /> : null}
                            </div> */}
                            {/* && testesign =='false' */}
                            {/* .DOC_RCORS=='Y' */}
                          {/* {!Generated ? */}
                          
                          {!(usersrefusaldoctList[0]?.DOC_RCORS =="Y") ?

                           <div className="p-3" >
                                <Row>
                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                        <TableInputText type="number" name="csnumber" value={getUsersReqParams.DOCT_NO} label={"CS Number"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                        <TableInputText type="number" name="BookNo" value={getUsersReqParams.BOOK_NO} label={"Book No."} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                        <TableInputText type="number" name="RegYear" value={getUsersReqParams.REG_YEAR} label={"Reg Year"} required={true} disabled={true} onChange={onChangeHandlerInputs} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={3} xs={12} className="mb-3" style={{ color: "red", borderColor: "red" }}>
                                        <TableDropDown required={true} onChange={onChangeHandlerInputs} options={sroList} name={"SUBREGISTRAR_NAME"} keyName={"SUBREGISTRAR_NAME"} keyValue={"SUBREGISTRAR_NAME"} label={"Sub Registrar Name"} errorMessage={""} disabled={false} value={selectEndorsementDetails.SUBREGISTRAR_NAME} />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={2} md={2} xs={12} className="mb-3">
                                    </Col>
                                    <Col lg={10} md={8} xs={12} className="mb-3">
                                        <div className="pageNextBtn" >
 
                                            {/* {selectEndorsementDetails.SUBREGISTRAR_NAME && <button className="next m-3" onClick={() => CallEndrosementReport()} > Generate</button>} */}
                                            {selectEndorsementDetails.SUBREGISTRAR_NAME && <button className="nextendors m-3" onClick={() => CallBundlingReport()} > Generate</button>}
                                        </div>
                                    </Col>
                                </Row>
                            </div>
:
                             
                            <div>
                            <div className={styles.tabheaders}>
                                {
                                    tabHeaders.map((val, index) => {
                                        return (
                                            <>
                                                {( (val == 'Presenter' && !ExemptionAction.Presenter ) || (val == 'Witnesses' && !ExemptionAction.witness) || val == 'SRO') ?
                                                    <div key={index} className={activeTab === index ? styles.active : ''} onClick={() => {
                                                        setActiveTab(index);
                                                    }}>{val} <span>{index === 0 ? tabCounts.reduce((acc,current) => acc + current,0) : index === 1 ? tabCount2 : tabCount3}</span></div>
                                                    : null}
                                            </>
                                        )
                                    })
                                }
                            </div>
                            <table className={`responsive-table ${styles2.tableStyle}`}>
                                <tbody>
                                    <tr>
                                        <th>Name</th>
                                        <th>Capture</th>
                                    </tr>
                                    {
                                        (activeTab < 1 ? usersrefusalList.filter(o => {
                                            const sym = o.CODE.split('-')[0];
                                            return activeTab === 0 && PRESENTER_CODES.includes(sym)
                                            // o.CODE.includes(activeTab === 0 ? 'EX' : 'CL')
                                        }) : activeTab === 1 ? witnessrefusalList : sroList).map(((o, index) => {
                                            const aad_data = activeTab <= 1 ? getEkycrefusalDataList.filter(g => activeTab < 1 ? (`${g.AADHAR}` === `${o.AADHAR}` && o.EC_NUMBER == g.EC_NUMBER && o.CODE == g.CODE) : `${g.AADHAR}` === `${o.AADHAR}`) : getEkycrefusalDataList.filter(g => g.SR_ESIGN === 'Y');
                                            // alert(aad_data)
                                            return (
                                                <tr key={index}>
                                                    <td><span>{o[activeTab < 1 ? 'A_NAME' : activeTab === 1 ? 'WITNESS_NAME' : 'SUBREGISTRAR_NAME']}</span></td>
 
                                                    <td>
                                                        {
                                                            aad_data.length && ((activeTab < 2 && get(aad_data[0], 'ESIGN', '') === 'Y') || activeTab > 1) ? successEKYC :
 
                                                           
                                                                <Button btnName="eSign" type="button" color="#8B0000" onClick={() => {
                                                                    console.log(o);
                                                                    if (o.DESIGNATION == "PANCHYAT SECRETARY") {
                                                                        ShowAadharInputBox(o);
                                                                    }
                                                                    else {
                                                                        handleShow2({ ...o });
                                                                    }
 
                                                                }} />
                                                               
 
                                                        }
 
                                                    </td>
                                                </tr>
                                            )
                                        }))
                                    }
                                </tbody>
                            </table>
                            <div className={styles2.buttonDiv}>
                                <Button btnName="Back" onClick={() => { redirect('/RefuseadmissionofExecution') }} type='button' color="#4D4D4D" />
                                <Button btnName="Preview" onClick={handleShow} type='button' />
                                {showSave && <Button btnName="Save" onClick={() => {
                                    CallUpdateCashApplicationStatus(getUsersReqParams, 'Status Update Failed', DOC_STATUS.DOC_ESIGN, 'Status Update Successfull', '/RefuseadmissionofExecution')
                                }} type="button" color="#28a745" />}
                            </div>
                            </div>
                            }
 
                        </div>
                    </div>
                </div>
                <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                    action={`${process.env.ESIGN_PAGE}`}>
                    <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                    <input type="hidden" name="msg"
                        value={xmlValue} />
                </form>
                {/* <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST" encType="multipart/form-data" >
                    <input type="hidden" id="esignRequest" name="esignRequest" value={xmlValue} />
                    <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                </form> */}
                <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST"  >
                    <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                    <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                </form>
 
                {/* <Modal show={show} onHide={handleClose} size="xl" centered={false} className={styles2.modalDiv}>
                    <Modal.Header closeButton>
                        <Modal.Title>Signed Document</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {
                            show ? <iframe src={`${process.env.FILES_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/${CheckStorageData(['SelectedPendingEsign'])[0].DOC_BUNDLE === 'Y' ? 'signedBundledDocument' : 'signedEndorsementDocument'}.pdf`} /> : ''
                        }
                    </Modal.Body>
                </Modal> */}
 
                <pre>{JSON.stringify(usersrefusaldoctList[0], null, 2)}</pre>
                {/* <pre>{JSON.stringify(getUsersReqParams, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(ExemptionStatus, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(SelectedKYCDetails, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(usersList,null,2)}</pre> */}
                {/* <pre>{JSON.stringify(getEkycrefusalDataList,null,2)}</pre> */}
                {/* <pre>{JSON.stringify(witnessrefusalList)}</pre> */}
            </div>
        </div>
    )
}
 
export default RefuseEsignforApplication;