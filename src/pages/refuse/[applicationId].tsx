import { useRouter } from "next/router"
import { useEffect, useMemo, useState } from "react";
import styles from '../../styles/common.module.scss';
import styles2 from '../../styles/pages/ekyc.module.scss';
import Button from "../../components/Button";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getEkycListByAadhaarNumbers, getEkycListByRefusalAadhaarNumbers, getRefusalWitnessList, getUserRefusalFingerPhotos, getUsersList, getWitnessList, postEKYCofUser, resetEKYCListData, resetPostEkycData, resetRefusalEKYCListData, resetRefusalFingerData, resetRefusalFingerwitnessrefusalSaveData, resetRefusalPostEkycData, resetRefuseFingerPhotos, resetRefuseWitnessList, resetSaveFingerData, resetUsersFingerPhotos, resetUsersList, resetWitnessList, resetWitnessSaveDetails, saveFingerPhoto, saveRefusalFingerPhoto, saveRefusalWitnessDetails, saveWitnessDetails, setGetUsersReqParams } from "../../redux/docUsersSlice";
import { CallUpdateCashApplicationStatus, CallingAxios, CaptureFingerPrint, CheckStorageData, Loading, ShowAlert, encryptId } from "../../GenericFunctions";
import { AadharKycWithPID, GetFingerPrintImage, SavePartiesinEkyc, SaveRefusalPartiesinEkyc, UseGetExemptionDetails, UseGetPendingDetails, UseUpdateDocExemptionDetails, Userefusalrepresent } from "../../axios";
import { get } from 'lodash';
import Image from "next/image";
import TableInputText from "../../components/TableInputText";
import { Col, Row } from "react-bootstrap";
import { findAge, toBase64 } from "../../util/CommonFunctions";
import { CLAMAINT_CODES, DOC_STATUS, EXECUTANT_CODES } from '../../util/Constants';
import MyTab from "../../components/MyTab";
import MyVTab from "../../components/MyVTab";
import { IRISHIELDScan, IRISScan, ReleaseStartekRDService, getStartekFingerPrint, startekPIDService } from "../../KycAxios";
import { Modal } from "react-bootstrap";
import TableInputRadio from "../../components/TableInputRadio";
import CheckBox from "../../components/CheckBox";
import regType from "../../regTypes";
import TableSelectDate from "../../components/TableSelectDate";
import moment from "moment";

