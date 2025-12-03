import React, { useMemo, useState, useEffect } from "react";
import Head from "next/head";
import { Row, Col, } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableSelectDate from "../../components/TableSelectDate";
import TableDropDown from "../../components/TableDropDown";
import TableInputRadio from "../../components/TableInputRadio";
import { CallingAxios, CheckStorageData, DateFormator, Loading, ShowAlert, SortP } from "../../GenericFunctions";
import { PPpendingesignlist, Tipendingesignlist, UseGetPPCodes, UseGetPPSections, UseGetSROListbyDR, UseGetVillagebySRO, UseSaveNotify } from "../../axios";
import Image from "next/image";
import moment from "moment";
import { log } from "console";
import { useAppSelector } from "../../redux/hooks";
import { useRouter } from "next/router";


function PPNotify() {
    let router = useRouter();
    const [NotifyDetails, setNotifyDetails] = useState({ location: "", SR_CODE: "", SR_NAME: "", VILLAGE_CODE: "", VILLNAME: "",EMPL_ID:"",EMPL_NAME:"" });
    const [DrDetails, setDrDetails] = useState({DR_CD:"",EMPL_ID:"",EMPL_NAME:"",SR_CODE:""});
    const [LoginData, setLoginData] = useState<any>({})
    const [SROList, setSROList] = useState([]);
    const [VillageList, setVillageList] = useState([])
    const [loading, setLoading] = useState(false); // Add loading state
    const [RuralList, setRuralList] = useState([
        { SURVEY_NO: "", SUB_SURVEY_NO: "", PLOT_NO: "", EXTENT: "", UNIT: "", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", H_NAME: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "", PP_TYPE: "", CLASS_DESC: "" },
    ]);
    const [UrbanList, setUrbanList] = useState([
        { WARD_NO: "", BI_WARD_NO: "", BLOCK_NO: "", BI_BLOCK_NO: "", DOOR_NO: "",PLOT_NO: "", REV_SURVEY_NO: "", REV_SUB_SURVEY_NO: "", EXTENT: "", UNIT: "Y", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "",H_NAME: "", PP_TYPE: "", APT_NAME: "", FLAT_NO: "" }
    ])

    const [PPCodesList, setPPCodesList] = useState([]);
    const [MasterPPSectionsList, setMasterPPSectionsList] = useState([]);
    const [PPSectionsList, setPPSectionsList] = useState([]);
//-----new method of esign purpose-----//
    let ConfirmPopup = useAppSelector((state) => state.common.ConfirmPopupMemory);
    const [showesign, setShowesign] = useState(true);
    const [srodetails, setSrodetails] = useState([]);
    const [showremarks, setShowremarks] = useState(false);
    const [LoginDetails, setLoginDetails] = useState({
      SR_NAME: "",
      EMPL_NAME: "",
      EMPL_Data: "",
      SR_CODE: "",
    });
    //-----new method of esign purpose-----//


    const igrsEsign = true;
    const [esignUrl, setEsignUrl] = useState("");
    const [xmlValue, setXMLValue] = useState('');
    const [FieldName, setFieldName] = useState("esignRequest");
    const [reportID, setReportID] = useState('');
    const [type, setType] = useState('');

   
    // const igrsEsign = true;
    // const [esignUrl, setEsignUrl] = useState("");
    // const [xmlValue, setXMLValue] = useState('');
    // const [FieldName, setFieldName] = useState("esignRequest");

    

    


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            if(Memory[0].Status != 'ITINER') {
            let login = Memory[0];
            setLoginData(login);
            CallGetPPCodes();
            CallGetPPSections();
            if (login.role == "DR") {
                console.log(login.EMPL_ID, 'pppppppppppp');
                
                CallGetSRList(login.DR_CD)
                setDrDetails({...DrDetails, DR_CD:login.DR_CD,EMPL_ID:login.EMPL_ID,EMPL_NAME:login.EMPL_NAME,SR_CODE:login.SR_CODE});
                
            }
            else if (login.role == "SRO" || login.role == "STAFF") {
                // CallVillageList(login.SR_CODE);
                setNotifyDetails({ ...NotifyDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME, EMPL_ID:login.EMPL_ID,EMPL_NAME:login.EMPL_NAME })
            }
        }
        else {
            router.push("/pdeScrutinyList");
        }

        }
       
    }, [])
    console.log(DrDetails,'ghgh');


//-----new method of esign purpose-----//

    useEffect(() => {
        if (esignUrl && esignUrl.length > 0 && esignUrl != 'undefined' && esignUrl != undefined) {
          // Create a form dynamically
          dynamicformsubmit()
        }
    
      }, [esignUrl])
    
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
        await sleep(100)
        s.click()
      }
      
      function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }
      useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
          ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
          setLoginDetails(Memory[0]);
        }
      }, []);

