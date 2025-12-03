import React, { useEffect, useState } from 'react';
import styles from '../styles/components/PopupAlert.module.scss';
import { ImCross } from 'react-icons/im';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { InputPopupAction, LoadingAction, PopupAction } from '../redux/commonSlice';
import { useRouter } from 'next/router';
import { CallingAxios, CaptureFingerPrint, ClearInputPopup, Loading, ShowAlert, encryptData, encryptId, encryptWithAES, openPdfInNewTab } from '../GenericFunctions';
import TableInputText from './TableInputText';
import TableDropDown from './TableDropDown';
import TableInputLongText from './TableInputLongText';
import TableInputRadio from './TableInputRadio';
import TableText from './TableText';
import { FaFileDownload } from "react-icons/fa";
import { IoEye } from "react-icons/io5";
import { AadharKycWithPID, SaveEkycClaimantDetails, UseAdharValidate } from '../axios';
import Button from './Button';
import { IRISHIELDScan, IRISScan, startekPIDService } from '../KycAxios';

const InputPopup = () => {
    const router = useRouter();
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const dispatch = useAppDispatch();
    const [InputDetails, setInputDetails] = useState<any>({})
    const buttons = ["Submit"];
    const [isEyePressed, setIsEyePressed] = useState(false);
    const Irisstatus = useAppSelector(state => state.KYC.IrisStatus);
    const startekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const startekDetails = useAppSelector(state => state.KYC.Startek_Details);
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const [Freezekyc, setFreezEkyc] = useState(0)
    const [enableEkyc, setEnableEkyc] = useState(0)
    const [ekyc, setEkyc] = useState({name: '', aadhar: ''})
    const [enableSubmit, setEnableSubmit] = useState(1)

    useEffect(() => {
        if (InputPopupMemory.enable && InputPopupMemory.inputs && InputPopupMemory.inputs.filter(i => i.type === 'radio' && i.name === 'DOC_TYPE').length) {
            setInputDetails({
                'DOC_TYPE': 'P'
            });
        }
    }, [InputPopupMemory.enable])

     const adharValidate = async(partyAdhar:any)=>{
        let encryptedData = encryptData(partyAdhar);
        encryptedData = Buffer.from(encryptedData).toString('base64');
        partyAdhar = encryptedData;
        let data: any ={ aadhar: partyAdhar }
        let result :any = await CallingAxios(UseAdharValidate(data));
        if(result.status){
            let data = result.data[0]
            for (let value of Object.values(data)) {
                if(value == 0) {
                    ShowAlert(false, "Aadhar Number Is Invalid", "");
                    let temmParty = { ...InputDetails, aadhar: "", aadharHash: "" }
                    setInputDetails(temmParty);
                    return { ...InputDetails, aadhaar: "", aadhaarHash: "" }
                }
            }
        }
        else {
            ShowAlert(false, "Aadhar validation check failed", "");
        }
    }

    const getPIDfromIRIS = async (aadhaar) => {
        Loading(true);
        if (Irisstatus.port) {
            const pidData = Irisstatus.msg === 'Iris (S) Connected' ? await IRISHIELDScan(Irisstatus.port) : await IRISScan(Irisstatus.port);
            if (pidData.status === false) {
                ShowAlert(false, pidData.message, '');
                return {status: false}
            } else if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                ShowAlert(false, 'IRIS capture failed', '');
                return {status: false}
            } else {
                const response = await CallAdharKYCVerification(pidData, aadhaar);
                if(response == 'Success')
                    return {status: true};
                else
                    return {status: false}
            }
        } else {
            ShowAlert(false, 'Please check IRIS device status', '');
            return {status: false}
        }
    }
        
    const getFingerPrintData = async (aadhaar) => {
        Loading(true);
            if (startekStatus === 'Startek Connected') {
                let result: any = await startekPIDService(startekDetails);
                if (result.status) {
                    const response = await CallAdharKYCVerification(result.data, aadhaar);
                    if(response == 'Success')
                        return {status: true};
                    else
                        return {status: false}
                } else {
                    ShowAlert(false, result.message, "");
                    return {status: false}
                }
            } else {
                const pidData = await CaptureFingerPrint(MachineDetails);
                if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                    ShowAlert(false, 'Fingerprint Scanning Failed', '');
                    return {status: false}
                }
                else {
                    const response = await CallAdharKYCVerification(pidData, aadhaar)
                    if(response == 'Success')
                        return {status: true};
                    else
                        return {status: false}
                }
            }
    }
        
    const CallAdharKYCVerification = async (PidRes: any, aadhaar) => {
        let data: any = {
            "aadharNumber": encryptId(`${aadhaar}`),
            "pidData": btoa(PidRes)
        }
        const result = await AadharKycWithPID(data, InputDetails.claimant_ekyc !== 'FINGER');
        return result.status
    }

    const handleEkyc = async(input) =>{
        try {
            const claimants_ekyc = input[2].options
            let result;
            Loading(true)
            let i=0;
            while(i<claimants_ekyc.length){
                if (InputDetails.claimant_ekyc == 'IRIS') 
                    result = await getPIDfromIRIS(claimants_ekyc[i].value);
                else 
                    result = await getFingerPrintData(claimants_ekyc[i].value);
                if(result.status == true){
                    result = {...result, name:claimants_ekyc[i].label, aadhar:claimants_ekyc[i].value}
                    i = claimants_ekyc.length
                }
                i++
            }

            if(result.status == true){
                ShowAlert(true, "Ekyc Sucessful", "")
                setFreezEkyc(1)
                setEnableSubmit(1)
                setEnableEkyc(0)
                setEkyc({name: result.name, aadhar: result.aadhar})
                Loading(false)            
            }else{
                Loading(false)
                ShowAlert(false, 'Claimant E-KYC failed', '', 2000)
            }
        } catch (error) {
            ShowAlert(false, `Error fetching Aadhar details: ${error}`, '', 4000)
            console.error("Error fetching Aadhar details:", error);
        }
        
    };

    const Onchange = async (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...InputDetails }
        if (addName === 'aadharHash') {
            addValue = addValue.replace(/[^0-9X]/g, "");
            let value;
            if (TempDetails?.aadhar?.length > addValue?.length) {
                value = "";
                addValue = "";
            } else if (addValue != "") {
                value = (TempDetails.aadhar ? TempDetails.aadhar : '') + addValue[addValue.length - 1];
            }
            addValue = addValue.replace(/\d(?=\d{3})/g, "X");
            if (addValue.length == 12) {
                adharValidate(value);
            }
            TempDetails = { ...TempDetails, aadhar: value }
        }
        if(addName == 'aadhar' || addName == 'aadharHash' || addName == 'name')
            if(TempDetails?.aadhar?.length == 12 && TempDetails?.name?.length > 0){
                setEnableEkyc(1)
                TempDetails = {...TempDetails, claimant_ekyc: "FINGER"}
            }else{
                setEnableEkyc(0)
            }
        if(addName == 'handover'){
            if(addValue == 'C'){
                setFreezEkyc(0)
                setEnableSubmit(1)
            }
            else    
                setEnableSubmit(addValue == 'C' ? 1 : 0)
        }
        setInputDetails({ ...TempDetails, [addName]: addValue });
    }

    const OnCancelAction = () => {
        dispatch(LoadingAction({ ...Loading, enable: false }));
        Loading(false);
        setInputDetails({});
        ClearInputPopup()
        setFreezEkyc(0)
        setEnableEkyc(0)
        setEkyc({name: '', aadhar: ''})
    }

    const onSubmit = async(e) => {
        e.preventDefault();
        if (InputDetails.aadhar && `${InputDetails.aadhar}`.length !== 12) {
            ShowAlert(false, "Please enter a valid 12 digit aadhar number", "");
        } else {
            if(ekyc.name != ""){
                const body = {
                    id: InputPopupMemory.passData.ID,
                    claimant_name: ekyc.name,
                    claimant_aadhar: ekyc.aadhar,
                    ekyc_type: InputDetails.claimant_ekyc
                }
                const saveResult = await CallingAxios(SaveEkycClaimantDetails(body))
                if(saveResult.status)
                    ShowAlert(true, "Claimant Ekyc details saved!", "")
                else   
                    ShowAlert(false, "Failed to save Ekyc details", "")
            }
            dispatch(InputPopupAction({ ...InputPopupMemory, enable: false, title: "", inputs: [], result: InputDetails, }))
            setInputDetails({});
            setFreezEkyc(0)
            setEkyc({name: '', aadhar: ''})
            setEnableEkyc(0)
            setEnableSubmit(1)
        }
    }

    let inputWidth = "single-column";
    // const inputCount = InputPopupMemory?.inputs.length;
    // if (inputCount >= 4 ) {
    //     inputWidth = "two-columns";
    // } else {
    //     inputWidth = "single-column";
    // }

    let EyestatusChange = (value: boolean) => {
        setIsEyePressed(value);
    }

    return (
        <div>
            {InputPopupMemory.enable &&
                <div className={styles.container}>
                    <form className={styles.Messagebox2} onSubmit={onSubmit}>
                        <div className={styles.header}>
                            <div className={styles.letHeader} >
                                <p className={styles.text}>{InputPopupMemory.title}</p>
                            </div>
                            <div>
                                <ImCross onClick={OnCancelAction} className={styles.crossButton} />
                            </div>
                        </div>
                        <div className={`popupInputBody ${inputWidth}`}>

                            {InputPopupMemory?.inputs.map((singleInput, index) => {
                                return (
                                    <div key={index} className={`popupInputs`}>
                                        {singleInput.type == "aadhar" ?
                                            singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                null
                                            :
                                                <div style={{ display: 'flex' }}>
                                                    <div style={{ width: '90%' }}>
                                                        {isEyePressed ?
                                                            <TableInputText disabled={Freezekyc == 1} type='text' label={singleInput.label} onPaste={(e) => e.preventDefault()} splChar={false} allowNeg={false} maxLength={12} required={singleInput.required} name="aadhar" value={InputDetails.aadhar} onChange={Onchange} errorMessage={''} autoComplete={false} />
                                                            :
                                                            <TableInputText disabled={Freezekyc == 1} type='text' label={singleInput.label} onPaste={(e) => e.preventDefault()} splChar={false} allowNeg={false} maxLength={12} required={singleInput.required} name="aadharHash" value={InputDetails.aadharHash} onChange={Onchange} errorMessage={''} autoComplete={false} />
                                                        }
                                                    </div>
                                                    <IoEye height={25} width={25} style={{ height: '25px', width: '25px', margin: '10px', cursor: 'pointer', display: 'flex', justifyContent: 'flex-end' }} onMouseDown={() => EyestatusChange(true)} onMouseUp={() => EyestatusChange(false)} onMouseLeave={() => EyestatusChange(false)} />
                                                </div>
                                            :
                                            singleInput.type == "select" ?
                                                singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                    null
                                                :   
                                                    <TableDropDown required={singleInput.required} onChange={Onchange} options={singleInput.options} name={singleInput.name} value={InputDetails[singleInput.name]} keyName={singleInput.keyName} label={singleInput.label} errorMessage={''} keyValue={singleInput.keyValue} />
                                                :
                                                singleInput.type == "textaera" ?
                                                    <TableInputLongText label={singleInput.label} placeholder={singleInput.placeholder} required={singleInput.required} value={InputDetails[singleInput.name]} onChange={Onchange} name={singleInput.name} maxLength={singleInput.maxLength} />
                                                    :
                                                    singleInput.type == "radio" ?
                                                        singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                            null
                                                            :
                                                            <div className={styles.flexBox}>
                                                                {!!singleInput.label && <span>{singleInput.label}: &nbsp;</span>}
                                                                <TableInputRadio required={true} defaultValue={InputDetails[singleInput.name]} options={singleInput.options} name={singleInput.name} onChange={Onchange} keyName={singleInput.keyName} keyValue={singleInput.keyValue} disabled={ singleInput.name == 'handover' && Freezekyc == 1} />
                                                                {
                                                                    singleInput.name && singleInput.name == 'claimant_ekyc' &&
                                                                    <>
                                                                        <Button disabled={enableEkyc == 0} btnName="e-KYC" type="button" color="#8B0000" onClick={() =>{handleEkyc(InputPopupMemory.inputs)}} />
                                                                        <span style={{color: 'blue', fontSize: '11px'}}>{ekyc.name.length > 20 ? ekyc.name.slice(0, 19) + "..." : ekyc.name}</span>
                                                                    </>
                                                                }
                                                            </div>
                                                        :
                                                        singleInput.type == "label" ?
                                                            singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                                null
                                                                :
                                                                <TableText label={singleInput.label} required={singleInput.required} LeftSpace={false} />
                                                            :
                                                            singleInput.type == "KeyValue" ?
                                                                <div className={styles.tableMain}>
                                                                    <div className={styles.tableRow}>
                                                                        <div className={styles.tableCell}>
                                                                            <TableText label={singleInput.key} required={false} LeftSpace={false} />
                                                                        </div>
                                                                        <div className={styles.tableCell}>
                                                                            <TableText label={singleInput.value} required={false} LeftSpace={false} />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                :
                                                                singleInput.type == "link" ?
                                                                    <div className={styles.tableMain} onClick={() => { openPdfInNewTab(singleInput.link) }}>
                                                                        <div className={styles.tableRow}>
                                                                            <div className={styles.tableCell}>
                                                                                <TableText label={singleInput.label} required={singleInput.required} LeftSpace={false} />
                                                                            </div>
                                                                            <div className={styles.tableCell}>
                                                                                <FaFileDownload style={{ height: 21, cursor: 'pointer' }} />
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    :
                                                                    singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                                        null
                                                                    :  
                                                                        <TableInputText disabled={singleInput.name == 'name' && Freezekyc == 1} type={singleInput.type} value={InputDetails[singleInput.name]} allowNeg={singleInput.allowNeg} splChar={singleInput?.splChar} dot={singleInput?.dot} onChange={Onchange} name={singleInput.name} label={singleInput.label} errorMessage={''} maxLength={singleInput.maxLength} txtNum={singleInput.txtNum} required={singleInput.required} autoComplete={false} />
                                        }
                                    </div>
                                )
                            })
                            }
                        </div>
                        <div style={{ display: "flex", marginTop: '1rem' }} className='pageNextBtn1'>
                            {/* {buttons.map((x, i) => {
                                return (
                                    <button className='next' style={{ margin: '2px', paddingLeft: '1em', paddingRight: '1em' }} key={i} onClick={() => Clicked(i)} >{x}</button>
                                )
                            })} */}
                            <button className='next' style={{ margin: '2px', paddingLeft: '1em', paddingRight: '1em' }} disabled={enableSubmit != 1}>Submit</button>

                        </div>
                    </form>
                </div>
            }
        </div>
    )
}

export default InputPopup