const EKYCForApplication = () => {
    const router = useRouter();
    const { applicationId } = router.query;
    const [activeTab, setActiveTab] = useState(0);
    const tabHeaders = ['Executants', 'Claimants', 'Witnesses'];
    const getUsersReqParams = useAppSelector(state => state.docUsers.getUsersReqParams);
    const usersListRedux = useAppSelector(state => state.docUsers.usersList);
    const [usersList, setusersList] = useState(usersListRedux);
    const usersListLoading = useAppSelector(state => state.docUsers.usersListLoading);
    const usersListMsg = useAppSelector(state => state.docUsers.usersListMsg);
    const DeviceStatus = useAppSelector(state => state.KYC.DeviceStatus);
    const SelectedKYCDetails = useAppSelector(state => state.KYC.SelectedKYCDetails);
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const loading = useAppSelector((state) => state.common.Loading);
    const getEkycrefusalDataList = useAppSelector(state => state.docUsers.getEkycrefusalDataList);
    const getEkycrefusalDataLoading = useAppSelector(state => state.docUsers.getEkycrefusalDataLoading);
    const getEkycrefusalDataMsg = useAppSelector(state => state.docUsers.getEkycrefusalDataMsg);
    const postrefusalEkycLoading = useAppSelector(state => state.docUsers.postrefusalEkycLoading);
    const witnessrefusalList = useAppSelector(state => state.docUsers.witnessrefusalList);
    const witnessrefusalListLoading = useAppSelector(state => state.docUsers.witnessrefusalListLoading);
    const witnessrefusalListMsg = useAppSelector(state => state.docUsers.witnessrefusalListMsg);
    const postrefusalEkycMsg = useAppSelector(state => state.docUsers.postrefusalEkycMsg);
    const userrefusalFingerData = useAppSelector(state => state.docUsers.userrefusalFingerData);
    const userrefusalFingerDataLoading = useAppSelector(state => state.docUsers.userrefusalFingerDataLoading);
    const userrefusalFingerDataMsg = useAppSelector(state => state.docUsers.userrefusalFingerDataMsg);
    const userFingerrefusalPhotos = useAppSelector(state => state.docUsers.userFingerrefusalPhotos);
    const userFingerrefusalPhotosLoading = useAppSelector(state => state.docUsers.userFingerrefusalPhotosLoading);
    const userFingerrefusalPhotosMsg = useAppSelector(state => state.docUsers.userFingerrefusalPhotosMsg);
    // const witnessSaveData = useAppSelector(state => state.docUsers.witnessSaveData);
    const witnessrefusalSaveLoading = useAppSelector(state => state.docUsers.witnessrefusalSaveLoading);
    const witnessrefusalSaveMsg = useAppSelector(state => state.docUsers.witnessrefusalSaveMsg);
    const startekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const startekDetails = useAppSelector(state => state.KYC.Startek_Details);
    const releaseRDInfo = useAppSelector(state => state.KYC.releaseRDInfo);
    const Irisstatus = useAppSelector(state => state.KYC.IrisStatus);
    const [SeletedRefuseDoc, setSeletedRefuseDoc] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", P_NUMBER: "", RDOCT_NO_2: "" })
    const [witnessDetails, setwitnessDetails] = useState({ Name: "", Age: "", Address: "" })
    // witnesses form data
    const [witnessFormData, setWitnessFormData] = useState([{
        AADHAR: '',
        WITNESS_NAME: '',
        WITNESS_NUMBER: 1,
        AGE: '',
        ADDRESS: '',
        FINGER: null,
        fingerData: null,
        CODE: 'WT'
    }, {
        AADHAR: '',
        WITNESS_NAME: '',
        WITNESS_NUMBER: 2,
        AGE: '',
        ADDRESS: '',
        FINGER: null,
        fingerData: null,
        CODE: 'WT'
    }]);

    const [isIRIS, setIsIRIS] = useState("FINGER");

    const [showModal, setShowModal] = useState<any>(false);
    const [secugenModal, setSecugenModal] = useState<any>(false);
    const [ExemptionStatus, setExemptionStatus] = useState<any>(null);
    const [ExemptionAction, setExemptionAction] = useState<any>({ executants: false, claimants: false, witness: false });
    const [checked, setChecked] = useState<any>({})
    const [disabled, setDisabled] = useState<any>(false)
    const [ProceddingDetails, setProceddingDetails] = useState({ DR_PR_NO: "", DR_PR_DT: "", P_DATE: "" })
    const [witNessEnable, setWitNessEnable] = useState(false)
    const [LoginData, setLoginData] = useState({});
    // const [showSave, setShowSave] = useState<any>(false);
    const [rentalRowData, setrentalRowData] = useState([]);
    const [showItem, setShowItem] = useState<any>()

    const handleClose = () => setShowModal(false);
    //const handleShow = (ar) => setShowModal(ar);

    const handleSecugenClose = () => {
        setSecugenModal(false);
    }

    // const handlesecugenOpen = (ar: any) => {
    //     setSecugenModal([...ar]);
    // }

    const getTabCounts = (list, arr) => (arr.map(d => list.filter(o => {
        const sym = o.CODE.split('-')[0];
        return d.includes(sym)
    }).length));

    // counts for executant and claimants tab headers
    const tabCounts = useMemo(() => getTabCounts(usersList, [EXECUTANT_CODES, CLAMAINT_CODES]), [usersList]);

    // count for witness tab header
    const tabCount2 = useMemo(() => witnessrefusalList.length, [witnessrefusalList]);

    // this below variable contains success ekyc render code 
    const successEKYC = useMemo(() => <div className={styles2.EKYCDone}><Image src={'/card/images/checkmark.svg'} height={24} width={24} alt={""} /><span>e-KYC Done</span></div>, []);

    const dispatch = useAppDispatch();

    const onselectedchange = (index: any) => {
        setChecked({
            ...checked,
            [index]: !checked[index]

        });
        // window.alert(JSON.stringify(checked))


    };

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails", "SelectedRefuseDoc"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            setLoginData(Memory[0]);
            if (!Memory[1]) {
                ShowAlert(false, "Please Select Application", "/RefusalDcoumentPage")
            }
            else {
                let data: any = Memory[1];
                if (data) {
                    // setSeletedRefuseDoc(data);
                    CallGetPendingDetails(data);
                }
            }
        }
    }, [])

    // useEffect(() => {
    //   if(activeTab == 0){
    // window.alert(JSON.stringify(ExemptionAction.executants));
    //   }


    // },[activeTab])

    useEffect(() => {
        // condition if document details are present in redux otherwise just redirect to ekyclandingpage
        if (applicationId && Object.keys(getUsersReqParams).length) {
            dispatch(getUsersList(getUsersReqParams));
            dispatch(getRefusalWitnessList(getUsersReqParams));
            dispatch(getEkycListByRefusalAadhaarNumbers(getUsersReqParams));  //no issue
            dispatch(getUserRefusalFingerPhotos(getUsersReqParams));  //no issue
            // dispatch(getWitnessList(getUsersReqParams));
            // dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
            // dispatch(getuserFingerrefusalPhotos(getUsersReqParams));

        } else {
            router.push('/RefusalDocumentPage')
        }

        return () => {
            dispatch(setGetUsersReqParams({}));
            dispatch(resetUsersList());
            dispatch(resetRefuseFingerPhotos());
            dispatch(resetRefusalPostEkycData());
            dispatch(resetRefusalFingerData());
            dispatch(resetRefusalFingerwitnessrefusalSaveData());
            dispatch(resetRefuseWitnessList());
            dispatch(resetRefuseFingerPhotos());
            dispatch(resetRefusalEKYCListData())
            // dispatch(resetEKYCListData());
            // dispatch(resetPostEkycData());
            // dispatch(resetWitnessList());
            // dispatch(resetSaveFingerData());
            // dispatch(resetUsersFingerPhotos());
            // dispatch(resetWitnessSaveDetails());

        }
    }, []);

    useEffect(() => {
        const sortedList = [...usersListRedux].sort((a, b) => {
            const a_PARTY_TYPE = a.CODE.split('-')[0];
            const b_PARTY_TYPE = b.CODE.split('-')[0];
            if (EXECUTANT_CODES.includes(a_PARTY_TYPE) && !EXECUTANT_CODES.includes(b_PARTY_TYPE)) {
                return -1;
            } else if (!EXECUTANT_CODES.includes(a_PARTY_TYPE) && EXECUTANT_CODES.includes(b_PARTY_TYPE)) {
                return 1;
            } else {
                return 0;
            }
        });
        setusersList(sortedList);
    }, [usersListRedux])

    // 
    useEffect(() => {
        if (userrefusalFingerDataMsg) {
            if (userrefusalFingerDataMsg === 'success') {
                ShowAlert(true, 'Finger Print collected successfully', '');
                dispatch(getUserRefusalFingerPhotos(getUsersReqParams));
            } else {
                ShowAlert(false, userrefusalFingerDataMsg, '');
            }
        }
    }, [userrefusalFingerDataMsg])

    useEffect(() => {
        if (witnessrefusalSaveMsg) {
            if (witnessrefusalSaveMsg === 'success') {
                ShowAlert(true, 'Witness Added Successfully', '');
                dispatch(getRefusalWitnessList(getUsersReqParams));
            } else {
                ShowAlert(false, witnessrefusalSaveMsg, '');
            }
        }
    }, [witnessrefusalSaveMsg])

    useEffect(() => {
        if (witnessrefusalListMsg) {
            if (witnessrefusalListMsg !== 'success') {
                ShowAlert(false, witnessrefusalListMsg, '');
            }
        }
    }, [witnessrefusalListMsg])

    useEffect(() => {
        if (usersListMsg) {
            if (usersListMsg !== 'success') {
                ShowAlert(false, usersListMsg, '');
            }
        }
    }, [usersListMsg])

    useEffect(() => {
        if (witnessrefusalListLoading || usersListLoading || postrefusalEkycLoading || witnessrefusalSaveLoading || userFingerrefusalPhotosLoading || userrefusalFingerDataLoading) {
            if (!loading.enable) {
                Loading(true);
            }
        } else {
            if (loading.enable) {
                Loading(false);
            }
        }
    }, [witnessrefusalListLoading, usersListLoading, postrefusalEkycLoading, witnessrefusalSaveLoading, userFingerrefusalPhotosLoading, userrefusalFingerDataLoading])

    useEffect(() => {
        // if (SelectedKYCDetails?.TRAN_MAJ_CODE) {
        //     CallExemptionDetails(SelectedKYCDetails);
        // }
        if ((((SelectedKYCDetails?.TRAN_MAJ_CODE == "01" || SelectedKYCDetails?.TRAN_MAJ_CODE == "02") && SelectedKYCDetails?.OPERATOR == "TIDCO") || (SelectedKYCDetails?.TRAN_MAJ_CODE != "01" && SelectedKYCDetails?.TRAN_MAJ_CODE != "02"))) {
            CallExemptionDetails(SelectedKYCDetails);
        }
    }, [SelectedKYCDetails]);

    useEffect(() => {
        const checkedcount = Object.keys(checked).filter(key => checked[key]).length;
        if (checkedcount > 0) {
            setDisabled(true)
        } else {
            setDisabled(false)
        }

    }, [checked]);

    const CallGetPendingDetails = async (data: any) => {
        let result = await CallingAxios(UseGetPendingDetails(data));
        if (result.status) {
            if (result.data.length) {
                let resultdata = { ...result.data[0], ...data }
                setSeletedRefuseDoc(resultdata);
            } else {
                setSeletedRefuseDoc(data);
                ShowAlert(false, "Data not found", '');
            }

        } else {
            setSeletedRefuseDoc(data);
            ShowAlert(false, "Get pending details failed", '');
        }
    }

    const CallExemptionDetails = async (data: any) => {
        // window.alert(JSON.stringify(data,null,2));
        console.log("calling", data);
        let result = await UseGetExemptionDetails(data);
        console.log("received", result);

        if (result.status) {
            setExemptionStatus(result.data)
        }
    }
    const getPIDfromIRIS = async (userData: any, aadhaar, fromWitness: any = false, witnessIndex: any = false) => {
        Loading(true);
        handleClose();
        if (Irisstatus.port) {
            const pidData = Irisstatus.msg === 'Iris (S) Connected' ? await IRISHIELDScan(Irisstatus.port) : await IRISScan(Irisstatus.port);
            if (pidData.status === false) {
                ShowAlert(false, pidData.message, '');
                Loading(false);
            } else if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                ShowAlert(false, 'IRIS capture failed', '');
                Loading(false);
            } else {
                CallAdharKYCVerification(userData, pidData, aadhaar, fromWitness, witnessIndex);
            }
        } else {
            ShowAlert(false, 'Please check IRIS device status', '');
            Loading(false);
        }
    }

    const getFingerPrintData = async (userData: any, aadhaar, fromWitness: any = false, witnessIndex: any = false) => {
        Loading(true);
        handleClose();
        if (startekStatus === 'Startek Connected') {
            let result: any = await startekPIDService(startekDetails);
            if (result.status) {
                CallAdharKYCVerification(userData, result.data, aadhaar, fromWitness, witnessIndex);
            } else {
                ShowAlert(false, result.message, "");
                Loading(false);
            }
        } else {
            const pidData = await CaptureFingerPrint(MachineDetails);
            if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                Loading(false);
                ShowAlert(false, 'Fingerprint Scanning Failed', '');
            }
            else {
                CallAdharKYCVerification(userData, pidData, aadhaar, fromWitness, witnessIndex)
            }
        }
    }

    const CallAdharKYCVerification = async (userData: any, PidRes: any, aadhaar, fromWitness = false, witnessIndex: any = false) => {
        let data: any = {
            //   "aadharNumber": LoginDetails.EMPL_Data.AADHAR,
            "aadharNumber": encryptId(`${aadhaar}`),
            "pidData": btoa(PidRes)
        }
        const result = await AadharKycWithPID(data, isIRIS !== 'FINGER');
        if (result && !result.status) {
            ShowAlert(false, result.message, "");
            Loading(false);
        }
        else if (!result || result.status === 'Failure') {
            ShowAlert(false, get(result ? result : {}, 'message', 'Aadhaar KYC data retrival failed'), '');
            Loading(false);
        } else {
            const info = result.userInfo;
            const dob = get(info, 'dob', '');
            let partyData: any = {
                "AADHAR": aadhaar,
                "A_NAME": get(info, 'name', ''),
                "CARE_OF": get(info, 'co', ''),
                "GENDER": get(info, 'gender', ''),
                "DOB": dob,
                "PIN_CODE": get(info, 'pc', ''),
                "AGE": dob ? findAge(dob, true) : null,
                "ADDRESS": (info.house ? info.house : '') + ' ' + (info.loc ? info.loc : '') + ' ' + (info.street ? info.street : '') + ' ' + (info.dist ? info.dist : ''),
                "ADDRESS2": " ",
                "ENTRY_BY": localStorage.getItem('loginDetails') ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_NAME : null,
                "PH_NO": null,
                "ACCESSED_BY": "P",
                "UDC_SERIAL_NO": 2345672,
                "CONSENT": "Y",
                "SR_CODE": getUsersReqParams.SR_CODE,
                "BOOK_NO": getUsersReqParams.BOOK_NO,
                "DOCT_NO": getUsersReqParams.DOCT_NO,
                "REG_YEAR": getUsersReqParams.REG_YEAR,
                "CODE": userData.CODE,
                "EC_NUMBER": userData.EC_NUMBER ? userData.EC_NUMBER : userData.WITNESS_NUMBER,
                "ESIGN": "N",
                "PHOTO": info.encodedPhoto,
                "DN_QUALIFIER": info.dnQualifier
            };
            // for(let u in partyData){ // fix this code
            //     if(partyData[u].includes("'")){
            //         partyData[u] = partyData[u].replaceAll("'", '');
            //     }
            // }
            if (partyData.ADDRESS.includes("'")) {
                partyData.ADDRESS = partyData.ADDRESS.replaceAll("'", ' ');
            }
            let ar = [partyData];
            for (let i of usersList) {
                // const sym = i.CODE.split('-')[0];
                if (`${partyData.AADHAR}` == `${i.AADHAR}` && !(partyData.CODE == i.CODE && partyData.EC_NUMBER == i.EC_NUMBER) && !getEkycrefusalDataList.filter(g => (g.CODE == i.CODE && g.EC_NUMBER == i.EC_NUMBER)).length) {
                    let p = { ...partyData };
                    p.CODE = i.CODE;
                    p.EC_NUMBER = i.EC_NUMBER;
                    ar.push(p);
                }
            }
            // let res = await SavePartiesinEkyc(ar);
            let res = await SaveRefusalPartiesinEkyc(ar);
            if (res.status) {
                dispatch(getEkycListByRefusalAadhaarNumbers(getUsersReqParams));
                // dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
                Loading(false);
            } else {
                ShowAlert(false, res.message, "");
                Loading(false);
            }
            // dispatch(postEKYCofUser(partyData));

        }
    }

    useEffect(() => {
        if (postrefusalEkycMsg) {
            if (postrefusalEkycMsg === 'success') {
                dispatch(getEkycListByRefusalAadhaarNumbers(getUsersReqParams))
            } else {
                ShowAlert(false, postrefusalEkycMsg, '');
            }

        }
    }, [postrefusalEkycMsg])

    useEffect(() => {
        if (getEkycrefusalDataMsg) {
            if (getEkycrefusalDataMsg !== 'success') {
                ShowAlert(false, getEkycrefusalDataMsg, '');
            }
        }
    }, [getEkycrefusalDataMsg])

    useEffect(() => {
        if (witnessrefusalList.length) {
            let wtList = JSON.parse(JSON.stringify(witnessFormData));
            for (let i of witnessrefusalList) {
                wtList[i.WITNESS_NUMBER - 1] = { ...i, 'CODE': 'WT' };
            }
            setWitnessFormData(JSON.parse(JSON.stringify(wtList)));
        }
    }, [witnessrefusalList])

    const validateAadhaar = (num, index, witnessNumber) => {
        let index2 = getEkycrefusalDataList.findIndex(g => `${g.AADHAR}` === `${num}`);
        if (usersList.map(g => `${g.AADHAR}`).includes(`${num}`) || (witnessFormData[index].AADHAR && `${witnessFormData[index].AADHAR}` === `${num}`)) {
            ShowAlert(false, 'Duplicate Aadhaar details are not allowed', '');
            return false
        } else if (index2 > -1) {
            let d = JSON.parse(JSON.stringify(witnessFormData));
            if (`${getEkycrefusalDataList[index2].EC_NUMBER}` === `${witnessNumber}`) {
                return true;
            } else {
                d[index].AADHAR = num;
                d[index === 1 ? 0 : 1].Aadhaar = '';
                d[index === 1 ? 0 : 1].WITNESS_NAME = '';
                setWitnessFormData(JSON.parse(JSON.stringify(d)));
                return false;
            }
        }
        else {
            return true;
        }
    }

    // getting fingerprint image
    // params are for knowing whether the request is from witness block and if yes then we are setting image to witness based on index
    // const CaptureSecugenFingerImage = async (fromWitness = false, witnessIndex: any = false, userData: any = {}) => {
    //     Loading(true);
    //     let startek = startekStatus === 'Startek Connected';
    //     let result: any;
    //     if (startek) {
    //         if (releaseRDInfo === 2) {
    //             result = await getStartekFingerPrint();
    //         } else {
    //             let d = await ReleaseStartekRDService();
    //             if (d.status) {
    //                 result = await getStartekFingerPrint();
    //             } else {
    //                 result = { ...d };
    //             }
    //         }
    //     } else {
    //         result = await GetFingerPrintImage();
    //     }
    //     if (result.status) {
    //         if (!startek && result.data.ImageQuality < 30) {
    //             ShowAlert(false, `Fingerprint Quality < 30% (${result.data.ImageQuality}). Please Capture Again`, '');
    //             Loading(false);
    //         } else if (startek || result.data.ImageQuality >= 60) {
    //             continueWithFingerPrintImage(result, fromWitness, witnessIndex, userData);
    //         } else if (!startek && result.data.ImageQuality < 60) {
    //             Loading(false);
    //             setSecugenModal([JSON.parse(JSON.stringify(result)), fromWitness, witnessIndex, JSON.parse(JSON.stringify(userData))]);
    //         }
    //     } else {
    //         ShowAlert(false, result.message, '');
    //         Loading(false);
    //     }
    // }
