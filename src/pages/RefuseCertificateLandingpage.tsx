import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Row, Col, Table, Tab, Nav, Form, Accordion, Modal, Button, Tooltip, OverlayTrigger, Container } from "react-bootstrap";
import Stepper from '../components/Stepper'
import TableInputText from "../components/TableInputText";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckDevice, CheckStorageData, DateFormator, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../GenericFunctions";
import { UseGetAssignPartyDetails, UseGetAssignPropertyDetails, UseGetRefuseDetails, UseSubmitAssigning, UseGetrefusecertificateDetails, UseGetCoordinates, pendingesignlist, previewPDF } from "../axios";
import TableSelectDate from "../components/TableSelectDate";
import moment from 'moment';
import CheckBox from "../components/CheckBox";
// import { Checkbox } from '../components/CheckBox';
import styles2 from '../styles/pages/ekyc.module.scss';
import { Router } from "react-bootstrap-icons";
import { property } from "lodash";
// import styles from '../styles/Mixins.module.scss';



const initialValues = {
    reDocNo: "",
    docNo: "",
    CSNumber: "",
    Year: "",
    BookNo: ""
}

const RefuseDetails = () => {
    const router = useRouter()
    const [inputs, setinputs] = useState({ RegDate: "" });
    const [SelectedassignDetails, setSelectedassignDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "" })

const [esignRequestValue,setEsignRequestValue]=useState('');
const [LoginDetails, setLoginDetails] = useState({ SR_CODE: "" });
const igrsEsign = true;
const [esignUrl, setEsignUrl] = useState("");
const [xmlValue, setXMLValue] = useState('');
const [FieldName, setFieldName] = useState("esignRequest");

    const Onchange = (event) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...SelectedassignDetails }
        setSelectedassignDetails({ ...TempDetails, [addName]: addValue });
    }
    const [SRODetails, setSRODetails] = useState([])

    console.log("SelectedassignDetails", SelectedassignDetails)


    const CallGetRefuseCertificateDetails = async (SelectedassignDetails) => {
        let data = {
            SR_CODE: LoginDetails.SR_CODE,
            BOOK_NO: SelectedassignDetails.BOOK_NO,
            DOCT_NO: SelectedassignDetails.DOCT_NO,
            REG_YEAR: SelectedassignDetails.REG_YEAR,
        }
        if ( SelectedassignDetails.DOCT_NO == "" || SelectedassignDetails.REG_YEAR == "" || SelectedassignDetails.BOOK_NO == "") {
            ShowAlert(false, "Please fill all the required fields", "")
        }
        else {
              setSRODetails([]);
            let result = await CallingAxios(UseGetrefusecertificateDetails(data))
            if (result.data.length>0) {
                setSRODetails(result.data);
                setShowData(true);

            }
            else{
                ShowAlert(false, "Selected Document is not available please check the credentials", "");
                setShowData(false);

            }
        }
    }
    console.log("SelectedassignDetails", SelectedassignDetails)
    const [showData, setShowData] = useState(false);

    //   const handleButtonClick = () => {

    //   };

    const PendingDocumentAction = () => {
        if (SelectedassignDetails.SR_CODE == "" || SelectedassignDetails.DOCT_NO == "" || SelectedassignDetails.REG_YEAR == "" || SelectedassignDetails.BOOK_NO == "") {
            ShowAlert(false, "Please fill all the required fields", "")
        } else {

            // CallGetRefuseCertificateDetails()
        }
    }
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
    const GetCoordinates = async (item) => {
        console.log(item);
        
        let data = {
            SR_CODE:LoginDetails.SR_CODE,
            BOOK_NO: SelectedassignDetails.BOOK_NO,
            DOCT_NO: SelectedassignDetails.DOCT_NO,
            REG_YEAR: SelectedassignDetails.REG_YEAR,
            NAME: item.NAME,
        }

        let result = await CallingAxios(UseGetCoordinates(data))
        let rrnvalue=result.data.result;
        console.log(rrnvalue);
        sessionStorage.setItem("rrn", rrnvalue);
        sessionStorage.setItem("srocode",LoginDetails.SR_CODE);  
        sessionStorage.setItem("bookno", SelectedassignDetails.BOOK_NO);  
        sessionStorage.setItem("regyear", SelectedassignDetails.REG_YEAR);          
        sessionStorage.setItem("doctno", SelectedassignDetails.DOCT_NO);
            setEsignUrl(result?.data?.data?.esignPostUrl);
            setXMLValue(result?.data?.data?.eSignRequest);
            setFieldName(result?.data?.data?.fieldName);

        setEsignRequestValue(result.data.data)

    }



