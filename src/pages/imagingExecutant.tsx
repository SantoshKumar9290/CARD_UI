import { useRouter } from "next/router"
import { useEffect, useMemo, useState } from "react";
import styles from '../styles/common.module.scss';
import styles2 from '../styles/pages/ekyc.module.scss';
import Button from "../components/Button";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { getEkycListByAadhaarNumbers, getSROsList, getUsersList, getWitnessList, resetEKYCListData, resetSroList, resetUsersList, resetWitnessList, setGetUsersReqParams } from "../redux/docUsersSlice";
import { get } from 'lodash';
import Image from "next/image";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, ClearInputPopup, Loading, ShowAlert, ShowInputPopup, decryptId, encryptData } from "../GenericFunctions";
import { UseGetDocExemptionDetails, UseGetExemptionDetails, getESignBase64, getOCIParties, onClickOfEsignWithoutBundle } from "../axios";
import Stepper from "../components/Stepper";
import { Alert, Modal } from "react-bootstrap";
import { CLAMAINT_CODES, DOC_STATUS, EXECUTANT_CODES } from "../util/Constants";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import TableInputRadio from "../components/TableInputRadio";
import regType from "../regTypes";
import CheckBox from "../components/CheckBox";
import MutationCertificateModal from "../components/MutationCertificateModal";
import { QRCode } from "antd";

