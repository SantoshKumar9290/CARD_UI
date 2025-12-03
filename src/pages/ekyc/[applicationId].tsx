import { useRouter } from "next/router"
import { useEffect, useMemo, useState } from "react";
import styles from '../../styles/common.module.scss';
import styles2 from '../../styles/pages/ekyc.module.scss';
import Button from "../../components/Button";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getEkycListByAadhaarNumbers, getUserFingerPhotos, getUsersList, getWitnessList, postEKYCofUser, resetEKYCListData, resetPostEkycData, resetSaveFingerData, resetUsersFingerPhotos, resetUsersList, resetWitnessList, resetWitnessSaveDetails, saveFingerPhoto, saveWitnessDetails, setGetUsersReqParams } from "../../redux/docUsersSlice";
import { CallUpdateCashApplicationStatus, CallingAxios, CaptureFingerPrint, Loading, ShowAlert, encryptData, encryptId } from "../../GenericFunctions";
import { AadharKycWithPID, GetFingerPrintImage, getOCIParties, getTidcovalidationCheck, SavePartiesinEkyc, TIDCOAadhaarCheck, UseGetExemptionDetails, UseUpdateDocExemptionDetails } from "../../axios";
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
import {useRef } from "react";
import Webcam from "react-webcam";
import ReactCrop, { cls, type Crop } from 'react-image-crop'
import style from '../../styles/components/Webcam.module.scss'
import { data } from "jquery";
import { QRCode } from "antd";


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
    const getEkycDataList = useAppSelector(state => state.docUsers.getEkycDataList);
    const getEkycDataLoading = useAppSelector(state => state.docUsers.getEkycDataLoading);
    const getEkycDataMsg = useAppSelector(state => state.docUsers.getEkycDataMsg);
    const postEkycLoading = useAppSelector(state => state.docUsers.postEkycLoading);
    const witnessList = useAppSelector(state => state.docUsers.witnessList);
    const witnessListLoading = useAppSelector(state => state.docUsers.witnessListLoading);
    const witnessListMsg = useAppSelector(state => state.docUsers.witnessListMsg);
    const postEkycMsg = useAppSelector(state => state.docUsers.postEkycMsg);
    const userFingerData = useAppSelector(state => state.docUsers.userFingerData);
    const userFingerDataLoading = useAppSelector(state => state.docUsers.userFingerDataLoading);
    const userFingerDataMsg = useAppSelector(state => state.docUsers.userFingerDataMsg);
    const userFingerPhotos = useAppSelector(state => state.docUsers.userFingerPhotos);
    const userFingerPhotosLoading = useAppSelector(state => state.docUsers.userFingerPhotosLoading);
    const userFingerPhotosMsg = useAppSelector(state => state.docUsers.userFingerPhotosMsg);
    // const witnessSaveData = useAppSelector(state => state.docUsers.witnessSaveData);
    const witnessSaveLoading = useAppSelector(state => state.docUsers.witnessSaveLoading);
    const witnessSaveMsg = useAppSelector(state => state.docUsers.witnessSaveMsg);
    const startekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const startekDetails = useAppSelector(state => state.KYC.Startek_Details);
    const releaseRDInfo = useAppSelector(state => state.KYC.releaseRDInfo);
    const Irisstatus = useAppSelector(state => state.KYC.IrisStatus);
    const [showEKYCModal, setShowEKYCModal] = useState(false);
    const [userDetails, setUserDetails] = useState(null);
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
    const [witnessStatus, setWitnessStatus] = useState(false);
    const [isIRIS, setIsIRIS] = useState("FINGER");
        const [retriggerEffect, setRetriggerEffect] = useState(false);

    const [showModal, setShowModal] = useState<any>(false);    
    const [secugenModal, setSecugenModal] = useState<any>(false);
    const [ExemptionStatus, setExemptionStatus] = useState<any>(null);
    const [ExemptionAction, setExemptionAction] = useState<any>({ executants: false, claimants: false, witness: false });

    const [showModal2, setShowModal2] = useState<any>(false);
    const [isImageCaptured, setIsImageCaptured] = useState<boolean>(false);
    const [base64Image, setBase64Image] = useState<string>(null);
    const [crop, setCrop] = useState<Crop>({
        unit: 'px',
        x: 25,
        y: 25,
        width: 200,
        height: 200
    })
    const [image, setImage] = useState(null);
    const [croppedImage, setCroppedImage] = useState<string>(null);
    const [ociParties, setOciParties] = useState([])

    const webcamRef = useRef(null);

    const videoConstraints = {
        width: 250,
        height: 250,
        // facingMode: "environment", // Use "user" for the front camera, "environment" for the back camera
    };


    // const capture = () => {
    //     const imageSrc = webcamRef.current.getScreenshot();
    //     setIsImageCaptured(true);
    //     setBase64Image(imageSrc);
    // }


    const capture = () => {
        if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            if (imageSrc) {
                setIsImageCaptured(true);
                setBase64Image(imageSrc);
                setCroppedImage(null)
                setCrop({
                    unit: 'px',
                    x: 50,
                    y: 50,
                    width: 150,
                    height: 150,
                });
            } else {
                console.error("Failed to capture image. Screenshot returned null.");
            }
        } else {
            console.error("Webcam reference is null.");
        }
    };

    const reCapture = () => {
        setIsImageCaptured(false);
        setBase64Image(null);
        setCroppedImage(null);
        setImage(null);
    }

    const setImageData = (event: any) => {
        setImage(event.target);
    }

    const cropImageNow = () => {
        if (crop) {
            const canvas = document.createElement('canvas');
            const scaleX = image.naturalWidth / image.width;
            const scaleY = image.naturalHeight / image.height;
            canvas.width = crop.width;
            canvas.height = crop.height;
            const ctx = canvas.getContext('2d');

            const pixelRatio = window.devicePixelRatio;
            canvas.width = crop.width * pixelRatio;
            canvas.height = crop.height * pixelRatio;
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            ctx.imageSmoothingQuality = 'high';

            ctx.drawImage(
                image,
                crop.x * scaleX,
                crop.y * scaleY,
                crop.width * scaleX,
                crop.height * scaleY,
                0,
                0,
                crop.width,
                crop.height,
            );

            const croppedBase64Image = canvas.toDataURL('image/jpeg');
            setCroppedImage(croppedBase64Image);
        } else {
            ShowAlert(false, "Please select the crop image.", "");
        }
    };
    

    const saveCapturedImage = async (userData: any, aadhaar, fromWitness: any = false, witnessIndex: any = false) => {
        handleClose();

        let base64Value = null;
        let croppedValue = null;

        if (base64Image && typeof base64Image === "string") {
            base64Value = base64Image.replace("data:image/jpeg;base64,", "");
        } else {
            console.error("base64Image is not valid:", base64Image);
        }

        if (croppedImage && typeof croppedImage === "string") {
            croppedValue = croppedImage.replace("data:image/jpeg;base64,", "");
        } else {
            console.error("croppedImage is not valid:", croppedImage);
        }

        if (!croppedImage && !base64Image) {
            console.error("Error: Both croppedImage and base64Image are null.");
            ShowAlert(true, "Image not captured. Please try again.", "error");
            return;
        }
        let data = {
            "SR_CODE": userData.SR_CODE,
            "BOOK_NO": userData.BOOK_NO,
            "DOCT_NO": userData.DOCT_NO,
            "REG_YEAR": userData.REG_YEAR,
            "EC_NUMBER": userData?.EC_NUMBER,
            "CODE": userData?.CODE,
            "PHOTO": croppedValue ? croppedValue : base64Value,
            "PHOTO_SIZE": null,
            "CAPTURE": "PHOTO"
        };
        let partyData: any = {
            "AADHAR": aadhaar?aadhaar:"",
            "A_NAME": userData.NAME,
            "CARE_OF":userData.R_NAME,
            "GENDER": "",
            "DOB": "",
            "PIN_CODE": null,
            "AGE": null,
            "ADDRESS": userData.ADDRESS_NEW,
            "ADDRESS2": " ",
            "ENTRY_BY": localStorage.getItem('loginDetails') ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_NAME : null,
            "PH_NO": userData.PHONE_NO,
            "ACCESSED_BY": "P",
            "UDC_SERIAL_NO": 2345672,
            "CONSENT": "Y",
            "SR_CODE": userData.SR_CODE,
            "BOOK_NO": userData.BOOK_NO,
            "DOCT_NO": userData.DOCT_NO,
            "REG_YEAR": userData.REG_YEAR,
            "CODE": userData.CODE,
            "EC_NUMBER": userData.EC_NUMBER ? userData.EC_NUMBER : userData.WITNESS_NUMBER,
            "ESIGN": "Y",
            "PHOTO": croppedValue ? croppedValue : base64Value,
            "DN_QUALIFIER": " "
        };
        let arr = [partyData];
        try {
            const dispatchResult: any = await dispatch(saveFingerPhoto(data)); 
            if (dispatchResult?.payload?.status === true) {
                setIsImageCaptured(false);
                let res = await SavePartiesinEkyc(arr);
                setBase64Image(null);
                setCroppedImage(null);
            } else {
                ShowAlert(false, "Failed to save photo. Please try again.", "error");
            }
        } catch (error) {
            ShowAlert(false, "An error occurred. Please try again.", "error");
        }
    };
    
    const handleClose2 = () => setShowModal2(false);
    const handleClose = () => {
         if (isIRIS === 'FACIAL') {
        setRetriggerEffect(true);
    }
         setShowModal(false);
         setIsIRIS("FINGER");
        };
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
    const tabCount2 = useMemo(() => witnessList.length, [witnessList]);

    // this below variable contains success ekyc render code 
    const successEKYC = useMemo(() => <div className={styles2.EKYCDone}><Image src={'/card/images/checkmark.svg'} height={24} width={24} alt={""}/><span>e-KYC Done</span></div>, []);
    const successWEBCAM = useMemo(() => <div className={styles2.EKYCDone}><Image src={'/card/images/checkmark.svg'} height={24} width={24} alt={""}/><span>Photo Capture Done</span></div>, []);
    const dispatch = useAppDispatch();

    // useEffect(() => {
    //     if (isIRIS === 'FACIAL' && showModal && showModal[0]) {
    //       const qrData = {
    //         AADHAR: showModal[0].AADHAR,
    //         SR_CODE: getUsersReqParams.SR_CODE,
    //         BOOK_NO: getUsersReqParams.BOOK_NO,
    //         DOCT_NO: getUsersReqParams.DOCT_NO,
    //         REG_YEAR: getUsersReqParams.REG_YEAR,
    //         CODE: showModal[0].CODE,
    //         EC_NUMBER: showModal[0].EC_NUMBER,
    //         ENTRY_BY: localStorage.getItem('loginDetails')
    //           ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_NAME
    //           : null,
    //       };
    //   if (qrData.CODE !== 'WT'){
    //       GetValidateQrdata(qrData);
    //     }}
    //   }, [isIRIS]);