useEffect(() => {
    if (esignRequestValue) {
      const form = document.getElementById(
        "createEsignForm"
      ) as HTMLFormElement | null;
      const esignRequestInput = form?.querySelector(
        'input[name="esignRequest"]'
      ) as HTMLInputElement | null;
 
      if (esignRequestInput) {
        esignRequestInput.value = esignRequestValue;
        form.submit();
      }
    }
  }, [esignRequestValue]);


  useEffect(() => {
    let srCode = sessionStorage.getItem('srocode');
    let bookNo = (sessionStorage.getItem('bookno'));
    let regYear = (sessionStorage.getItem('regyear'));
    let doctNo = (sessionStorage.getItem('doctno'));
    if (srCode && bookNo && regYear && doctNo) {
      Pendingesign();
 
    }
  }, []);
 
 
  const Pendingesign = async () => {
    try {
      let data = {
        SR_CODE: sessionStorage.getItem('srocode'), // Use .value to get the selected value
        BOOK_NO: sessionStorage.getItem('bookno'), // Use .value to get the selected value
        REG_YEAR: sessionStorage.getItem('regyear'),
        DOCT_NO: sessionStorage.getItem('doctno'),
        esignstatus: sessionStorage.getItem("rrn")
      };
      // console.log(sessionStorage.getItem('rrn'));
      // let srCode=sessionStorage.getItem('srocode');
      // let bookNo =(sessionStorage.getItem('bookno'));
      // let regYear = (sessionStorage.getItem('regyear'));
      // let doctNo=(sessionStorage.getItem('doctno'));
      console.log(data);
     
      const response = await CallingAxios(pendingesignlist(data));
      const data1 = response.data.data;
      console.log('srodata', response.data.srodata);
      console.log(data1);
      if (data1.length > 0) {
        console.log('already data avaialable')
        if (response.data) {
          setSRODetails(response.data.srodata)
          setSelectedassignDetails({
            ...SelectedassignDetails,
            BOOK_NO : data.BOOK_NO,
            DOCT_NO : data.DOCT_NO,
            REG_YEAR : data.REG_YEAR
        })
          console.log(data1);
          setShowData(true);
          sessionStorage.clear();
        }
      }
    }
    catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0]);
    //   CallPdeScrutiny("N", "2022", Memory[0].SR_CODE, "All");
    }
  }, [])


  const handlePreviewPDF = async () => {
    try {
        let data = {
            SR_CODE:LoginDetails.SR_CODE,
            BOOK_NO: SelectedassignDetails.BOOK_NO,
            DOCT_NO: SelectedassignDetails.DOCT_NO,
            REG_YEAR: SelectedassignDetails.REG_YEAR
        }
      console.log(data);
      const response = await CallingAxios(previewPDF(data));
      const blob = new Blob([response], {type : 'application/pdf'});
      const url = URL.createObjectURL(blob);
      window.open(url,'_blank');
    }
    catch (error) {
      console.error("Error fetching data:", error);
    }
  }




    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Refuse Details - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <button className="active partyDetails">Refuse Certificate</button>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer mt-4">
                            <Row className="mb-4">
                                <Col lg={3} md={4} xs={12} className="mb-4">
                                    <TableInputText type="number" name="SR_CODE" label={"SR Code"} required={true} disabled={true} value={LoginDetails.SR_CODE} onChange={Onchange} errorMessage={""} />
                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-4">
                                    <TableInputText type="number" name="DOCT_NO" label={"Doct No."} required={true} disabled={false} value={SelectedassignDetails.DOCT_NO} onChange={Onchange} errorMessage={""} maxLength={5} />
                                </Col>
                                <Col lg={3} md={4} xs={12} className="mb-4">
                                    <TableInputText type="number" name="REG_YEAR" label={" Reg Year"} required={true} disabled={false} value={SelectedassignDetails.REG_YEAR} onChange={Onchange} errorMessage={""} maxLength={4} />
                                </Col>
                                <Col lg={3} md={4} xs={12} className="mb-4">
                                    <TableInputText type="number" name="BOOK_NO" label={"Book No."} required={true} disabled={false} value={SelectedassignDetails.BOOK_NO} onChange={Onchange} errorMessage={""} />
                                </Col>

                            </Row>
                            <div>
                                <Row className="mb-2">
                                    <Col lg={10}></Col>
                                    <Col lg={2} className="mr-3">
                                        <div>
                                            <button onClick={() => { CallGetRefuseCertificateDetails(SelectedassignDetails) }} className="digital-sign-btn-enable">
                                                Submit
                                            </button>
                                        </div>

                                    </Col>
                                </Row>
                                {showData && (
                                    <div className="partyDetails propertyDetails card Refuse-Propertydetails">
                                        <div className="executanttantTable ">
                                            <Row >
                                                <div className="">
                                                    <table className="tableData RefusetableInfo listData tableheadBg w-100 table-responsive">
                                                        <thead>
                                                            <tr className=" text-center">
                                                                <th className="p-1 ">SRO Name</th>
                                                                <th className="p-1">Action</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="RefuseDetail">
                                                            {
                                                                SRODetails.map((item: any, index: number, row: any) => (
                                                                    <tr key={row.id}>
                                                                        <td className="text-center ">{item.NAME}</td>
                                                                        <td className="text-center refuseBtn ">{item.ESIGN_STATUS == 'Y' && item.DN_QUALIFIER ? <div className="fw-bold "><Image className="bg-success rounded-4 p-1 me-0" alt="Image" width={25} height={25} src="/card/images/tick.svg" /><span className="ms-2 ">eSign Done</span></div> : item.ESIGN_STATUS == 'Y' && !item.DN_QUALIFIER ? '': <button className="  mb-1" onClick={() => GetCoordinates(item)}>eSign</button>}</td>
                                                                    </tr>
                                                                ))
                                                            }
                                                        </tbody>
                                                    </table>
                                                </div> 
                                            </Row>
                                            <div>
                                                <div className="text-end p-2 pageNextBtn ">
                                                <Button className='next' onClick={handlePreviewPDF}>Preview</Button>
                                                </div>
                                            
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div>
                    <form
                        id="createEsignForm"
                        action={`${process.env.OWN_ESIGN_URL}`}
                        method="post"
                        encType="multipart/form-data"
                    >
                        <input id="esignRequest" name="esignRequest" value="" />
                    </form>
                </div> */}

<div>
                        <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                            action={`${process.env.ESIGN_PAGE}`}>
                            <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                            <input type="hidden" name="msg"
                                value={xmlValue} />
                        </form>
                        <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST">
                            <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                            <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                        </form>
                    </div>
            </div>
        </>
    );
};
export default RefuseDetails;