const EsignforApplication = () => {

    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const [xmlValue, setXMLValue] = useState('');
    const [show, setShow] = useState(false);
    const [FieldName, setFieldName] = useState("esignRequest");

    const tabHeaders = ['Executants', 'Claimants', 'Witnesses', 'SRO'];
    const getUsersReqParams = useAppSelector(state => state.docUsers.getUsersReqParams);
    const usersList = useAppSelector(state => state.docUsers.usersList);
    const usersListLoading = useAppSelector(state => state.docUsers.usersListLoading);
    const usersListMsg = useAppSelector(state => state.docUsers.usersListMsg);
    const DeviceStatus = useAppSelector(state => state.KYC.DeviceStatus);
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const loading = useAppSelector((state) => state.common.Loading);
    const witnessList = useAppSelector(state => state.docUsers.witnessList);
    const witnessListLoading = useAppSelector(state => state.docUsers.witnessListLoading);
    const witnessListMsg = useAppSelector(state => state.docUsers.witnessListMsg);
    const sroList = useAppSelector(state => state.docUsers.sroList);
    const sroListLoading = useAppSelector(state => state.docUsers.sroListLoading);
    const sroListMsg = useAppSelector(state => state.docUsers.sroListMsg);
    const getEkycDataList = useAppSelector(state => state.docUsers.getEkycDataList);
    const getEkycDataLoading = useAppSelector(state => state.docUsers.getEkycDataLoading);
    const getEkycDataMsg = useAppSelector(state => state.docUsers.getEkycDataMsg);
    const [isIRIS, setIsIRIS] = useState("FINGER");
    const [faceIdXmalValue, setFaceIdXmlValue] = useState('');
    const [facialName, setFacialName] = useState('');
    const [EcNumber,setEcNumber] = useState('');
    const [EcCode,setEcCode] = useState('');
    const [showModal, setShowModal] = useState<any>(false);
    const [esignUrl, setEsignUrl] = useState("");
    const igrsEsign = true;
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const [txnIdValue, setTxnIdValue] = useState('');
    const [retriggerFacialFetch, setRetriggerFacialFetch] = useState(false);
    const [ociParties, setOciParties] = useState([])

 
    // const [ExemptionStatus, setExemptionStatus] = useState<any>(null);
    const [ExemptionAction, setExemptionAction] = useState<any>({ executants: false, claimants: false, witness: false });
    const SelectedKYCDetails = useAppSelector(state => state.KYC.SelectedKYCDetails);

    const handleClose2 = () =>{
         if (isIRIS === 'FACIAL') {
        setRetriggerFacialFetch(true);
    } 
    setShowModal(false)
    setIsIRIS("FINGER");
};

    const handleShow2 = (ob) => setShowModal(ob);


    const getTabCounts = (list, arr) => (arr.map(d => list.filter(o => {
        const sym = o.CODE.split('-')[0];
        return d.includes(sym)
    }).length));
    const tabCounts = useMemo(() => getTabCounts(usersList, [EXECUTANT_CODES, CLAMAINT_CODES]), [usersList]);
    const tabCount2 = useMemo(() => witnessList.length, [witnessList]);
    const tabCount3 = useMemo(() => sroList.length, [sroList]);
    const successEKYC = useMemo(() => <div className={styles2.EKYCDone}><Image alt="Image" src={'/card/images/checkmark.svg'} height={24} width={24} /><span>eSign Done</span></div>, []);

    const dispatch = useAppDispatch();

    const redirect = (path) => {
        setTimeout(() => {
            router.push(`/${path}`);
        }, 0);
    }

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
    if (retriggerFacialFetch && Object.keys(getUsersReqParams).length) {
        dispatch(getUsersList(getUsersReqParams));
        dispatch(getWitnessList(getUsersReqParams));
        dispatch(getSROsList(getUsersReqParams.SR_CODE));
        dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
        setRetriggerFacialFetch(false);
    }
}, [retriggerFacialFetch]);

    useEffect(() => {
        if (Object.keys(getUsersReqParams).length) {
            dispatch(getUsersList(getUsersReqParams));
            dispatch(getWitnessList(getUsersReqParams));
            dispatch(getSROsList(getUsersReqParams.SR_CODE));
            dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
            getOCIPartyDetails();
        } else { redirect('admissionofExecution') }

        return () => {
            dispatch(setGetUsersReqParams({}));
            dispatch(resetUsersList());
            dispatch(resetWitnessList());
            dispatch(resetSroList());
            dispatch(resetEKYCListData());
        }
    }, []);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(() => {
        if (witnessListMsg) {
            if (witnessListMsg !== 'success') {
                ShowAlert(false, witnessListMsg, '');
            }
        }
    }, [witnessListMsg])

    useEffect(() => {
        if (usersListMsg) {
            if (usersListMsg !== 'success') {
                ShowAlert(false, usersListMsg, '');
            }
        }
    }, [usersListMsg])

    useEffect(() => {
        if (witnessListLoading || usersListLoading || sroListLoading || getEkycDataLoading) {
            if (!loading.enable) {
                Loading(true);
            }
        } else {
            if (loading.enable) {
                Loading(false);
            }
        }
    }, [witnessListLoading, usersListLoading, sroListLoading, getEkycDataLoading]);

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

    useEffect(() => {
        if (isIRIS === 'FACIAL') {
            getESignData({ ...showModal });
            
        }
    }, [isIRIS]);

    // const GetValidateQrdata = async (data: any) => {
    //    let result = await CallingAxios(UseGetValidateESignQrdata(data));
    //     if (result.status === true) {
    //         if (result.data && result.data[0].STATUS === 'Y') {
    //             return result.data;
    //         }
    //         else {
    //             ShowAlert(false, 'Data mismatch', "");
    //             // handleClose();
    //             // setIsIRIS('FINGER');
    //         }
    //     }
    // }

    const getESignData = async (userData: any) => {

        {
            if (isIRIS === 'FACIAL') {
                let facialdata: any = {
                    'sroCode': getUsersReqParams.SR_CODE,
                    'bookNo': getUsersReqParams.BOOK_NO,
                    'documentNo': getUsersReqParams.DOCT_NO,
                    'registedYear': getUsersReqParams.REG_YEAR,
                    'code': userData.WITNESS_NAME ? 'WT' : userData.CODE ? userData.CODE : 'OF',
                    'ec_number': userData.WITNESS_NUMBER ? userData.WITNESS_NUMBER : userData.EC_NUMBER,
                    // 'authmode': isIRIS === 'FINGER' ? 2 : 3,
                    'authmode': 4,
                    'name': userData.WITNESS_NAME ? userData.WITNESS_NAME : userData.NAME ? userData.NAME : userData.SUBREGISTRAR_NAME,
                    'location': CheckStorageData(['loginDetails'])[0].SR_NAME,
                    'igrsEsign': igrsEsign,
                    'applicationId': JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID
                    
                };
                if (facialdata.code === 'OF') {
                    facialdata['emplId'] = userData.EMPL_ID;
                }
                if (userData.DESIGNATION == "PANCHYAT SECRETARY") {
                    facialdata['aadharNo'] = userData.aadharNo;
                }
                let ar1 = CheckStorageData(["SelectedPendingEsign"]);
                const facialresult: any = ar1[0].DOC_BUNDLE === 'Y' ? await CallingAxios(getESignBase64(facialdata)) : await CallingAxios(onClickOfEsignWithoutBundle(facialdata));
                console.log(facialresult, "facialresult123");
                if (facialresult.status) {
                    Loading(false);
                    setTxnIdValue(facialresult.data.data.txnid);
                   
                    setFaceIdXmlValue(facialresult.data.data.eSignRequest);
                    setFacialName(userData.WITNESS_NAME ? userData.WITNESS_NAME : userData.NAME ? userData.NAME : userData.SUBREGISTRAR_NAME);
                    setEcNumber(userData.WITNESS_NUMBER ? userData.WITNESS_NUMBER : userData.EC_NUMBER);
                    setEcCode(userData.WITNESS_NAME ? 'WT' : userData.CODE ? userData.CODE : 'OF')
                    // let data ={
                    //     SR_CODE: getUsersReqParams.SR_CODE,
                    //     BOOK_NO: getUsersReqParams.BOOK_NO,
                    //     DOCT_NO: getUsersReqParams.DOCT_NO,
                    //     REG_YEAR: getUsersReqParams.REG_YEAR,
                    //     name: userData.WITNESS_NAME ? userData.WITNESS_NAME : userData.NAME ? userData.NAME : userData.SUBREGISTRAR_NAME,
                    //     applicationId: JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID,
                    //     ec_number:userData.WITNESS_NUMBER ? userData.WITNESS_NUMBER : userData.EC_NUMBER,
                    //     txnid: String(facialresult.data.data.txnid),
                    //     code:userData.WITNESS_NAME ? 'WT' : userData.CODE ? userData.CODE : 'OF'
                    // }
                    // GetValidateQrdata(data);

                }

                return;

            }

        }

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
        const result: any = ar[0].DOC_BUNDLE === 'Y' ? await getESignBase64(data) : await onClickOfEsignWithoutBundle(data);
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
        // console.log("getEkycDataList length", getEkycDataList?.length);

        let status = false;
        usersList?.map((singleUser: any, i: number) => {
            // console.log("userIndex:", i);
            const singleUserPARTY_TYPE = singleUser?.CODE?.split('-')[0];
            if (singleUserPARTY_TYPE == partyCode) {
                getEkycDataList?.map((singleEkycData: any, j: number) => {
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
        witnessList?.map((singleUser: any, i: number) => {
            // console.log("userIndex:", i);
            getEkycDataList?.map((singleEkycData: any, j: number) => {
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

    const [regTypeCode, setRegTypeCode] = useState<any>(null);

    useEffect(() => {
        const selectedEsign = CheckStorageData(['SelectedPendingEsign'])[0].TRAN_MAJ_CODE;
        setRegTypeCode(selectedEsign)
    }, []);

    const getOCIPartyDetails = async() =>{
        const id = CheckStorageData(['SelectedPendingEsign'])[0].APP_ID
        const response = await CallingAxios(getOCIParties(id))
        if(response.data.length > 0){
            setOciParties(response.data)
        }
    }
    const logicToShowSave = (wList, uList, EList) => {
        const officerCheck = !!EList.filter(e => e.SR_ESIGN === 'Y').length;
        const witnessCheck = ExemptionAction.witness == true ? true : wList.every(e => EList.filter(w => `${w.AADHAR}` == `${e.AADHAR}` && w.ESIGN === 'Y').length);
        let RegType: any = regType?.WithoutDoc?.find(x => x.TRAN_MAJ_CODE == regTypeCode);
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
            if ((singleUserPARTY_TYPE == RegType?.PARTY1_CODE && ExemptionAction.executant) || (singleUserPARTY_TYPE == RegType?.PARTY2_CODE && ExemptionAction.claimants)) {
                //dont count that user
            } else {
                userLength = userLength + 1;
            }
        })
        let witnessLength = 0;
        if (ExemptionAction.witness == false || IsatList1WitnessVerified()) {
            witnessLength = wList.filter(w => w.WITNESS_NAME).length
        }
        let usersCheck = ((userLength + witnessLength) <= EList.length + ociParties.length) ? true : false;
        return officerCheck && witnessCheck && usersCheck
    }

    const showSave = useMemo(() => logicToShowSave(witnessList, usersList, getEkycDataList), [witnessList, getEkycDataList, usersList, ExemptionAction, ociParties]);

    useEffect(() => {
        if (show) {
            window.open(`${process.env.FILES_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/${(CheckStorageData(['SelectedPendingEsign'])[0].DOC_BUNDLE === 'Y') ? 'signedBundledDocument' : 'signedEndorsementDocument'}.pdf`, '_blank');
            setTimeout(() => {
                handleClose();
            }, 0)
        }
    }, [show])

    useEffect(() => {
        if (SelectedKYCDetails?.TRAN_MAJ_CODE) {
            CallDocExemptionDetails(SelectedKYCDetails.APP_ID);
        }

        if (SelectedKYCDetails?.TRAN_MAJ_CODE === undefined) {
            let APP_ID = JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID
            CallDocExemptionDetails(APP_ID);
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




    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <Modal show={!!showModal} onHide={handleClose2} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Device Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    {
                        !!showModal && <div className={styles2.formstyle}>
                            <TableInputRadio options={[
                                { 'label': 'IRIS', 'value': "IRIS" },
                                { 'label': 'Finger Print', 'value': "FINGER" },
                                //{ label: 'Facial', value: 'FACIAL' }
                            ]} name='isIRIS' onChange={(e) => {
                                const value = e.target.value;
                                setIsIRIS(value);
                             
                            }} keyName="label" keyValue="value" required={false} defaultValue={isIRIS} />

                            {isIRIS === 'FACIAL' && (
                                <div className={styles2.qrContainer}>{
                                    (() => {
                                        const qrData = {
                                            
                                            SR_CODE: getUsersReqParams.SR_CODE,
                                            BOOK_NO: getUsersReqParams.BOOK_NO,
                                            DOCT_NO: getUsersReqParams.DOCT_NO,
                                            REG_YEAR: getUsersReqParams.REG_YEAR,
                                            authmode: 4,
                                            name: facialName,
                                            location: CheckStorageData(['loginDetails'])[0].SR_NAME,
                                            igrsEsign: igrsEsign,
                                            applicationId: JSON.parse(localStorage.getItem("SelectedPendingEsign")).APP_ID,
                                            ec_number:EcNumber,
                                            txnid: txnIdValue,
                                            code:EcCode
                                            // esignXml: compressedXml

                                        };
                                        console.log(qrData, "qrData234567");
                                        
                                        return (
                                            <QRCode
                                                value={JSON.stringify(qrData)}
                                                size={200}
                                            />
                                        );
                                        // }

                                    })()
                                }
                                </div>
                            )}
                            <div className={styles2.buttonDiv}>
                                  {isIRIS !== 'FACIAL' && (<Button btnName="Capture" onClick={() => {
                                    getESignData({ ...showModal });

                                }} type="button" />)}
                                <Button btnName="Cancel" onClick={handleClose2} type="button" />
                            </div>
                        </div>
                    }
                    <div>
                    </div>
                </Modal.Body>
            </Modal>
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className={`pageMainWrap innerpage ${loading.enable ? styles.disableContainer : ''}`} style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>eSign</h4>
                            </div>
                            {/* <div style={{ marginLeft: '10px' }}>
                                {ExemptionStatus && ExemptionStatus?.executants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "1") == false ? <CheckBox checked={ExemptionAction.executants} label={"Excemption of Executants"} name={"executants"} onChange={() => { setExemptionAction({ ...ExemptionAction, executants: !ExemptionAction.executants }); setActiveTab(0) }} /> : null}
                                {ExemptionStatus && ExemptionStatus?.claimants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2") == false ? <CheckBox checked={ExemptionAction.claimants} label={"Excemption of Claimants"} name={"claimants"} onChange={() => { setExemptionAction({ ...ExemptionAction, claimants: !ExemptionAction.claimants }); setActiveTab(0) }} /> : null}
                                {ExemptionStatus && ExemptionStatus?.witness == false &&  IsatList1WitnessVerified() == false ? <CheckBox checked={ExemptionAction.witness} label={"Excemption of Witnesses"} name={"witness"} onChange={() => { setExemptionAction({ ...ExemptionAction, witness: !ExemptionAction.witness }); setActiveTab(0) }} /> : null}
                            </div> */}
                            <div className={styles.tabheaders}>
                                {
                                    tabHeaders.map((val, index) => {
                                        return (
                                            <>
                                                {((val == 'Executants' && !ExemptionAction.executants) || (val == 'Claimants' && !ExemptionAction.claimants) || (val == 'Witnesses' && !ExemptionAction.witness) || val == 'SRO') ?
                                                    <div key={index} className={activeTab === index ? styles.active : ''} onClick={() => {
                                                        setActiveTab(index);
                                                    }}>{val} <span>{index < 2 ? tabCounts[index] : index === 2 ? tabCount2 : tabCount3}</span></div>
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
                                        (activeTab < 2 ? usersList.filter(o => {
                                            const sym = o.CODE.split('-')[0];
                                            return activeTab === 0 ? EXECUTANT_CODES.includes(sym) : CLAMAINT_CODES.includes(sym)
                                            // o.CODE.includes(activeTab === 0 ? 'EX' : 'CL')
                                        }) : activeTab === 2 ? witnessList : sroList).map(((o, index) => {
                                            const aad_data = activeTab <= 2 ? getEkycDataList.filter(g => activeTab < 2 ? (`${g.AADHAR}` === `${o.AADHAR}` && o.EC_NUMBER == g.EC_NUMBER && o.CODE == g.CODE) : `${g.AADHAR}` === `${o.AADHAR}`) : getEkycDataList.filter(g => g.SR_ESIGN === 'Y');
                                            return (
                                                <tr key={index}>
                                                    <td><span>{o[activeTab < 2 ? 'NAME' : activeTab === 2 ? 'WITNESS_NAME' : 'SUBREGISTRAR_NAME']}</span></td>

                                                    <td>
                                                        {
                                                            aad_data.length && ((activeTab < 3 && get(aad_data[0], 'ESIGN', '') === 'Y') || activeTab > 2) ? successEKYC :
                                                                <Button btnName="eSign" type="button" color="#8B0000" 
                                                                disabled={ociParties.some(item => item.PARTY_CODE === o.PARTY_TYPE && item.PARTY_NUMBER === o.EC_NUMBER.toString())}
                                                                onClick={() => {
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
                                <Button btnName="Back" onClick={() => { redirect('/admissionofExecution') }} type='button' color="#4D4D4D" />
                                <Button btnName="Preview" onClick={handleShow} type='button' />
                                {showSave && <Button btnName="Save" onClick={() => {
                                    CallUpdateCashApplicationStatus(getUsersReqParams, 'Status Update Failed', DOC_STATUS.DOC_ESIGN, 'Status Update Successfull', '/admissionofExecution')
                                }} type="button" color="#28a745" />}
                            </div>
                        </div>
                    </div>
                </div>
                <MutationCertificateModal getEkycDataList={getEkycDataList} verifyStatus={'SR_ESIGN'} />
                <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                    action={`${process.env.ESIGN_PAGE}`}>
                    <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                    <input type="hidden" name="msg"
                        value={xmlValue} />
                </form>
                {/* encType="multipart/form-data" */}
                <form action={esignUrl ? esignUrl : `${process.env.ESIGN_PAGE}`} method="POST"  >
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

                {/* <pre>{JSON.stringify(sroList, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(getUsersReqParams, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(ExemptionStatus, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(SelectedKYCDetails, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(usersList,null,2)}</pre> */}
                {/* <pre>{JSON.stringify(getEkycDataList,null,2)}</pre> */}
                {/* <pre>{JSON.stringify(witnessList)}</pre> */}
            </div>
        </div>
    )
}

export default EsignforApplication;
