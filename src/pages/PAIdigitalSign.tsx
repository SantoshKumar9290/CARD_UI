import { Col, Row } from "react-bootstrap"
import React, { useState, useEffect } from "react";
import Head from "next/head";
import { CallingAxios, CheckStorageData, SendDocForSign, ShowAlert, decryptTheValue, getBase64, openPdfInNewTab } from "../GenericFunctions";
import { GetPDFtoSign, UseGetEndorseSRNames, getDSCToken, previewBeforeMutation, UseGetPendingAssign, MutateDoc, UseUpdateSignedData } from "../axios";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import TableInputText from "../components/TableInputText";
import PDFViewer from "../components/PDFViewer";
import Button from "../components/Button";
import styles from '../styles/components/PDFViewer.module.scss';
import { useAppSelector } from "../redux/hooks";
import { useRouter } from "next/router";
// import signalr from '../dsc/aspnet-signalr/signalr';
import { get } from 'lodash';


const PAIdigitalSign = () => {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [SelectedDigitalsign, setSelectedDigitalsign] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", APP_ID: "", pdf: "" });
  const [LoginData, setLoginData] = useState<any>({})
  const [SRNameList, setSRNameList] = useState([])
  const InitialLine = 'data:application/pdf;base64,'
  const [PDF, setPDF] = useState("")
  const [Token, setToken] = useState("");
  const [IsDocSigned, setIsDocSigned] = useState(false);
  const [isOpen, setIsOpen] = useState<any>(false);
  const [buttons, setButtons] = useState<any>([]);
  const [Digitalsign, setDigitalsign] = useState<any>([])
  const [DigitalsignForMonth, setDigitalsignForMonth] = useState<any>([])
  const [arr, setArr] = useState<any>({});

  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name
    let addValue = e.target.value
    let TempDetails = { ...SelectedDigitalsign }
    setSelectedDigitalsign({ ...TempDetails, [addname]: addValue })
  }

  useEffect(() => {
    const { data }: any = router.query;
    if (data) {
      let cryptoKey = "IGRS@123#"
      let mydata = decryptTheValue(data, cryptoKey);
      if (mydata.status == true) {
        setIsDocSigned(true);
        CallUpdateSignedData();
      } else {
        setIsDocSigned(false);
        ShowAlert(false, "Digital Signature Process Failed. Please try again !", "");
      }
    }
    else {
      setIsDocSigned(false);
    }
  }, [router.query])

  const CallUpdateSignedData = async () => {
    let data = {
      SIGNEDBY: LoginData.EMPL_ID,
      LOCATION: null,
      SR_CODE: SelectedDigitalsign.SR_CODE,
      BOOK_NO: SelectedDigitalsign.BOOK_NO,
      DOCT_NO: SelectedDigitalsign.DOCT_NO,
      REG_YEAR: SelectedDigitalsign.REG_YEAR
    }
    let result = await UseUpdateSignedData(data);
    if (result.status) {
      ShowAlert(true, "Document has been signed Successfully", "");
    }
  }

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "SelectedDigitalSign"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      setLoginData(Memory[0]);
      if (!Memory[1]) {
        ShowAlert(false, "Please Select Application", "/scanningUpload")
      }
      else {
        let data = Memory[1];
        if (data) {
          setSelectedDigitalsign(data);
          CallUseGetEndorseSRNames(data.SR_CODE);
          CallGetPDFtoSign(data);
          CallDigitalsign(String(new Date().getFullYear()), Memory[0].SR_CODE);
        }
      }
    }
  }, [])

  


  const convertToBase64 = (imageData) => {
    // Convert the array of integers to a Uint8Array
    const uint8Array = new Uint8Array(imageData);

    // Convert the Uint8Array to a binary string
    let binaryString = '';
    uint8Array.forEach(byte => {
      binaryString += String.fromCharCode(byte);
    });

    // Convert the binary string to base64
    const base64String = btoa(binaryString);

    return base64String;
  }

  const CallGetPDFtoSign = async (data) => {
    let result = await CallingAxios(GetPDFtoSign(data));
    if (result.status ) {
      if (result?.data[0]?.IMAGE?.data){
        let image = result.data[0].IMAGE.data;
        image = convertToBase64(image);
        setPDF(image)
        // openPdfInNewTab(image);  
      }
      else{
        ShowAlert(false, "PDF Not Found", "");
      }

    }
    else {
      // pdf loading
      setPDF("");
      ShowAlert(false, "Failed to fetch PDF", "");
    }
  
  }

  const CallUseGetEndorseSRNames = async (SR_CODE) => {
    let data = {
      sr_code: SR_CODE
    }
    let result = await CallingAxios(UseGetEndorseSRNames(data));
    if (result.status) {
      setSRNameList(result.data)
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }


  //code copied from landing page ==========================================================================

  const startMutationProcess = row => {
    // ShowAlert(true, 'Digital Sign Successfull', '');
    setTimeout(() => {
      showPreview(row)
    }, 0);
  }

  const showPreview = async (row) => {
    let docId = get(row, 'original.DOCT_NO', '')
    if (docId) {
      let query = {
        'bookNo': get(row, 'original.BOOK_NO', ''),
        'docNo': docId,
        'regYear': get(row, 'original.REG_YEAR', ''),
        'srCode': get(row, 'original.SR_CODE', '')
      }
      let result = await CallingAxios(previewBeforeMutation(query));
      if (result.status) {
        if (result.code === 0) {
          ShowAlert(true, result.message, '');
          CallDigitalsign(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', ''));
        } else {
          let buttons = [{ 'btnName': 'AutoMutate', onClick: () => { callMutation(row); } }];
          setArr(JSON.parse(JSON.stringify(result)));
          setIsOpen(true);
          setButtons(buttons);
        }
      } else {
        ShowAlert(false, result.message, '');
      }
    }
  }

  const CallDigitalsign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "F"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setDigitalsign(result.data)
      setDigitalsignForMonth(result.data);
    }
    else { ShowAlert(false, result.message, ""); }
  }

  const callMutation = async (row) => {
    let docId = get(row, 'original.DOCT_NO', '')
    if (docId) {
      let query = {
        'bookNo': get(row, 'original.BOOK_NO', ''),
        'docNo': docId,
        'regYear': get(row, 'original.REG_YEAR', ''),
        'srCode': get(row, 'original.SR_CODE', '')
      }
      let result = await CallingAxios(MutateDoc(query), "Your request is being processed. Please donot hit refresh or back");
      if (result.status) {
        closeModal(true);
        setTimeout(() => {
          ShowAlert(true, result.message, '');
        }, 0)
      } else {
        let buttons = [{ 'btnName': 'Resend', onClick: () => { callMutation(row); } }]
        setButtons(buttons);
        ShowAlert(false, result.message, '');
      }
    }
  }
  const closeModal = (flag = false) => {
    if (flag) {
      setArr([]);
      setIsOpen(false);
      setButtons([]);
    }
  }

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Digital Sign - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <button className="partyDetails active">Digital Sign</button>
              </div>
              <div className="pageTableContainer mt-4">
                <Row className="mb-4">
                  <Col lg={3} md={3} xs={12} className="mb-2">
                    <TableInputText type="number" name="CSNumber" label={"CS Number"} required={true} disabled={true} value={SelectedDigitalsign.DOCT_NO} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="number" name="Year" label={"Year"} required={true} disabled={true} value={SelectedDigitalsign.REG_YEAR} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="number" name="BookNo" label={"Book No."} required={true} disabled={true} value={SelectedDigitalsign.BOOK_NO} onChange={() => { }} errorMessage={""} />
                  </Col>
                  <Col lg={3} md={4} xs={12} className="mb-2">
                    <TableInputText type="text" name="AppID" label={"Application ID"} required={true} disabled={true} value={SelectedDigitalsign.APP_ID} onChange={() => { }} errorMessage={""} />
                  </Col>
                </Row>
                {!IsDocSigned && PDF ? <div className="d-flex justify-content-center">
                  {/* <iframe className={styles.popupPDFBody} src={InitialLine + PDF} title="hellopdf" height="100%" width="100%"></iframe> */}
                  <h2> PDF Document Is Available</h2>
                </div> : null}
                {!IsDocSigned ? PDF ? <div className="d-flex justify-content-center  my-3 gap-5">
                  <Button   btnName={"View Document"} onClick={() =>  openPdfInNewTab (PDF)} type={"button"} />
                  <Button btnName={"Sign Document"} onClick={() => SendDocForSign(SelectedDigitalsign, LoginData, router.pathname, LoginData.EMPL_ID)} type={"button"} />
                </div>
                 : null
                  :
                  <div className="d-flex justify-content-center my-3">
                    <Button btnName={"Mutation"} onClick={() => { startMutationProcess(SelectedDigitalsign) }} type={"button"} />
                  </div>}
              </div>
            </div>
          </div>
        </div >
        {/* <pre>{JSON.stringify(SelectedDigitalsign, null, 2)}</pre> */}
        {/* <pre style={{ marginBottom: '60px' }}>{JSON.stringify(Token, null, 2)}</pre> */}
        {/* <pre>{JSON.stringify(LoginData, null, 2)}</pre> */}
      </div>
    </div>
  );

};
export default PAIdigitalSign;
