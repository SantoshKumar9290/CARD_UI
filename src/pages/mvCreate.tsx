import { Container, Col, Row, Form, Button, Modal, Tab, Nav, NavLink } from "react-bootstrap"
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import TableInputText from "../components/TableInputText";
import TableSelectDate from "../components/TableSelectDate";
import TableInputRadio from "../components/TableInputRadio";
import React from "react";
import TableDropDown from "../components/TableDropDown";
import { useTable, usePagination } from "react-table";
import { useAppSelector } from "../redux/hooks";
import { CallingAxios, CheckStorageData, ClearInputPopup, ShowAlert, ShowInputPopup, Sort, DateFormator,MvColorIndicatehead } from "../GenericFunctions";
import { UseGetDRAcceptedVillagesList,UseGetSurveyNoAccordtoJuriAdded, UseGetMVForm3Data, UseUpdateForm3Data, UseDeleteForm3Data, UseGetMVALLClassifications, UseGetMVALLLocalBodyList, sendMVForm3Data, UseGetMVForm4Data, UseGetMVALLHabitationsList, UseGetMVForm1Data, UseUpdateMVForm1Data, UseDeleteMVForm1Data, sendMVForm1Data, UseUpdateMVForm4Data, UseDeleteMVForm4Data, sendMVForm4Data, UseGetMVForm2Data, UseUpdateMVForm2Data, UseDeleteMVForm2Data, sendMVForm2Data, UseGetMVJurisdictionList, sendMVJurisdictiopnData, UseDeleteMVJurisdictionData, getLPMCheck, UseGetMVForm1WardData, UseGetMVForm2WardData, getUrbanJurisdiction, insertUrbanJurisdiction } from "../axios";
import styles2 from '../styles/pages/ekyc.module.scss';