// Capturing fingerprint image only from SecuGen device; Startek removed as L1 devices do not support thumb image capture.
    const CaptureSecugenFingerImage = async (fromWitness = false, witnessIndex: any = false, userData: any = {}) => {
        Loading(true);
        let result: any;
        // Directly use Secugen device
        result = await GetFingerPrintImage();
        if (result.status) {
            if (result.data.ImageQuality < 30) {
                ShowAlert(false, `Fingerprint Quality < 30% (${result.data.ImageQuality}). Please Capture Again`, '');
                Loading(false);
            } else if (result.data.ImageQuality >= 60) {
                continueWithFingerPrintImage(result, fromWitness, witnessIndex, userData);
            } else if (result.data.ImageQuality < 60) {
                Loading(false);
                setSecugenModal([JSON.parse(JSON.stringify(result)), fromWitness, witnessIndex, JSON.parse(JSON.stringify(userData))]);
            }
        } else {
            ShowAlert(false, result.message, '');
            Loading(false);
        }
    };
    
    const continueWithFingerPrintImage = (result: any, fromWitness = false, witnessIndex: any = false, userData: any = {}) => {
        if (fromWitness) {
            let witnessFD = JSON.parse(JSON.stringify(witnessFormData));
            witnessFD[witnessIndex].fingerData = result.data;
            setWitnessFormData(JSON.parse(JSON.stringify(witnessFD)));
            Loading(false);
        } else {
            let data = {
                "SR_CODE": getUsersReqParams.SR_CODE,
                "BOOK_NO": getUsersReqParams.BOOK_NO,
                "DOCT_NO": getUsersReqParams.DOCT_NO,
                "REG_YEAR": getUsersReqParams.REG_YEAR,
                "EC_NUMBER": userData.EC_NUMBER,
                "CODE": userData.CODE,
                "PHOTO": null,
                "PHOTO_SIZE": null,
                "FINGER": result.data.BMPBase64,
                "FINGER_SIZE": result.data.WSQImageSize,
                "PHOTO_TAKEN_BY": localStorage.getItem('loginDetails') ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_ID : null,
                "FP_TAKEN": "f",
                "TI_QTY": result.data.ImageQuality,
                "RECAPTURE": get(userData, 'recapture', false)
            };
            // dispatch(saveFingerPhoto(data));
            dispatch(saveRefusalFingerPhoto(data));
        }
    }

    useEffect(() => {
        if (userFingerrefusalPhotosMsg) {
            if (userFingerrefusalPhotosMsg !== 'success') {
                ShowAlert(false, userFingerrefusalPhotosMsg, '');
            }
        }
    }, [userFingerrefusalPhotosMsg])

    const IsatList1WitnessVerified = () => {
        // console.log("===================================starting==========================");

        let status = false;
        witnessFormData?.map((singleUser: any, i: number) => {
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

    const getCountOfUsersWithSameAadhar = (userList) => {
        const aadharCountMap: any = new Map();
        userList.forEach(user => {
            const aadhar = user?.AADHAR;
            if (aadharCountMap.has(aadhar)) {
                aadharCountMap.set(aadhar, aadharCountMap.get(aadhar) + 1);
            } else {
                aadharCountMap.set(aadhar, 1);
            }
        });
        const duplicateAadharCounts = [...aadharCountMap.entries()].filter(([aadhar, count]) => count > 1);
        return duplicateAadharCounts?.length ? duplicateAadharCounts.length : 0;
    }

    const GetCommonAadharIsthereOrNot = (AADHAR: any, List: any, i: number) => {
        console.log("starting = ", AADHAR, i);

        const occurrences = List.filter(item => item.AADHAR === AADHAR);
        let isCommon = occurrences.length > 1;
        if (isCommon) {
            let startIndex = List.findIndex(item => item.AADHAR == AADHAR);
            return (startIndex < i) ? true : false;
        }
        else {
            return false
        }
    }

    const showSaveButton = (ekyclist, userList, witnessFormData, fingerList, witnessrefusalList) => {
        // if (((userList.length + witnessFormData.length) <= ekyclist.length) && userList.length <= fingerList.length && witnessFormData.filter(w => w.WITNESS_NAME).length === 2) {
        //     return true;
        // } else {
        //     return false;
        // }
        // if (((userList.length + witnessFormData.length) <= ekyclist.length) && userList.length <= fingerList.length && witnessFormData.filter(w => w.WITNESS_NAME).length === 2 && witnessList.length === 2) {
        //     return true;
        // } else {
        //     return false;
        // }
        console.log("checking all cases are satisfiled or not");
 
        let userLength = 0;
        let RegType: any = regType?.WithoutDoc?.find(x => x.TRAN_MAJ_CODE == SelectedKYCDetails.TRAN_MAJ_CODE);
        userList.map((singleUser: any) => {
            const singleUserPARTY_TYPE = singleUser.CODE.split('-')[0];
            if ((singleUserPARTY_TYPE == RegType?.PARTY1_CODE && ExemptionAction.executant) || (singleUserPARTY_TYPE == RegType?.PARTY2_CODE && ExemptionAction.claimants)) {                //dont count that user
 
            } else {
                userLength = userLength + 1;
            }
        });
 
        userLength = userLength - getCountOfUsersWithSameAadhar(userList);
        let fingerLength = fingerList.length;
        fingerLength = fingerLength - getCountOfUsersWithSameAadhar(userList);
        let witnessLength = 0;
        if (ExemptionAction.witness == false || IsatList1WitnessVerified()) {
            witnessLength = witnessFormData.filter(w => w.WITNESS_NAME).length
        }  
        // console.log("userLength", userLength);
        // console.log("witnessFormData.length", witnessFormData.length);
        // console.log("witnessLength", witnessLength);
        // console.log(IsatList1WitnessVerified());
 
        // console.log("ekyclist.length", ekyclist.length);
        // console.log("fingerList.length", fingerList.length);
 
        // if (((userLength + witnessFormData.length) <= ekyclist.length) && userLength <= fingerList.length && (witnessFormData.filter(w => w.WITNESS_NAME).length === 2 || ExemptionAction.witness) && (witnessList.length === 2 || ExemptionAction.witness)) {
        if ((userLength >1 && (witnessLength === 2 || ExemptionAction.witness))){
            // console.log("returning true");
 
            return true;
        } else {
            // console.log("returning false");
 
            return false;
        }
    }

    const showSave = useMemo(() => showSaveButton(getEkycrefusalDataList, usersList, witnessFormData, userFingerrefusalPhotos, witnessrefusalList), [getEkycrefusalDataList, usersList, witnessFormData, userFingerrefusalPhotos, witnessrefusalList, ExemptionAction]);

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
        usersList?.map((singleUser: any, i: number) => {
            // console.log("userIndex:", i);
            const singleUserPARTY_TYPE = singleUser.CODE.split('-')[0];
            if (singleUserPARTY_TYPE == partyCode) {
                getEkycrefusalDataList?.map((singleEkycData: any, j: number) => {
                    // console.log("dataIndex: ", `${i}.${j}`);

                    if (singleEkycData?.AADHAR == singleUser?.AADHAR) {
                        // console.log("caught it Ekyc");
                        status = true;
                    }
                })

                userFingerrefusalPhotos?.map((singlePhoto: any, k: number) => {
                    const singlePhotoCode = singlePhoto?.CODE?.split('-')[0];
                    const singleUserPARTY_TYPE = singleUser?.CODE?.split('-')[0];
                    if (singleUserPARTY_TYPE == singlePhotoCode) {
                        // console.log("caught it Finger");
                        status = true;
                    }
                })
            }
        })
        // console.log("===================================ended==========================");
        // console.log("returning", status);

        return status;
    }

    const CallUpdateDocExemptionDetails = async () => {
        let data = {
            "applicationId": SelectedKYCDetails.APP_ID,
            "executants": ExemptionAction.executants,
            "claimants": ExemptionAction.claimants,
            "witness": ExemptionAction.witness,
        }
        let result = await CallingAxios(UseUpdateDocExemptionDetails(data));
        if (result.status) {
            await CallUpdateCashApplicationStatus(getUsersReqParams, "Status Update Failed", DOC_STATUS.DOC_REKYC, 'Status Updated Successfully', '/RefusalDocumentPage');
        }else {
            ShowAlert(false, result.message, "");
        }
    }

    const onChange = (e) => {
        // e.preventDefault();
        let addName = e.target.name;
        let addValue = e.target.value;
        setProceddingDetails({ ...ProceddingDetails, [addName]: addValue });
        setwitnessDetails({ ...witnessDetails, [addName]: addValue })
    }

    const OnSubmit = async (e: any) => {
        e.preventDefault();
        // window.alert(JSON.stringify(SeletedRefuseDoc))
        let data: any = { ...ProceddingDetails, SR_CODE: SeletedRefuseDoc?.SR_CODE, BOOK_NO: SeletedRefuseDoc?.BOOK_NO, DOCT_NO: SeletedRefuseDoc?.DOCT_NO, REG_YEAR: SeletedRefuseDoc?.REG_YEAR, SCHEDULE_NO: 1, REFUSE_TYPE: "F", REFUSE_BY: 123, REFUSE_DUETO: "Refuse" };
        let resp: any = await CallingAxios(Userefusalrepresent(data));
        if (resp.status == true) {
            setWitNessEnable(true)
            ShowAlert(true, `Representation Process Initiated with Proceeding Number:${ProceddingDetails.DR_PR_NO}`, '')
            dispatch(getUsersList(getUsersReqParams));
        } else {
            setWitNessEnable(false)
            ShowAlert(false, "Unable to get the Proceeding Number", '')
        }
    }

    const activeIndex = (index: any) => {
        setActiveTab(index);
        let capBtndata = document.getElementById('captureBtn');
        console.log("", capBtndata);
        // window.alert(JSON.stringify(capBtndata));
    }


    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <Modal show={!!secugenModal} onHide={handleSecugenClose} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Info</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    {
                        !!secugenModal && <div className={styles2.formstyle}>
                            <div>Fingerprint Quality less than 60% ({secugenModal[0].data.ImageQuality}). Do you want to proceed?</div>
                            <div className={styles2.buttonDiv}>
                                <Button btnName="Proceed" onClick={() => {
                                    const [result, fromWitness, witnessIndex, userData] = [...secugenModal];
                                    Loading(true);
                                    continueWithFingerPrintImage(result, fromWitness, witnessIndex, userData);
                                    handleSecugenClose();
                                }} type="button" />
                                <Button btnName="Cancel" onClick={handleSecugenClose} type="button" />
                            </div>
                        </div>
                    }
                    <div>

                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={!!showModal} onHide={handleClose} centered={true} className={`${styles2.modalDiv}`}>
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
                                    let [userData, aadhaar, fromWitness, witnessIndex] = [...showModal];
                                    if (isIRIS === 'IRIS') {
                                        getPIDfromIRIS(userData, aadhaar, fromWitness, witnessIndex);
                                    }
                                    else {
                                        getFingerPrintData(userData, aadhaar, fromWitness, witnessIndex);
                                    }
                                }} type="button" />
                                <Button btnName="Cancel" onClick={handleClose} type="button" />
                            </div>
                        </div>
                    }
                    <div>

                    </div>
                </Modal.Body>
            </Modal>
            <MyVTab />
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className={`pageMainWrap innerpage ${usersListLoading || loading.enable || getEkycrefusalDataLoading || postrefusalEkycLoading ? styles2.disableContainer : ''}`} style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>Refusal - Representation</h4>
                            </div>

                            <div className="RefusaldisableInfo">
                                <Row>
                                    <Col lg={4} md={6} xs={12}>
                                        <TableInputText
                                            type="text"
                                            name="DOCT_NO"
                                            value={SeletedRefuseDoc.DOCT_NO}
                                            label={"CheckSlip Number"}
                                            errorMessage={""}
                                            required={false}
                                            disabled={true}
                                            maxLength={70}
                                            onChange={onChange}
                                        />
                                    </Col>
                                    <Col lg={4} md={6} xs={12}>
                                        <TableInputText
                                            type="text"
                                            name="RDOCT_NO_2"
                                            value={SeletedRefuseDoc.RDOCT_NO_2}
                                            label={"Refuse doc Num"}
                                            errorMessage={""}
                                            required={false}
                                            disabled={true}
                                            maxLength={70}
                                            onChange={onChange}
                                        />
                                    </Col>
                                    <Col lg={4} md={6} xs={12}>
                                        <TableInputText
                                            type="text"
                                            name="P_NUMBER"
                                            value={SeletedRefuseDoc.P_NUMBER}
                                            label={"Pending Number"}
                                            errorMessage={""}
                                            required={false}
                                            disabled={true}
                                            maxLength={70}
                                            onChange={onChange}
                                        />
                                    </Col>
                                </Row>
                            </div>
                            <div className="refuselInfo">
                                <form onSubmit={OnSubmit}>
                                    <Row>
                                        <Col lg={5} md={5} xs={12}>
                                            <TableInputText type={"text"} required={true} splChar={true} maxLength={40} onChange={onChange} name={"DR_PR_NO"} label={"Proceeding Number"} errorMessage={""} value={ProceddingDetails.DR_PR_NO} />
                                        </Col>
                                        <Col lg={5} md={5} xs={12}>
                                            <TableSelectDate placeholder={""} min={(moment(ProceddingDetails.P_DATE)).format("YYYY-MM-DD")} max={moment().format("YYYY-MM-DD")} required={true} onChange={onChange} name={"DR_PR_DT"} errorMessage={""} label={"Proceeding Date"} value={ProceddingDetails.DR_PR_DT} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="text-end">
                                            <button className="refuselBtn">Submit</button>
                                        </Col>
                                    </Row>
                                </form>
                            </div>
                            {witNessEnable && <div>
                                <div className={styles2.representInfo}>
                                    <h2><u>Re-Presented By :</u></h2>
                                </div>
                                <div className={styles2.representedDetailsInfo}>
                                <div style={{ marginLeft: '10px' }}>
                                    {ExemptionStatus && ExemptionStatus?.executants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "1") == false ? <CheckBox checked={ExemptionAction.executants} label={"Excemption of Executants"} name={"executants"} onChange={() => { setExemptionAction({ ...ExemptionAction, executants: !ExemptionAction.executants }); setActiveTab(0) }} /> : null}
                                    {ExemptionStatus && ExemptionStatus?.claimants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2") == false ? <CheckBox checked={ExemptionAction.claimants} label={"Excemption of Claimants"} name={"claimants"} onChange={() => { setExemptionAction({ ...ExemptionAction, claimants: !ExemptionAction.claimants }); setActiveTab(0) }} /> : null}
                                    {ExemptionStatus && ExemptionStatus?.witness == false && IsatList1WitnessVerified() == false ? <CheckBox checked={ExemptionAction.witness} label={"Excemption of Witnesses"} name={"witness"} onChange={() => { setExemptionAction({ ...ExemptionAction, witness: !ExemptionAction.witness }); setActiveTab(0) }} /> : null}
                                </div>
                                <div className={styles.tabheaders}>
                                    {
                                        tabHeaders.map((val, index) => {
                                            return (
                                                
                                                <>
                                                    {((val == 'Executants' && !ExemptionAction.executants) || (val == 'Claimants' && !ExemptionAction.claimants) || (val == 'Witnesses' && !ExemptionAction.witness)) ?
                                                        <div key={index} className={activeTab === index ? styles.active : ''} onClick={() => {
                                                            setActiveTab(index);
                                                        }}>{val} <span>{index < 2 ? tabCounts[index] : tabCount2}</span></div>
                                                        : null}
                                                </>
                                            )
                                        })
                                    }
                                </div>
                                {activeTab === 2 ?
                                    <div className={witnessrefusalListMsg && witnessrefusalListMsg !== 'success' ? styles.disableContainer : ''}>
                                        {
                                            witnessFormData.map((w, index) => {
                                                const aad_data = getEkycrefusalDataList.filter(g => `${g.AADHAR}` === `${w.AADHAR}`);
                                                return (
                                                    <div key={index} className="witnessList witness1">
                                                        <h5 className="mb-4 witness">Witness {index + 1}</h5>
                                                        <Row>
                                                            <Col lg={10} md={9} xs={12} className="mb-3">
                                                                <Row>
                                                                    <Col lg={6} md={4} xs={12} className="mb-3">
                                                                        <TableInputText
                                                                            type="number"
                                                                            name="AadhaarNumber"
                                                                            value={w.AADHAR}
                                                                            label={"Aadhaar Number"}
                                                                            errorMessage={""}
                                                                            required={false}
                                                                            splChar={false}
                                                                            dot={false}
                                                                            disabled={!!w.WITNESS_NAME || !!aad_data.length}
                                                                            onChange={(e) => {
                                                                                let det = JSON.parse(JSON.stringify(witnessFormData));
                                                                                let addValue = e.target.value;
                                                                                if (!(addValue.length > 12)) {
                                                                                    if (addValue.length === 12 && !validateAadhaar(addValue, index === 0 ? 1 : 0, w.WITNESS_NUMBER)) {
                                                                                    } else {
                                                                                        det[index].AADHAR = e.target.value;
                                                                                        setWitnessFormData(JSON.parse(JSON.stringify(det)));
                                                                                    }
                                                                                }
                                                                            }}
                                                                        />
                                                                    </Col>

                                                                    <Col lg={2} md={2} xs={12} className="mb-3">
                                                                        {!!aad_data.length ? successEKYC :
                                                                            loading.enable ? <></> : <Button btnName="e-KYC" type="button" color="#8B0000" disabled={
                                                                                //(
                                                                                // DeviceStatus.status !== 'Device Connected' && startekStatus !== 'Startek Connected') || 
                                                                                w.AADHAR.length < 12} onClick={() => {
                                                                                    setShowModal([{ ...w, cod: 'WT', CODE: 'WT' }, w.AADHAR]);
                                                                                    // getFingerPrintData({ ...w, cod: 'WT' }, w.AADHAR);
                                                                                }}></Button>
                                                                        }
                                                                    </Col>
                                                                    <Col lg={2} md={2} xs={12}>
                                                                        {w.WITNESS_NAME ? <></> : loading.enable ? <></> : <Button btnName="Capture" type='button' onClick={() => CaptureSecugenFingerImage(true, index)} color={w.fingerData ? "green" : "#274c77"}></Button>}
                                                                    </Col>

                                                                </Row>
                                                                <Row>
                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                        <TableInputText
                                                                            type="text"
                                                                            name="Name"
                                                                            value={w.WITNESS_NAME ? w.WITNESS_NAME : get(aad_data.length ? aad_data[0] : {}, 'A_NAME', '')}
                                                                            label={"Name"}
                                                                            errorMessage={""}
                                                                            required={false}
                                                                            disabled={true}
                                                                            maxLength={70}
                                                                            onChange={() => { }}
                                                                        />
                                                                    </Col>
                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                        <TableInputText
                                                                            type="number"
                                                                            name="Age"
                                                                            value={w.AGE ? w.AGE : get(aad_data.length ? aad_data[0] : {}, 'AGE', '')}
                                                                            label={"Age"}
                                                                            errorMessage={""}
                                                                            disabled={true}
                                                                            maxLength={3}
                                                                            onChange={() => { }}
                                                                        />
                                                                    </Col>
                                                                </Row>
                                                                <Row>
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <TableInputText
                                                                            type="text"
                                                                            name="Address"
                                                                            value={w.ADDRESS ? w.ADDRESS : get(aad_data.length ? aad_data[0] : {}, 'ADDRESS', '')}
                                                                            label={"Address"}
                                                                            errorMessage={""}
                                                                            disabled={true}
                                                                            maxLength={100}
                                                                            onChange={() => { }}
                                                                        />
                                                                    </Col>
                                                                </Row>
                                                                <div className={styles2.saveBtn}>
                                                                    {!!aad_data.length && w.fingerData && !w.WITNESS_NAME && ((loading.enable || witnessrefusalSaveLoading || witnessrefusalListLoading) ? <></> : <Button type="button" btnName="SAVE" disabled={witnessrefusalSaveLoading || witnessrefusalListLoading} onClick={() => {
                                                                        let det = {
                                                                            "SR_CODE": getUsersReqParams.SR_CODE,
                                                                            "BOOK_NO": getUsersReqParams.BOOK_NO,
                                                                            "DOCT_NO": getUsersReqParams.DOCT_NO,
                                                                            "REG_YEAR": getUsersReqParams.REG_YEAR,
                                                                            "WITNESS_NUMBER": w.WITNESS_NUMBER,
                                                                            "WITNESS_NAME": aad_data[0].A_NAME,
                                                                            "ADDRESS": aad_data[0].ADDRESS,
                                                                            "AGE": aad_data[0].AGE,
                                                                            "PHOTO": toBase64(aad_data[0].PHOTO.data),
                                                                            "PHOTO_SIZE": null,
                                                                            "FINGER": w.fingerData.BMPBase64,
                                                                            "FINGER_SIZE": w.fingerData.WSQImageSize,
                                                                            "PHOTO_TAKEN_BY": localStorage.getItem('loginDetails') ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_ID : null,
                                                                            "FP_TAKEN": "f",
                                                                            "TI_QTY": w.fingerData.ImageQuality,
                                                                            "AADHAR": w.AADHAR
                                                                        };
                                                                        dispatch(saveRefusalWitnessDetails(det));
                                                                        // dispatch(saveWitnessDetails(det));
                                                                    }} />)}
                                                                </div>
                                                            </Col>
                                                            <Col lg={2} md={3} xs={12}>
                                                                <div className={styles2.photoColDiv}>
                                                                    {!!aad_data.length ? <img src={`data:image/jpeg;base64,${toBase64(aad_data[0].PHOTO.data)}`} /> : <div></div>}
                                                                    {
                                                                        w.fingerData ? <img src={`data:image/jpeg;base64,${w.fingerData.BMPBase64}`} /> : w.FINGER ? <img src={`data:image/jpeg;base64,${toBase64(w.FINGER.data)}`} /> : <div></div>
                                                                    }
                                                                </div>
                                                            </Col>
                                                        </Row>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    :
                                    <table className={`responsive-table ${styles2.tableStyle}`}>
                                        <tbody>
                                            <tr>
                                                <th>CheckBox</th>
                                                <th>Name</th>
                                                <th>Thumb Impression</th>
                                                <th>Capture</th>
                                            </tr>
                                            {
                                                // usersList.filter(o => {
                                                //     const sym = o.CODE.split('-')[0];
                                                //     return activeTab === 0 ? EXECUTANT_CODES.includes(sym) : CLAMAINT_CODES.includes(sym)
                                                // })
                                                usersList.map(((o, index) => {
                                                    const cod = o.CODE ? o.CODE.split('-')[0] : '';
                                                    const aad_data = getEkycrefusalDataList.filter(g => `${g.AADHAR}` === `${o.AADHAR}` && g.CODE === o.CODE && g.EC_NUMBER == o.EC_NUMBER);
                                                    const fingerData = userFingerrefusalPhotos.filter(f => o.CODE === f.CODE && o.EC_NUMBER === f.EC_NUMBER);
                                                    const sym = o.CODE.split('-')[0];
                                                    let val = activeTab === 0 ? EXECUTANT_CODES.includes(sym) : CLAMAINT_CODES.includes(sym)
                                                    if (!val) {
                                                        return null;
                                                    }
                                                    return (
                                                        <tr key={index}>
                                                            <td><input type="checkbox" onChange={() => { onselectedchange(index) }} checked={checked[index] || false} disabled={!checked[index] && disabled}></input></td>
                                                            <td><span>{o.NAME}</span></td>
                                                            <td className={styles2.photoDiv}>
                                                                {aad_data.length ? <img src={`data:image/jpeg;base64,${toBase64(aad_data[0].PHOTO.data)}`} /> : <div></div>}
                                                                {fingerData.length ? <img src={`data:image/jpeg;base64,${toBase64(get(fingerData[0], 'FINGER.data', []))}`} /> : <div></div>}
                                                            </td>
                                                            <td>
                                                                {
                                                                    //!fingerData.length &&
                                                                    (loading.enable || userFingerrefusalPhotosLoading) ?
                                                                        <></>
                                                                        :
                                                                        (GetCommonAadharIsthereOrNot(o.AADHAR, usersList, index) == false) ?
                                                                            <Button btnName={!fingerData.length ? "Capture" : 'Recapture'} type='button' color={fingerData.length ? "green" : "#274c77"} disabled={!checked[index] && disabled} onClick={() => {
                                                                                CaptureSecugenFingerImage(false, false, { ...o, 'cod': cod, 'recapture': !!fingerData.length });
                                                                            }} />
                                                                            : null

                                                                }

                                                                {
                                                                    aad_data.length ? successEKYC :
                                                                        (loading.enable || getEkycrefusalDataLoading) ?
                                                                            <></>
                                                                            :
                                                                            (GetCommonAadharIsthereOrNot(o.AADHAR, usersList, index) == false) ?
                                                                                <Button btnName="e-KYC" type="button" color="#8B0000" disabled={!checked[index] && disabled}
                                                                                    // DeviceStatus.status !== 'Device Connected' && startekStatus !== 'Startek Connected'
                                                                                    onClick={() => {
                                                                                        setShowModal([{ ...o, cod }, o.AADHAR, false])
                                                                                        // getFingerPrintData({...o, cod}, o.AADHAR, false);
                                                                                    }} />
                                                                                : <>Duplicate Aadhar</>
                                                                }
                                                                { }
                                                                {/* {
                                                            aad_data.length ? successEKYC :
                                                                (loading.enable || getEkycrefusalDataLoading) ?
                                                                    <></>
                                                                    :
                                                                    (GetCommonAadharIsthereOrNot(o.AADHAR, usersList, index) == false) && !(!checked[index] && disabled)  ?
                                                                        <Button btnName="Save" type="button" color=" #000080" 
                                                                            // DeviceStatus.status !== 'Device Connected' && startekStatus !== 'Startek Connected'
                                                                         onClick={() => {
                                                                            setShowModal([{ ...o, cod }, o.AADHAR, false])
                                                                            // getFingerPrintData({...o, cod}, o.AADHAR, false);
                                                                        }} />
                                                                        : <></>
                                                        } */}

                                                            </td>
                                                        </tr>

                                                    )
                                                }))
                                            }
                                        </tbody>
                                    </table>

                                }

{
                                   showSave && activeTab ==2 &&   <div className={styles2.buttonDiv} style={{ margin: "10px" }}>
                                        <Button btnName="Save" type="button" onClick={CallUpdateDocExemptionDetails} />
                                    </div>
                                }
                                
                            </div>
                            </div>}
                        </div>


                        {/* <pre>{String(IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2"))}</pre> */}
                        {/* <pre>{String(IsatList1WitnessVerified())}</pre> */}
                        {/* <pre>{JSON.stringify(ExemptionStatus, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(SelectedKYCDetails, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(usersList, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(getEkycrefusalDataList)}</pre> */}
                        {/* <pre>{JSON.stringify(witnessFormData)}</pre> */}
                        {/* <pre>{JSON.stringify(activeTab)}</pre> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EKYCForApplication;