//-----new method of esign purpose-----//


    // useEffect(() => {
    //     if (xmlValue) {
    //       if (igrsEsign) {
    //         let ID: any = document.getElementById('igrs_input');
    //         ID.click();
    //       } else {
    //         let ID = document.getElementById('xmlInput');
    //         ID.click();
    //       }
    //     }
    //   }, [xmlValue])
    

    const CallGetPPCodes = async () => {
        let result = await UseGetPPCodes();
        if (result.status) {
            setPPCodesList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetPPSections = async () => {
        let result = await UseGetPPSections();
        if (result.status) {
            setMasterPPSectionsList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(result.data?result.data:"")
        }
    }
    const currentTableData = [
        {
            surveyno: 123,
            subsurveyno: 2320,
            plotno: 2022,
            extent: '2023',
            units: 'A',
            p_code: '2',
            p_name: "Nisarg",
            p_section: "B",
            holdername: "Pavan Dongare",
            n_number: 50,
            n_date: "22/3/2021",
            reference: "abc",
            prohibitedunder: 2320,
            type: "Accepted"
        }
    ]


    useEffect(() => {
        if (sessionStorage.getItem('rrn')) {
          fetchData()
        }
      }, []);

    const fetchData = async () => {
        const data = {
          selecteddata: JSON.parse(sessionStorage.getItem("selecteddata")),
          esignstatus: sessionStorage.getItem('rrn') || '',
          reportID: sessionStorage.getItem('ReportID') || '',
          type: sessionStorage.getItem('type') || '',
        };
      
        console.log(data, 'datalog');
      
        try {
          // Delay API request by 1 second
          setTimeout(async () => {
            // Show loader while the request is being processed
            const response = await CallingAxios(PPpendingesignlist(data),"Fetching Report please wait..");
      
            if (response && response.status && response.data) {
              const binaryPdf = atob(response.data); // Use response.data directly since the base64 PDF is here.
      
              // Convert binary to ArrayBuffer
              const arrayBuffer = new ArrayBuffer(binaryPdf.length);
              const uint8Array = new Uint8Array(arrayBuffer);
              for (let i = 0; i < binaryPdf.length; i++) {
                uint8Array[i] = binaryPdf.charCodeAt(i);
              }
      
              // Create a Blob from ArrayBuffer
              const blob = new Blob([uint8Array], { type: "application/pdf" });
              const url = URL.createObjectURL(blob);
      
              // Show success alert
              ShowAlert(true, "eSigned And Notified Successfully", "");
      
              // Open the PDF in a new tab
              window.open(url);
      
              // Clear session storage on success
              sessionStorage.removeItem('selecteddata');
              sessionStorage.removeItem('ReportID');
              sessionStorage.removeItem('type');
              sessionStorage.removeItem('rrn');
            } else {
              ShowAlert(false, "eSign Failed", "");
      
              // Handle logic based on the type
              if (data.type === 'Rural') {
                CallVillageList('Rural', data.selecteddata[0].SR_CODE);
                setRuralList(data.selecteddata);
                // setNotifyDetails({ ...NotifyDetails, location: "Rural"});
                setNotifyDetails({ ...NotifyDetails, location: "Rural", SR_NAME: data.selecteddata[0].SR_NAME, SR_CODE: data.selecteddata[0].SR_CODE, EMPL_ID: data.selecteddata[0].EMPL_ID });
                sessionStorage.removeItem('selecteddata');
                sessionStorage.removeItem('ReportID');
                sessionStorage.removeItem('type');
                sessionStorage.removeItem('rrn');
              } else {
                console.log(data.selecteddata[0].SR_NAME, 'poiuytre');
                setNotifyDetails({ ...NotifyDetails, location: "Urban", SR_NAME: data.selecteddata[0].SR_NAME, SR_CODE: data.selecteddata[0].SR_CODE, EMPL_ID: data.selecteddata[0].EMPL_ID });
                CallVillageList('Urban', data.selecteddata[0].SR_CODE);
                setUrbanList(data.selecteddata);
                console.log(SROList, 'list');
                console.log(NotifyDetails, '1234567');
      
                sessionStorage.removeItem('selecteddata');
                sessionStorage.removeItem('ReportID');
                sessionStorage.removeItem('type');
                sessionStorage.removeItem('rrn');
              }
            }
          },3000); // Delay of 3 second before the API call
        } catch (error) {
          console.error('Error fetching data:', error);
          ShowAlert(false, "An error occurred", "");
        } 
      };
      
      
    

    const OnChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...NotifyDetails };
        if (addName == "SR_NAME") {
            let Selected = SROList.find(x => x.SR_NAME == addValue);
            // CallVillageList(Selected.SR_CD);
            TempDetails = { ...TempDetails, SR_CODE: Selected.SR_CD,location: ""}
        }
        else if (addName == "VILLAGE_CODE") {
            let Selected = VillageList.find(x => x.VILLAGE_CODE == addValue);
            TempDetails = {
                ...TempDetails,
                VILLNAME: Selected.VILLNAME, 
                VILLAGE_CODE: Selected.VILLAGE_CODE
              };        }
        else if (addName == "location") {
            TempDetails = { ...TempDetails, VILLNAME: "", VILLAGE_CODE: "" }
            if(addValue=="Rural"){
                setRuralList([
                    { SURVEY_NO: "", SUB_SURVEY_NO: "", PLOT_NO: "", EXTENT: "", UNIT: "", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", H_NAME: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "", PP_TYPE: "", CLASS_DESC: "" },
                ]);
            }
            else{
                setUrbanList([
                    { WARD_NO: "", BI_WARD_NO: "", BLOCK_NO: "", BI_BLOCK_NO: "", DOOR_NO: "", PLOT_NO: "", REV_SURVEY_NO: "", REV_SUB_SURVEY_NO: "", EXTENT: "", UNIT: "Y", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "", H_NAME: "", PP_TYPE: "",  APT_NAME: "", FLAT_NO: "" }
                ])
            }
            if (NotifyDetails.SR_CODE) {
                CallVillageList(addValue, NotifyDetails.SR_CODE);
            }
            else {
                ShowAlert(false, "Please Select SRO Office First", "");
                addValue = "";
            }
            console.log(addValue);
            
            
        }
        setNotifyDetails({ ...TempDetails, [addName]: addValue })
    }

    const CallVillageList = async (location, SR_CD) => {
        let data = {
            sroCode: SR_CD,
            type: location == "Rural" ? "R" : "U"
        }
        let result = await CallingAxios(UseGetVillagebySRO(data));

  if (result.status) {
    const sortedVillageList = SortP(result.data, "VILLAGE_CODE", "VILLNAME");
    setVillageList(sortedVillageList);
  }
};

    const AddUrbanField = () => {
        let data = [...UrbanList]
        data.push({ WARD_NO: "", BI_WARD_NO: "", BLOCK_NO: "", BI_BLOCK_NO: "", DOOR_NO: "", PLOT_NO: "", REV_SURVEY_NO: "", REV_SUB_SURVEY_NO: "", EXTENT: "", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "", H_NAME: "", PP_TYPE: "", UNIT: "Y",  APT_NAME: "", FLAT_NO: "" })
        setUrbanList(data);
    }

    const AddRuralField = () => {
        let data = [...RuralList]
        data.push({ SURVEY_NO: "", SUB_SURVEY_NO: "", PLOT_NO: "", EXTENT: "", UNIT: "", PROHIB_CD: "", USER_NAME: "", PP_CODE: "", H_NAME: "", NOTI_GAZ_NO: "", NOTI_GAZ_DT: "", OTH_REF: "", PP_TYPE: "", CLASS_DESC: "" })
        setRuralList(data);
    }

    const OnChangeRural = (event: any, index: number) => {
        let RuralListTemp = [...RuralList]
        let TempDetails = { ...RuralListTemp[index] };
        let addName = event.target.name;
        let addValue = event.target.value;
        if (addName == "CLASS_DESC") {
            let selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == addValue);
            let newPPSectionList = [];
            MasterPPSectionsList.map((x) => {
                if (x.PP_CODE == selectedPPCode.CLASS_CODE) {
                    newPPSectionList.push(x);
                }
            })
            setPPSectionsList(newPPSectionList);
            TempDetails = { ...TempDetails, PROHIB_CD: selectedPPCode.CLASS_CODE, PP_CODE: "" }
        }
        TempDetails = { ...TempDetails, [addName]: addValue }
        RuralListTemp[index] = TempDetails;
        setRuralList([...RuralListTemp]);
    }

    const OnChangeUrban = (event: any, index: number) => {
        let UrbanListTemp = [...UrbanList]
        let TempDetails = { ...UrbanListTemp[index] }
        let addName = event.target.name;
        let addValue = event.target.value;
        if (["BI_WARD_NO", "BI_BLOCK_NO"].includes(addName)) {
            addValue = addValue.replace(/[^a-zA-Z0-9]/g, "");
        }
        if (addName == "CLASS_DESC") {
            let selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == addValue);
            let newPPSectionList = [];
            MasterPPSectionsList.map((x) => {
                if (x.PP_CODE == selectedPPCode.CLASS_CODE) {
                    newPPSectionList.push(x);
                }
            })
            setPPSectionsList(newPPSectionList);
            TempDetails = { ...TempDetails, PROHIB_CD: selectedPPCode.CLASS_CODE, PP_CODE: "" }
        }
        if (addName === "WARD_NO" && !addValue) {
            TempDetails = { ...TempDetails, [addName]: addValue, BI_WARD_NO: "", BLOCK_NO: "", BI_BLOCK_NO: "" };
        } else if (addName === "BLOCK_NO" && !addValue) {
            TempDetails = { ...TempDetails, [addName]: addValue, BI_BLOCK_NO: "" };
        } else {
            TempDetails = { ...TempDetails, [addName]: addValue };
        }
        UrbanListTemp[index] = TempDetails;
        setUrbanList(UrbanListTemp);
    }
    const CallSaveNotify = async (data, type) => {
        let Break = false;
        let MissingFields = [];
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let currentDate = `${day}-${month}-${year}`;
        let NewData = [];

        if (!NotifyDetails.SR_NAME) MissingFields.push("Sub Register Office");
        if (!NotifyDetails.location) MissingFields.push("Location (Urban / Rural)");
        if (!NotifyDetails.VILLAGE_CODE) MissingFields.push("Village Name");
        if (MissingFields.length > 0) {
            return ShowAlert( false, `Please fill the \n${MissingFields.join(", ")} field`, "" );
        }
    
        // Validation function
        const validateRow = (row, type) => {
            if (type === "urban") {
                return !(
                    row.WARD_NO == "" ||
                    row.BI_WARD_NO == "" ||
                    row.BLOCK_NO == "" ||
                    row.BI_BLOCK_NO == "" ||
                    row.DOOR_NO == "" ||
                    row.PLOT_NO == "" ||
                    row.REV_SURVEY_NO == "" ||
                    row.EXTENT == "" ||
                    row.CLASS_DESC == "" ||
                    row.PROHIB_CD == "" ||
                    row.PP_CODE == "" ||
                    row.NOTI_GAZ_NO == "" ||
                    row.NOTI_GAZ_DT == "" ||
                    row.OTH_REF == "" ||
                    row.PP_TYPE == "" ||
                    row.H_NAME == "" ||
                    !NotifyDetails.VILLAGE_CODE,
                    (row.APT_NAME && !row.FLAT_NO)
                );
            } else {
                // Rural validation
                return !(
                    row.SURVEY_NO == "" ||
                    row.EXTENT == "" ||
                    row.CLASS_DESC == "" ||
                    row.PP_CODE == "" ||
                    row.H_NAME == "" ||
                    row.NOTI_GAZ_NO == "" ||
                    row.NOTI_GAZ_DT == "" ||
                    row.OTH_REF == "" ||
                    row.PP_TYPE == "" ||
                    row.UNIT == "" ||
                    !NotifyDetails.VILLAGE_CODE
                );
            }
        };
    
        // Loop through data and validate rows
        for (const row of data) {
            if (type === "urban") {
                if (!validateRow(row, "urban")) {
                    Break = true;
                    break; // Stop further processing if any row is invalid
                } else {
                    NewData.push({
                        ...row,
                        SR_CODE: NotifyDetails.SR_CODE,
                        VILLAGE_CODE: NotifyDetails.VILLAGE_CODE,
                        DENOTI_GAZ_NO: null,
                        DENOTI_GAZ_DT: null,
                        ENTRY_DATE: null,
                        SHIFTING_DATE: null,
                        NOTIFY_IP: null,
                        USER_NAME: LoginData.EMPL_NAME,
                        SURVEY_NO: Number(row.SURVEY_NO),
                        EXTENT: Number(row.EXTENT),
                        PROHIB_CD: Number(row.PROHIB_CD),
                        NOTI_GAZ_DT: DateFormator(row.NOTI_GAZ_DT, "dd-mm-yyyy"),
                        EMPL_NAME: NotifyDetails.EMPL_NAME ? NotifyDetails.EMPL_NAME : DrDetails.EMPL_NAME,
                        EMPL_ID: NotifyDetails.EMPL_ID ? NotifyDetails.EMPL_ID : DrDetails.EMPL_ID,
                        DR_CD: DrDetails.SR_CODE,
                        SR_NAME: NotifyDetails.SR_NAME,
                        SUB_SURVEY_NO: null,
                        PLOT_NO: row.PLOT_NO,
                        UNIT: "Y",
                        H_NAME: (row.H_NAME),
                        LOCAL_BODY_CODE: null,
                        LOCAL_BODY_NAME: null,
                        HAB_CODE: null,
                        TOWN_SURVEY_NO: null,
                        T_WARD_NO: null,
                        T_BLOCK_NO: null,
                    });
                }
            } else {
                // Validation for rural rows
                if (!validateRow(row, "rural")) {
                    Break = true;
                    break; // Stop further processing if any row is invalid
                } else {
                    NewData.push({
                        ...row,
                        SR_CODE: NotifyDetails.SR_CODE,
                        VILLAGE_CODE: NotifyDetails.VILLAGE_CODE,
                        DENOTI_GAZ_NO: null,
                        DENOTI_GAZ_DT: null,
                        ENTRY_DATE: currentDate,
                        SHIFTING_DATE: null,
                        NOTIFY_IP: null,
                        USER_NAME: LoginData.EMPL_NAME,
                        SURVEY_NO: Number(row.SURVEY_NO),
                        EXTENT: Number(row.EXTENT),
                        PROHIB_CD: Number(row.PROHIB_CD),
                        NOTI_GAZ_DT: DateFormator(row.NOTI_GAZ_DT, "dd-mm-yyyy"),
                        UNIT: row.UNIT,
                        EMPL_NAME: NotifyDetails.EMPL_NAME ? NotifyDetails.EMPL_NAME : DrDetails.EMPL_NAME,
                        EMPL_ID: NotifyDetails.EMPL_ID ? NotifyDetails.EMPL_ID : DrDetails.EMPL_ID,
                        DR_CD: DrDetails.SR_CODE,
                        SR_NAME: NotifyDetails.SR_NAME,
                    });
                }
            }
        }

        // If any row is invalid or no new data, show an alert
        if (Break || NewData.length == 0) {
            return ShowAlert(false, "Kindly provide all mandatory fields", "");
        } else {
            // Proceed with saving if all rows are valid
            let result = await CallingAxios(UseSaveNotify(NewData, type));
            sessionStorage.setItem("selecteddata", JSON.stringify(NewData));
    
            if (result.status) {
                            let esigndata;
                            let ReportID;
                            let type;
                            ReportID = result.response.ReportID;
                            type = NotifyDetails.location
                            console.log(ReportID,'6');
                            esigndata = result.response.Result;
                            sessionStorage.setItem("rrn", esigndata.rrn);
                            sessionStorage.setItem("ReportID",ReportID);
                            sessionStorage.setItem("type",type)
                            setEsignUrl(result?.response?.data?.esignPostUrl);
                            setXMLValue(result?.response?.data?.eSignRequest);
                            setFieldName(result?.response?.data?.fieldName);
                            setReportID(result?.response?.ReportID);
                            setType(result?.response?.type);
                            console.log(setReportID,'hg');
                            
                        
            } else if (result.status && result.response === 0) {
                ShowAlert(false, "Document already Notified.", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        }
    };
    
    

    const handleDeleteUrban = (indexToDelete) => {
        if(UrbanList.length > 1) {
            setUrbanList((prevUrbanList) => 
                prevUrbanList.filter((_, index) => index !== indexToDelete)
            );
        }
    }


    const handleDeleteRural = (indexToDelete) => {
        if(RuralList.length > 1) {
            setRuralList((prevRuralList) => 
                prevRuralList.filter((_, index) => index !== indexToDelete)
            );
        }
    }

    const unitOptions = [
        { label: "Acres", value: "ACRES" },
        { label: "Sq.Yards", value: "YARDS" },
      ];


    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>PP Notify</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>PP Notify</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row className='mt-0 mb-0'>
                                <Col lg={4} md={4} xs={12} className="pb-2">
                                    <TableDropDown required={true} disabled={LoginData.role == "DR" ? false : true} onChange={OnChange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"Sub Register Office"} errorMessage={""} keyValue={"SR_NAME"} value={NotifyDetails.SR_NAME} />

                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputRadio options={[{ Name: "Urban" }, { Name: "Rural" }]} required={true} defaultValue={NotifyDetails.location} name='location' onChange={OnChange} keyName={"Name"} keyValue={"Name"} />
                                </Col>
                                <Col lg={5} md={5} xs={12} className="mb-3">
                                    <TableDropDown required={true} onChange={OnChange}   options={VillageList.map(village => ({
    label: `${village.VILLNAME} (${village.VILLAGE_CODE})`, 
    value: village.VILLAGE_CODE, 
    originalName: village.VILLNAME 

  }))}name={"VILLAGE_CODE"} keyName={"label"} label={"Village Name"} errorMessage={""} keyValue={"value"} value={NotifyDetails.VILLAGE_CODE} />
                                </Col>
                            </Row>

                            {NotifyDetails.location == "Rural" ?
                                <div>
                                    {/* Rural */}
                                    <div className="col ">
                                        <h4 className="crop-image-text">List of Prohibited Properties - Rural</h4>
                                    </div>
                                    <div className="tableWithPagination table-responsive-xl  ">
                                        <table className="tableData listData tableheadBg table  ">
                                            <thead>
                                                <tr>
                                                    <th rowSpan={2} className="text-center">Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Sub Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Plot No.</th>
                                                    <th rowSpan={2} className="text-center">Extent</th>
                                                    <th rowSpan={2} className="text-center">Unit</th>
                                                    <th colSpan={3} className="text-center">Prohibited Under</th>
                                                    <th rowSpan={2} className=" text-center">Holder Name</th>
                                                    <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                                                    <th rowSpan={2} className="text-center">Reference</th>
                                                    <th rowSpan={2} className="text-center">Type</th>
                                                    <th rowSpan={2} className="text-center">Action</th>
                                                </tr>
                                                <tr>
                                                    <th className="text-center">Name</th>
                                                    <th className="text-center rounded-0">Code</th>
                                                    <th className="text-center">Section</th>
                                                    <th className="text-center">Number</th>
                                                    <th className="text-center rounded-0">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-center">
                                                {RuralList.map((SingleRuralDetail: any, index: number) => {
                                                    return (
                                                        <tr key={index}>
                                                            <td><TableInputText splChar={false} type="text" name="SURVEY_NO" value={SingleRuralDetail.SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={30} allowNeg={true} txtChar={false} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="SUB_SURVEY_NO" value={SingleRuralDetail.SUB_SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={20} allowFSlash={true} allowNeg={true} dot={true} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="PLOT_NO" value={SingleRuralDetail.PLOT_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={20} /></td>
                                                            <td><TableInputText splChar={false} type="number" name="EXTENT" value={SingleRuralDetail.EXTENT} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={20} /></td>
                                                            <td>  <TableDropDown
    disabled={false}
    name="UNIT"
    value={SingleRuralDetail.UNIT}
    label=""
    errorMessage=""
    required={false}
    options={unitOptions.map((option) => option.label)}
    onChange={(e) => OnChangeRural(e, index)}
    keyName=""
    keyValue=""
  />
</td>  
                                                            <td> <TableDropDown onChange={(e) => OnChangeRural(e, index)} options={PPCodesList} value={SingleRuralDetail.CLASS_DESC} name="CLASS_DESC" keyName={"CLASS_DESC"} label={""} errorMessage={""} keyValue={"CLASS_DESC"} required={false} /></td>
                                                            <td><TableInputText disabled={true} splChar={false} type="number" name="PROHIB_CD" value={SingleRuralDetail.PROHIB_CD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} /></td>
                                                            <td> <TableDropDown onChange={(e) => OnChangeRural(e, index)} options={MasterPPSectionsList.filter(x => x.PP_CODE === SingleRuralDetail.PROHIB_CD)} value={SingleRuralDetail.PP_CODE} name="PP_CODE" keyName={"PP_MAP_CODE"} label={""} errorMessage={""} keyValue={"PP_MAP_CODE"} required={false} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="H_NAME" value={SingleRuralDetail.H_NAME} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={70} txtNum={false} allowFSlash={false} allowNeg={false} dot={true} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="NOTI_GAZ_NO" value={SingleRuralDetail.NOTI_GAZ_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={40}  allowFSlash={true} allowNeg={true} dot={true} /></td>
                                                            <td><TableSelectDate name="NOTI_GAZ_DT" value={SingleRuralDetail.NOTI_GAZ_DT} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} placeholder={""} max={moment().format("YYYY-MM-DD")} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="OTH_REF" value={SingleRuralDetail.OTH_REF} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={100} /> </td>
                                                            <td> <TableDropDown onChange={(e) => OnChangeRural(e, index)} options={[{ key: "Permanent", value: "P" }, { key: "Temporary", value: "T" }]} value={SingleRuralDetail.PP_TYPE} name="PP_TYPE" keyName={"key"} label={""} errorMessage={""} keyValue={"value"} required={false} /></td>
                                                            <td>
                                                            <div className="d-flex flex-column align-items-center" onClick={() => handleDeleteRural(index)} style={{ cursor: "pointer" }}>
                    <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                    <span className='icontext' >
                      <small className="text-sm icontext">Delete</small>
                    </span>
                  </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                        <Row className="">
                                            <Col lg={9}></Col>
                                            <Col lg={2} className="text-end">
                                                <button className='digital-sign-btn-enable ps-1' onClick={() => { CallSaveNotify(RuralList, "rural") }} >eSign & Notify</button>
                                            </Col>
                                            <Col lg={1}>
                                                <button className='digital-sign-btn-enable ms-4' onClick={AddRuralField} >Add</button>
                                            </Col>
                                        </Row>
                                    </div>


                                </div>
                                : null}
                            {NotifyDetails.location == "Urban" ?
                                <div>                            {/* urban */}
                                    <div className="col ">
                                        <h4 className="crop-image-text">List of Prohibited Properties - Urban</h4>
                                    </div>
                                    <div className="tableWithPagination table-responsive">
                                        <table className="tableData listData tableheadBg table  ">
                                            <thead>
                                                <tr>
                                                    <th rowSpan={2} className="text-center">Ward</th>
                                                    <th rowSpan={2} className="text-center">Bi Ward</th>
                                                    <th rowSpan={2} className="text-center">Block</th>
                                                    <th rowSpan={2} className="text-center">Bi Block</th>
                                                    <th rowSpan={2} className="text-center">Door No.</th>
                                                    <th rowSpan={2} className="text-center">Apartment Name</th>
                                                    <th rowSpan={2} className="text-center">Flat No.</th>
                                                    <th rowSpan={2} className="text-center">Plot No.</th>
                                                    <th rowSpan={2} className="text-center">Revenue Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Revenue Sub No.</th>
                                                    <th rowSpan={2} className="text-center">Extent</th>
                                                    <th rowSpan={2} className="text-center">Unit</th>
                                                    {/* <th rowSpan={2} className=" text-center">Bi-No</th> */}
                                                    <th rowSpan={2} className="extraFont text-center">House No.</th>
                                                    <th colSpan={3} className="text-center">Prohibited Under</th>
                                                    <th colSpan={2} className="extraFont text-center">Notified Gazette</th>
                                                    <th rowSpan={2} className="text-center">Reference</th>
                                                    <th rowSpan={2} className="text-center">Holder Name</th>
                                                    <th rowSpan={2} className="text-center">Type</th>
                                                    <th rowSpan={2}>Action</th>
                                                </tr>
                                                <tr>
                                                    <th className="text-center">Name</th>
                                                    <th className="text-center rounded-0">Code</th>
                                                    <th className="text-center">Section</th>
                                                    <th className="text-center">Number</th>
                                                    <th className="text-center rounded-0">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-center">
                                                {UrbanList.map((SingleUrbanDetail: any, index: number) => {
                                                    return (
                                                        <tr key={index}>
                                                            <td><TableInputText splChar={false} type="number" name="WARD_NO" value={SingleUrbanDetail.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={4} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="BI_WARD_NO" value={SingleUrbanDetail.BI_WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={4} disabled={!SingleUrbanDetail.WARD_NO}/></td>
                                                            <td><TableInputText splChar={false} type="number" name="BLOCK_NO" value={SingleUrbanDetail.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={4} disabled={!SingleUrbanDetail.WARD_NO}/></td>
                                                            <td><TableInputText splChar={false} type="text" name="BI_BLOCK_NO" value={SingleUrbanDetail.BI_BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={4} disabled={!SingleUrbanDetail.BLOCK_NO}/></td>
                                                            <td><TableInputText splChar={false} type="text" name="DOOR_NO" value={SingleUrbanDetail.DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={40} allowNeg={true} allowFSlash={true}  dot={true}/></td>
                                                            <td><TableInputText splChar={false} type="text" name="APT_NAME" value={SingleUrbanDetail.APT_NAME} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={100} allowNeg={true} allowFSlash={true}  dot={true}/></td>
                                                            <td><TableInputText splChar={false} type="text" name="FLAT_NO" value={SingleUrbanDetail.FLAT_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={40} allowNeg={true} allowFSlash={true}  dot={true}/></td>
                                                            <td><TableInputText splChar={false} type="text" name="PLOT_NO" value={SingleUrbanDetail.PLOT_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={20} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="REV_SURVEY_NO" value={SingleUrbanDetail.REV_SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={40} allowNeg={true} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="REV_SUB_SURVEY_NO" value={SingleUrbanDetail.REV_SUB_SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={40} allowNeg={true} /></td>
                                                            <td><TableInputText splChar={false} type="number" name="EXTENT" value={SingleUrbanDetail.EXTENT} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={14} dot={true} /></td>
                                                            <td><TableInputText disabled={true} splChar={false} type="text" name="UNIT" value={SingleUrbanDetail.UNIT} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} /></td>
                                                            {/* <td><TableInputText splChar={false} type="text" name="" value={SingleUrbanDetail.ABC} label="XXX" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} /></td> */}
                                                            <td>{SingleUrbanDetail.WARD_NO + (SingleUrbanDetail.BI_WARD_NO ? "/" + SingleUrbanDetail.BI_WARD_NO : "") + (SingleUrbanDetail.WARD_NO ? "-" : "") + SingleUrbanDetail.BLOCK_NO + (SingleUrbanDetail.BI_BLOCK_NO ? "/" + SingleUrbanDetail.BI_BLOCK_NO : "") + (SingleUrbanDetail.BLOCK_NO ? "-" : "") + SingleUrbanDetail.DOOR_NO}</td>
                                                            <td> <TableDropDown onChange={(e) => OnChangeUrban(e, index)} options={PPCodesList} value={SingleUrbanDetail.CLASS_DESC} name="CLASS_DESC" keyName={"CLASS_DESC"} label={""} errorMessage={""} keyValue={"CLASS_DESC"} required={false} /></td>
                                                            <td><TableInputText disabled={true} splChar={false} type="number" name="PROHIB_CD" value={SingleUrbanDetail.PROHIB_CD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={2} /></td>
                                                            <td><TableDropDown onChange={(e) => OnChangeUrban(e, index)} options={MasterPPSectionsList.filter(x => x.PP_CODE === SingleUrbanDetail.PROHIB_CD)} value={SingleUrbanDetail.PP_CODE} name="PP_CODE" keyName={"PP_MAP_CODE"} label={""} errorMessage={""} keyValue={"PP_MAP_CODE"} required={false} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="NOTI_GAZ_NO" value={SingleUrbanDetail.NOTI_GAZ_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={40} allowFSlash={true} allowNeg={true} dot={true} /></td>
                                                            <td><TableSelectDate name="NOTI_GAZ_DT" value={moment(SingleUrbanDetail.NOTI_GAZ_DT).format('YYYY-MM-DD')} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} placeholder={""} max={moment().format("YYYY-MM-DD")} /></td>
                                                            <td><TableInputText splChar={false} type="text" name="OTH_REF" value={SingleUrbanDetail.OTH_REF} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={200} /> </td>
                                                            <td><TableInputText splChar={false} type="text" name="H_NAME" value={SingleUrbanDetail.H_NAME} label="" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} maxLength={300} txtNum={false} allowFSlash={false} allowNeg={false} dot={true} /></td>
                                                            <td><TableDropDown options={[{ key: "Permanent", value: "P" }, { key: "Temporary", value: "T" }]} value={SingleUrbanDetail.PP_TYPE} name="PP_TYPE" keyName={"key"} label={""} errorMessage={""} keyValue={"value"} required={false} onChange={(e) => OnChangeUrban(e, index)} /></td>
                                                            <td>
                                                            <div className="d-flex flex-column align-items-center" onClick={() => handleDeleteUrban(index)} style={{ cursor: "pointer" }}>
                    <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                    <span className='icontext' >
                      <small className="text-sm icontext">Delete</small>
                    </span>
                  </div>
                                                            </td>
                                                        </tr>
                                                    );

                                                })}

                                            </tbody>
                                        </table>
                                        <Row className="">
                                            <Col lg={9}></Col>
                                            <Col lg={2} className="text-end">
                                                <button className='digital-sign-btn-enable ps-1' onClick={() => { CallSaveNotify(UrbanList, "urban") }} >Esign & Notify</button>
                                            </Col>
                                            <Col lg={1}>
                                                <button className='digital-sign-btn-enable ms-4' onClick={AddUrbanField} >Add</button>
                                            </Col>
                                        </Row>
                                    </div>
                                </div> : null}

                        </div>
                    </div>
                </div>
                {/* <div>
        <form id="URL" name="URL" method="POST" encType="multipart/formdata"
          action={`${process.env.ESIGN_PAGE}`}>
          <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
          <input type="hidden" name="msg"
            value={xmlValue} />
        </form>
        <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST"  >
          <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
          <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
        </form>
      </div> */}
            </div>
            <div>
      {loading && <div className="loader">Loading...</div>} {/* Loader UI */}
      {/* Your other component code */}
    </div>
            
            {/* <pre>{JSON.stringify(NotifyDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(LoginData,null,2)}</pre> */}
            {/* <pre>{JSON.stringify(SROList,null,2)}</pre> */}
            {/* <pre>{JSON.stringify(VillageList, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(RuralList, null, 2)}</pre> */}
        </>
    );
}
export default PPNotify;