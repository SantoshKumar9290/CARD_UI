import React, { useState, useEffect, useMemo } from "react";
import Head from "next/head";
import styles from "../../styles/pages/otherMenu/CheckSlip.module.scss";
import { getAnywhereDocStatus, getAnywhereeSignStatus, getCashReceiptNumberWithAppId, getResubmitSignedDocument, Rescanpendingesignlist, reSubmitAnywhereDocument, ResubmitPdfPreview, sroSignDocument, UsegetPdfreceipt } from "../../axios";
import {
  ShowAlert,
  CallingAxios,
  CheckStorageData,
  GeneratePDFWithCashReceiptAndRegYear,
  encryptData,
  decryptData,
} from "../../GenericFunctions";
import Button from "../../components/Button";
import { Row, Col, Modal } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableInputLongText from "../../components/TableInputLongText";
import styles2 from '../../styles/pages/ekyc.module.scss';
import TableInputRadio from "../../components/TableInputRadio";
import TableDropDown from "../../components/TableDropDown";

const ResubmitAnywhereDoc = () => {
  const [loginDetails, setLoginDetails] = useState({
    SR_NAME: "",
    SR_CODE: "",
    DR_CD: "",
    role : "",
    EMPL_NAME: "",
    EMPL_ID: ""
  });
  const [appData, setAppData] = useState([]);
  const [showResubmit, setShowResubmit] = useState({
    show: true,
    reSubmit: false,
  });
  const [formData, setFormData] = useState({ app_id: "", RSReason: "" });
  const [challans, setChallans] = useState([])
  const [checkedIndex, setCheckedIndex] = useState({});
  const [esignDoc, setEsignDoc] = useState(false)
  const igrsEsign = true;
  const [esignUrl, setEsignUrl] = useState("");
  const [xmlValue, setXMLValue] = useState('');
  const [FieldName, setFieldName] = useState("esignRequest");
  const [esignRequestValue, setEsignRequestValue]=useState('');
  const [isIRIS, setIsIRIS] = useState("FINGER");
  const [showEsignModal, setShowEsignModal] = useState<any>(false);
  const [esignStatus, setEsignStatus] = useState({SR_ESIGN_STATUS: 'P', RESUBMITTED: 0});
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [schedules, SetSchedules] = useState([]);
  const [scheduleIndex, SetScheduleIndex] = useState(0);

  const handleEsignModal = (status) => setShowEsignModal(status);

  useEffect(() => {
    const checkLoginDetails = async () => {
      let memory = CheckStorageData(["loginDetails"]);
      if (!memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        setLoginDetails(memory[0]);

        const queryParams = new URLSearchParams(location.search);
        const id = queryParams.get('ID');
        const schedule = queryParams.get('Schedule')

        if(id != null && id != "" ){
          setFormData({...formData, app_id: id})
          SetScheduleIndex(Number(schedule)-1);
          if(localStorage.getItem("ResubmitRequestData")){
            let local : any = localStorage.getItem(`anywhereResubmit`)
            if(local){
              local = JSON.parse(decryptData(local))
              setFormData({...formData, app_id: id, RSReason: local.formData['RSReason']})
              setChallans([...local.challans])          
              setCheckedIndex({...local.checkedIndex})
              setAppData([...local.appData])
              setShowResubmit({
                ...showResubmit,
                show: false,
                reSubmit: true,
              });
            }
          }else{
            handleSubmit(id, schedule)
          }
        }else{
          localStorage.removeItem(`anywhereResubmit`)
        }
      }
    };

    checkLoginDetails();
  }, []);

  useEffect(() => {
    if(localStorage.getItem("ResubmitRequestData")){
      let decodedData = decodeURIComponent(localStorage.getItem("ResubmitRequestData") || ''); 
      let retrievedData = JSON.parse(decryptData(decodedData));
      if (retrievedData?.SR_CODE) {
        SignPDFResubmit(retrievedData);
      }
    }
  }, []);
  
  useEffect(() => {
    if (
      esignUrl &&
      esignUrl.length > 0 &&
      esignUrl != "undefined" &&
      esignUrl != undefined
    ) {
      dynamicformsubmit();
    }
  }, [esignUrl]);

  async function dynamicformsubmit() {
    var form = document.createElement("form");
    form.setAttribute("method", "post");
    form.setAttribute("action", esignUrl);
    if (!igrsEsign) {
      let encType = "multipart/formdata";
      form.setAttribute("encType", encType);
    }
    var FN = document.createElement("input");
    FN.setAttribute("type", "hidden");
    FN.setAttribute("name", FieldName);
    FN.setAttribute("value", xmlValue);
    var s = document.createElement("input");
    s.setAttribute("type", "submit");
    s.setAttribute("value", "Submit");
    s.setAttribute("id", "igrs_input1");
    form.appendChild(FN);
    form.appendChild(s);
    document.body.appendChild(form);
    await sleep(100);
    s.click();
  }
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  const handleChange = (e) => {
    setEsignDoc(false);
    let fData = { ...formData };
    let name = e.target.name;
    let value = e.target.value;
    if (name == 'app_id' && !/^\d*$/.test(value)) {
      return;
    }
    setFormData({
      ...fData,
      [name]: value,
    });
  };

  const getAnywhereDocData = async(id, loginDetails) =>{
     try {
      let data = {
        APP_ID: id,
        JURISDICTION: loginDetails.SR_CODE,
        DR_CODE: loginDetails.role == 'SRO' ? '' :loginDetails.DR_CD,
      };
      const result = await CallingAxios(getAnywhereDocStatus(data));
      
      if (result.status) {
        if (result.data && result.data.length > 0) {
          setAppData(result.data);
          setShowScheduleModal(true);
          SetSchedules(result.data.map((_,index) => index+1))
          const challansResponse = await CallingAxios(getCashReceiptNumberWithAppId(id));
          if(challansResponse.status){
            setChallans(challansResponse.data)
          }else{
            ShowAlert(false, challansResponse.message, "", "4000")
          }
        } else {
          setAppData([]);
          ShowAlert(false, "No documents found", "", "4000")
        }
      } else {
        setAppData([]);
      }
    } catch (error) {
      console.error("Error fetching Anywhere Document details:", error);
      setAppData([]);
    }
  }

  const handleSubmit = async (id, index) => {
    if(localStorage.getItem("ResubmitRequestData") == null){
      const url = new URL(window.location.href);
      url.searchParams.set('ID', id); 
      url.searchParams.set('Schedule', `${index}`);
      window.history.pushState({}, '', url);
    }
    const eSignStatus = await CallingAxios(getAnywhereeSignStatus(id, index))
    if(eSignStatus.SR_ESIGN_STATUS == 'Y'){
      setEsignStatus({
        SR_ESIGN_STATUS: eSignStatus.SR_ESIGN_STATUS,
        RESUBMITTED: eSignStatus.RESUBMITTED
      })
      setEsignDoc(true)
      setShowResubmit({
        ...showResubmit,
        show: false,
        reSubmit: true,
      });
    }
    setShowResubmit({
       ...showResubmit,
      show: false,
      reSubmit: true,
    });
    setShowScheduleModal(false)
  };

  const handleBack = () => {
    setShowResubmit({
      ...showResubmit,
      show: true,
      reSubmit: false,
    });
    setAppData([]);
    setFormData({
      ...formData,
      app_id: "",
      RSReason: ""
    });
    setCheckedIndex({})
    SetScheduleIndex(0);
    setEsignStatus({SR_ESIGN_STATUS: 'P', RESUBMITTED: 0})
    const url = new URL(window.location.href);
    url.searchParams.delete("ID");
    url.searchParams.delete("Schedule");
    window.history.replaceState({}, '', url);
    localStorage.removeItem(`anywhereResubmit`)
  }

  const handleEsign = async() =>{
    const local ={formData, challans, checkedIndex, appData}

    localStorage.setItem(`anywhereResubmit`,  await encryptData(JSON.stringify(local)));
    const selectedChallans = Object.keys(checkedIndex)
      .filter(index => checkedIndex[index])
      .map(index => {
        const challan = challans[parseInt(index)];
        if (challan && challan.C_RECEIPT_NO && challan.REG_YEAR) {
          return `${challan.C_RECEIPT_NO}/${challan.REG_YEAR}/${loginDetails.SR_CODE}`;
        }
        return null;
      })
      .filter(item => item !== null)

    let body :any= {
      SR_CODE: loginDetails.SR_CODE,
      APP_ID: formData.app_id,
      REQUEST_BY: loginDetails.EMPL_NAME,
      SCHEDULE: appData[scheduleIndex].SCHEDULE_NO,
      EMPL_ID: loginDetails.EMPL_ID,
      AUTH_MODE: isIRIS === 'FINGER' ? 2 : 3,
      REDIRECT_URL: window.location.href,
      RESUBMIT_REASON: formData.RSReason,
      CHALLANS: JSON.stringify(selectedChallans)
    }
    const response = await CallingAxios(sroSignDocument(body));

    if(response.status && response.data.result.rrn){
      let rrnvalue = response.data.result.rrn;
      body.rrnvalue = rrnvalue;
      body.REQ_NO = response.data.result.REQ_NO;
      let encodeddata = encryptData(JSON.stringify(body));
      encodeddata = encodeURIComponent(encodeddata);
      localStorage.setItem("ResubmitRN", rrnvalue);
      localStorage.setItem("ResubmitRequestData", encodeddata);
      setFieldName(response?.data?.data?.fieldName);
      setXMLValue(response?.data?.data?.eSignRequest);
      setEsignUrl(response?.data?.data?.esignPostUrl);
      setEsignRequestValue(response.data.data)
    }else{
      ShowAlert(false, response.message, "", "4000");
    }
  }

  const SignPDFResubmit = async(retrievedData) =>{
      try {
        retrievedData.ESIGN_FOR = 'SRO';
        retrievedData.esignstatus= localStorage.getItem("ResubmitRN");     
        let encodeddata= encryptData(JSON.stringify(retrievedData)); 
        encodeddata =encodeURIComponent(encodeddata);
        const response = await CallingAxios(getResubmitSignedDocument(encodeddata));     
        if(response.status && response.data != 0){                      
          handleEsignModal(false);
          setEsignDoc(true)
          ShowAlert(true, "Document Signed Successfully", "", "4000");
        }else{
          ShowAlert(false, "Failed to Sign", "");
        }
        localStorage.removeItem("ResubmitRN");
        localStorage.removeItem("ResubmitRequestData");
      }
      catch (error) {
        console.error("Error fetching data:", error);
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
      APP_ID: formData.app_id,
      SCHEDULE: appData[scheduleIndex].SCHEDULE_NO,
    }
    const response = await CallingAxios(ResubmitPdfPreview(data));
    const blob = new Blob([response], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  }

  const handleReSubmit = async() =>{
    const selectedChallans = Object.keys(checkedIndex)
      .filter(index => checkedIndex[index])
      .map(index => {
        const challan = challans[parseInt(index)];
        if (challan && challan.C_RECEIPT_NO && challan.REG_YEAR) {
          return `${challan.C_RECEIPT_NO}/${challan.REG_YEAR}/${loginDetails.SR_CODE}`;
        }
        return null;
      })
      .filter(item => item !== null)

    const params = {
      ID: formData.app_id, 
      SCHEDULE: appData[scheduleIndex].SCHEDULE_NO
    }
    const response = await CallingAxios(reSubmitAnywhereDocument(params));
      
    if(response.status){
      ShowAlert(true, "Document Resubmitted Successfully.", "", "4000")
      localStorage.removeItem(`anywhereResubmit`)
      handleBack();
    }else{
      ShowAlert(false, response.message, "", "4000")
    }
  }

  const handleCheckboxChange = (event, index) => {
    const { checked } = event.target;
    setCheckedIndex(prevState => ({
      ...prevState,
      [index]: checked,
    }));
  };

  const handleOpenPDF = async(receipt, regYear) =>{
    let cashReceiptSro = formData.app_id.slice(2, 6); 
    if (cashReceiptSro.startsWith('0')) {
      cashReceiptSro = cashReceiptSro.slice(1);
    }
    GeneratePDFWithCashReceiptAndRegYear(cashReceiptSro, receipt, regYear)
  }

  const handleCloseSchedule = () =>{
    SetScheduleIndex(0); 
    setShowScheduleModal(false)
  }

  const DisplayMVno = () =>{
    return (
      <div>
        <div className="text-center">
          <h4>Please confirm if the payments have been made for <br/>Stamp Duty= <span>{appData[scheduleIndex].JURI_SD}</span>,  Registration Fee= <span>{appData[scheduleIndex].JURI_RF}</span>,<br/>User Charges= <span>{appData[scheduleIndex].JURI_UC}</span> and  Final Charges= <span>{appData[scheduleIndex].JURI_FC}</span>.</h4>
          <h6>ensure that the latest challans have been selected before ReSubmit.</h6>
        </div>
        <Row className="mt-3 mb-3">
          {
            challans.length> 0 
              ?
                challans.map((item, index) => (
                  <Col key={index} lg={4}>
                    <input 
                      type="checkbox" 
                      checked={checkedIndex[index] || false} 
                      onChange={(event) => handleCheckboxChange(event, index)} 
                      disabled={esignDoc}
                    />
                    <label>
                      <div className="pdfAction" onClick={() => handleOpenPDF(item.C_RECEIPT_NO, item.REG_YEAR)}>
                        {item.C_RECEIPT_NO}/{item.REG_YEAR}
                      </div>
                    </label>
                  </Col>
                ))
              :
                <h5 className="text-center text-danger my-4">No Challans found to resubmit.</h5>
          }                              
        </Row>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>ReSubmit Anywhere Document - CARD</title>
        <meta name="description" content="ReSubmit Anywhere Document" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>

      <div className={`pageMainWrap innerpage`}>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>ReSubmit Anywhere Document</h4>
            </div>

            <Modal show={showScheduleModal} onHide={handleCloseSchedule} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Device Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {
                      showScheduleModal
                       && 
                      <div className={styles2.formstyle}>
                        <h4>Select the Schedule</h4>
                        <div className={styles2.scheduleSelect}>
                          <select onChange={e => SetScheduleIndex(Number(e.target.value))} className="px-10">
                            {
                              schedules.map((value) => (          
                                <option key={value} value={value-1}> 
                                  Schedule {value}          
                                </option>        
                              ))
                            }      
                          </select>    
                        </div>
                        <div className={styles2.buttonDiv}>
                          <Button btnName="Proceed" onClick={() => handleSubmit(formData.app_id, scheduleIndex+1)} type="button" />
                          <Button btnName="Cancel" onClick={handleCloseSchedule} type="button" />
                        </div>
                      </div>
                    }
                </Modal.Body>
            </Modal>

            <Modal show={showEsignModal} onHide={() => handleEsignModal(false)} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Device Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {
                      showEsignModal
                       && 
                      <div className={styles2.formstyle}>
                        <TableInputRadio options={[
                          { 'label': 'IRIS', 'value': "IRIS" },
                          { 'label': 'Finger Print', 'value': "FINGER" }]} 
                          name='isIRIS' 
                          onChange={(e) => setIsIRIS(e.target.value)} 
                          keyName="label" 
                          keyValue="value" 
                          required={true} 
                          defaultValue={isIRIS} />
                          <div className={styles2.buttonDiv}>
                            <Button btnName="Capture" onClick={handleEsign} type="button" />
                            <Button btnName="Cancel" onClick={() => handleEsignModal(false)} type="button" />
                          </div>
                      </div>
                    }
                </Modal.Body>
            </Modal>

            {showResubmit.show && (
              <div className={styles.container}>
                <div>
                  <Row>
                    <Col className="mt-5">
                      <TableInputText
                        name="app_id"
                        value={formData.app_id}
                        required={true}
                        onChange={handleChange}
                        errorMessage=""
                        type="text"
                        label="Application Id"
                        maxLength={16}
                        autoComplete={false}
                      />
                    </Col>
                  </Row>
                </div>
                <div className={styles.btnDiv}>
                  <Row>
                    <Col>
                      <Button
                        type="button"
                        btnName={"GET DETAILS"}
                        onClick={() => getAnywhereDocData(formData.app_id, loginDetails)}
                        disabled={!formData.app_id}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            )}
  
            {showResubmit.reSubmit && 
            <>
              <Row>
              <Col lg={2}></Col>
              <Col lg={8}>
              <div className="mx-5 mt-5 resubmitCon">
                <div>
                  {
                    esignStatus.SR_ESIGN_STATUS == 'Y' && (esignStatus.RESUBMITTED == 0 || esignStatus.RESUBMITTED == null)
                    ? 
                      <h5 className="text-center text-danger my-5">Document already Signed please resubmit the Document.</h5>
                    :
                    !appData || appData.length === 0 
                    ?
                      <h5 className="text-center text-danger my-5">Invalid Application ID.</h5>
                    : 
                      <div>
                        {
                          appData[scheduleIndex].RESUBMITTED == 1
                          ? 
                            <h5 className="text-center text-danger my-5">Document Resubmited. (Application ID : {formData.app_id})</h5> 
                          :
                            appData[scheduleIndex].PP_CHECK == 'N' &&   appData[scheduleIndex].MV_CHECK == 'N'
                            ?
                              <>
                                <div className="pb-3">
                                  <h5 className="mb-0 pt-3"><b>PP Comments given by jurisdiction -</b> {appData[scheduleIndex].PP_COMMENTS}</h5>
                                  <h5 className="mb-0 pt-3"><b>MV Comments given by jurisdiction -</b> {appData[scheduleIndex].MV_COMMENTS}</h5>
                                </div>
                                <DisplayMVno />
                              </>
                            : 
                              appData[scheduleIndex].PP_CHECK =='N'
                              ? 
                                <div className="text-center mb-4">
                                  <h5 className="mb-0 py-3"><b>PP Comments given by jurisdiction -</b> {appData[scheduleIndex].PP_COMMENTS}</h5>
                                </div>
                              :
                                appData[scheduleIndex].MV_CHECK == 'N' 
                                ?
                                  <>
                                    <h5 className="mb-0 py-3"><b>MV Comments given by jurisdiction -</b> {appData[scheduleIndex].MV_COMMENTS}</h5>
                                    <DisplayMVno /> 
                                  </>
                                :
                                  appData[scheduleIndex].PP_CHECK == 'Y' && appData[scheduleIndex].MV_CHECK == 'Y'
                                  ?
                                    <h5 className="text-center text-danger my-4">No rejected Documents found for resubmission.</h5>
                                  :
                                    <h5 className="text-center text-danger my-4">MV check and PP check are under pending status by jurisdiction SRO.</h5>
                        }
                      </div>
                  }  
                </div>
                <div className="mb-4">
                  { 
                    (appData.length > 0 && (appData[scheduleIndex].PP_CHECK == 'N' || appData[scheduleIndex].MV_CHECK == 'N') && !appData[scheduleIndex].RESUBMITTED && esignStatus.SR_ESIGN_STATUS != 'Y' ) 
                    &&
                    <>
                      <div className="text-center mt-5">
                        <h6 className="mb-0 pb-0 text-danger">Please fill the Reason and sign the document for resubmission.</h6>
                      </div>
                      <TableInputLongText
                        name="RSReason"
                        value={formData.RSReason}
                        onChange={handleChange}
                        placeholder={"Enter Reason for Resubmission"}    
                        disabled={esignDoc}  
                      />
                    </>
                  }
                </div>
                <div className="d-flex justify-content-center">
                  <Row className="mb-3">
                    <Col>
                      <Button
                        type="button"
                        btnName={"BACK"}
                        onClick={handleBack}
                        disabled={esignDoc && ((esignStatus.RESUBMITTED == 0 || esignStatus.RESUBMITTED == null) && esignStatus.SR_ESIGN_STATUS == 'Y' )}
                      />
                    </Col>
                    {
                      (appData.length > 0 && (appData[scheduleIndex].PP_CHECK == 'N' || appData[scheduleIndex].MV_CHECK == 'N') && !appData[scheduleIndex].RESUBMITTED ) 
                        &&
                      <Col>
                        <Button
                            type="button"
                            btnName={"eSign"}
                            onClick={() => handleEsignModal(true)}
                            disabled={
                              esignDoc 
                              ?
                                true
                              :
                                formData.RSReason != ""  
                                ?
                                  (appData[scheduleIndex].MV_CHECK == 'N' && !Object.values(checkedIndex).some(val => val === true)) ? true : false
                                :
                                  true
                                 
                            }
                        />
                        {esignDoc && <div className="signedDocument" onClick={openSignedPDF}>Preview</div>}
                      </Col>
                    }
                    {
                      ((esignStatus.SR_ESIGN_STATUS == 'Y' && (esignStatus.RESUBMITTED == 0 || esignStatus.RESUBMITTED == null)) || (
                        appData.length > 0 &&
                        !appData[scheduleIndex].RESUBMITTED &&
                        (appData[scheduleIndex].PP_CHECK === 'N' || appData[scheduleIndex].MV_CHECK === 'N')
                      )) && (
                        <Col>
                          <Button
                            type="button"
                            btnName={"ReSubmit"}
                            onClick={handleReSubmit}
                            disabled={!esignDoc}
                          />
                        </Col>
                      )
                    }
                  </Row>
                </div>
              </div>
              </Col>
              <Col lg={2}></Col>
            </Row>
          </>} 
        </div>
      </div>
      <div>
        <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST">
          <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
          <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
        </form>
      </div>
    </div>
  </>
  );
};

export default ResubmitAnywhereDoc;