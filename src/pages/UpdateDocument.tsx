import React, { useEffect, useRef, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
  CallingAxios,
  CheckStorageData,
  HandOvertoManual,
  openPdfInNewTab,
  ShowAlert,
} from "../GenericFunctions";
import {
  UseGetDocDutiesDetails,
  UseGetDocLinkDocDetails,
  UseGetDocPartyDetails,
  UseGetDocPropertyDetails,
  UseGetDocRepDetails,
  UseUpdateDocParty,
  UseUpdateDocRepresentative,
  UseUpdateLinkDocumentDetails,
  UseUpdatePropertyDetails,
  UseUpdateRescan,
  getMajorDir,
  editIndexEsignStatus,
  editIndexEsign,
  editIndexDoumentDetails,
  addEditIndexData,
  getDocumentStatusDetails,
  generateEditIndexDoc,
  deleteTempLinkDocument
} from "../axios";
import TableInputText from "../components/TableInputText";
import { useRouter } from "next/router";
import ScrollToTopButton from "../components/ScrollToTopButton";
import EditIndexDuties from "../components/EditIndexDuties";
import EditIndexParties from "../components/EditIndexParties";
import EditIndexRepresentatives from "../components/EditIndexRepresentatives";
import EditIndexProperties from "../components/EditIndexProperties";
import EditIndexLinkDocs from "../components/EditIndexLinkDocs";
const UpdateDocument = () => {
  const router = useRouter();
  const [SelectedUpdateDetails, setSelectedUpdateDetails] = useState({
    DOCT_NO: "",
    RDOCT_NO: "",
    REG_YEAR: "",
    BOOK_NO: "",
    SR_CODE: "",
    REFERENCE_ID: "",
  });
  const [Duties, setDuties] = useState<any>([]);
  const [Parties, setParties] = useState<any>([]);
  const [Representatives, setRepresentatives] = useState<any>([]);
  const [Properties, setProperties] = useState<any>([]);
  const [LinkDocDetails, setLinkDocDetails] = useState<any>([]);
  const [LoginData, setLoginData] = useState<any>({});
  const [UpdatedPartiesFields, setUpdatedPartiesFields] = useState({});
  const [AddingPartiesFields, setAddingPartiesFields] = useState<any>([]);
  const [AddingPropertiesFields, setAddingPropertiesFields] = useState<any>([]);
  const [PartitionPartiesNumber, setPartitionPartiesNumber] = useState<any>([]);
  const [UpdatedRepresentativesFields, setUpdatedRepresentativesFields] =
    useState({});
  const [UpdatedPropertiesFields, setUpdatedPropertiesFields] = useState({});
  const [AddDetails, setAddDetails] = useState<any>({});
  const [esignUrl, setEsignUrl] = useState("");
  const [xmlValue, setXMLValue] = useState("");
  const [FieldName, setFieldName] = useState("esignRequest");
  const [enableFreezebtn, setEnableFreezeBtn] = useState(false);
  const [documentStatus, setDocumentStatus] = useState<any>({});
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const targetPartyRef = useRef(null);
  const targetPropertyRef = useRef(null);
  const igrsEsign = true;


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

  const handleYes = () => {
    handlePreviewDocument();
    setOpenConfirmDialog(false);
  };
 
  const handleNo = () => {
    setOpenConfirmDialog(false);
  };

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails", "UpdateDocument"]);
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginData(Memory[0]);
      if (!Memory[1]) {
        ShowAlert(false, "Please Select Application", "/RequestToDREdit");
      } else {
        let data: any = Memory[1];
        if (data) {
          if (localStorage.getItem("rrn")) {
            fetchData(Memory[0].EMPL_ID);
          }
          if (localStorage.getItem("enableFreezeDoct")) {
            const data = localStorage.getItem("enableFreezeDoct");
            setEnableFreezeBtn(true);
          }
          setSelectedUpdateDetails(data);
          CallGetDocDutiesDetails(data);
          CallGetDocPartyDetails(data);
          CallGetDocRepDetails(data);
          CallGetDocPropertyDetails(data);
          CallGetDocLinkDocDetails(data);
          handleDocumentStatusDetails(data);
        }
      }
    }
  }, []);
  const handlefetchDetailsManual = async (referenceID) => {
    try {
      const result = await CallingAxios(editIndexDoumentDetails(referenceID));
      if (result.status) {
        setAddDetails(result.data);
      } else {
        ShowAlert(false, "failed to fetch the details", "");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, "An error occurred", "");
    }
  };

  const handleDocumentStatusDetails = async (documentData) => {
    try {
      const data = {
        SR_CODE: documentData.SR_CODE,
        DOCT_NO: documentData.DOCT_NO,
        BOOK_NO: documentData.BOOK_NO,
        REG_YEAR: documentData.REG_YEAR,
        REFERENCE_ID: documentData.REFERENCE_ID,
      };
      const result = await CallingAxios(getDocumentStatusDetails(data));
      if (result.status) {
        setDocumentStatus(result.data[0]);
        const doc = result.data[0];
        if (doc.SERVICE_TYPE === "A" && doc.ADD_STATUS == null) {
          await handlefetchDetailsManual(data.REFERENCE_ID);
        }
      } else {
        ShowAlert(false, "No data found", "");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, "An error occurred", "");
    }
  };

  const fetchData = async (EMPL_ID) => {
    const documentData = JSON.parse(localStorage.getItem("UpdateDocument"));
    const data = {
      rrn: localStorage.getItem("rrn"),
      SR_CODE: documentData.SR_CODE,
      DOCT_NO: documentData.DOCT_NO,
      BOOK_NO: documentData.BOOK_NO,
      REG_YEAR: documentData.REG_YEAR,
      REFERENCE_ID: documentData.REFERENCE_ID,
      RDOCT_NO: documentData.RDOCT_NO,
      EVENT: "2",
      RESPONSE_BY: EMPL_ID,
      REQUEST_REASONS: "",
      STATUS: "S",
    };

    try {
      setTimeout(async () => {
        const response = await CallingAxios(
          editIndexEsignStatus(data),
          "Fetching Report please wait.."
        );

        if (response && response.status && response.data) {
          await CallingAxios(UseUpdateRescan(data));
          openPdfInNewTab(response.data);
          localStorage.removeItem("rrn");
          localStorage.removeItem("UpdateDocument");
          localStorage.removeItem("enableFreezeDoct");
          ShowAlert(
            true,
            "Document has been Freezeed Successfully",
            "/SROScreens/RequestToDREdit"
          );
        } else {
          ShowAlert(false, "eSign Failed", "");
          localStorage.removeItem("rrn");
        }
      }, 3000);
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, "An error occurred", "");
    }
  };

  const handlePartyButtonClick = () => {
    if (targetPartyRef.current) {
      targetPartyRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handlePropertyButtonClick = () => {
    if (targetPropertyRef.current) {
      targetPropertyRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const DutiesOnchange = (event: any, index: number) => {
    let addName = event.target.name;
    let addValue = event.target.value;
    let DutiesTemp = [...Duties];
    let TempDetails = { ...DutiesTemp[index] };
    TempDetails = { ...TempDetails, [addName]: addValue };
    DutiesTemp[index] = TempDetails;
    setDuties([...DutiesTemp]);
  };

  const PartiesOnchange = (event: any, index: number) => {
    const { name, value } = event.target;
    const updatedParties = [...Parties];
    const party = { ...updatedParties[index], [name]: value };
    updatedParties[index] = party;
    setParties(updatedParties);
    setUpdatedPartiesFields((prev) => {
      const updated = new Set(prev[index] || []);
      updated.add(name);
      return { ...prev, [index]: updated };
    });
  };

  const RepresentativesOnchange = (event: any, index: number) => {
    const { name, value } = event.target;
    const updatedRepresentatives = [...Representatives];
    const rep = { ...updatedRepresentatives[index], [name]: value };
    updatedRepresentatives[index] = rep;
    setRepresentatives(updatedRepresentatives);
    setUpdatedRepresentativesFields((prev) => {
      const updated = new Set(prev[index] || []);
      updated.add(name);
      return { ...prev, [index]: updated };
    });
  };

  const PropertiesOnchange = (event: any, index: number) => {
    const { name, value } = event.target;
    const updatedProperties = [...Properties];
    const prop = { ...updatedProperties[index], [name]: value };
    updatedProperties[index] = prop;
    setProperties(updatedProperties);
    setUpdatedPropertiesFields((prev) => {
      const updated = new Set(prev[index] || []);
      updated.add(name);
      return { ...prev, [index]: updated };
    });
  };

  const LinkDocDetailsOnchange = (event: any, index: number) => {
    let addName = event.target.name;
    let addValue = event.target.value;
    let validatedValue = addValue;
    if (addName === 'CODE') {
      addValue = addValue.toUpperCase();
      validatedValue = /^[A-Za-z]*$/.test(addValue)
        ? addValue
        : LinkDocDetails[index][addName];
    } else {
      validatedValue = /^(?!0)\d*$/.test(addValue)
        ? addValue
        : LinkDocDetails[index][addName];
    }
    let LinkDocDetailsTemp = [...LinkDocDetails];
    let TempDetails = { ...LinkDocDetailsTemp[index] };
    TempDetails = { ...TempDetails, [addName]: validatedValue, [index]: true };
    LinkDocDetailsTemp[index] = TempDetails;
    setLinkDocDetails([...LinkDocDetailsTemp]);
  };

  const CallGetDocDutiesDetails = async (document) => {
    let result: any = await CallingAxios(UseGetDocDutiesDetails(document));
    if (result.status) {
      setDuties(result.data);
    }
  };

  const CallGetDocPartyDetails = async (document) => {
    let result: any = await CallingAxios(UseGetDocPartyDetails(document));
    if (result.status) {
      setParties(result.data?.result);
      setAddingPartiesFields(result.data?.ServiceTypeAddResult);
    }
  };

  const CallGetDocRepDetails = async (document) => {
    let result: any = await CallingAxios(UseGetDocRepDetails(document));
    if (result.status) {
      setRepresentatives(result.data);
    }
  };

  const CallGetDocPropertyDetails = async (document) => {
    let result: any = await CallingAxios(UseGetDocPropertyDetails(document));
    if (result.status) {
      setProperties(result.data?.result);
      setAddingPropertiesFields(result.data?.AddingPropertyResult);
      setPartitionPartiesNumber(result.data?.PartitionPartiesNumber);
    }
  };

  const CallGetDocLinkDocDetails = async (document) => {
    let result: any = await CallingAxios(UseGetDocLinkDocDetails(document));
    if (result.status) {
      setLinkDocDetails(result.data);
    }
  };

  const UpdateParty = async (Party: any, index: number) => {
    const requiredFields = ['NAME'];
    for (let field of requiredFields) {
      if (Party[field] === undefined || Party[field] === null || Party[field] === '') {
          ShowAlert(false, `${field} field is required`, "");
          return;
      }
    }
    const modifiedFields = UpdatedPartiesFields[index];
    if (!modifiedFields || modifiedFields.size === 0) return;
    const changedData = {};
    modifiedFields.forEach((field: string) => {
      changedData[field] = Party[field];
    });
    changedData["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
    changedData["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
    changedData["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
    changedData["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
    changedData["CODE"] = Party?.CODE;
    changedData["EC_NUMBER"] = Party?.EC_NUMBER;
    changedData["REFERENCE_ID"] = Party?.REFERENCE_ID;
    const result = await CallingAxios(UseUpdateDocParty(changedData));
    const updatedParties = [...Parties];
    if (result.status) {
      ShowAlert(true, "Party Details Updated Successfully", "");
      setUpdatedPartiesFields((prev) => {
        const newFields = { ...prev };
        delete newFields[index];
        return newFields;
      });
    } else {
      ShowAlert(false, "Party Details Update Failed", "");
    }
    setParties(updatedParties);
  };

  const UpdateRepresentative = async (Represenstative: any, index: number) => {
    const requiredFields = ['NAME'];
    for (let field of requiredFields) {
      if (Represenstative[field] === undefined || Represenstative[field] === null || Represenstative[field] === '') {
          ShowAlert(false, `${field} field is required`, "");
          return;
      }
    }
    const modifiedFields = UpdatedRepresentativesFields[index];
    if (!modifiedFields || modifiedFields.size === 0) return;
    const changedData = {};
    modifiedFields.forEach((field: string) => {
      changedData[field] = Represenstative[field];
    });
    changedData["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
    changedData["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
    changedData["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
    changedData["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
    changedData["CODE"] = Represenstative?.CODE;
    changedData["FIRM_NUMBER"] = Represenstative?.FIRM_NUMBER;
    changedData["REFERENCE_ID"] = Represenstative?.REFERENCE_ID;
    changedData["EC_NUMBER"] = Represenstative?.EC_NUMBER;
    const result = await CallingAxios(UseUpdateDocRepresentative(changedData));
    const updatedRepresenstatives = [...Representatives];
    if (result.status) {
      ShowAlert(true, "Representative Details Updated Successfully", "");
      setUpdatedRepresentativesFields((prev) => {
        const newFields = { ...prev };
        delete newFields[index];
        return newFields;
      });
    } else {
      ShowAlert(false, "Representative Details Update Failed", "");
    }
    setRepresentatives(updatedRepresenstatives);
  };

  const UpdateProperty = async (Property: any, index: number) => {
    const excludedKeys = [
      'SR_CODE', 'BOOK_NO', 'DOCT_NO', 'REG_YEAR', 'RYEAR', 'RDOCT_NO',
      'STATUS', 'SERVICE_TYPE', 'PROPERTY_NEW_COUNT', 'PROPERTY_TYPE', 'SCHEDULE_NO',
      'SR_CODE_1', 'BOOK_NO_1', 'DOCT_NO_1', 'REG_YEAR_1', 'RYEAR_1', 'RDOCT_NO_1',
      'STATUS_1', 'SERVICE_TYPE_1', 'PROPERTY_NEW_COUNT_1', 'PROPERTY_TYPE_1', 'SCHEDULE_NO_1'
    ];
    const propertyCheckResult = Object.entries(Property)
    .filter(([key, value]) => value === '1' && !excludedKeys.includes(key) && key.endsWith('_1'))
    .map(([key]) => key.replace(/_1$/, ''))
    for (let field of propertyCheckResult) {
      if (Property[field] === undefined || Property[field] === null || Property[field] === '') {
          ShowAlert(false, `${field.replace(/_/g, ' ')} field is required`, "");
          return;
      }
    }
    const modifiedFields = UpdatedPropertiesFields[index];
    if (!modifiedFields || modifiedFields.size === 0) return;
    const changedData = {};
    modifiedFields.forEach((field: string) => {
      changedData[field] = Property[field];
    });
    changedData["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
    changedData["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
    changedData["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
    changedData["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
    changedData["SCHEDULE_NO"] = Property.SCHEDULE_NO;
    changedData["REFERENCE_ID"] = Property?.REFERENCE_ID;
    const result = await CallingAxios(UseUpdatePropertyDetails(changedData));
    const updatedProperties = [...Properties];
    if (result.status) {
      ShowAlert(true, "Property Details Updated Successfully", "");
      setUpdatedPropertiesFields((prev) => {
        const newFields = { ...prev };
        delete newFields[index];
        return newFields;
      });
    } else {
      ShowAlert(false, "Property Details Update Failed", "");
    }
    setProperties(updatedProperties);
  };

  const UpdateLinkDocDetails = async (DocDetails: any, index: number) => {
    let data = { ...DocDetails };
    data["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
    data["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
    data["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
    data["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
    let result = await CallingAxios(UseUpdateLinkDocumentDetails(data));
    let LinkDocDetailsTemp = [...LinkDocDetails];
    let TempDetails = { ...LinkDocDetailsTemp[index] };
    if (result.status) {
      TempDetails = { ...TempDetails, [index]: false };
      await CallGetDocLinkDocDetails(data);
      ShowAlert(true, "Link Document Details Updated Successfully", "");
    } else {
      TempDetails = { ...TempDetails, [index]: true };
      LinkDocDetailsTemp[index] = TempDetails;
      setLinkDocDetails([...LinkDocDetailsTemp]);
      ShowAlert(false, "Link Document Details Update Failed", "");
    }
  };

  const deleteLinkDocDetails = async (DocDetails: any, index: number) => {
    let data = { 
      ROWID : DocDetails.ROWID || "",
     };  
    let result = await CallingAxios(deleteTempLinkDocument(data));
    if(result.status && result.data > 0) {
      ShowAlert(true, "Link Document Details Deleted Successfully", "");
      data = { ...DocDetails };
      data["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
      data["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
      data["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
      data["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
      await CallingAxios(CallGetDocLinkDocDetails(data));
    }
    else {
      ShowAlert(false, result.data == 0 ? "Link Document Details Delete Failed" : result.message, "");
    }
  };

  const FreezeDoc = async () => {
    let data = {
      SR_CODE: SelectedUpdateDetails.SR_CODE,
      BOOK_NO: SelectedUpdateDetails.BOOK_NO,
      DOCT_NO: SelectedUpdateDetails.DOCT_NO,
      REG_YEAR: SelectedUpdateDetails.REG_YEAR,
      REFERENCE_ID: SelectedUpdateDetails.REFERENCE_ID,
      ROLE: LoginData.role,
      EMPL_ID: LoginData.EMPL_ID,
    };
    let generateDocument = await CallingAxios(generateEditIndexDoc(data));
    if (generateDocument.status) {
      let result = await CallingAxios(editIndexEsign(data));
      if (result.status) {
        localStorage.setItem("rrn", result?.data?.result.rrn);
        setEsignUrl(result?.data?.data?.esignPostUrl);
        setXMLValue(result?.data?.data?.eSignRequest);
        setFieldName(result?.data?.data?.fieldName);
      }
    } else {
      ShowAlert(false, "Failed to generate the PDF", "");
    }
  };

  const handleAdd = async () => {
    const result = await CallingAxios(
      getMajorDir({
        TRAN_MAJ_CODE: Duties[0].TRAN_MAJ_CODE,
        TRAN_MIN_CODE: "00",
      })
    );
    if (result.status) {
      if (
        AddDetails &&
        typeof AddDetails === "object" &&
        !Array.isArray(AddDetails) &&
        Object.keys(AddDetails).length > 0
      ) {
        await HandOvertoManual(
          "I",
          LoginData,
          router.pathname,
          JSON.stringify(AddDetails)
        );
      } else {
        const executent = AddingPartiesFields.filter((item) => {
          return item.CODE == result.data[0].PARTY1_CODE && item.PARTY_TYPE != 'R';
        });
        const claimant = AddingPartiesFields.filter((item) => {
          return item.CODE == result.data[0].PARTY2_CODE && item.PARTY_TYPE != 'R';
        });
        const data = {
          applicationId: SelectedUpdateDetails.REFERENCE_ID,
          documentId: `${SelectedUpdateDetails.SR_CODE}-${SelectedUpdateDetails.BOOK_NO}-${Duties[0].RDOCT_NO}-${Duties[0].RYEAR}`,
          registrationType: {
            TRAN_MAJ_CODE: result.data[0].TRAN_MAJ_CODE,
            TRAN_MIN_CODE: result.data[0].TRAN_MIN_CODE,
            TRAN_DESC: result.data[0].TRAN_DESC,
            PARTY1:
              result.data[0].PARTY1.charAt(0).toUpperCase() +
              result.data[0].PARTY1.slice(1).toLowerCase(),
            PARTY1_CODE: result.data[0].PARTY1_CODE,
            PARTY2:
              result.data[0].PARTY2.charAt(0).toUpperCase() +
              result.data[0].PARTY2.slice(1).toLowerCase(),
            PARTY2_CODE: result.data[0].PARTY2_CODE,
          },
          documentNature: {
            TRAN_MAJ_CODE: Duties[0].TRAN_MAJ_CODE,
            TRAN_MIN_CODE: Duties[0].TRAN_MIN_CODE,
            TRAN_DESC: Duties[0].TRAN_DESC,
          },
          status: "",
          executent: [],
          claimant: [],
          property: [],
          AddData: {
            [result.data[0].PARTY1.charAt(0).toUpperCase() +
            result.data[0].PARTY1.slice(1).toLowerCase()]:
              executent.length > 0 ? executent[0].NEW_COUNT : 0,
            [result.data[0].PARTY2.charAt(0).toUpperCase() +
            result.data[0].PARTY2.slice(1).toLowerCase()]: claimant.length > 0 ? claimant[0].NEW_COUNT : 0,
            property: AddingPropertiesFields.length > 0 ? (AddingPropertiesFields[0].PROPERTY_TYPE == 'R' ? 'rural' : 'urban') : '',
            numberOfProperty: Number(AddingPropertiesFields.length > 0 ? AddingPropertiesFields[0].PROPERTY_NEW_COUNT : 0),
            PartitionPartiesNumber: Number(PartitionPartiesNumber.length > 0 ? PartitionPartiesNumber[0].PARTIES_NUMBER : 0),
          },
          ENTRY_TYPE: "I",
        };
        await HandOvertoManual(
          "I",
          LoginData,
          router.pathname,
          JSON.stringify(data)
        );
      }
    } else {
      ShowAlert(false, result.message, "");
    }
  };

  const handleSyncMongotoOracle = async () => {
    try {
      if (AddDetails.length > 0 ) {
        const data = {
          SR_CODE: SelectedUpdateDetails.SR_CODE,
          DOCT_NO: SelectedUpdateDetails.DOCT_NO,
          BOOK_NO: SelectedUpdateDetails.BOOK_NO,
          REG_YEAR: SelectedUpdateDetails.REG_YEAR,
          REFERENCE_ID: SelectedUpdateDetails.REFERENCE_ID,
          addData: AddDetails[0],
        };
        const result = await CallingAxios(addEditIndexData(data));
        if (result?.status) {
          return true
        }
        else {
          ShowAlert(false, result.message, "");
        }
      } else {
        ShowAlert(false, "Add the details", "");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, "An error occurred", "");
    }
  };

  const handlePreviewDocument = async () => {
    try {
      let status = false;
      if (
        documentStatus.SERVICE_TYPE == "A" &&
        documentStatus.ADD_STATUS == null
      ) {
        if(AddDetails.length == 0 && (AddingPropertiesFields.length != 0 || AddingPartiesFields.length != 0)) {
          ShowAlert(false, "Please Add New Details", "");
          return;
        } else if (AddDetails.length > 0) {
        status = await handleSyncMongotoOracle();}
      }
      else {
        status = true;
      }
      let data = {
        SR_CODE: SelectedUpdateDetails.SR_CODE,
        BOOK_NO: SelectedUpdateDetails.BOOK_NO,
        DOCT_NO: SelectedUpdateDetails.DOCT_NO,
        REG_YEAR: SelectedUpdateDetails.REG_YEAR,
        REFERENCE_ID: SelectedUpdateDetails.REFERENCE_ID,
      };
      if ((AddingPropertiesFields.length != 0 || AddingPartiesFields.length != 0) && !status) {
        ShowAlert(false, "Failed to sync data", "");
        return;
      }
      let result = await CallingAxios(generateEditIndexDoc(data));
      if (result.status) {
        openPdfInNewTab(result.data);
        localStorage.setItem("enableFreezeDoct", "true");
        setEnableFreezeBtn(true);
        handleDocumentStatusDetails(data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, "An error occurred", "");
    }
  };

  const handleAddNewLinkDoc = (index) => {
    const defaultValues = LinkDocDetails[0] || {};
    const newLinkDocDetails = {
      ...defaultValues,
      L_SRCD: "",
      L_BNO: "",
      L_DOCTNO: "",
      CODE: "LNK",
      C_SCHNO: "",
      L_SCHNO: "",
      L_REGYEAR: "",
      new: true,
      rowIndex: index,
      ROWID: ""
    };
    setLinkDocDetails([...LinkDocDetails, newLinkDocDetails]);
  };
  const [isCheckVerified, setIsCheckVerified] = useState(false);
   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsCheckVerified(event.target.checked);
  };

  return (
    <>
    <div className="update-doc-container">
      <div className="update-doc-content">
        <h2 className="update-doc-title">
          📝 Update Document
        </h2>
        <div className="update-doc-header">
            <button
              className="EditIndexbtn back-btn"
              onClick={() => {
                router.push("/SROScreens/RequestToDREdit");
              }}
            >
              <span className="custom-icon">&#8592;</span><span>Back</span>
            </button>

            <div className="action-buttons">
              {documentStatus?.SERVICE_TYPE === "A" &&
                documentStatus?.ADD_STATUS == null && (
                  <button className="EditIndexbtn add-btn" onClick={handleAdd}>
                    <span className="custom-icon">&#43;</span> <span>Add</span>
                  </button>
                )}
              <button
                className="EditIndexbtn generate-btn"
                onClick={() => setOpenConfirmDialog(true)}
              >
                📄 <span>Generate Doc</span>
              </button>
            </div>
          </div>
        <ScrollToTopButton />
        <Container>
          <div className="pageTableContainer mt-4">
            <Row className="mb-4">
              <Col lg={3} md={3} xs={12} className="mb-2">
                <TableInputText
                    type="number"
                    name="RDOCT_NO"
                    label="Reg. Doc. No."
                    disabled
                    value={SelectedUpdateDetails.RDOCT_NO}
                    onChange={() => { } } errorMessage={""}                />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-2">
                <TableInputText
                    type="number"
                    name="BOOK_NO"
                    label="Book No."
                    disabled
                    value={SelectedUpdateDetails.BOOK_NO}
                    onChange={() => { } } errorMessage={""}                />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-2">
                <TableInputText
                    type="number"
                    name="REG_YEAR"
                    label="REG Year"
                    disabled
                    value={SelectedUpdateDetails.REG_YEAR}
                    onChange={() => { } } errorMessage={""}                />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-2">
                <TableInputText
                    type="number"
                    name="SR_CODE"
                    label="SRO Code"
                    disabled
                    value={SelectedUpdateDetails.SR_CODE}
                    onChange={() => { } } errorMessage={""}                />
              </Col>
            </Row>
          </div>
  
          <div>
  {enableFreezebtn && (
    <div style={{ display: "flex", alignItems: "center", margin: "10px 0" }} className="alert alert-info mt-4">
      <input
        type="checkbox"
        checked={isCheckVerified}
        onChange={handleCheckboxChange}
        style={{ marginRight: "10px" }}
      />
      <label>
        <strong>
        I have verified the contents of the document and confirmed the edited data is correct.
        </strong></label>
    </div>
  )}

  <div
    className="pageNextBtn"
    style={{
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "flex-end",
    }}
  >
    {enableFreezebtn && (
      <div
        style={{
          backgroundColor: isCheckVerified ? "#274c77" : "gray",
          width: "200px",
          padding: "10px",
          alignSelf: "flex-end",
          borderRadius: "10px",
          color: "white",
          margin: "20px",
          cursor: isCheckVerified ? "pointer" : "not-allowed",
          opacity: isCheckVerified ? 1 : 0.6,
          textAlign: "center",
        }}
        onClick={isCheckVerified ? FreezeDoc : undefined}
      >
        Freeze The Document
      </div>
    )}
  </div>
</div>

<div className="mb-5">
  
          <EditIndexDuties Duties={Duties} DutiesOnchange={DutiesOnchange} />
          <EditIndexParties
            Parties={Parties}
            UpdatedPartiesFields={UpdatedPartiesFields}
            UpdateParty={UpdateParty}
            PartiesOnchange={PartiesOnchange}
          />
          <EditIndexRepresentatives
            Representatives={Representatives}
            UpdatedRepresentativesFields={UpdatedRepresentativesFields}
            UpdateRepresentative={UpdateRepresentative}
            RepresentativesOnchange={RepresentativesOnchange}
          />
          <EditIndexProperties
            Properties={Properties}
            UpdatedPropertiesFields={UpdatedPropertiesFields}
            UpdateProperty={UpdateProperty}
            PropertiesOnchange={PropertiesOnchange}
            srCode={SelectedUpdateDetails?.SR_CODE}
            setProperties={setProperties}
            setUpdatedPropertiesFields={setUpdatedPropertiesFields}
          />
          <EditIndexLinkDocs
            LinkDocDetails={LinkDocDetails}
            UpdateLinkDocDetails={UpdateLinkDocDetails}
            handleAddNewLinkDoc={handleAddNewLinkDoc}
            setLinkDocDetails={setLinkDocDetails}
            LinkDocDetailsOnchange={LinkDocDetailsOnchange}
            deleteLinkDocDetails={deleteLinkDocDetails}
          />
          </div>
        
        </Container>
      </div>
    </div>
  
    {openConfirmDialog && (
  <div className="custom-dialog-overlay">
    <div className="custom-dialog-box">
      <p className="custom-dialog-message">
        Once the document is generated, the details cannot be modified. Are you sure you want to submit the details?
      </p>
      <div className="custom-dialog-actions">
        <button className="EditIndexbtn confirm" onClick={handleYes}>Yes</button>
        <button className="EditIndexbtn cancel" onClick={handleNo}>No</button>
      </div>
    </div>
  </div>
)}
  </>
  
  );
};

export default UpdateDocument;