const MarketValueUrban = () => {
  const [mandal, setMandal] = useState('123');
  const [habitationsList, setHabitationList] = useState([]);
  const [unit, setUnit] = useState('Acres');
  const [activeTab, setActiveTab] = useState('jurisdiction');
  const [activeTabRural, setActiveTabRural] = useState('jurisdiction');
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [tabs2, settabs2] = useState("revised")
  const [tabs4, settabs4] = useState("revised")
  const [tabs, settabs] = useState("revised")
  const [tabs1, settabs1] = useState("urban")
  const [tabs5, settabs5] = useState("revisedUrban")
  const [lpmData, setLPMdata] = useState(false);
  const [selectedOption, setSelectedOption] = useState("WARD");
  const tableDropDownOptions = [
    { Header: "Ward Only Applicable", accessor: "WARD", },
    { Header: "Block Only Applicable", accessor: "BLOCK", },
    { Header: "Both Applicable", accessor: "BOTH", },
    { Header: "No Block", accessor: "NO_BLOCK", },
  ];
  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
  const [jurisdictionList, setJurisdictionList] = useState([]);
  const tableColumns = React.useMemo(() => [{
    Header: "1",
    columns: [
      { Header: "Village Name", accessor: "VILLNAME", },
      { Header: "From Survey No", accessor: "FROM_SURVEY_NO", },
      { Header: "To Survey No", accessor: "TO_SURVEY_NO", },
    ],
  },], []);
  const Loading = useAppSelector((state) => state.common.Loading);
  const [LoginData, setLoginData] = useState<any>({})
  const [NotifyDetails, setNotifyDetails] = useState({ location: "", SR_CODE: "", SR_NAME: "", VILLAGE_CODE: "", VILLAGE_NAME: "", EMPL_NAME: "" });
  const [VillageList, setVillageList] = useState([]);
  const [selectedVillage, setSelectedVllage] = useState("");
  const [selectedVillageName, setSelectedVllageName] = useState("");
  const [classificationList, setClassificationList] = useState([]);
  const [localBodyList, setLocalBodyList] = useState([]);
  const [selectedHabitation, setSelectedHabitation] = useState("");
  const [selectedWardType, setSelectedWardType] = useState("");
  const [classificationListForm3, setClassificationListForm3] = useState([]);
  const [classificationListForm4, setClassificationListForm4] = useState([]);

  const [juriAddedSurveyNo, setJuriAddedSurveyNo] = useState([]);


  const [fromSurveyNo, setFromSurveyNo] = useState("");
  const [toSurveyNo, setToSurveyNo] = useState("");
  const [fromSurveyNoError, setFromSurveyNoError] = useState(false);
  const [toSurveyNoError, setToSurveyNoError] = useState(false);


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      let login = Memory[0];
      setLoginData(login);
      if (login.role == "SRO") {
        CallVillageList(login.SR_CODE);
        CallClassificationList();
        CallLocalBodyList();
        CallHabitationList(login.SR_CODE);
        setNotifyDetails({ ...NotifyDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME, location: "", EMPL_NAME: login.EMPL_NAME })
      }
    }
  }, [])


  const CallVillageList = async (SR_CD) => {
    let data = {
      sroCode: SR_CD,
      type: "R"
    }
    let result = await CallingAxios(UseGetDRAcceptedVillagesList(data));
    if (result.status) {
      setVillageList(Sort(result.data, ""));
    }
  };

  // const CallClassificationList = async () => {
  //   let result = await CallingAxios(UseGetMVALLClassifications());
  //   if (result.status) {
  //     setClassificationList(Sort(result.data, ""));
  //     setClassificationListForm3(Sort(result.data, ""));
  //     setClassificationListForm4(Sort(result.data, ""));
  //   }
  // };
  const CallClassificationList = async () => {
    try {
      let result = await CallingAxios(UseGetMVALLClassifications());
      if (result.status) {
        setClassificationList(Sort(result.data, ""));
        setClassificationListForm3(Sort(result.data, ""));
        setClassificationListForm4(Sort(result.data, ""));
      }
    } catch (error) {
      console.error("Error in CallClassificationList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallLocalBodyList = async () => {
    try {
      let result = await CallingAxios(UseGetMVALLLocalBodyList());
      if (result.status) {
        setLocalBodyList(Sort(result.data, ""));
      }
    } catch (error) {
      console.error("Error in CallLocalBodyList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const CallHabitationList = async (SR_CD) => {
    try {
      let result = await CallingAxios(UseGetMVALLHabitationsList(SR_CD));
      if (result.status) {
        setHabitationList(Sort(result.data, ""));
      }
    } catch (error) {
      console.error("Error in CallHabitationList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const [selectedClassification, setSelectedClassification] = useState("")

  const OnChange = (e: any) => {
    let addName = e.target.name;
    let addValue = e.target.value;
    let TempDetails = { ...NotifyDetails };
    if (addName == "VILLAGE_NAME") {
      let villName = VillageList.filter(item => item.VILLAGE_CODE === addValue);
      setSelectedVllageName(villName[0].VILLAGE_NAME);
      setSelectedVllage(addValue);
      setForm3ListRevised([]);
      setForm4ListRevised([]);
      setSelectedClassification("")
        // CallMVForm3GetList(NotifyDetails.SR_CODE, addValue);
        // CallMVForm4GetList(NotifyDetails.SR_CODE, addValue);
      CallJurisdictionList(NotifyDetails.SR_CODE, addValue);
      CallgetSurveyNoAccordtoJuriAdded(NotifyDetails.SR_CODE, addValue);
      CallgetLPMData(addValue);
      setForm3NewList([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_NAME: villName[0].VILLAGE_NAME, REV_VILL_CODE: addValue, GRADE_OF_LOCAL_BODY: "", LOCAL_BODY_NAME: "", CLASSIFICATION: "", UNITS: "A", LOCAL_BODY_CODE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: addValue + "01", UNIT_RATE: "" }]);
      setForm4NewList([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_CODE: addValue, CLASSIFICATION: "", UNITS: "A", UNIT_RATE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, SURVEY_NO: "", SUB_SURVEY_NO: "" }]);
    }
    if(addName == "SELECT_CLASSIFICATION" && selectedVillage) {
      setForm3ListRevised([]);
      setForm4ListRevised([]);
      setSelectedClassification(addValue);
      CallMVForm3GetList(NotifyDetails.SR_CODE, selectedVillage, addValue);
      CallMVForm4GetList(NotifyDetails.SR_CODE, selectedVillage, addValue);
    }
    if (addName == "HABNAME") {
      setSelectedHabitation(addValue);
      setSelectedForm1Ward("");
      setForm1ListRevised([]);
      setForm2ListRevised([]);
      CallUrbanJurisdictionList(NotifyDetails.SR_CODE, addValue)
      CallMVForm1GetWardList(NotifyDetails.SR_CODE, addValue);
      // CallMVForm1GetList(NotifyDetails.SR_CODE, addValue);
      // CallMVForm2GetList(NotifyDetails.SR_CODE, addValue);
      // CallMVForm2GetWardList(NotifyDetails.SR_CODE, addValue);
    }
    if (addName == 'WARDNO' && selectedHabitation) {
      setForm1ListRevised([]);
      setForm2ListRevised([]);
      setSelectedForm1Ward(addValue);
      CallMVForm1GetList(NotifyDetails.SR_CODE, selectedHabitation, addValue);
      CallMVForm2GetList(NotifyDetails.SR_CODE, selectedHabitation, addValue);
    }
    if (addName == "location") {
      TempDetails = { ...TempDetails, location: addValue }

      if (NotifyDetails.SR_CODE) {
        CallVillageList(NotifyDetails.SR_CODE);
      }
    }
    if (addName == "fromSurveyNo") {
      setFromSurveyNo(addValue);
      setFromSurveyNoError(false);
    } else if (addName == "toSurveyNo") {
      setToSurveyNo(addValue);
      setToSurveyNoError(false);
    }
    setNotifyDetails({ ...TempDetails, [addName]: addValue })
  }

  useEffect(() => {
    setForm1NewList([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", LOCALITY_STREET: "", UNIT_RATE_RES: "", UNIT_RATE_COM: "", LSR_NO: "", FR_DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "", CLASSIFICATION: "",BI_WARD: "", BI_BLOCK: "" }]);
    setForm2NewList([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", UNIT_RATE: "", COMM_RATE: "", BI_NUMBER: "", DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "",BI_WARD: "", BI_BLOCK: ""}]);

  }, [selectedHabitation]);

  function JurisdictionTable({ columns, data }) {
    const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

    return (
      <div className="tableWithPagination">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead className="hiddenHead">
            {headerGroups.map((headerGroup, index) => (
              <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column, index) => (
                  <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                ))}
              </tr>
            ))}
          </thead>
          <thead>
            <tr>
              <th className="extraFont text-center">Village Name</th>
              <th className="extraFont text-center">From Survey No</th>
              <th className="extraFont text-center">To Survey No</th>
              <th className="extraFont text-center">Actions</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr key={i} {...row.getRowProps()}>
                  <td key={i} className="text-center p-3">{selectedVillageName}</td>
                  <td key={i} className="text-center p-3">{row.original[0]}</td>
                  <td key={i} className="text-center p-3">{row.original[1]}</td>
                  <td> <div className="d-flex flex-column align-items-center" onClick={() => CallJurisdictionDelete(row.original)} style={{ cursor: "pointer" }}>
                    <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                    <span className='icontext' >
                      <small className="text-sm icontext">Delete</small>
                    </span>
                  </div></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(jurisdictionList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>
                    {pageSize}
                  </option>
                ))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
            </li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-prev.jpg" /></a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-next.jpg" /></a>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  function Form1RevisedTable({ columns, data }) {
    const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

    return (
      <div className="tableWithPagination">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr >
              <th rowSpan={2} className="text-center p-3">Ward No</th>
              <th rowSpan={2} className="text-center p-3">Block No</th>
              <th rowSpan={2} className="text-center p-3">Bi Ward No</th>
              <th rowSpan={2} className="text-center p-3">Bi Block No</th>
              <th rowSpan={2} className="text-center p-3">Door No</th>
              <th rowSpan={2} className="text-center p-1">LSR Number</th>
              <th rowSpan={2} className="text-center p-4">House Number</th>
              <th rowSpan={2} className="text-center p-3">Unit Rate</th>
              <th colSpan={3} className=" text-center p-3">Composite Gazette</th>
              <th rowSpan={2} className="text-center p-5">Remarks</th>
            </tr>
            <tr>
              <th className="text-center smallFont">Ground Floor</th>
              <th className="text-center smallFont p-3"> First Floor</th>
              <th className="text-center smallFont p-3">Other Floor</th>
            </tr>
          </thead>

          <tbody {...getTableBodyProps()}>
            {page.map((row, index) => {
              prepareRow(row);
              const urbanValue = row.original;
              return (
                <tr key={index} {...row.getRowProps()}>
                  <td><TableInputText splChar={false} type="text" name="WARD_NO" value={urbanValue.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="BLOCK_NO" value={urbanValue.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="BI_WARD_NO" value={urbanValue.BI_WARD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="BI_BLOCK_NO" value={urbanValue.BI_BLOCK} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="FR_DOOR_NO" value={urbanValue.FR_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="LSR_NO" value={urbanValue.LSR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                  <td><TableInputText splChar={false} type="text" name="TO_DOOR_NO" value={urbanValue.TO_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>

                  <td><TableInputText splChar={false} type="number" name="UNIT_RATE_RES" value={urbanValue.UNIT_RATE_RES} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, urbanValue.ROWID)} /></td>

                  <td><TableInputText splChar={false} type="number" name="UNIT_RATE_COM" value={urbanValue.UNIT_RATE_COM} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, urbanValue.ROWID)} /></td>
                  <td><TableInputText splChar={false} type="number" name="COMP_FLOOR1" value={urbanValue.COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, urbanValue.ROWID)} /></td>
                  <td><TableInputText splChar={false} type="number" name="COMP_FLOOR_OTH" value={urbanValue.COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, urbanValue.ROWID)} /></td>

                  <td>
                    <Row className="justify-content-center mx-1">
                      <Col lg={6}>
                        <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteForm1Request(urbanValue.ROWID)}>
                          <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                          <span className='icontext'>
                            <small className="text-sm icontext">Delete</small>
                          </span>
                        </div>
                      </Col>
                    </Row>
                  </td>

                </tr>
              )
            }
            )}
          </tbody>
        </table>
        {(form1ListRevised.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>
                    {pageSize}
                  </option>
                ))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
            </li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-prev.jpg" /></a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/images/pagination-next.jpg" /></a>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const CallJurisdictionList = async (SR_CODE, VILLAGE_CODE) => {
    try {
      let data = { SRO_CODE: SR_CODE, VILL_CODE: VILLAGE_CODE };
      let result = await CallingAxios(UseGetMVJurisdictionList(data));
      if (result.status) {
        const list = result.data.v_surv_list.split(",");
        const finalList = list.map((item) => item.split("-"));
        setJurisdictionList(finalList);
      }
    } catch (error) {
      console.error("Error in CallJurisdictionList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  /* Form 3 Functionality */
  const [form3NewList, setForm3NewList] = useState([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_NAME: selectedVillageName, REV_VILL_CODE: selectedVillage, GRADE_OF_LOCAL_BODY: "", LOCAL_BODY_NAME: "", CLASSIFICATION: "", UNITS: "A", LOCAL_BODY_CODE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedVillage + "01", UNIT_RATE: "" }]);
  const [form3ListRevised, setForm3ListRevised] = useState([]);

  const addNewForm3Row = () => {
    let data = [...form3NewList]
    data.push({ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_NAME: selectedVillageName, REV_VILL_CODE: selectedVillage, GRADE_OF_LOCAL_BODY: "", LOCAL_BODY_NAME: "", CLASSIFICATION: "", UNITS: "A", LOCAL_BODY_CODE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedVillage + "01", UNIT_RATE: "" })
    setForm3NewList(data);
  }
  const OnChangeForm3New = (event: any, index: number) => {
    let RuralList3Temp = [...form3NewList]
    let TempDetails = { ...RuralList3Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    if (addName == "CLASSIFICATION") {
      let selectedCCCode = classificationList.find(x => x.CLASS_CODE == addValue);
      TempDetails = { ...TempDetails, CLASSIFICATION: selectedCCCode.CLASS_CODE }
    } else if (addName == "LOCAL_BODY_NAME") {
      let selectedLBCODE = localBodyList.find(x => x.LOCAL_BODY_DESC == addValue);
      TempDetails = { ...TempDetails, LOCAL_BODY_NAME: selectedLBCODE.LOCAL_BODY_DESC, LOCAL_BODY_CODE: selectedLBCODE.LOCAL_BODY_CODE, GRADE_OF_LOCAL_BODY: selectedLBCODE.LOCAL_BODY_CODE, }
    }
    TempDetails = { ...TempDetails, [addName]: addValue }
    RuralList3Temp[index] = TempDetails;
    setForm3NewList([...RuralList3Temp]);
  }

  const OnChangeForm3Revised = (event: any, index: number) => {
    let RuralList3Temp = [...form3ListRevised]
    let TempDetails = { ...RuralList3Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    TempDetails = { ...TempDetails, [addName]: addValue }
    RuralList3Temp[index] = TempDetails;
    setForm3ListRevised([...RuralList3Temp]);
  }

  const CallDeleteForm3New = (index) => {
    if (index >= 1) {
      let newListForm3 = form3NewList.filter((item, i) => index !== i);
      setForm3NewList(newListForm3);
    }
  }

  /* API CALLS */


  const CallMVForm3GetList = async (SR_CODE, VILLAGE_CODE, CLASSIFICATION) => {
    try {
      let data = {
        SRO_CODE: SR_CODE,
        REV_VILL_CODE: VILLAGE_CODE,
        CLASSIFICATION : CLASSIFICATION == 'All' ? '' : CLASSIFICATION
      };
      let result = await CallingAxios(UseGetMVForm3Data(data));
      if (result.status) {
        try {
          await CallingAxios(setForm3ListRevised(Sort(result.data, "")));
        } catch (error) {
          console.error("Error while setting Form 3 list:", error);
        }
      } else {
        console.error("Invalid result status:", result.status);
      }
    } catch (error) {
      console.error("Error in CallMVForm3GetList:", error);
    }
  };




  const CallgetSurveyNoAccordtoJuriAdded = async (SR_CODE, VILLAGE_CODE) => {
    try {
      let data = {
        SRO_CODE: SR_CODE,
        VILL_CODE: VILLAGE_CODE
      };
      let result = await CallingAxios(UseGetSurveyNoAccordtoJuriAdded(data));
      if (result.status) {
        setJuriAddedSurveyNo(result.data);
      }
    } catch (error) {
      console.error("Error in CallMVForm3GetList:", error);
    }
  };

  const CallgetLPMData = async (VILLAGE_CODE) => {
    try {
      let data = {
        VILL_CODE: VILLAGE_CODE
      };
      let result = await CallingAxios(getLPMCheck(data));
      if (result.status) {
        if(result.data.length > 0 ){
            setLPMdata(true);
        }
        else {
          setLPMdata(false);
        }
      }
    } catch (error) {
      console.error("Error in CallMVForm3GetList:", error);
    }
  };


  const CallUpdateFormRequest = async () => {
    try {
      const form3dataObj = form3ListRevised.map((item) => { return { rowid: item.ROWID, rev_rate: item.REV_RATE } });
      let data = {
        form3Data: form3dataObj
      };
      let result = await CallingAxios(UseUpdateForm3Data(data));
      if (result.status) {
        ShowAlert(true, "Updated Successfully", "");
        try {
          await CallingAxios(CallMVForm3GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification));
        } catch (error) {
          console.error("Error calling MVForm3GetList:", error);
        }
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallUpdateFormRequest:", error);
      ShowAlert(false, error.message, "");
    }
  };


  const CallDeleteFormRequest = async (rowId) => {
    try {
      let data = {
        rowid: rowId,
        DELETE_BY : LoginData.EMPL_NAME
      };
      let result = await CallingAxios(UseDeleteForm3Data(data));
      if (result.status) {
        ShowAlert(true, "Deleted Successful", "");
        try {
          await CallMVForm3GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification);
        } catch (error) {
          console.error("Error calling MVForm3GetList:", error);
        }
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallDeleteFormRequest:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const CallSendMVForm3Data = async () => {
    try {
      let finalData = form3NewList.map((item) => {
        delete item.REV_VILL_NAME;
        return item;
      });
      let data = {
        form3Data: finalData
      };
      let result = await CallingAxios(sendMVForm3Data(data));
      if (result.status) {
        ShowAlert(true, "Form-3 Data Added Successfully", "");
        setForm3NewList([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_NAME: selectedVillageName, REV_VILL_CODE: selectedVillage, GRADE_OF_LOCAL_BODY: "", LOCAL_BODY_NAME: "", CLASSIFICATION: "", UNITS: "A", LOCAL_BODY_CODE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedVillage + "01", UNIT_RATE: "" }]);
        CallMVForm3GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification);
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallSendMVForm3Data:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  /* Form 4 Functionality */

  const [form4NewList, setForm4NewList] = useState([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_CODE: selectedVillage, CLASSIFICATION: "", UNITS: "A", UNIT_RATE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, SURVEY_NO: "", SUB_SURVEY_NO: "" }]);
  const [form4ListRevised, setForm4ListRevised] = useState([]);


  const addNewForm4Row = () => {
    let data = [...form4NewList]
    data.push({ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_CODE: selectedVillage, CLASSIFICATION: "", UNITS: "A", UNIT_RATE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, SURVEY_NO: "", SUB_SURVEY_NO: "" })
    setForm4NewList(data);
  }
  const OnChangeForm4New = (event: any, index: number) => {
    let RuralList3Temp = [...form4NewList]
    let TempDetails = { ...RuralList3Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    if (addName == "CLASSIFICATION") {
      let selectedCCCode = classificationListForm4.find(x => x.CLASS_CODE == addValue);
      TempDetails = { ...TempDetails, CLASSIFICATION: selectedCCCode.CLASS_CODE }
    }
    if(lpmData) {
      TempDetails = { ...TempDetails, SUB_SURVEY_NO: '/' }  
    }
    TempDetails = { ...TempDetails, [addName]: addValue }
    RuralList3Temp[index] = TempDetails;
    setForm4NewList([...RuralList3Temp]);
  }

  const OnChangeForm4Revised = (event: any, index: number) => {
    let RuralList3Temp = [...form4ListRevised]
    let TempDetails = { ...RuralList3Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    TempDetails = { ...TempDetails, [addName]: addValue }
    RuralList3Temp[index] = TempDetails;
    setForm4ListRevised([...RuralList3Temp]);
  }

  /* API Calls */

  const CallMVForm4GetList = async (SR_CODE, VILLAGE_CODE, CLASSIFICATION) => {
    try {
      let data = {
        SRO_CODE: SR_CODE,
        REV_VILL_CODE: VILLAGE_CODE,
        CLASSIFICATION : CLASSIFICATION == 'All' ? '' : CLASSIFICATION
      };
      let result = await CallingAxios(UseGetMVForm4Data(data));
      if (result.status) {
        setForm4ListRevised(Sort(result.data, ""));
      }
    } catch (error) {
      console.error("Error in CallMVForm4GetList:", error);
      ShowAlert(false, error.message, "");

    }
  };
  

  const CallUpdateMVForm4Request = async () => {
    try {
      const form4dataObj = form4ListRevised.map((item) => { return { rowid: item.ROWID, rev_rate: item.REV_RATE } });
      let data = { form4Data: form4dataObj };
      let result = await CallingAxios(UseUpdateMVForm4Data(data));
      if (result.data) {
        ShowAlert(true, "Updated Successfully", "");
        CallingAxios(CallMVForm4GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification));
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallUpdateMVForm4Request:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const CallDeleteMVForm4Request = async (rowId) => {
    try {
      let data = { rowid: rowId, DELETE_BY : LoginData.EMPL_NAME };
      let result = await CallingAxios(UseDeleteMVForm4Data(data));
      if (result.status) {
        ShowAlert(true, "Deleted Successfully", "");
        CallMVForm4GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallDeleteMVForm4Request:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallDeleteFormRequestNew = (index) => {
    if (index >= 1) {
      let newListForm4 = form4NewList.filter((item, i) => index !== i);
      setForm4NewList(newListForm4);
    }
  }
  // const CallSendMVForm4Data = async () => {
  //   let data = {
  //     form4Data: form4NewList
  //   }
  //   let result = await CallingAxios(sendMVForm4Data(data));
  //   if (result.status) {
  //     ShowAlert(true, "Form-4 Data Added Successfully", "");
  //     setForm4NewList([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_CODE: selectedVillage, CLASSIFICATION: "", UNITS: "A", UNIT_RATE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, SURVEY_NO: "", SUB_SURVEY_NO: "" }]);
  //     CallMVForm4GetList(NotifyDetails.SR_CODE, selectedVillage);
  //   }
  //   else {
  //     ShowAlert(false, result.message, "");
  //   }
  // }
  const CallSendMVForm4Data = async () => {
    try {
      const ClassificationCheck = form4NewList.some(item => 
        !item.CLASSIFICATION || item.CLASSIFICATION.trim() === "" || 
        !item.SURVEY_NO || item.SURVEY_NO.trim() === ""
      );      if (ClassificationCheck) {
        ShowAlert(false, "Please Fill Required Fields", "");
        return; 
      }  
      let data = { form4Data: form4NewList };
      let result = await CallingAxios(sendMVForm4Data(data));
      if (result.status) {
        ShowAlert(true, "Form-4 Data Added Successfully", "");
        setForm4NewList([{ SRO_CODE: NotifyDetails.SR_CODE, REV_VILL_CODE: selectedVillage, CLASSIFICATION: "", UNITS: "A", UNIT_RATE: "", USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, SURVEY_NO: "", SUB_SURVEY_NO: "" }]);
        CallMVForm4GetList(NotifyDetails.SR_CODE, selectedVillage, selectedClassification);
        CallgetSurveyNoAccordtoJuriAdded(NotifyDetails.SR_CODE, selectedVillage);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallSendMVForm4Data:", error);
      ShowAlert(false, error.message, "");
    }
  };
  


  /* FORM-1 Functionality */
  const [form1NewList, setForm1NewList] = useState([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", LOCALITY_STREET: "", UNIT_RATE_RES: "", UNIT_RATE_COM: "", LSR_NO: "", FR_DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "", CLASSIFICATION: "",BI_WARD: "", BI_BLOCK: "" }]);
  const [form1ListRevised, setForm1ListRevised] = useState([]);
  const [form1WardList, setForm1WardList] = useState([]);
  const [selectedform1Ward, setSelectedForm1Ward] = useState("");

  const addNewForm1Row = () => {
    let data = [...form1NewList]
    data.push({ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", LOCALITY_STREET: "", UNIT_RATE_RES: "", UNIT_RATE_COM: "", LSR_NO: "", FR_DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "", CLASSIFICATION: "",BI_WARD: "", BI_BLOCK: "" })
    setForm1NewList(data);
  }
  const OnChangeForm1New = (event: any, index: number) => {
    let urbanList1Temp = [...form1NewList]
    let TempDetails = { ...urbanList1Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    if (addName === "Header") {
      setSelectedWardType(addValue);
      if (addValue === "WARD") {
        TempDetails = { ...TempDetails, WARD_NO: "", BLOCK_NO: "0", WARD_TYPE: addValue }
      } else if (addValue === "BLOCK") {
        TempDetails = { ...TempDetails, BLOCK_NO: "", WARD_NO: "0", WARD_TYPE: addValue }
      } else if (addValue === "BOTH") {
        TempDetails = { ...TempDetails, BLOCK_NO: "", WARD_NO: "", WARD_TYPE: addValue }
      } else {
        TempDetails = { ...TempDetails, BLOCK_NO: "0", WARD_NO: "0", WARD_TYPE: addValue }
      }
    }
    TempDetails = { ...TempDetails, [addName]: addValue }
    urbanList1Temp[index] = TempDetails;
    setForm1NewList([...urbanList1Temp]);
  }

  const OnChangeForm1Revised = (event: any, index: number) => {
    let urbanList1Temp = [...form1ListRevised]
    let TempDetails = { ...urbanList1Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    TempDetails = { ...TempDetails, [addName]: addValue }
    urbanList1Temp[index] = TempDetails;
    setForm1ListRevised([...urbanList1Temp]);
  }


  const CallDeleteForm1New = (index) => {
    if (index >= 1) {
      let newListForm1 = form1NewList.filter((item, i) => index !== i);
      setForm1NewList(newListForm1);
    }
  }


  /* API CALLS */

  const CallMVForm1GetWardList = async (SR_CODE, HAB_CODE) => {
    try {
      let data = { SRO_CODE: SR_CODE, HAB_CODE: HAB_CODE };
      let result = await CallingAxios(UseGetMVForm1WardData(data));
      if (result.status) {
        setForm1WardList(result.data);
      }
    } catch (error) {
      console.error("Error in CallMVForm1GetWardList:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const CallMVForm1GetList = async (SR_CODE, HAB_CODE, WARD_NO) => {
    try {
      let data = { SRO_CODE: SR_CODE, HAB_CODE: HAB_CODE, WARD_NO : WARD_NO };
      let result = await CallingAxios(UseGetMVForm1Data(data));
      if (result.status) {
        setForm1ListRevised(Sort(result.data, ""));
      }
    } catch (error) {
      console.error("Error in CallMVForm1GetList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const CallDeleteForm1Request = async (rowId) => {
    try {
      let data = { rowid: rowId, DELETE_BY : LoginData.EMPL_NAME };
      let result = await CallingAxios(UseDeleteMVForm1Data(data));
      if (result.status) {
        ShowAlert(true, "Deleted Successfully", "");
        CallMVForm1GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallDeleteForm1Request:", error);
      ShowAlert(false, error.message, "");
    }
  };
  
  const CallUpdateForm1Request = async () => {
    try {
      const form1dataObj = form1ListRevised.map((item) => { return { rowid: item.ROWID, rev_unit_rate_res: item.REV_UNIT_RATE_RES, rev_unit_rate_com: item.REV_UNIT_RATE_COM, rev_comp_floor1: item.REV_COMP_FLOOR1, rev_comp_floor_oth: item.REV_COMP_FLOOR_OTH } });
      let data = { form1Data: form1dataObj };
      let result = await CallingAxios(UseUpdateMVForm1Data(data));
      if (result.status) {
        ShowAlert(true, "Updated Successfully", "");
        CallMVForm1GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallUpdateForm1Request:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const [urbanJurisdictionList, setUrbanJurisdictionList] = useState([]);
  const [showUjuri, setShowUJuri] = useState(false);
  const [urbanjuris, setUrbanjuris] = useState({
    WARD_NO : '',
    BLOCK_NO : '',
    LOCAL_BODY_NAME : '',
    LOCAL_BODY_CODE : '',
    BI_WARD_NO : '',
    BI_BLOCK_NO : ''
  })

  const handleChangeUrbanJuris = (event) => {
    const {name, value} = event.target;
    const isNumericField = ["WARD_NO", "BLOCK_NO"].includes(name);
    const isAlphanumericField = ["BI_WARD_NO", "BI_BLOCK_NO"].includes(name);
    const validatedValue = isNumericField ? /^\d*$/.test(value) ? value : urbanjuris[name] : isAlphanumericField ? /^[a-zA-Z0-9]*$/.test(value) ? value : urbanjuris[name] : urbanjuris[name]; 
    if(name == "LOCAL_BODY_NAME") {
      let selectedLBCODE = localBodyList.find(x => x.LOCAL_BODY_DESC == value);
      setUrbanjuris((prevState) => ({
        ...prevState,
        LOCAL_BODY_NAME: value,
        LOCAL_BODY_CODE: selectedLBCODE ? selectedLBCODE.LOCAL_BODY_CODE : '',
      }));
    }
    else {
      setUrbanjuris({
        ...urbanjuris,
        [name]: validatedValue
      }); 
    }
  }

  const CallUrbanJurisdictionList = async (SR_CODE, VILLAGE_CODE) => {
    try {
      let data = { SRO_CODE: SR_CODE, VILL_CODE: VILLAGE_CODE };
      let result = await CallingAxios(getUrbanJurisdiction(data));
      if (result.status) {
        setUrbanJurisdictionList(result.data)
      }
    } catch (error) {
      console.error("Error in CallUrbanJurisdictionList:", error);
      ShowAlert(false, error.message, "");
    }
  };


  const handleAddJurisdiction = () => {
    try {
      if(selectedHabitation) {
        setShowUJuri(true);
      }
      else {
        ShowAlert(false, "Please select the Habitation", "")
      }
    } catch (error) {
      console.error("Error in handleAddJurisdiction:", error);
      ShowAlert(false, error.message, "");
    }
  }


  const handleClose1 = () => {
    setShowUJuri(false);
    setUrbanjuris({
      WARD_NO : '',
      BLOCK_NO : '',
      LOCAL_BODY_NAME : '',
      LOCAL_BODY_CODE : '',
      BI_WARD_NO : '',
      BI_BLOCK_NO : ''
    });
  }


  const handleurbanJurisdiction = async () => {
    try {
      let data = {
        WARD_NO : urbanjuris.WARD_NO,
        BLOCK_NO : urbanjuris.BLOCK_NO,
        BI_WARD_NO : urbanjuris.BI_WARD_NO,
        BI_BLOCK_NO : urbanjuris.BI_BLOCK_NO,
        LOCAL_BODY_NAME : habitationsList.find(x => x.HABITATION == selectedHabitation).HABNAME,
        LOCAL_BODY_CODE : urbanjuris.LOCAL_BODY_CODE,
        HABITATION : selectedHabitation,
        SR_CODE : LoginData.SR_CODE,
        USERNAME: LoginData.EMPL_NAME
      }
      const result = await CallingAxios(insertUrbanJurisdiction(data));
      if(result.status) {
        ShowAlert(true,"Jurisdiction Added Sucessfully","");
        setUrbanjuris({
          WARD_NO : '',
          BLOCK_NO : '',
          LOCAL_BODY_NAME : '',
          LOCAL_BODY_CODE : '',
          BI_WARD_NO : '',
          BI_BLOCK_NO : ''
        });
        setShowUJuri(false);
        CallUrbanJurisdictionList(data.SR_CODE, data.HABITATION);
        CallMVForm1GetWardList(NotifyDetails.SR_CODE, data.HABITATION);
        setSelectedForm1Ward("");
        setForm1ListRevised([]);
        setForm2ListRevised([]);
      }
      else {
        ShowAlert(false,result.message,"");
      }
    } catch (error) {
      console.error("Error in handleurbanJurisdiction:", error);
      ShowAlert(false, error.message, "");
    }
  }

  const [currentPage1, setCurrentPage1] = useState(1);
  const [PageSize1, setPageSize1] = useState(5);
  const totalPages1 = Math.ceil(urbanJurisdictionList.length / PageSize1);
  const fetcheddata = useMemo(() => {
    const firstPageIndex1 = (currentPage1 - 1) * PageSize1;
    const lastPageIndex1 = firstPageIndex1 + PageSize1;
    return urbanJurisdictionList.slice(firstPageIndex1, lastPageIndex1);
  }, [currentPage1, PageSize1, urbanJurisdictionList]);
  

  const CallSendMVForm1Data = async () => {
    try {
      let finalData = form1NewList.map((item) => {
        delete item.WARD_TYPE;
        return item;
      });
  
      let data = { form1Data: finalData };
      let result = await CallingAxios(sendMVForm1Data(data));
      if (result.status) {
        if(result.data >= 1) {
        ShowAlert(true, "Form-1 Data Added Successfully", "");
        setForm1NewList([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", LOCALITY_STREET: "", UNIT_RATE_RES: "", UNIT_RATE_COM: "", LSR_NO: "", FR_DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "", CLASSIFICATION: "",BI_WARD: "", BI_BLOCK: ""}]);
        CallMVForm1GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
        }
        else {
          ShowAlert(false, "Failed to Add Form 1 Data", "");
        }
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallSendMVForm1Data:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  /* FORM - 2 Functionality */
  const [form2NewList, setForm2NewList] = useState([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", UNIT_RATE: "", COMM_RATE: "", BI_NUMBER: "", DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "",BI_WARD: "", BI_BLOCK: ""}]);
  const [form2ListRevised, setForm2ListRevised] = useState([]);

  const addNewForm2Row = () => {
    let data = [...form2NewList]
    data.push({ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", UNIT_RATE: "", COMM_RATE: "", BI_NUMBER: "", DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "",BI_WARD: "", BI_BLOCK: ""})
    setForm2NewList(data);
  }
  const OnChangeForm2New = (event: any, index: number) => {
    let urbanList2Temp = [...form2NewList]
    let TempDetails = { ...urbanList2Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    if (addName === "Header") {
      setSelectedWardType(addValue);
      if (addValue === "WARD") {
        TempDetails = { ...TempDetails, WARD_NO: "", BLOCK_NO: "0", WARD_TYPE: addValue }
      } else if (addValue === "BLOCK") {
        TempDetails = { ...TempDetails, BLOCK_NO: "", WARD_NO: "0", WARD_TYPE: addValue }
      } else if (addValue === "BOTH") {
        TempDetails = { ...TempDetails, BLOCK_NO: "", WARD_NO: "", WARD_TYPE: addValue }
      } else {
        TempDetails = { ...TempDetails, BLOCK_NO: "0", WARD_NO: "0", WARD_TYPE: addValue }
      }
    }
    TempDetails = { ...TempDetails, [addName]: addValue }
    urbanList2Temp[index] = TempDetails;
    setForm2NewList([...urbanList2Temp]);
  }

  const OnChangeForm2Revised = (event: any, index: number) => {
    let urbanList2Temp = [...form2ListRevised]
    let TempDetails = { ...urbanList2Temp[index] };
    let addName = event.target.name;
    let addValue = event.target.value;
    TempDetails = { ...TempDetails, [addName]: addValue }
    urbanList2Temp[index] = TempDetails;
    setForm2ListRevised([...urbanList2Temp]);
  }

  const CallDeleteForm2New = (index) => {
    if (index >= 1) {
      let newListForm2 = form2NewList.filter((item, i) => index !== i);
      setForm2NewList(newListForm2);
    }
  }

  /* API CALLS */

  const CallMVForm2GetList = async (SR_CODE, HAB_CODE, WARD_NO) => {
    try {
      let data = { SRO_CODE: SR_CODE, HAB_CODE: HAB_CODE, WARD_NO : WARD_NO };
      let result = await CallingAxios(UseGetMVForm2Data(data));
      if (result.status) {
        setForm2ListRevised(result.data);
      }
    } catch (error) {
      console.error("Error in CallMVForm2GetList:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const CallMVForm2GetWardList = async (SR_CODE, HAB_CODE) => {
    try {
      let data = { SRO_CODE: SR_CODE, HAB_CODE: HAB_CODE };
      let result = await CallingAxios(UseGetMVForm2WardData(data));
      if (result.status) {
        setForm2ListRevised(result.data);
      }
    } catch (error) {
      console.error("Error in CallMVForm2GetList:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallDeleteForm2Request = async (rowId) => {
    try {
      let data = { rowid: rowId, DELETE_BY : LoginData.EMPL_NAME };
      let result = await CallingAxios(UseDeleteMVForm2Data(data));
      if (result.status) {
        ShowAlert(true, "Deleted Successfully", "");
        CallMVForm2GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallDeleteForm2Request:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallUpdateForm2Request = async () => {
    try {
      const form2dataObj = form2ListRevised.map((item) => { return { rowid: item.ROWID, rev_unit_rate: item.REV_UNIT_RATE, rev_comm_rate: item.REV_COMM_RATE, rev_comp_floor1: item.REV_COMP_FLOOR1, rev_comp_floor_oth: item.REV_COMP_FLOOR_OTH } });
      let data = { form2Data: form2dataObj };
      let result = await CallingAxios(UseUpdateMVForm2Data(data));
      if (result.status) {
        ShowAlert(true, "Updated Successfully", "");
        CallMVForm2GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallUpdateForm2Request:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallSendMVForm2Data = async () => {
    try {
      let finalData = form2NewList.map((item) => {
        delete item.WARD_TYPE;
        return item;
      });
  
      let data = { form2Data: finalData };
      let result = await CallingAxios(sendMVForm2Data(data));
      if (result.status) {
        ShowAlert(true, "Form-2 Data Added Successfully", "");
        setForm2NewList([{ SRO_CODE: NotifyDetails.SR_CODE, USERNAME: NotifyDetails.EMPL_NAME + NotifyDetails.SR_CODE, HABITATION: selectedHabitation, WARD_NO: "0", BLOCK_NO: "0", WARD_TYPE: "", UNIT_RATE: "", COMM_RATE: "", BI_NUMBER: "", DOOR_NO: "", TO_DOOR_NO: "", COMP_FLOOR1: "", COMP_FLOOR_OTH: "",BI_WARD: "", BI_BLOCK: ""}]);
        CallMVForm1GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
        CallMVForm2GetList(NotifyDetails.SR_CODE, selectedHabitation, selectedform1Ward);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallSendMVForm2Data:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  /* Jurisdiction API Calls */

  const CallSendMVJurisdictionData = async () => {
    try {
      if (selectedVillage) {
        if (fromSurveyNo && toSurveyNo) {
          let surveyNo = `${fromSurveyNo}-${toSurveyNo}`;
          let data = {
            sro_code: NotifyDetails.SR_CODE,
            vill_code: selectedVillage,
            survey_no_from_to: surveyNo
          };
          let result = await CallingAxios(sendMVJurisdictiopnData(data));
          if (result.status) {
            ShowAlert(true, "Jurisdiction Data Added Successfully", "");
            setFromSurveyNo("");
            setToSurveyNo("");
            CallJurisdictionList(NotifyDetails.SR_CODE, selectedVillage);
          }
          else {
            ShowAlert(false, result.message, "");
          }
        } else {
          if (!fromSurveyNo) { setFromSurveyNoError(true) }
          if (!toSurveyNo) { setToSurveyNoError(true) }
        }
      } else {
        ShowAlert(false, "Please Select Village", "");
      }
    } catch (error) {
      console.error("Error in CallSendMVJurisdictionData:", error);
      ShowAlert(false, error.message, "");
    }
  };
  

  const CallJurisdictionDelete = async (row) => {
    try {
      let surveyNo = `${row[0]}-${row[1]}`;
      let data = {
        sro_code: NotifyDetails.SR_CODE,
        vill_code: selectedVillage,
        survey_no_from_to: surveyNo
      };
      let result = await CallingAxios(UseDeleteMVJurisdictionData(data));
      if (result.status) {
        ShowAlert(true, "Jurisdiction Data Deleted Successfully", "");
        CallJurisdictionList(NotifyDetails.SR_CODE, selectedVillage);
      }
      else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error in CallJurisdictionDelete:", error);
      ShowAlert(false, error.message, "");
    }
  };
  


  return (
    <>
      <div className="pageMainWrap innerpage" style={{ marginLeft: '4%' }}>
        <div>
          <div className="mainWrapper m-0">
            <div className="wrapperInner">
              <div className="pageTableContainer">
                <div className="acknowledgement">
                  <button onClick={() => { settabs1("urban") }} className={`${tabs1 === "urban" ? "active imaging px-2" : "imaging"
                    }`}>Urban</button>
                  <button onClick={() => { settabs1("rural") }} className={`${tabs1 !== "urban" ? "active imaging px-2" : "imaging"
                    }`}>Rural</button>
                </div>

                <div className="pageTableContainer pageTableMain">
                  <div className=" justify-content-center">

                    {tabs1 == "urban" ?
                      <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                        <Row >
                          <Col >
                            <Nav variant="pills" className="d-flex ">
                            <Nav.Item >
                              <Nav.Link eventKey="jurisdiction" className={`small text-xs ant-picker-suffix  ${activeTab === "jurisdiction" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                Jurisdiction
                              </Nav.Link>
                            </Nav.Item>
                              <Nav.Item >
                                <Nav.Link eventKey="first" className={`small text-xs ant-picker-suffix  ${activeTab === "first" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                  Form 1
                                </Nav.Link>
                              </Nav.Item>
                              <Nav.Item >
                                <Nav.Link eventKey="second" className={`small text-xs ant-picker-suffix ${activeTab === "second" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix" : "text-decoration-none"}`}>
                                  Form 2
                                </Nav.Link>
                              </Nav.Item>
                            </Nav></Col>
                        </Row>

                        <Tab.Content>
                          <Tab.Pane eventKey="jurisdiction" className="mt-3">
                            <Row >

                              <Col lg={3} md={6} xs={12} className="">
                                <TableDropDown required={true} onChange={OnChange} options={habitationsList} name={"HABNAME"} keyName={"HABNAME"} label={"Habitations"} errorMessage={""} keyValue={"HABITATION"} value={selectedHabitation} />

                              </Col>
                              <Col lg={3} md={6} xs={12} className="">
                              <div className="pageNextBtn text-start m-0 p-0">
                              <Button className="next ms-1" onClick={handleAddJurisdiction}>Add Jurisdiction</Button>
                              </div>
                              </Col>
                              </Row>
                              <Row className="mt-3">
                              <div className="tableWithPagination table-responsive-xl table-responsive-lg">
                              <table className="tableData listData tableheadBg table text-center">
                                  <thead>
                                    <tr>
                                      <th>
                                        Habitation Code
                                      </th>
                                      <th>
                                        Habitation Name
                                      </th>
                                      <th>
                                        Local body Type
                                      </th>
                                      <th>
                                        Ward No.
                                      </th>
                                      <th>
                                        Block No.
                                        </th>
                                        <th>
                                        Bi Ward No.
                                      </th>
                                      <th>
                                        Bi Block No.
                                        </th>
                                      </tr>
                                  </thead>
                                  {fetcheddata.length > 0 ? <tbody>
                                    {
                                       fetcheddata.map((item,index) => {
                                        return (
                                          <tr key={index}>
                                            <td>{item.HABITATION}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td>{item.LOCAL_BODY_DESC}</td>
                                            <td>{item.WARD_NO}</td>
                                            <td>{item.BLOCK_NO}</td>
                                            <td>{item.BI_WARD ? item.BI_WARD : '-'}</td>
                                            <td>{item.BI_BLOCK ? item.BI_BLOCK : '-'}</td>
                                          </tr>
                                        )
                                      })
                                    }
                                  </tbody> :
                                  <tbody>
                                    <tr >
                                      <td colSpan={5} className="text-danger fw-bold">No data found</td>
                                    </tr>
                                    </tbody>}
                                  
                                </table>
                                </div>
                                <div className="pagination d-flex align-items-center justify-content-end">
                                  <div className="paginationMain mb-4">
                                    <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                      <li className="PageItems">
                                        Items per page:{" "}
                                        <select className='text-center'
                                          value={PageSize1}
                                          onChange={(e) => {
                                            setPageSize1(Number(e.target.value));
                                            setCurrentPage1(1);
                                          }}
                                        >
                                          {[5, 10, 15, 20, 30, 40, 50].map((pageSize1) => (
                                            <option key={pageSize1} value={pageSize1}>
                                              {pageSize1}
                                            </option>
                                          ))}
                                        </select>
                                      </li>
                                      <li className="pagesList  ms-3 mb-3">
                                        <a className="page-link">
                                          Page {currentPage1} of {Math.ceil(urbanJurisdictionList.length / PageSize1)}
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className='paginationMain d-flex ms-3 mb-3'>
                                    <ul className='pagination d-flex'>
                                      <li className='paginationPrev pageNav' onClick={() => setCurrentPage1(currentPage1 > 1 ? currentPage1 - 1 : currentPage1)}
                                      // disabled={currentPage === 1}
                                      >
                                        <a className="page-link mb-2"  >
                                          <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                        </a>
                                      </li>
                                      <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)}
                                      // disabled={currentPage === totalPages}
                                      >
                                        <a className="page-link mb-4 ms-2">
                                          <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </Row>
                              </Tab.Pane>
                              </Tab.Content>

                        &ensp;
                        <Tab.Content>
                          <Tab.Pane eventKey="first">
                            <Row >

                              <Col lg={3} md={6} xs={12} className="mb-5 ">
                                <TableDropDown required={true} onChange={OnChange} options={habitationsList} name={"HABNAME"} keyName={"HABNAME"} label={"Habitations"} errorMessage={""} keyValue={"HABITATION"} value={selectedHabitation} />

                              </Col>
                              <Col lg={3} md={6} xs={12} className="mb-5 ">
                                <TableDropDown required={true} onChange={OnChange} options={[{WARD_NO : 'All'},...form1WardList]} name={"WARDNO"} keyName={"WARD_NO"} label={"WARD NO."} errorMessage={""} keyValue={"WARD_NO"} value={selectedform1Ward} />

                              </Col>
                              <Col lg={3} md={6} xs={12} className="mb-3 "></Col>
                              {/* <Col lg={4} md={12} xs={12} className="text-end">
                                <div className="tabsList-pd">
                                  <Nav variant="pills" className="d-flex ">
                                    <Nav.Item className="mr-0 d-flex text-right ms-auto text-inline ">
                                      <Nav.Link className="small  text-xs d-flex  justify-content-between">
                                        <Image alt="Image"
                                          width={16}
                                          height={16}
                                          src="/images/upload.svg"
                                        />
                                        Upload
                                      </Nav.Link>
                                      <Nav.Link className="small  text-xs text-center  ">
                                        User Notes
                                      </Nav.Link>
                                      <Nav.Link className="small  text-xs text-center ">
                                        Class Record
                                      </Nav.Link>
                                    </Nav.Item></Nav></div>
                              </Col> */}
                            </Row>
                            <div className="otherMenuwrapperInner1">
                              <div className="acknowledgement">

                                <button onClick={() => { settabs5("revisedUrban") }} className={`${tabs5 !== "newUrban" ? "active imaging px-2" : "imaging"
                                  }`}>Revised</button>
                                <button onClick={() => { settabs5("newUrban") }} className={`${tabs5 === "newUrban" ? "active imaging px-2" : "imaging"
                                  }`}>New</button>
                              </div>
                              {tabs5 === "revisedUrban" && <MvColorIndicatehead />}
                              {tabs5 === "newUrban" ?
                                <>
                                  <div>

                                    <div className="px-2">
                                      <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable">
                                        <table className="tableData listData tableheadBg table">
                                          <thead>
                                            <tr >
                                              <th rowSpan={2} className="text-center p-3">Ward Type</th>
                                              <th rowSpan={2} className="text-center p-3">Ward No</th>
                                              <th rowSpan={2} className="text-center p-2">Block No</th>
                                              <th rowSpan={2} className="text-center p-3">Bi Ward No</th>
                                              <th rowSpan={2} className="text-center p-2">Bi Block No</th>
                                              <th rowSpan={2} className="text-center p-1">Locality/ Street/ Road</th>
                                              <th rowSpan={2} className="text-center p-2">LSR</th>
                                              <th rowSpan={2} className="text-center">Classification</th>
                                              <th colSpan={2} className=" text-center p-2">Door Number</th>
                                              <th rowSpan={2} className="text-center p-3">Unit Rate</th>
                                              <th colSpan={3} className=" text-center p-3">Composite Gazette</th>
                                              <th rowSpan={2} className="text-center p-5">Remarks</th>
                                            </tr>
                                            <tr>
                                              <th className="text-center smallFont p-3"> From</th>
                                              <th className="text-center smallFont p-4">To</th>
                                              <th className="text-center smallFont">Ground Floor</th>
                                              <th className="text-center smallFont p-3"> First Floor</th>
                                              <th className="text-center smallFont p-3">Other Floor</th>
                                            </tr>
                                          </thead>
                                          <tbody className="text-center">
                                            {form1NewList.map((urbanValue: any, index: number) => {
                                              return (
                                                <tr key={index}>
                                                  <td> <TableDropDown onChange={(e) => OnChangeForm1New(e, index)} options={tableDropDownOptions} value={urbanValue.WARD_TYPE} name="Header" keyName={"Header"} label={""} errorMessage={""} keyValue={"accessor"} required={false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="WARD_NO" value={urbanValue.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} disabled={urbanValue.WARD_NO === "0" ? true : false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BLOCK_NO" value={urbanValue.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} disabled={urbanValue.BLOCK_NO === "0" ? true : false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BI_WARD" value={urbanValue.BI_WARD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} disabled={urbanValue.BI_WARD === "0" ? true : false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BI_BLOCK" value={urbanValue.BI_BLOCK} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} disabled={urbanValue.BI_BLOCK === "0" ? true : false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="LOCALITY_STREET" value={urbanValue.LOCALITY_STREET} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="LSR_NO" value={urbanValue.LSR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} maxLength={2}/></td>
                                                  <td> <TableDropDown onChange={(e) => OnChangeForm1New(e, index)} options={classificationList} value={urbanValue.CLASSIFICATION} name="CLASSIFICATION" keyName={"CLASS_DESC"} label={""} errorMessage={""} keyValue={"CLASS_CODE"} required={false} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="FR_DOOR_NO" value={urbanValue.FR_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="TO_DOOR_NO" value={urbanValue.TO_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1New(e, index)} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="UNIT_RATE_RES" value={urbanValue.UNIT_RATE_RES} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm1New({ target: { name: e.target.name, value: newValue } }, index); }}/></td>
                                                  <td><TableInputText splChar={false} type="text" name="UNIT_RATE_COM" value={urbanValue.UNIT_RATE_COM} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm1New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="COMP_FLOOR1" value={urbanValue.COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm1New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="COMP_FLOOR_OTH" value={urbanValue.COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm1New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>

                                                  <td> <Row className="justify-content-center mx-1">
                                                    <Col lg={6}>
                                                      <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteForm1New(index)}>
                                                        <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                        <span className='icontext'>
                                                          <small className="text-sm icontext">Delete</small>
                                                        </span>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  </td>

                                                </tr>
                                              );
                                            })}
                                          </tbody>
                                        </table>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="pageNextBtn px-2">
                                    <Button onClick={addNewForm1Row} className="next ">
                                      ADD
                                    </Button>
                                    <Button className="next ms-1" onClick={CallSendMVForm1Data} disabled={form1NewList.some(item => item.COMP_FLOOR1.trim() === "" || item.COMP_FLOOR_OTH.trim() === "" || item.UNIT_RATE_COM.trim() === "" || item.UNIT_RATE_RES.trim() === "" || Number(item.COMP_FLOOR1) < 0 || Number(item.COMP_FLOOR_OTH) < 0 || Number(item.UNIT_RATE_RES) < 0 || Number(item.UNIT_RATE_COM) < 0)} >Save</Button>
                                  </div>
                                </>
                                :
                                <>
                                  <div>

                                    <div className="px-2">
                                      <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable">
                                        {/* <Form1RevisedTable columns={tableColumns} data={form1ListRevised} /> */}
                                        <table className="tableData listData tableheadBg table">
                                          <thead>
                                            <tr >
                                              <th rowSpan={2} className="text-center p-3">Ward No</th>
                                              <th rowSpan={2} className="text-center p-3">Block No</th>
                                              <th rowSpan={2} className="text-center p-3">Bi Ward No</th>
                                              <th rowSpan={2} className="text-center p-3">Bi Block No</th>
                                              {/* <th rowSpan={2} className="text-center p-3">Door No</th> */}
                                              <th rowSpan={2} className="text-center p-1">Locality/ Street/ Road</th>
                                              <th rowSpan={2} className="text-center p-1">LSR Number</th>
                                              <th rowSpan={2} className="text-center p-4">House Number</th>
                                              <th rowSpan={2} className="text-center p-3">Unit Rate</th>
                                              <th colSpan={3} className=" text-center p-3">Composite Gazette</th>
                                              <th rowSpan={2} className="text-center p-3">New Unit Rate</th>
                                              <th colSpan={3} className=" text-center p-3">New Composite Gazette</th>

                                              <th rowSpan={2} className="text-center p-5">Remarks</th>
                                            </tr>
                                            <tr>
                                              <th className="text-center smallFont">Ground Floor</th>
                                              <th className="text-center smallFont p-3"> First Floor</th>
                                              <th className="text-center smallFont p-3">Other Floor</th>

                                              <th className="text-center smallFont">Ground Floor</th>
                                              <th className="text-center smallFont p-3"> First Floor</th>
                                              <th className="text-center smallFont p-3">Other Floor</th>
                                            </tr>
                                           
                                            
                                          </thead>

                                          <tbody>
                                            {form1ListRevised.length > 0 && form1ListRevised.map((urbanValue, index) => {
                                              return (
                                                <tr key={index}>
                                                  <td><TableInputText splChar={false} type="text" name="WARD_NO" value={urbanValue.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BLOCK_NO" value={urbanValue.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BI_WARD" value={urbanValue.BI_WARD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="BI_BLOCK" value={urbanValue.BI_BLOCK} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="LOCALITY_STREET" value={urbanValue.LOCALITY_STREET} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  {/* <td><TableInputText splChar={false} type="text" name="FR_DOOR_NO" value={urbanValue.FR_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td> */}
                                                  <td><TableInputText splChar={false} type="text" name="LSR_NO" value={urbanValue.LSR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>
                                                  <td><TableInputText splChar={false} type="text" name="TO_DOOR_NO" value={urbanValue.TO_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true} /></td>

                                                  <td><TableInputText splChar={false} type="number" name="UNIT_RATE_RES" value={urbanValue.UNIT_RATE_RES} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)}  disabled={true}/></td>


                                                  <td><TableInputText splChar={false} type="number" name="UNIT_RATE_COM" value={urbanValue.UNIT_RATE_COM} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true}/></td>
                                                  <td><TableInputText splChar={false} type="number" name="COMP_FLOOR1" value={urbanValue.COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true}/></td>
                                                  <td><TableInputText splChar={false} type="number" name="COMP_FLOOR_OTH" value={urbanValue.COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)} disabled={true}/></td>

                                                  <td className={Number(urbanValue.REV_UNIT_RATE_RES) < 0 || String(urbanValue.REV_UNIT_RATE_RES).trim() === "" ? "error-cell" : Number(urbanValue.REV_UNIT_RATE_RES) < Number(urbanValue.UNIT_RATE_RES) ? "warning-cell":Number(urbanValue.REV_UNIT_RATE_RES) > Number(urbanValue.UNIT_RATE_RES) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_UNIT_RATE_RES" value={urbanValue.REV_UNIT_RATE_RES} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)}  /></td>


                                                  <td className={Number(urbanValue.REV_UNIT_RATE_COM) < 0 || String(urbanValue.REV_UNIT_RATE_COM).trim() === "" ? "error-cell" : Number(urbanValue.REV_UNIT_RATE_COM) < Number(urbanValue.UNIT_RATE_COM) ? "warning-cell":Number(urbanValue.REV_UNIT_RATE_COM) > Number(urbanValue.UNIT_RATE_COM) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_UNIT_RATE_COM" value={urbanValue.REV_UNIT_RATE_COM} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)}/></td>
                                                  <td className={Number(urbanValue.REV_COMP_FLOOR1) < 0 || String(urbanValue.REV_COMP_FLOOR1).trim() === "" ? "error-cell" : Number(urbanValue.REV_COMP_FLOOR1) < Number(urbanValue.COMP_FLOOR1) ? "warning-cell":Number(urbanValue.REV_COMP_FLOOR1) > Number(urbanValue.COMP_FLOOR1) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_COMP_FLOOR1" value={urbanValue.REV_COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)}/></td>
                                                  <td className={Number(urbanValue.REV_COMP_FLOOR_OTH) < 0 || String(urbanValue.REV_COMP_FLOOR_OTH).trim() === "" ? "error-cell" : Number(urbanValue.REV_COMP_FLOOR_OTH) < Number(urbanValue.COMP_FLOOR_OTH) ? "warning-cell":Number(urbanValue.REV_COMP_FLOOR_OTH) > Number(urbanValue.COMP_FLOOR_OTH) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_COMP_FLOOR_OTH" value={urbanValue.REV_COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm1Revised(e, index)}/></td>


                                                  <td>
                                                  <Row className="justify-content-center mx-1">
                                                         <Col lg={6}>
                                                       <div
                                                         className="d-flex flex-column align-items-center" style={{ cursor: form1ListRevised.length > 1 ? "pointer" : "not-allowed",  opacity: form1ListRevised.length > 1 ? 1 : 0.5,}} onClick={() =>  form1ListRevised.length > 1 ? CallDeleteForm1Request(urbanValue.ROWID) : null } >
                                                         <Image
                                                           alt="Image"
                                                           width={13}
                                                           height={13}
                                                           src="/card/images/delete-red.svg"
                                                         />
                                                         <span className="icontext">
                                                           <span className="text-sm icontext">Delete</span>
                                                         </span>
                                                         </div>
                                                           </Col>
                                                        </Row>
                                                  </td>

                                                </tr>
                                              )
                                            }
                                            )}
                                          </tbody>
                                        </table>
                                        {(form1ListRevised.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                                      </div>
                                    </div></div>
                                  <div className="pageNextBtn px-2">
                                  {form1ListRevised.length > 0 && <Button className="next ms-1" onClick={CallUpdateForm1Request} disabled={form1ListRevised.some(item =>  String(item.REV_COMP_FLOOR_OTH).trim() === "" || String(item.REV_COMP_FLOOR1).trim() === "" || String(item.REV_UNIT_RATE_COM).trim() === "" || String(item.REV_UNIT_RATE_RES).trim() === '' || (Number(item.REV_UNIT_RATE_RES) === 0 && 1 / Number(item.REV_UNIT_RATE_RES) === -Infinity) || (Number(item.REV_COMP_FLOOR_OTH) === 0 && 1 / Number(item.REV_COMP_FLOOR_OTH) === -Infinity) || (Number(item.REV_UNIT_RATE_COM) === 0 && 1 / Number(item.REV_UNIT_RATE_COM) === -Infinity) || (Number(item.REV_UNIT_RATE_RES) === 0 && 1 / Number(item.REV_UNIT_RATE_RES) === -Infinity) || (Number(item.REV_COMP_FLOOR1) === 0 && 1 / Number(item.REV_COMP_FLOOR1) === -Infinity)  || item.REV_COMP_FLOOR_OTH < 0 || item.REV_COMP_FLOOR1 < 0 || item.REV_UNIT_RATE_COM < 0 || item.REV_UNIT_RATE_RES < 0)}>Save</Button>}
                                  </div>

                                </>
                              }
                            </div>
                          </Tab.Pane>
                        </Tab.Content>
                        <Tab.Content>
                          <Tab.Pane eventKey="second">
                            <Row className="mb-5">

                              <Col lg={3} md={6} xs={12} className="mt-3">

                                <TableDropDown required={true} onChange={OnChange} options={habitationsList} name={"HABNAME"} keyName={"HABNAME"} label={"Habitations"} errorMessage={""} keyValue={"HABITATION"} value={selectedHabitation} />
                              </Col>
                              <Col lg={3} md={6} xs={12} className="mt-3 ">
                                <TableDropDown required={true} onChange={OnChange} options={[{WARD_NO : 'All'},...form1WardList]} name={"WARDNO"} keyName={"WARD_NO"} label={"WARD NO."} errorMessage={""} keyValue={"WARD_NO"} value={selectedform1Ward} />

                              </Col>
                              <Col lg={3} md={6} xs={12} ></Col>
                              {/* <Col lg={8} md={12} xs={12} >
                                <div className="pageNextBtn ">
                                  <Button className="clear  " >{" "} <Image alt="Image"
                                    width={16}
                                    height={16}
                                    src="/images/upload.svg"
                                  />{" "}Upload
                                  </Button>
                                  <Button className="next ms-4" >
                                    Notify
                                  </Button>
                                  <Button className="next ms-4" disabled={tabs !== "new"} onClick={handleShow}>
                                    Update Value
                                  </Button>
                                </div></Col> */}
                            </Row>


                            <div className="otherMenuwrapperInner1">
                              <div className="acknowledgement">

                                <button onClick={() => { settabs("revised") }} className={`${tabs !== "new" ? "active imaging px-2" : "imaging"
                                  }`}>Revised</button>
                                <button onClick={() => { settabs("new") }} className={`${tabs === "new" ? "active imaging px-2" : "imaging"
                                  }`}>New</button>
                              </div>
                              {tabs === "revised" && <MvColorIndicatehead />}
                              {tabs == "new" ?
                                <div>
                                  <div className=" mx-3">
                                    <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable">
                                      <table className="tableData listData tableheadBg table">
                                        <thead>
                                          <tr >
                                            <th rowSpan={2} className="text-center p-3">Ward Type</th>
                                            <th rowSpan={2} className="text-center p-3">Ward No</th>
                                            <th rowSpan={2} className="text-center p-3">Block No</th>
                                            <th rowSpan={2} className="text-center p-3">Bi Ward No</th>
                                            <th rowSpan={2} className="text-center p-3">Bi Block No</th>
                                            <th rowSpan={2} className="text-center p-3">Door No</th>
                                            <th rowSpan={2} className="text-center p-1">Bi Number</th>
                                            <th rowSpan={2} className="text-center p-4">House Number</th>
                                            <th rowSpan={2} className="text-center p-3">Unit Rate</th>
                                            <th colSpan={3} className=" text-center p-3">Composite Gazette</th>
                                           
                                            <th rowSpan={2} className="text-center p-5">Remarks</th>
                                          </tr>
                                          <tr>
                                            <th className="text-center smallFont">Ground Floor</th>
                                            <th className="text-center smallFont p-3"> First Floor</th>
                                            <th className="text-center smallFont p-3">Other Floor</th>

                                           
                                          </tr>
                                        </thead>
                                        <tbody className="text-center">
                                          {form2NewList.map((urbanValue: any, index: number) => {
                                            return (
                                              <tr key={index}>
                                                <td> <TableDropDown onChange={(e) => OnChangeForm2New(e, index)} options={tableDropDownOptions} value={urbanValue.WARD_TYPE} name="Header" keyName={"Header"} label={""} errorMessage={""} keyValue={"accessor"} required={false} /></td>
                                                <td><TableInputText splChar={false} type="text" name="WARD_NO" value={urbanValue.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} disabled={urbanValue.WARD_NO === "0" ? true : false} /></td>
                                                <td><TableInputText splChar={false} type="text" name="BLOCK_NO" value={urbanValue.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} disabled={urbanValue.BLOCK_NO === "0" ? true : false} /></td>
                                                <td><TableInputText splChar={false} type="text" name="BI_WARD" value={urbanValue.BI_WARD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} disabled={urbanValue.BI_WARD === "0" ? true : false} /></td>
                                                <td><TableInputText splChar={false} type="text" name="BI_BLOCK" value={urbanValue.BI_BLOCK} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} disabled={urbanValue.BI_BLOCK === "0" ? true : false} /></td>
                                                <td><TableInputText splChar={false} type="text" name="DOOR_NO" value={urbanValue.DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} /></td>
                                                <td><TableInputText splChar={false} type="text" name="BI_NUMBER" value={urbanValue.BI_NUMBER} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} /></td>
                                                {/* <td><TableInputText splChar={false} type="text" name="TR_DOOR_NO" value={urbanValue.TR_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2New(e, index)} /></td> */}
                                                {/* <td>{urbanValue.WARD_NO + "-" + urbanValue.BLOCK_NO + "-" + urbanValue.DOOR_NO + "/" + urbanValue.BI_NUMBER} </td> */}
                                                <td>
  {(() => {
    const parts = [
      urbanValue.WARD_NO && urbanValue.WARD_NO !== "0"
        ? urbanValue.WARD_NO + (urbanValue.BI_WARD && urbanValue.BI_WARD !== "0" ? `/${urbanValue.BI_WARD}` : "")
        : null,
      urbanValue.BLOCK_NO && urbanValue.BLOCK_NO !== "0"
        ? urbanValue.BLOCK_NO + (urbanValue.BI_BLOCK && urbanValue.BI_BLOCK !== "0" ? `/${urbanValue.BI_BLOCK}` : "")
        : null,
      urbanValue.DOOR_NO && urbanValue.DOOR_NO !== "0" ? urbanValue.DOOR_NO : null
    ].filter(Boolean); // Remove null and empty values

    // Check if BI_NUMBER is valid (not null and not "0")
    const biNumberPart = urbanValue.BI_NUMBER && urbanValue.BI_NUMBER !== "0" ? `/${urbanValue.BI_NUMBER}` : "";

    return parts.length ? parts.join("-") + biNumberPart : biNumberPart.replace("/", ""); // Avoid leading "/"
  })()}
</td>



                                                <td><TableInputText splChar={false} type="text" name="UNIT_RATE" value={urbanValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm2New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>
                                                <td><TableInputText splChar={false} type="text" name="COMM_RATE" value={urbanValue.COMM_RATE} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm2New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>
                                                <td><TableInputText splChar={false} type="text" name="COMP_FLOOR1" value={urbanValue.COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm2New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>
                                                <td><TableInputText splChar={false} type="text" name="COMP_FLOOR_OTH" value={urbanValue.COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm2New({ target: { name: e.target.name, value: newValue } }, index); }} /></td>

                                                <td> <Row className="justify-content-center mx-1">
                                                  <Col lg={6}>
                                                    <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteForm2New(index)}>
                                                      <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                      <span className='icontext'>
                                                        <small className="text-sm icontext">Delete</small>
                                                      </span>
                                                    </div>
                                                  </Col>
                                                </Row>
                                                </td>

                                              </tr>
                                            );
                                          })}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                  <div className="pageNextBtn mb-4 me-3">
                                    <Button onClick={addNewForm2Row} className="next">
                                      ADD
                                    </Button>
                                    <Button className="next ms-1" onClick={CallSendMVForm2Data} disabled={form2NewList.some(item =>  String(item.UNIT_RATE).trim() === "" || String(item.COMM_RATE).trim() === "" || String(item.COMP_FLOOR1).trim() === "" || String(item.COMP_FLOOR_OTH).trim() === "" || Number(item.UNIT_RATE) < 0 || Number(item.COMM_RATE) < 0 || Number(item.COMP_FLOOR1) < 0 || Number(item.COMP_FLOOR_OTH) < 0)}>Save</Button>
                                  </div>
                                </div>
                                : <div><div className=" mx-3">
                                  <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable">
                                    <table className="tableData listData tableheadBg table">
                                      <thead>
                                        <tr >
                                          <th rowSpan={2} className="text-center p-3">Ward No</th>
                                          <th rowSpan={2} className="text-center p-3">Block No</th>
                                          <th rowSpan={2} className="text-center p-3">Bi Ward No</th>
                                          <th rowSpan={2} className="text-center p-3">Bi Block No</th>
                                          <th rowSpan={2} className="text-center p-3">Door No</th>
                                          <th rowSpan={2} className="text-center p-1">Bi Number</th>
                                          <th rowSpan={2} className="text-center p-4">House Number</th>
                                          <th rowSpan={2} className="text-center p-3">Unit Rate</th>
                                          <th colSpan={3} className=" text-center p-3">Composite Gazette</th>
                                          <th rowSpan={2} className="text-center p-3">New Unit Rate</th>
                                              <th colSpan={3} className=" text-center p-3">New Composite Gazette</th>
                                          <th rowSpan={2} className="text-center p-5">Remarks</th>
                                        </tr>
                                        <tr>
                                          <th className="text-center smallFont">Ground Floor</th>
                                          <th className="text-center smallFont p-3"> First Floor</th>
                                          <th className="text-center smallFont p-3">Other Floor</th>
                                          <th className="text-center smallFont">Ground Floor</th>
                                              <th className="text-center smallFont p-3"> First Floor</th>
                                              <th className="text-center smallFont p-3">Other Floor</th>
                                        </tr>
                                      </thead>
                                      <tbody className="text-center">
                                        {form2ListRevised.length > 0 && form2ListRevised.map((urbanValue: any, index: number) => {
                                          return (
                                            <tr key={index}>
                                              <td><TableInputText splChar={false} type="text" name="WARD_NO" value={urbanValue.WARD_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="BLOCK_NO" value={urbanValue.BLOCK_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="BI_WARD" value={urbanValue.BI_WARD} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="BI_BLOCK" value={urbanValue.BI_BLOCK} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="DOOR_NO" value={urbanValue.DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="BI_NUMBER" value={urbanValue.BI_NUMBER} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="TR_DOOR_NO" value={urbanValue.TR_DOOR_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true} /></td>
                                              <td><TableInputText splChar={false} type="text" name="UNIT_RATE" value={urbanValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true}/></td>
                                              <td><TableInputText splChar={false} type="text" name="COMM_RATE" value={urbanValue.COMM_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true}/></td>
                                              <td><TableInputText splChar={false} type="text" name="COMP_FLOOR1" value={urbanValue.COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true}/></td>
                                              <td><TableInputText splChar={false} type="text" name="COMP_FLOOR_OTH" value={urbanValue.COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)} disabled={true}/></td>

                                              <td className={Number(urbanValue.REV_UNIT_RATE) < 0 || String(urbanValue.REV_UNIT_RATE).trim() === "" ? "error-cell" : Number(urbanValue.REV_UNIT_RATE) < Number(urbanValue.UNIT_RATE) ? "warning-cell":Number(urbanValue.REV_UNIT_RATE) > Number(urbanValue.UNIT_RATE) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_UNIT_RATE" value={urbanValue.REV_UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)}  /></td>


                                                  <td className={Number(urbanValue.REV_COMM_RATE) < 0 || String(urbanValue.REV_COMM_RATE).trim() === "" ? "error-cell" : Number(urbanValue.REV_COMM_RATE) < Number(urbanValue.COMM_RATE) ? "warning-cell":Number(urbanValue.REV_COMM_RATE) > Number(urbanValue.COMM_RATE) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_COMM_RATE" value={urbanValue.REV_COMM_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)}/></td>
                                                  <td className={Number(urbanValue.REV_COMP_FLOOR1) < 0 || String(urbanValue.REV_COMP_FLOOR1).trim() === "" ? "error-cell" : Number(urbanValue.REV_COMP_FLOOR1) < Number(urbanValue.COMP_FLOOR1) ? "warning-cell":Number(urbanValue.REV_COMP_FLOOR1) > Number(urbanValue.COMP_FLOOR1) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_COMP_FLOOR1" value={urbanValue.REV_COMP_FLOOR1} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)}/></td>
                                                  <td className={Number(urbanValue.REV_COMP_FLOOR_OTH) < 0 || String(urbanValue.REV_COMP_FLOOR_OTH).trim() === "" ? "error-cell" : Number(urbanValue.REV_COMP_FLOOR_OTH) < Number(urbanValue.COMP_FLOOR_OTH) ? "warning-cell":Number(urbanValue.REV_COMP_FLOOR_OTH) > Number(urbanValue.COMP_FLOOR_OTH) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_COMP_FLOOR_OTH" value={urbanValue.REV_COMP_FLOOR_OTH} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm2Revised(e, index)}/></td>


                                              <td> <Row className="justify-content-center mx-1">
                                                <Col lg={6}>
                                                  <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteForm2Request(urbanValue.ROWID)}>
                                                    <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                    <span className='icontext'>
                                                      <small className="text-sm icontext">Delete</small>
                                                    </span>
                                                  </div>
                                                </Col>
                                              </Row>
                                              </td>

                                            </tr>
                                          );
                                        })}
                                      </tbody>

                                    </table>
                                    {(form2ListRevised.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}

                                  </div>
                                </div>
                                  <div className="pageNextBtn mb-4 me-3">
                                    {form2ListRevised.length > 0 && <Button className="next ms-1" onClick={CallUpdateForm2Request}  disabled={form2ListRevised.some(item =>  String(item.REV_UNIT_RATE).trim() === "" || String(item.REV_COMM_RATE).trim() === "" || String(item.REV_COMP_FLOOR1).trim() === "" || String(item.REV_COMP_FLOOR_OTH).trim() === "" || (Number(item.REV_COMP_FLOOR_OTH) === 0 && 1 / Number(item.REV_COMP_FLOOR_OTH) === -Infinity) || (Number(item.REV_COMP_FLOOR1) === 0 && 1 / Number(item.REV_COMP_FLOOR1) === -Infinity) || (Number(item.REV_COMM_RATE) === 0 && 1 / Number(item.REV_COMM_RATE) === -Infinity) || (Number(item.REV_UNIT_RATE) === 0 && 1 / Number(item.REV_UNIT_RATE) === -Infinity)  || item.REV_COMP_FLOOR_OTH < 0 || item.REV_COMP_FLOOR1 < 0 || item.REV_COMM_RATE < 0 || item.REV_UNIT_RATE < 0)}>Save</Button>}
                                  </div>

                                </div>
                              }
                            </div>
                          </Tab.Pane>
                        </Tab.Content></Tab.Container> :
                      <div>
                        <div className="pageTableContainer pageTableMain ">
                          <div className=" justify-content-center">
                            <Tab.Container
                              activeKey={activeTabRural}
                              onSelect={(key) => setActiveTabRural(key)}
                            >

                              <Row >
                                <Col >
                                  <Nav variant="pills" className="d-flex ">
                                    <Nav.Item >
                                      <Nav.Link eventKey="jurisdiction" className={`small text-xs ant-picker-suffix  ${activeTabRural === "jurisdiction" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                        Jurisdiction
                                      </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item >
                                      <Nav.Link eventKey="first" className={`small text-xs ant-picker-suffix  ${activeTabRural === "first" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                        Form 3
                                      </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item >
                                      <Nav.Link eventKey="second" className={`small text-xs ant-picker-suffix ${activeTabRural === "second" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix" : "text-decoration-none"}`}>
                                        Form 4
                                      </Nav.Link>
                                    </Nav.Item>
                                  </Nav></Col>
                              </Row>
                              &ensp;
                              <Tab.Content>
                                <Tab.Pane eventKey="jurisdiction">
                                  <Row className="mb-5">
                                    <Col lg={3} md={3} xs={12} className="mb-1">
                                      <TableDropDown required={true} onChange={OnChange} options={VillageList} name={"VILLAGE_NAME"} keyName={"VILLAGE_NAME"} label={"Village Name"} errorMessage={""} keyValue={"VILLAGE_CODE"}  value={NotifyDetails.VILLAGE_NAME} />
                                    </Col>
                                    <Col lg={3} md={3} xs={12} className="mb-1" >
                                      <TableInputText
                                        type="text"
                                        name="fromSurveyNo"
                                        label={"From Survey Number"}
                                        errorMessage={fromSurveyNoError ? "From Survey Number Required" : ""}
                                        required={true}
                                        disabled={false}
                                        maxLength={10}
                                        dot={false} value={fromSurveyNo} onChange={OnChange} />
                                    </Col>
                                    <Col lg={3} md={3} xs={12} className="mb-1">
                                      <TableInputText
                                        type="text"
                                        name="toSurveyNo"
                                        label={"To Survey Number"}
                                        errorMessage={toSurveyNoError ? "To Survey Number Required" : ""}
                                        required={true}
                                        disabled={false}
                                        maxLength={10}
                                        dot={false} value={toSurveyNo} onChange={OnChange} />{" "}
                                    </Col>
                                    <Col lg={2} md={2} xs={12} className="mb-1">
                                      <div className="pageNextBtn p-0">
                                        <Button onClick={CallSendMVJurisdictionData} className="next">
                                          Save
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row>
                                  <JurisdictionTable columns={tableColumns} data={jurisdictionList} />
                                </Tab.Pane>
                              </Tab.Content>
                              <Tab.Content>
                                <Tab.Pane eventKey="first">
                                  <Row className='mt-0 mb-3'>
                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                      <TableDropDown required={true} onChange={OnChange} options={VillageList} name={"VILLAGE_NAME"} keyName={"VILLAGE_NAME"} label={"Village Name"} errorMessage={""} keyValue={"VILLAGE_CODE"} value={NotifyDetails.VILLAGE_NAME} />
                                    </Col>
                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                      <TableDropDown required={true} onChange={OnChange} options={[{CLASS_DESC : "All", CLASS_CODE : "All"},...classificationListForm3]} name={"SELECT_CLASSIFICATION"} keyName={"CLASS_DESC"} label={"Classfication"} errorMessage={""} keyValue={"CLASS_CODE"} value={selectedClassification} />
                                    </Col>
                                  </Row>

                                  <div className="otherMenuwrapperInner1 px-2">
                                    <div className="acknowledgement">
                                      <button onClick={() => { settabs2("revised") }} className={`${tabs2 !== "new" ? "active imaging px-2" : "imaging"
                                        }`}>Revised</button>
                                      <button onClick={() => { settabs2("new") }} className={`${tabs2 === "new" ? "active imaging px-2" : "imaging"
                                        }`}>New</button>
                                    </div>
                                    
                                    {tabs2 === "revised" && <MvColorIndicatehead />}
                                    {tabs2 == "new" ?
                                      <div>
                                        <div className=" mx-3">
                                          <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable">
                                            <table className="tableData listData tableheadBg table  ">
                                              <thead>
                                                <tr>
                                                  <th className="text-center p-3">Village Name</th>
                                                  <th className="text-center p-3">Local Body Name</th>
                                                  <th className="text-center p-3">Grade of Local Body</th>
                                                  <th className="text-center p-3">Classification</th>
                                                  <th className="text-center p-3">Value of Acre</th>
                                                  <th className="text-center p-3">Units </th>
                                                  <th className="text-center p-5">Actions</th>
                                                </tr>
                                              </thead>
                                              <tbody className="text-center">
                                                {form3NewList.map((ruralValue: any, index: number) => {
                                                  return (
                                                    <tr key={index}>
                                                      <td><TableInputText splChar={false} type="text" name="REV_VILL_NAME" value={ruralValue.REV_VILL_NAME} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3New(e, index)} disabled={true} /></td>
                                                      <td> <TableDropDown onChange={(e) => OnChangeForm3New(e, index)} options={localBodyList} value={ruralValue.LOCAL_BODY_NAME} name="LOCAL_BODY_NAME" keyName={"LOCAL_BODY_DESC"} label={""} errorMessage={""} keyValue={"LOCAL_BODY_NAME"} required={false} /></td>
                                                      <td><TableInputText splChar={false} type="text" name="GRADE_OF_LOCAL_BODY" value={ruralValue.GRADE_OF_LOCAL_BODY} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3New(e, index)} disabled={true} /></td>
                                                      <td> <TableDropDown onChange={(e) => OnChangeForm3New(e, index)} options={classificationListForm3} value={ruralValue.CLASSIFICATION} name="CLASSIFICATION" keyName={"CLASS_DESC"} label={""} errorMessage={""} keyValue={"CLASS_CODE"} required={false} /></td>
                                                      <td><TableInputText splChar={false} type="text" name="UNIT_RATE" value={ruralValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm3New({ target: { name: e.target.name, value: newValue } }, index); }}  maxLength={10} /></td>
                                                      <td><TableInputText splChar={false} type="text" name="UNITS" value={ruralValue.UNITS === "A" ? "Acres" : ""} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3New(e, index)} disabled={true} /></td>
                                                      <td>        <Row className="justify-content-center mx-1">
                                                        <Col lg={6}>
                                                          <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteForm3New(index)}>
                                                            <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                            <span className='icontext'>
                                                              <small className="text-sm icontext">Delete</small>
                                                            </span>
                                                          </div>
                                                        </Col>
                                                      </Row>
                                                      </td>

                                                    </tr>
                                                  );
                                                })}
                                              </tbody>
                                            </table>
                                          </div>
                                        </div>

                                        <div className="pageNextBtn mb-4 me-3">
                                          <Button onClick={addNewForm3Row} className="next">
                                            ADD
                                          </Button>
                                          <Button className="next ms-1  me-3 me-3" onClick={CallSendMVForm3Data} disabled={form3NewList.some(item =>  String(item.UNIT_RATE).trim() === "" || Number(item.UNIT_RATE) < 0)}>Save</Button>
                                        </div>
                                      </div> :
                                      <div>
                                        <div>
                                          <div className=" mx-3">
                                            <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable">
                                              <table className="tableData listData tableheadBg table">
                                                <thead>
                                                  <tr>
                                                    <th className="text-center p-3">Village Name</th>
                                                    <th className="text-center p-3">Local Body Name</th>
                                                    <th className="text-center p-3">Grade of Local body</th>
                                                    <th className="text-center p-3">Classification</th>
                                                    <th className="text-center p-3">Value of Acre</th>
                                                    <th className="text-center p-3">New Values Per Acre</th>
                                                    <th className="text-center p-3">Units </th>
                                                    <th className="text-center p-5">Remarks</th>
                                                  </tr>
                                                </thead>
                                                <tbody className="text-center">
                                                  {form3ListRevised.length > 0 && form3ListRevised.map((ruralValue: any, index: number) => {
                                                    return (
                                                      <tr key={index}>
                                                        <td><TableInputText splChar={false} type="text" name="REV_VILL_NAME" value={selectedVillageName} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3Revised(e, index)} disabled={true} /></td>
                                                        <td> <TableDropDown onChange={(e) => OnChangeForm3Revised(e, index)} options={localBodyList} value={ruralValue.LOCAL_BODY_NAME} name="LOCAL_BODY_NAME" keyName={"LOCAL_BODY_DESC"} label={""} errorMessage={""} keyValue={"LOCAL_BODY_NAME"} required={false} disabled={true} /></td>
                                                        <td><TableInputText splChar={false} type="text" name="GRADE_OF_LOCAL_BODY" value={ruralValue.GRADE_OF_LOCAL_BODY} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3Revised(e, index)} disabled={true} /></td>
                                                        <td> <TableDropDown onChange={(e) => OnChangeForm3Revised(e, index)} options={classificationListForm3} value={ruralValue.CLASSIFICATION} name="CLASSIFICATION" keyName={"CLASS_CODE"} label={""} errorMessage={""} keyValue={"CLASS_CODE"} required={false} disabled={true} /></td>
                                                        <td><TableInputText splChar={false} type="number" name="UNIT_RATE" value={ruralValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3Revised(e, index)} maxLength={10} disabled={true}/></td>
                                                        <td className={Number(ruralValue.REV_RATE) < 0 || String(ruralValue.REV_RATE).trim() === "" ? "error-cell" : Number(ruralValue.REV_RATE) < Number(ruralValue.UNIT_RATE) ? "warning-cell":Number(ruralValue.REV_RATE) > Number(ruralValue.UNIT_RATE) ? "success-cell":""}><TableInputText splChar={false} type="number" name="REV_RATE" value={ruralValue.REV_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3Revised(e, index)} maxLength={10}/></td>
                                                        <td><TableInputText splChar={false} type="text" name="UNITS" value={ruralValue.UNITS === "A" ? "Acres" : ""} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm3Revised(e, index)} disabled={true} /></td>
                                                        <td>
                                                           <Row className="justify-content-center mx-1">
                                                         <Col lg={6}>
                                                       <div
                                                         className="d-flex flex-column align-items-center" style={{ cursor: form3ListRevised.length > 1 ? "pointer" : "not-allowed",  opacity: form3ListRevised.length > 1 ? 1 : 0.5,}} onClick={() =>  form3ListRevised.length > 1 ? CallDeleteFormRequest(ruralValue.ROWID) : null } >
                                                         <Image
                                                           alt="Image"
                                                           width={13}
                                                           height={13}
                                                           src="/card/images/delete-red.svg"
                                                         />
                                                         <span className="icontext">
                                                           <span className="text-sm icontext">Delete</span>
                                                         </span>
                                                         </div>
                                                           </Col>
                                                                </Row>

                                                        </td>

                                                      </tr>
                                                    );
                                                  })}
                                                </tbody>


                                              </table>
                                              {(form3ListRevised.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                                            </div>
                                          </div>
                                          <div className="pageNextBtn mb-4">
                                          {form3ListRevised.length > 0 && <Button className="next ms-1  me-3" onClick={CallUpdateFormRequest}   disabled={form3ListRevised.some(item =>  String(item.REV_RATE).trim() === "" || item.REV_RATE < 0)}>Save</Button>}
                                          </div>
                                        </div>
                                      </div>
                                    }



                                  </div>
                                </Tab.Pane>
                              </Tab.Content>
                              <Tab.Content>
                                <Tab.Pane eventKey="second">
                                  <Row className='mt-0 mb-3'>
                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                      <TableDropDown required={true} onChange={OnChange} options={VillageList} name={"VILLAGE_NAME"} keyName={"VILLAGE_NAME"} label={"Village Name"} errorMessage={""} keyValue={"VILLAGE_CODE"} value={NotifyDetails.VILLAGE_NAME} />
                                    </Col>
                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                      <TableDropDown required={true} onChange={OnChange} options={[{CLASS_DESC : "All", CLASS_CODE : "All"},...classificationListForm3]} name={"SELECT_CLASSIFICATION"} keyName={"CLASS_DESC"} label={"Classfication"} errorMessage={""} keyValue={"CLASS_CODE"} value={selectedClassification} />
                                    </Col>
                                  </Row>

                                  {/* <div className="pageNextBtn mb-5 ">
                                    <Button className="clear">
                                      {" "}
                                      <Image alt="Image"
                                        width={18}
                                        height={18}
                                        src="/images/upload.svg"
                                      />{" "}
                                      Upload
                                    </Button>
                                    <Button className="next ms-1">Save</Button>
                                  </div> */}



                                  <div className="otherMenuwrapperInner1 px-2">
                                    <div className="acknowledgement">
                                      <button
                                        onClick={() => {
                                          settabs4("revised");
                                        }}
                                        className={`${tabs4 !== "new"
                                          ? "active imaging px-2"
                                          : "imaging"
                                          }`}
                                      >
                                        Revised
                                      </button>
                                      <button
                                        onClick={() => {
                                          settabs4("new");
                                        }}
                                        className={`${tabs4 === "new"
                                          ? "active imaging px-2"
                                          : "imaging"
                                          }`}
                                      >
                                        New
                                      </button>
                                    </div>
                                    {tabs4 === "revised" && <MvColorIndicatehead />}

                                    {tabs4 == "new" ?
                                      <div>
                                        <div className=" mx-3">
                                          <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable">
                                            <table className="tableData listData tableheadBg table">
                                              <thead>
                                                <tr>
                                                  <th rowSpan={2} className="text-center p-3">
                                                    Survey/LPM No.
                                                  </th>
                                                  {!lpmData && <th rowSpan={2} className="text-center p-3">
                                                    Sub Survey No.
                                                  </th>}
                                                  <th rowSpan={2} className="text-center p-3">
                                                    Classification
                                                  </th>
                                                  <th rowSpan={2} className="text-center p-3">
                                                    Value/Acre
                                                  </th>
                                                  <th rowSpan={2} className="text-center p-1">
                                                    Units
                                                  </th>
                                                  <th rowSpan={2} className="text-center p-4">
                                                    Remarks
                                                  </th>
                                                </tr>
                                              </thead>
                                              <tbody className="text-center">
                                                {form4NewList.map((ruralValue: any, index: number) => {
                                                  return (
                                                    <tr key={index}>
                                                      {/* <td className="text-center"><TableInputText splChar={false} type="number" name="SURVEY_NO" value={ruralValue.SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4New(e, index)} /></td> */}
                                                      <td> <TableDropDown onChange={(e) => OnChangeForm4New(e, index)} options={juriAddedSurveyNo} value={ruralValue.SURVEY_NO} name="SURVEY_NO" keyName={"MAIN_SUR_NO"} label={""} errorMessage={""} keyValue={"MAIN_SUR_NO"} required={false} /></td>

                                                      {!lpmData && <td className="text-center"><TableInputText splChar={false} type="nuber" name="SUB_SURVEY_NO" value={ruralValue.SUB_SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4New(e, index)} /></td>}
                                                      <td> <TableDropDown onChange={(e) => OnChangeForm4New(e, index)} options={classificationListForm4} value={ruralValue.CLASSIFICATION} name="CLASSIFICATION" keyName={"CLASS_DESC"} label={""} errorMessage={""} keyValue={"CLASS_CODE"} required={false} /></td>
                                                      <td className="text-center"><TableInputText splChar={false} type="text" name="UNIT_RATE" value={ruralValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => { const newValue = e.target.value.replace(/[^0-9]/g, ""); OnChangeForm4New({ target: { name: e.target.name, value: newValue } }, index); }} maxLength={10} /></td>
                                                      <td className="text-center"><TableInputText splChar={false} type="text" name="UNITS" value={ruralValue.UNITS === "A" ? "Acres" : ""} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4New(e, index)} disabled={true} /></td>
                                                      <td className="text-center">
                                                        <Row className="justify-content-center mx-1">
                                                          <Col lg={6}>
                                                            <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteFormRequestNew(index)}>
                                                              <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                              <span className='icontext'>
                                                                <small className="text-sm icontext">Delete</small>
                                                              </span>
                                                            </div>
                                                          </Col>
                                                        </Row>
                                                      </td>

                                                    </tr>
                                                  );
                                                })}
                                              </tbody>
                                            </table>

                                          </div>
                                        </div>
                                        <div className="pageNextBtn mb-4 me-3">
                                          <Button onClick={addNewForm4Row} className="next">
                                            ADD
                                          </Button>
                                          <Button className="next ms-1 me-3" onClick={CallSendMVForm4Data} disabled={form4NewList.some(item =>  String(item.UNIT_RATE).trim() === "" || Number(item.UNIT_RATE) < 0)}>Save</Button>
                                        </div>
                                      </div> :
                                      <div>
                                        <div>
                                          <div className=" mx-3">
                                            <div className="tableWithPagination table-responsive-xl table-responsive-lg mvTable MvRevisionTable ">
                                              <table className="tableData listData tableheadBg table">
                                                <thead>
                                                  <tr>
                                                    <th rowSpan={2} className="text-center p-3">
                                                      Survey/LPM No.
                                                    </th>
                                                    {!lpmData &&<th rowSpan={2} className="text-center p-3">
                                                      Sub Survey No.
                                                    </th>}

                                                    <th rowSpan={2} className="text-center p-3">
                                                      Classification
                                                    </th>
                                                    <th rowSpan={2} className="text-center p-3">
                                                      Value/Acre
                                                    </th>
                                                    <th rowSpan={2} className="text-center p-3">
                                                      New Value/Acre
                                                    </th>
                                                    <th rowSpan={2} className="text-center p-1">
                                                      Units
                                                    </th>
                                                    <th rowSpan={2} className="text-center p-4">
                                                      Remarks
                                                    </th>
                                                  </tr>
                                                </thead>
                                                <tbody className="text-center">
                                                  {form4ListRevised.length > 0 && form4ListRevised.map((ruralValue: any, index: number) => {
                                                    return (
                                                      <tr key={index}>
                                                        <td className="text-center"><TableInputText splChar={false} type="text" name="SURVEY_NO" value={ruralValue.SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)} disabled={true} /></td>
                                                        {!lpmData &&<td className="text-center"><TableInputText splChar={false} type="text" name="SUB_SURVEY_NO" value={ruralValue.SUB_SURVEY_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)} disabled={true} /></td>}
                                                        <td className="text-center"><TableInputText splChar={false} type="text" name="CLASSIFICATION" value={ruralValue.CLASSIFICATION} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)} disabled={true} /></td>
                                                        <td className="text-center"><TableInputText splChar={false} type="text" name="UNIT_RATE" value={ruralValue.UNIT_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)}  maxLength={10} disabled={true}/></td>
                                                        <td className={ Number(ruralValue.REV_RATE) < 0 || String(ruralValue.REV_RATE).trim() === "" ? "error-cell" : Number(ruralValue.REV_RATE) < Number(ruralValue.UNIT_RATE) ? "warning-cell":Number(ruralValue.REV_RATE) > Number(ruralValue.UNIT_RATE) ? "success-cell":""}><TableInputText splChar={false} type="text" name="REV_RATE" value={ruralValue.REV_RATE} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)} maxLength={10} /></td>
                                                        <td className="text-center"><TableInputText splChar={false} type="text" name="UNITS" value={ruralValue.UNITS === "A" ? "Acres" : ""} label="" errorMessage={""} required={false} onChange={(e) => OnChangeForm4Revised(e, index)} disabled={true} /></td>
                                                        <td className="text-center">
                                                          <Row className="justify-content-center mx-1">
                                                            <Col lg={6}>
                                                              <div className="d-flex flex-column align-items-center" style={{ cursor: "pointer" }} onClick={() => CallDeleteMVForm4Request(ruralValue.ROWID)} >
                                                                <Image alt="Image" width={13} height={13} src="/card/images/delete-red.svg" />
                                                                <span className='icontext'>
                                                                  <small className="text-sm icontext">Delete</small>
                                                                </span>
                                                              </div>
                                                            </Col>
                                                          </Row>
                                                        </td>

                                                      </tr>
                                                    );
                                                  })}
                                                </tbody>
                                              </table>
                                              {(form4ListRevised.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}



                                            </div>
                                          </div>
                                          <div className="pageNextBtn mb-4">
                                          {form4ListRevised.length > 0 && <Button className="next ms-1  me-3" onClick={CallUpdateMVForm4Request} disabled={form4ListRevised.some(item =>  String(item.REV_RATE).trim() === "" || item.REV_RATE < 0)}>Save</Button>}
                                          </div>
                                        </div>
                                      </div>
                                    }

                                  </div>
                                </Tab.Pane>
                              </Tab.Content>
                            </Tab.Container>
                          </div>
                        </div>
                      </div>}
                  </div>
                  <Modal show={showUjuri} onHide={handleClose1} centered={true} className={`${styles2.modalDiv}`}>
                                                    <Modal.Header closeButton>
                                                        <Modal.Title>Add Urban Jurisdiction</Modal.Title>
                                                    </Modal.Header>
                                                    <Modal.Body>
                                                    <div className='mx-3 mt-3'>
                                                        <div className="documentsTable pageTableMain pageTableContainer">
                                                            <Row className="mb-3">
                                                              <Col>
                                                              <TableDropDown onChange={handleChangeUrbanJuris} options={localBodyList} value={urbanjuris.LOCAL_BODY_NAME} name="LOCAL_BODY_NAME" keyName={"LOCAL_BODY_DESC"} label={"LOCAL BODY TYPE"} errorMessage={""} keyValue={"LOCAL_BODY_NAME"} required={true} />
                                                              </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                <Col>
                                                                  <TableInputText type="text" name="WARD_NO" value={urbanjuris.WARD_NO} label={"WARD NO"} errorMessage={""} required={true} disabled={false} onChange={handleChangeUrbanJuris} dot={false} maxLength={4}  autoComplete={false}/>
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                <Col>
                                                                  <TableInputText type="text" name="BLOCK_NO" value={urbanjuris.BLOCK_NO} label={"BLOCK NO"} errorMessage={""} required={true} disabled={false} onChange={handleChangeUrbanJuris} dot={false} maxLength={4}  autoComplete={false}/>
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                <Col>
                                                                  <TableInputText type="text" name="BI_WARD_NO" value={urbanjuris.BI_WARD_NO} label={"BI WARD NO"} errorMessage={""} required={true} disabled={false} onChange={handleChangeUrbanJuris} dot={false} maxLength={2}  autoComplete={false}/>
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-3">
                                                                <Col>
                                                                  <TableInputText type="text" name="BI_BLOCK_NO" value={urbanjuris.BI_BLOCK_NO} label={"BI BLOCK NO"} errorMessage={""} required={true} disabled={false} onChange={handleChangeUrbanJuris} dot={false} maxLength={2}  autoComplete={false}/>
                                                                </Col>
                                                            </Row>
                                                            <Row className="">
                                                                <div className="pageNextBtn text-center" >
                                                                    <Button className='next' onClick={handleurbanJurisdiction} disabled={!(urbanjuris.BLOCK_NO && urbanjuris.WARD_NO && urbanjuris.LOCAL_BODY_NAME)}>Add Data</Button>
                                                                </div>
                                                            </Row>
                                                        </div>
                                                    </div>
                                                    </Modal.Body>
                                                </Modal>
                </div>
                <div>
                </div>
              </div>
            </div>
          </div>
        </div >
      </div ></>
  );
};
export default MarketValueUrban;
