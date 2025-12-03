import React, { useEffect, useState } from 'react';
import styles from '../styles/components/PDFViewer.module.scss';
import { ImCross } from 'react-icons/im';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { InputPDFPopupAction, LoadingAction, PopupAction } from '../redux/commonSlice';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { CallingAxios, CheckStorageData, ClearInputPopup, ClearPDFPopup, GenerateOCIPartyFile, GeneratePDFWithCashReceiptAndRegYear, Loading, ShowAlert, decryptData, encryptData, getBase64 } from '../GenericFunctions';
import TableInputText from './TableInputText';
import TableDropDown from './TableDropDown';
import TableInputLongText from './TableInputLongText';
import TableInputRadio from './TableInputRadio';
import TableLabelRadio from './TableLabelRadio';
import Exemption from './Exemption';
import { drSignDocument, getAnywhereeSignStatus, getConcessionData, getResubmitSignedDocument, ResubmitPdfPreview } from '../axios';
import { setConcessions } from '../redux/docUsersSlice';
import { Modal } from 'react-bootstrap';
import styles2 from '../styles/pages/ekyc.module.scss';
import Button from "./Button";

 
const PDFViewer = () => {
        const router = useRouter();
        const InputPDFPopupMemory = useAppSelector((state) => state.common.InputPDFPopupMemory);
        const dispatch = useAppDispatch();
        const [InputDetails, setInputDetails] = useState<any>({ PP_CHECK: "Y", othChk: "No", MV_CHECK: "Y" });
        const [selectedExemptionId, setSelectedExemptionId] = useState([]);
        const ConcessionData = useAppSelector(state => state.docUsers.concessions);
        const [signedDoc, setSignedDoc] = useState("")
        const [loginDetails, setLoginDetails] = useState({
            SR_NAME: "",
            SR_CODE: "",
            DR_CD: "",
            role : "",
            EMPL_NAME: "",
            EMPL_ID: ""
        });
    const buttons = InputPDFPopupMemory.buttons
    const [isIRIS, setIsIRIS] = useState("FINGER");
    const igrsEsign = true;
    const [esignUrl, setEsignUrl] = useState("");
    const [xmlValue, setXMLValue] = useState('');
    const [FieldName, setFieldName] = useState("esignRequest");
    const [esignRequestValue, setEsignRequestValue]=useState('');
    const [esignDoc, setEsignDoc] = useState(false)
 
    const InitialLine = 'data:application/pdf;base64,'
 
    const Onchange = async (type, event) => {
            let addName = event.target.name;
            let addValue = event.target.value;
            let TempDetails = { ...InputDetails }
        if (addName === 'aadharHash') {
                addValue = addValue.replace(/[^0-9 X]/g, "");
            let value;
            if (TempDetails?.aadhar?.length > addValue?.length) {
                    value = "";
                addValue = "";
            } else if (addValue != "") {
                    value = (TempDetails.aadhar ? TempDetails.aadhar : '') + addValue[addValue.length - 1];
            }
            addValue = addValue.replace(/\d(?=\d{3})/g, "X");
            TempDetails = { ...TempDetails, aadhar: value }
        }
                if (type == "file") {
                const file = event.target.files ? event.target.files[0] : '';
            if (file) {
                    // Check if the selected file is a PDF
                if (file.type === 'application/pdf') {
                        const reader = new FileReader();
                    reader.onload = (e: any) => {
                            let baseData = btoa(e.target.result);
                        setInputDetails({ ...TempDetails, [addName + "_BASE64"]: baseData, [addName]: file });
                    };
                    reader.readAsBinaryString(file);
                } else {
                    event.target.files[0];
                    const fileInput:any = document.getElementById('fileInput');
                        if (fileInput) {
                        fileInput.value = '';
                        }
                        ShowAlert(false, "Please select a PDF file.", "")
                    // Display an error message or handle the case where a non-PDF file is selected
                    console.error("Please select a PDF file.");
                }
            } else {
                event.target.files[0]
                const fileInput:any = document.getElementById('fileInput');
                        if (fileInput) {
                        fileInput.value = '';
                        }
                    // No file selected, clear the input
                delete TempDetails[addName + '_BASE64'];
                setInputDetails({ ...TempDetails, [addName]: '' });
            }
        }
 
        if (type === 'radio') {
            let names = InputPDFPopupMemory.inputs.filter(i => i.enableOn === addName && i.name !== "").map(i => i.name);
            if (TempDetails[addName] !== addValue) {
                    names.forEach(n => {
                        if (TempDetails.hasOwnProperty(n)) {
                            delete TempDetails[n];
                    } else {
                            TempDetails[n] = "";
                    }
                })
            }
        }
        type !== 'file' && setInputDetails({ ...TempDetails, [addName]: addValue });
 
    }

    useEffect(() => {
        if (xmlValue) {
            if (igrsEsign) {
                let ID: any = document.getElementById('igrs_input1');
                ID.click();
            } else {
            let ID = document.getElementById('xmlInput');
                ID.click();
            }
        }
    }, [xmlValue])

    useEffect(() => {
        if(!ConcessionData.length){
          (async ()=> {
            let result = await getConcessionData();
            if(result.status){
              dispatch(setConcessions(result.data));
            } else {
              ShowAlert(false, result.message, "");
            }
          })();
        }
      }, [ConcessionData])

    
    useEffect(() => {
        const checkLoginDetails = async () => {
          let memory = CheckStorageData(["loginDetails"]);
          if (!memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
          } else {
            setLoginDetails(memory[0]);
          }
        };
    
        checkLoginDetails();
      }, []);

    useEffect(() => {
        if(localStorage.getItem("ResubmitAcceptData")){
            let decodedData = decodeURIComponent(localStorage.getItem("ResubmitAcceptData") || ''); 
            let retrievedData = JSON.parse(decryptData(decodedData));
            if (retrievedData?.SR_CODE) {
                SignPDFResubmit(retrievedData);
            }
        }
    }, []);
    
    const SignPDFResubmit = async(retrievedData) =>{
        try {
            retrievedData.esignstatus= localStorage.getItem("ResubmitAN");          
            let encodeddata= await encryptData(JSON.stringify(retrievedData)); 
            encodeddata =encodeURIComponent(encodeddata);
            const response = await CallingAxios(getResubmitSignedDocument(encodeddata));        
            if(response.status && response.data != 0){ 
              ShowAlert(true, "Document Signed Successfully", "", "4000");
              setEsignDoc(true)
            }else{
                    ShowAlert(false, "Failed to Sign", "");
                  }
            localStorage.removeItem("ResubmitAN");
            localStorage.removeItem("ResubmitAcceptData");
        }
        catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    const onExemptionChange = (id) => {
        setSelectedExemptionId(selectedExemptionId.includes(id) ? selectedExemptionId.filter(s => s !== id) : [...selectedExemptionId, id]);
    }
    const OnCancelAction = () => {
            dispatch(LoadingAction({ ...Loading, enable: false }));
        setEsignDoc(false)
        Loading(false);
        setInputDetails({ PP_CHECK: "Y", othChk: "No", MV_CHECK: "Y" });
        ClearPDFPopup()
    }

    const handleEsign = async() =>{
        const eSignStatus = await CallingAxios(getAnywhereeSignStatus(InputPDFPopupMemory.passData.ID, InputPDFPopupMemory.passData.SCHEDULE_NO))
        if(eSignStatus.DR_ESIGN_STATUS == 'Y'){
            setEsignDoc(true);
            return;
        }
       let  cashReceiptSro = InputPDFPopupMemory.passData.ID.slice(2, 6); 
        if (cashReceiptSro.startsWith('0')) {
          cashReceiptSro = cashReceiptSro.slice(1);
        }

        let body :any= {
            SR_CODE: loginDetails.SR_CODE,
            APP_ID: InputPDFPopupMemory.passData.ID,
            REQUEST_BY: loginDetails.EMPL_NAME,
            APP_SRO: cashReceiptSro,
            EMPL_ID: loginDetails.EMPL_ID,
            AUTH_MODE: isIRIS === 'FINGER' ? 2 : 3,
            REDIRECT_URL: window.location.href,
            SCHEDULE: InputPDFPopupMemory.passData.SCHEDULE_NO
        }
        const response = await CallingAxios(drSignDocument(body));
    
        if(response.status){
            if(response.data.result.rrn){
                let rrnvalue = response.data.result.rrn;
                body.rrnvalue = rrnvalue;
                body.REQ_NO = response.data.result.REQ_NO;
                let encodeddata = encryptData(JSON.stringify(body));
                encodeddata = encodeURIComponent(encodeddata);
                localStorage.setItem("ResubmitAN", rrnvalue);
                localStorage.setItem("ResubmitAcceptData", encodeddata);
                setEsignUrl(response?.data?.data?.esignPostUrl);
                setXMLValue(response?.data?.data?.eSignRequest);
                setFieldName(response?.data?.data?.fieldName);
                setEsignRequestValue(response.data.data)
                const inputs = await encryptData(JSON.stringify(InputPDFPopupMemory))
                localStorage.setItem("FinalResubmittedDoc", inputs)
            }else{
                ShowAlert(false, response.message, "", "4000");
            }
        }else{
          ShowAlert(false, response.message, "", "4000");
        }
    }
 
    const Clicked = (index) => {
        if (Object.keys(InputDetails).every(i => InputDetails[i])) {
            if(InputPDFPopupMemory.passData.RESUBMITTED == 1 && !esignDoc && InputDetails.PP_CHECK == 'Y' && InputDetails.MV_CHECK == 'Y'){
                ShowAlert(false, 'Please sign the Document to submit', '');
                return;
            }
            let finalResult = { ...InputDetails, button: buttons[index] };
            if(InputPDFPopupMemory.buttons.includes('Accept') && index === 0){
                finalResult.concessionId = selectedExemptionId.join(',');
            }
            setEsignDoc(false)
            setSelectedExemptionId([]);
            dispatch(InputPDFPopupAction({ ...InputPDFPopupMemory, enable: false, title: "", inputs: [], result: finalResult }))
            setInputDetails({ PP_CHECK: "Y", othChk: "No", MV_CHECK: "Y" });
            localStorage.removeItem("FinalResubmittedDoc")
        } else {
            ShowAlert(false, 'Please fill all details', '');
        }
    }

    const openSignedPDF = async () =>{
        let memory = CheckStorageData(["loginDetails"]);
        if (!memory[0]) {
          ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
          setLoginDetails(memory[0]);}
        const data = {
          SR_CODE: memory[0].SR_CODE,
          APP_ID: InputPDFPopupMemory.passData.ID,
          SCHEDULE: InputPDFPopupMemory.passData.SCHEDULE_NO
        }
        const response = await CallingAxios(ResubmitPdfPreview(data));
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    }
    
 
    let inputWidth = "";
    const inputCount = InputPDFPopupMemory?.inputs.length;
    if (inputCount >= 4) {
            inputWidth = "two-columns";
    } else {
            inputWidth = "single-column";
    }
 
    return (
            <div>
            {InputPDFPopupMemory.enable &&
                <div className={styles.container}>
                    <div className={styles.Messagebox}>
                        <div className={styles.header}>
                            <div className={styles.letHeader} >
                                <p className={styles.text}>{InputPDFPopupMemory.title}</p>
                            </div>
                            <div>
                                <ImCross onClick={OnCancelAction} className={styles.crossButton} />
                            </div>
                        </div>
                        <div style={{ width: '100%', overflowY: 'scroll' }}>
 
                            <iframe className={styles.popupPDFBody} src={InitialLine + InputPDFPopupMemory?.pdf} title="hellopdf" height="100%" width="100%"></iframe>
                            <div className={`popupInputBody three-columns`}>
 
                                {InputPDFPopupMemory?.inputs.map((singleInput, index) => {
                                        return (
                                            <div key={index} className={`popupInputs`}>
                                            {singleInput.type == "aadhar" ?
                                                <TableInputText type='text' label={singleInput.label} splChar={false} allowNeg={false} maxLength={12} required={true} name="aadharHash" value={InputDetails.aadharHash} onChange={(e) => Onchange(singleInput.type, e)} errorMessage={''} />
                                                :
                                                singleInput.type == 'list' 
                                                ?
                                                    singleInput?.value?.length > 0 && 
                                                    <>
                                                        <h4>{singleInput.title}</h4>
                                                        <ul>
                                                        {
                                                            singleInput?.value?.map((item,index) =>(
                                                                <>
                                                                    {item.PARTY_CODE?
                                                                        <li key={index}>
                                                                            <span className="pdfAction" onClick={() => GenerateOCIPartyFile(item)}>{item.PARTY_CODE}-{item.PARTY_NUMBER}</span>
                                                                        </li>
                                                                        :
                                                                        <li key={index}>
                                                                            <span className="pdfAction" onClick={() => GeneratePDFWithCashReceiptAndRegYear(singleInput.cashReceiptSro, item.receipt, item.regYear)}>{item.receipt}/{item.regYear}</span>
                                                                        </li>
                                                                    }
                                                                </>
                                                            ))
                                                        }   
                                                        </ul>
                                                    </>
                                                :
                                                singleInput.type == 'content' 
                                                ?
                                                    <>
                                                        <h5>{singleInput.title}</h5>
                                                        <div>{singleInput.value}</div>
                                                    </>
                                                :
                                                singleInput.type == 'button' ?
                                                    <div className={styles2.formstyle}>
                                                        { 
                                                         InputDetails.PP_CHECK == 'Y' && InputDetails.MV_CHECK == 'Y' &&
                                                         <>
                                                            <TableInputRadio options={[
                                                                { 'label': 'IRIS', 'value': "IRIS" },
                                                                { 'label': 'Finger Print', 'value': "FINGER" }]} 
                                                                name='isIRIS' 
                                                                onChange={(e) => setIsIRIS(e.target.value)} 
                                                                keyName="label" 
                                                                keyValue="value" 
                                                                required={true} 
                                                                disabled={esignDoc}
                                                                defaultValue={isIRIS} />
                                                            <div className={styles2.buttonDiv}>
                                                                <button className='esignBtn' onClick={() =>handleEsign()} disabled={esignDoc}>{singleInput.title}</button>
                                                            </div>

                                                            {esignDoc && <div className="signedDocument" onClick={openSignedPDF}>Preview</div>}
                                                        </>
                                                        }
                                                    </div>
                                                :
                                                singleInput.type == "select" ?
                                                    <TableDropDown required={singleInput.required} onChange={(e) => Onchange(singleInput.type, e)} options={singleInput.options} name={singleInput.name} value={InputDetails[singleInput.name]} keyName={singleInput.keyName} label={singleInput.label} errorMessage={''} keyValue={singleInput.keyValue} />
                                                    :
                                                    singleInput.type == "textaera" ?
                                                        singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                            null
                                                            :
                                                            <TableInputLongText label={singleInput.label} placeholder={singleInput.placeholder} required={singleInput.required} value={InputDetails[singleInput.name]} onChange={(e) => Onchange(singleInput.type, e)} name={singleInput.name} maxLength={singleInput.maxLength}/>
                                                        :
                                                        singleInput.type == "radio" ?
                                                            <TableLabelRadio title={singleInput.title} required={true} defaultValue={InputDetails[singleInput.name]} options={singleInput.options} name={singleInput.name} onChange={(e) => Onchange(singleInput.type, e)} keyName={singleInput.keyName} keyValue={singleInput.keyValue} disabled={esignDoc} />
                                                            :
                                                            singleInput.enableOn && InputDetails[singleInput.enableOn] !== singleInput.enableValue ?
                                                                null
                                                                :
                                                                singleInput.type == "file" ?
                                                                    <TableInputText id='fileInput' type={singleInput.type} onChange={(e) => Onchange(singleInput.type, e)} name={singleInput.name} label={singleInput.label} errorMessage={''} maxLength={singleInput.maxLength} dot={singleInput.dot} txtNum={singleInput.txtNum} required={singleInput.required} accept=".pdf" />
                                                                    :
 
                                                                    <TableInputText type={singleInput.type} onChange={(e) => Onchange(singleInput.type, e)} name={singleInput.name} label={singleInput.label} errorMessage={''} maxLength={singleInput.maxLength} dot={singleInput.dot} txtNum={singleInput.txtNum} required={singleInput.required} />
                                            }
                                        </div>
                                    )
                                })
                                }
                                
                            </div>
                            {
                                InputPDFPopupMemory.buttons.includes('Accept') && !!ConcessionData.length && <Exemption tran_major={InputPDFPopupMemory.passData.docNature.TRAN_MAJ_CODE} tran_minor={InputPDFPopupMemory.passData.docNature.TRAN_MIN_CODE} onChange={onExemptionChange} selectedIds={selectedExemptionId} list={ConcessionData} disabled={false}/> 
                            }
                            <div style={{ display: "flex", justifyContent: 'center' }} className='pageNextBtnPDF'>
                                {buttons.map((x, i) => {
                                        return (
                                            <button className='next' style={{ margin: '2px', paddingLeft: '1em', paddingRight: '1em' }} key={i} onClick={() => Clicked(i)}>{x}</button>
                                    )
                                })}
                                {/* <pre>{JSON.stringify(InputDetails,null,2)}</pre> */}
                            </div>
                        </div>
                    </div>
                </div>
            }
            <div>
                <form action={esignUrl ? esignUrl : `${process.env.ESIGN_PAGE}`} method="POST">
                    <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                    <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input1' />
                </form>
            </div>
        </div>
    )
}
 
export default PDFViewer
 
// import React from 'react';
// import { Document, Page, pdfjs } from 'react-pdf';
// import { useState } from 'react';
 
// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
 
// const MyPage = () => {
    //   const base64Data =  pdfUrl//'BASE64_ENCODED_PDF_DATA'; // Replace with your actual base64 data
 
//   const [numPages, setNumPages] = useState(null);
 
//   const onDocumentLoadSuccess = ({ numPages }) => {
    //     setNumPages(numPages);
//   };
 
//   return (
    //     <div>
//       <h1>PDF Viewer</h1>
//       <div>
//         <Document file={{ data: base64Data }} onLoadSuccess={onDocumentLoadSuccess}>
//           {Array.from(new Array(numPages), (el, index) => (
    //             <Page key={`page_${index + 1}`} pageNumber={index + 1} />
//           ))}
//         </Document>
//       </div>
//       <p>Number of pages: {numPages}</p>
//     </div>
//   );
// };
 
// export default MyPage;