useEffect(() => {
    if (retriggerEffect && Object.keys(getUsersReqParams).length) {
        dispatch(getUsersList(getUsersReqParams));
        dispatch(getWitnessList(getUsersReqParams));
        dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
        dispatch(getUserFingerPhotos(getUsersReqParams));
        setRetriggerEffect(false);
    }
}, [retriggerEffect]);

    useEffect(() => {
        // condition if document details are present in redux otherwise just redirect to ekyclandingpage
        if (applicationId && Object.keys(getUsersReqParams).length) {
            dispatch(getUsersList(getUsersReqParams));
            dispatch(getWitnessList(getUsersReqParams));
            dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
            dispatch(getUserFingerPhotos(getUsersReqParams));
            getOCIPartyDetails()
        } else {
            router.push('/ekycLandingPage')
        }

        return () => {
            dispatch(setGetUsersReqParams({}));
            dispatch(resetUsersList());
            dispatch(resetEKYCListData());
            dispatch(resetPostEkycData());
            dispatch(resetWitnessList());
            dispatch(resetSaveFingerData());
            dispatch(resetUsersFingerPhotos());
            dispatch(resetWitnessSaveDetails());
        }
    }, []);

    useEffect(() => {
        const sortedList = [...usersListRedux].sort((a, b) => {
            const a_PARTY_TYPE = a.CODE.split('-')[0];
            const b_PARTY_TYPE = b.CODE.split('-')[0];
            if ( EXECUTANT_CODES.includes(a_PARTY_TYPE) && !EXECUTANT_CODES.includes(b_PARTY_TYPE)) {
              return -1;
            }else if (!EXECUTANT_CODES.includes(a_PARTY_TYPE) && EXECUTANT_CODES.includes(b_PARTY_TYPE)) {
              return 1;
            } else {
              return 0;
            }
          });
      setusersList(sortedList);
    }, [usersListRedux])

    // 
    useEffect(() => {
        if (userFingerDataMsg) {
            if (userFingerDataMsg === 'success') {
                if(base64Image||croppedImage){
                    ShowAlert(true, 'Photo collected successfully', '');
                }else{
                    ShowAlert(true, 'Finger Print collected successfully', '');
                }
                dispatch(getUserFingerPhotos(getUsersReqParams));
            } else {
                ShowAlert(false, userFingerDataMsg, '');
            }
        }
    }, [userFingerDataMsg])

    useEffect(() => {
        if (witnessSaveMsg) {
            if (witnessSaveMsg === 'success') {
                ShowAlert(true, 'Witness Added Successfully', '');
                dispatch(getWitnessList(getUsersReqParams));
            } else {
                ShowAlert(false, witnessSaveMsg, '');
            }
        }
    }, [witnessSaveMsg])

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
        if (witnessListLoading || usersListLoading || postEkycLoading || witnessSaveLoading || userFingerPhotosLoading || userFingerDataLoading) {
            if (!loading.enable) {
                Loading(true);
            }
        } else {
            if (loading.enable) {
                Loading(false);
            }
        }
    }, [witnessListLoading, usersListLoading, postEkycLoading, witnessSaveLoading, userFingerPhotosLoading, userFingerDataLoading])

    useEffect(() => {
        // if (SelectedKYCDetails?.TRAN_MAJ_CODE) {
        //     CallExemptionDetails(SelectedKYCDetails);
        // }
        if ((((SelectedKYCDetails?.TRAN_MAJ_CODE == "01" || SelectedKYCDetails?.TRAN_MAJ_CODE == "02") && SelectedKYCDetails?.OPERATOR == "TIDCO") || (SelectedKYCDetails?.TRAN_MAJ_CODE != "01"))) {
            CallExemptionDetails(SelectedKYCDetails);
        }
    }, [SelectedKYCDetails]);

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
        let isValidSubmit = true;
        let validatecheckdata = {
            "SR_CODE": getUsersReqParams.SR_CODE,
            "BOOK_NO": getUsersReqParams.BOOK_NO,
            "DOCT_NO": getUsersReqParams.DOCT_NO,
            "REG_YEAR": getUsersReqParams.REG_YEAR,
         }
        const appData = await getTidcovalidationCheck(validatecheckdata);
       if(appData && appData.status && appData.data && appData.data.length > 0 && appData.data[0].OPERATOR_NAME && appData.data[0].OPERATOR_NAME ==='TIDCO' && appData.data[0].TRANS_MAJOR_CODE === '02' && witnessStatus === false){
        for (const witness of witnessFormData) {
            if (witness.AADHAR == aadhaar) {
                let datacheck = {
                    "aadhar": encryptData(`${aadhaar}`),
                 }
               let validationResp = await TIDCOAadhaarCheck(datacheck);
              if(validationResp && validationResp.data && validationResp.data.length === 0 ){
                 ShowAlert(false, `Aadhaar Mismatched with the TIDCO user data, Kindly enter Correct Aadhaar number`, '');
                isValidSubmit = false;
                }else{
                setWitnessStatus(true)
            }
            }
           }
       }
       if(isValidSubmit){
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

            //adding Witness must be 18 years or older for EKYC
            if (partyData.CODE === 'WT' && findAge(dob, true) < 18){
                ShowAlert(false, "Witness must be 18 years or older for EKYC", "");
               return ;
            }
            if (partyData.ADDRESS.includes("'")) {
                partyData.ADDRESS = partyData.ADDRESS.replaceAll("'", ' ');
            }
            let ar = [partyData];
            for (let i of usersList) {
                // const sym = i.CODE.split('-')[0];
                if (`${partyData.AADHAR}` == `${i.AADHAR}` && !(partyData.CODE == i.CODE && partyData.EC_NUMBER == i.EC_NUMBER) && !getEkycDataList.filter(g => (g.CODE == i.CODE && g.EC_NUMBER == i.EC_NUMBER)).length) {
                    let p = { ...partyData };
                    p.CODE = i.CODE;
                    p.EC_NUMBER = i.EC_NUMBER;
                    ar.push(p);
                }
            }
            let res = await SavePartiesinEkyc(ar);
            if (res.status) {
                dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
                setUserDetails(partyData);    
                setTimeout(() => setShowEKYCModal(true), 100);
                Loading(false);
            } else {
                ShowAlert(false, res.message, "");
                Loading(false);
            }
            // dispatch(postEKYCofUser(partyData));

        }
     }
    }

    // const handleEKYCCompletion = async () => {
    //     try {    
    //         // Fetch Aadhar details
    //         const result = await AadharKycWithPID(data);
    
    //         console.log("Received Aadhar response:", result);
    
    //         // Validate API response
    //         if (!result || typeof result !== "object" || !result.name) {
    //             console.error("Invalid AadharKycWithPID response");
    //             ShowAlert(false, "Aadhar verification failed", "Error");
    //             return;
    //         }
    
    //         // Extract user details
    //         const userData = {
    //             name: result.name || "N/A",
    //             relation: result.co || "N/A",
    //             Address: [result.house, result.po, result.vtc, result.subdist, result.dist, result.state]
    //                 .filter(Boolean)
    //                 .join(", "),
    //             photo: result.PHOTO?.data ? `data:image/jpeg;base64,${toBase64(result.PHOTO.data)}` : null,
    //         };
    
    //         // Update state
    //         setUserDetails(userData);
    
    //         // Show modal if data is valid
    //         setShowEKYCModal(true);
    //     } catch (error) {
    //         console.error("Error in handleEKYCCompletion:", error);
    //         ShowAlert(false, "Error fetching Aadhar details", "Error");
    //     }
    // };
    useEffect(() => {
        if (postEkycMsg) {
            if (postEkycMsg === 'success') {
                dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
            } else {
                ShowAlert(false, postEkycMsg, '');
            }

        }
    }, [postEkycMsg])

    useEffect(() => {
        if (getEkycDataMsg) {
            if (getEkycDataMsg !== 'success') {
                ShowAlert(false, getEkycDataMsg, '');
            }
        }
    }, [getEkycDataMsg])

    useEffect(() => {
        if (witnessList.length) {
            let wtList = JSON.parse(JSON.stringify(witnessFormData));
            for (let i of witnessList) {
                wtList[i.WITNESS_NUMBER - 1] = { ...i, 'CODE': 'WT' };
            }
            setWitnessFormData(JSON.parse(JSON.stringify(wtList)));
        }
    }, [witnessList])

    const validateAadhaar = (num, index, witnessNumber) => {
        let index2 = getEkycDataList.findIndex(g => `${g.AADHAR}` === `${num}`);
        if (usersList.map(g => `${g.AADHAR}`).includes(`${num}`) || (witnessFormData[index].AADHAR && `${witnessFormData[index].AADHAR}` === `${num}`)) {
            ShowAlert(false, 'Duplicate Aadhaar details are not allowed', '');
            return false
        } else if (index2 > -1) {
            let d = JSON.parse(JSON.stringify(witnessFormData));
            if (`${getEkycDataList[index2].EC_NUMBER}` === `${witnessNumber}`) {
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
    // --------L1 Devices Enable Code--------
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

// ------Lo Devices Enable----------------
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
                "RECAPTURE": get(userData, 'recapture', false),
                "CAPTURE":''
            };
            dispatch(saveFingerPhoto(data));
        }
    }

    useEffect(() => {
        if (userFingerPhotosMsg) {
            if (userFingerPhotosMsg !== 'success') {
                ShowAlert(false, userFingerPhotosMsg, '');
            }
        }
    }, [userFingerPhotosMsg])

    const IsatList1WitnessVerified = () => {
        // console.log("===================================starting==========================");

        let status = false;
        witnessFormData?.map((singleUser: any, i: number) => {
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

    const GetCommonAadharIsthereOrNot = (AADHAR:any, List:any,i:number) => {
        console.log("starting = ",AADHAR,i);
        if (AADHAR === null) {
            console.log("AADHAR is null, skipping check.");
            return false;
        }
        const occurrences = List.filter(item => item.AADHAR === AADHAR);
        let isCommon = occurrences.length > 1;
        if(isCommon){
            let startIndex = List.findIndex(item => item.AADHAR==AADHAR);
            return (startIndex<i)?true:false;
        }
        else{
            return false
        }
    }
    const getOCIPartyDetails = async() =>{
        const id = SelectedKYCDetails.APP_ID
        const response = await CallingAxios(getOCIParties(id))
        if(response.status && response?.data?.length > 0){
            setOciParties(response.data)
        }
    }
    const showSaveButton = (ekyclist, userList, witnessFormData, fingerList, witnessList) => {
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

        let ociPartiesLength = 0
        if(ociParties.length > 0 && ekyclist.length > 0){
            ociParties.forEach(party => {
                fingerList.forEach(e => {
                    if(e?.CODE?.includes(party?.PARTY_CODE) && 
                    e?.EC_NUMBER == party?.PARTY_NUMBER && 
                    e?.PHOTO != null){
                        ociPartiesLength++;
                    }
                })
            });
        }
        
        // userLength = userLength - getCountOfUsersWithSameAadhar(userList);
        let fingerLength = fingerList.length;
        // fingerLength = fingerLength - getCountOfUsersWithSameAadhar(userList);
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
        if (((userLength + witnessLength) <= ekyclist.length + ociPartiesLength) && userLength <= fingerLength && (witnessLength === 2 || ExemptionAction.witness)) {
            // console.log("returning true");

            return true;
        } else {
            // console.log("returning false");

            return false;
        }
    }

    const showSave = useMemo(() => showSaveButton(getEkycDataList, usersList, witnessFormData, userFingerPhotos, witnessList), [getEkycDataList, usersList, witnessFormData, userFingerPhotos, witnessList, ExemptionAction, ociParties]);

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
            const singleUserPARTY_TYPE = singleUser.CODE.split('-')[0];
            if (singleUserPARTY_TYPE == partyCode) {
                getEkycDataList?.map((singleEkycData: any, j: number) => {
                    // console.log("dataIndex: ", `${i}.${j}`);

                    if (singleEkycData?.AADHAR == singleUser?.AADHAR) {
                        // console.log("caught it Ekyc");
                        status = true;
                    }
                })

                userFingerPhotos?.map((singlePhoto: any, k: number) => {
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
        if (!result.status) {
            ShowAlert(false, result.message, "");
        }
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
    <TableInputRadio
      options={[
        { label: 'IRIS', value: "IRIS" },
        { label: 'Finger Print', value: "FINGER" },
        // { label: 'Facial', value: 'FACIAL' }
        ]}name='isIRIS' onChange={(e) => setIsIRIS(e.target.value)} keyName="label" keyValue="value" required={false} defaultValue={isIRIS} />
    {isIRIS === 'FACIAL' && (
      <div className={styles2.qrContainer}>{
          (() => {
            const qrData = {
              AADHAR: showModal[0].AADHAR,
              SR_CODE: getUsersReqParams.SR_CODE,
              BOOK_NO: getUsersReqParams.BOOK_NO,
              DOCT_NO: getUsersReqParams.DOCT_NO,
              REG_YEAR: getUsersReqParams.REG_YEAR,
              CODE: showModal[0].CODE,
              EC_NUMBER: showModal[0].EC_NUMBER,
              ENTRY_BY: localStorage.getItem('loginDetails')
                ? JSON.parse(localStorage.getItem('loginDetails')).EMPL_NAME
                : null,
            };
            return (
              <QRCode
                value={JSON.stringify(qrData)}
                size={200}
              />
            );
          })()
        }
      </div>
    )}
    <div className={styles2.buttonDiv}>
                               {isIRIS !== 'FACIAL' && ( <Button btnName="Capture"   onClick={() => {
          let [userData, aadhaar, fromWitness, witnessIndex] = [...showModal];
          if (isIRIS === 'IRIS') {
            getPIDfromIRIS(userData, aadhaar, fromWitness, witnessIndex);
                                    }
                                    else {
            getFingerPrintData(userData, aadhaar, fromWitness, witnessIndex);
          }
                                }} type="button" />)}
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
                <div className={`pageMainWrap innerpage ${usersListLoading || loading.enable || getEkycDataLoading || postEkycLoading ? styles2.disableContainer : ''}`} style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>e-KYC</h4>
                            </div> 

                            <Row>
                                <Col lg={4} md={4} xs={12} className="text-start">
                                    <div className="exmpText">
                                        {ExemptionStatus && ExemptionStatus?.executants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "1") == false ? <CheckBox checked={ExemptionAction.executants} label={"Excemption of Executants"} name={"executants"} onChange={() => { setExemptionAction({ ...ExemptionAction, executants: !ExemptionAction.executants }); setActiveTab(0) }} /> : null}
                                        {ExemptionStatus && ExemptionStatus?.claimants == false && IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2") == false ? <CheckBox checked={ExemptionAction.claimants} label={"Excemption of Claimants"} name={"claimants"} onChange={() => { setExemptionAction({ ...ExemptionAction, claimants: !ExemptionAction.claimants }); setActiveTab(0) }} /> : null}
                                        {ExemptionStatus && ExemptionStatus?.witness == false && IsatList1WitnessVerified() == false ? <CheckBox checked={ExemptionAction.witness} label={"Excemption of Witnesses"} name={"witness"} onChange={() => { setExemptionAction({ ...ExemptionAction, witness: !ExemptionAction.witness }); setActiveTab(0) }} /> : null}
                                    </div>
                                </Col>
                                <Col lg={8} md={4} xs={12} className="text-end">
                                    <h6 className="exmpNote">Note:- For mutation purposes, e-KYC is mandatory for the Claimant or their Representative.</h6>
                                </Col>
                            </Row>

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
                            <Modal show={showEKYCModal} onHide={() => setShowEKYCModal(false)} centered backdrop="static">
                              <Modal.Header closeButton><Modal.Title>E-KYC Verification Details</Modal.Title></Modal.Header>
                              <Modal.Body>
                              {userDetails ? (
                                <Row>
                                <Col lg={8} md={6} xs={12}>
                                <h6>Name: {userDetails.A_NAME}</h6>
                                <h6> {userDetails.CARE_OF}</h6>
                                <h6>Address: {userDetails.ADDRESS}  {userDetails.ADDRESS2}</h6></Col>
                                <Col lg={4} md={6} xs={12}>
                                <div className={styles2.photoDiv}>
                              {userDetails.PHOTO ? <img src={`data:image/jpeg;base64,${userDetails.PHOTO}`} alt="User Photo" /> : <p>No Photo Available</p>}
                              </div></Col>
                              </Row>
                               ) : (
                             <p>Loading user details...</p>
                               )}
                             </Modal.Body>
                           </Modal>
                            {activeTab === 2 ?
                                <div className={witnessListMsg && witnessListMsg !== 'success' ? styles.disableContainer : ''}>
                                    {
                                        witnessFormData.map((w, index) => {
                                            const aad_data = getEkycDataList.filter(g => `${g.AADHAR}` === `${w.AADHAR}`);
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
                                                                {!!aad_data.length && w.fingerData && !w.WITNESS_NAME && ((loading.enable || witnessSaveLoading || witnessListLoading) ? <></> : <Button type="button" btnName="SAVE" disabled={witnessSaveLoading || witnessListLoading} onClick={() => {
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
                                                                    dispatch(saveWitnessDetails(det));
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
                                                const aad_data = getEkycDataList.filter(g => `${g.AADHAR}` === `${o.AADHAR}` && g.CODE === o.CODE && g.EC_NUMBER == o.EC_NUMBER);
                                                const fingerData = userFingerPhotos.filter(f => o.CODE === f.CODE && o.EC_NUMBER === f.EC_NUMBER);
                                                const sym = o.CODE.split('-')[0];
                                                let val = activeTab === 0 ? EXECUTANT_CODES.includes(sym) : CLAMAINT_CODES.includes(sym)
                                                if(!val){
                                                    return null;
                                                }
                                                return (
                                                    <tr key={index}>
                                                        <td><span>{o.NAME}</span></td>
                                                        <td className={styles2.photoDiv}>
                                                            {fingerData.length && fingerData[0]?.PHOTO?.data ? (
                                                                <img src={`data:image/jpeg;base64,${toBase64(fingerData[0].PHOTO.data)}`} />
                                                            ) : aad_data.length && aad_data[0]?.PHOTO?.data ? (
                                                                <img src={`data:image/jpeg;base64,${toBase64(aad_data[0].PHOTO.data)}`} />
                                                            ) : (
                                                                <div></div>
                                                            )}
                                                            {fingerData.length ? <img src={`data:image/jpeg;base64,${toBase64(get(fingerData[0], 'FINGER.data', []))}`} /> : <div></div>}
                                                        </td>
                                                        <td>
                                                            {
                                                                //!fingerData.length &&
                                                                (loading.enable || userFingerPhotosLoading) ?
                                                                <></>
                                                                :
                                                                <Button btnName={fingerData.length && fingerData[0]?.FINGER?.data ? "Thumb Recapture" : 'Thumb Capture'} type='button' color={fingerData.length && fingerData[0]?.FINGER?.data ? "green" : "#274c77"} onClick={() => {
                                                                    CaptureSecugenFingerImage(false, false, { ...o, 'cod': cod, 'recapture': !!fingerData.length });
                                                                }} />
                                                            }

                                                            {
                                                                fingerData.length && fingerData[0]?.PHOTO?.data 
                                                                ? 
                                                                    successWEBCAM 
                                                                    :
                                                                        aad_data.length && aad_data[0]?.PHOTO?.data 
                                                                        ? 
                                                                            successEKYC 
                                                                            :
                                                                                (loading.enable || getEkycDataLoading) 
                                                                                ? 
                                                                                    <></> 
                                                                                    : 
                                                                                        (o.AADHAR !== null && o.AADHAR_ENCRPT.length > 12) 
                                                                                        ?  
                                                                                            (GetCommonAadharIsthereOrNot(o.AADHAR, usersList,index) == false) 
                                                                                            ?
                                                                                                <Button btnName="e-KYC" type="button" color="#8B0000" disabled={false
                                                                                                    // DeviceStatus.status !== 'Device Connected' && startekStatus !== 'Startek Connected'
                                                                                                } onClick={() => {
                                                                                                    setShowModal([{ ...o, cod }, o.AADHAR, false])
                                                                                                    // handleEKYCCompletion();
                                                                                                    // console.log(handleEKYCCompletion, "jashtivk");
                                                                                                    // getFingerPrintData({...o, cod}, o.AADHAR, false);
                                                                                                }} />
                                                                                                :
                                                                                                <>Duplicate Aadhar</>
                                                                                        :                                                                   
                                                                                        <Button btnName={fingerData.length && fingerData[0]?.PHOTO?.data ?"Photo Recapture" :"Photo Capture" } type="button" color={fingerData.length && fingerData[0]?.PHOTO?.data ? "green" : "#274c77"} disabled={false}
                                                                                            onClick={() => {
                                                                                                if (!fingerData.length) {
                                                                                                    ShowAlert(false ,"Please do the thumb capture first","");
                                                                                                } else {
                                                                                                    setShowModal2([{ ...o, cod }, o.AADHAR, false]);
                                                                                                    setIsImageCaptured(false);
                                                                                                }
                                                                                            }}
                                                                                        />
                                                            }

                                                            <Modal show={!!showModal2} onHide={handleClose2} centered={true} className={`${styles2.modalDiv}`} backdrop="static"> 
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Web Cam</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    {showModal2 &&
                                                                        <div className={style.container}>
                                                                            {!isImageCaptured &&

                                                                                <Row>
                                                                                    <div className={style.innerbox}>
                                                                                        <div  style={{marginTop:"1rem"}}>
                                                                                            <Webcam
                                                                                                audio={false}
                                                                                                mirrored={true}
                                                                                                forceScreenshotSourceSize={true}
                                                                                                height={250}
                                                                                                ref={webcamRef}
                                                                                                screenshotFormat="image/jpeg"
                                                                                                width={250}
                                                                                                videoConstraints={videoConstraints}
                                                                                            />
                                                                                        </div>
                                                                                        <button className={style.webcambutton} onClick={capture}>Capture photo</button>
                                                                                    </div>
                                                                                </Row>
                                                                            }
                                                                            {isImageCaptured &&

                                                                                <Row>
                                                                                    <div >
                                                                                        <div className={style.innerbox2}>
                                                                                        {!croppedImage &&
                                                                                            <Row>
                                                                                            <ReactCrop crop={crop} onChange={c => setCrop(c)}>
                                                                                                <img src={base64Image} onLoad={setImageData} />
                                                                                            </ReactCrop>
                                                                                            </Row>
                                            }
                                                                                           <Row >
                                                                                              {!croppedImage && <button className={style.webcambutton}  onClick={cropImageNow}>Save Crop Image</button>}
                                                                                              {croppedImage && <img src={croppedImage} />}
                                                                                           </Row>
                                                                                        </div>
                                                                                        <div className={style.buttonsContainer}>
                                                                                            <button className={style.webcambutton} onClick={reCapture}>Re Capture photo</button>
                                                                                            <button className={style.webcambutton}
                                                                                                onClick={() => {
                                                                                                    let [userData, aadhaar, fromWitness, witnessIndex] = [...showModal2];
                                                                                                    saveCapturedImage(userData, aadhaar, fromWitness, witnessIndex);
                                                                                                    handleClose2()
                                                                                                }}>Save Photo</button>
                                                                                        </div>
                                                                                        <div className={style.cancelButtonContainer}>
                                                                                            <button className={style.webcambutton} onClick={handleClose2} type="button">Cancel</button>
                                                                                        </div>

                                                                                    </div>

                                                                                </Row>
                                                                            }

                                                                        </div>
                                                                    }
                                                                    <div>
                                                                    </div>
                                                                </Modal.Body>
                                                            </Modal>
                                                           
                                                        </td>
                                                    </tr>
                                                )
                                            }))
                                        }
                                    </tbody>
                                </table>
                            }
                            {
                                showSave && <div className={styles2.buttonDiv} style={{ margin: "10px" }}>
                                    <Button btnName="Save" type="button" onClick={() => {
                                        CallUpdateDocExemptionDetails();
                                        CallUpdateCashApplicationStatus(getUsersReqParams, "Status Update Failed", DOC_STATUS.DOC_EKYC, 'Status Updated Successfully', '/ekycLandingPage');
                                    }} />
                                </div>
                            }
                        </div>


                        {/* <pre>{String(IsatList1PartyVerified(SelectedKYCDetails?.TRAN_MAJ_CODE, "2"))}</pre> */}
                        {/* <pre>{String(IsatList1WitnessVerified())}</pre> */}
                        {/* <pre>{JSON.stringify(ExemptionStatus, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(SelectedKYCDetails, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(usersList, null, 2)}</pre> */}
                        {/* <pre>{JSON.stringify(getEkycDataList)}</pre> */}
                        {/* <pre>{JSON.stringify(witnessFormData)}</pre> */}
                        {/* <pre>{JSON.stringify(userFingerPhotos)}</pre> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EKYCForApplication;