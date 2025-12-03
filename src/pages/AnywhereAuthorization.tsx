import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Tab, Tabs } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import TableDropDown from "../components/TableDropDown";
import { useRouter } from "next/router";
import { SaveAnywhereComment, UseActionAnywhereAuthorization, UseGetAnywhereAuthorization, UseGet_CheckSlip_Doc, getCurrentTime } from "../axios";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ClearInputPopup, ClearPDFPopup, DownloadDocument, GetCurrentDate, ShowAlert, ShowConfirmAlert, ShowInputPopup, ShowPDFPopup, calculateTimeElapsed, getBase64, openPdfInNewTab, anywhereDownloadDocument, decryptData } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";


const AnywhereAuthorization = () => {
  let router = useRouter();
  const [Status, setStatus] = useState("N");
  const [AnywhereAuthorizationList, setAnywhereAuthorizationList] = useState<any>([])
  const Loading = useAppSelector((state) => state.common.Loading);
  const InputPDFPopupMemory = useAppSelector((state) => state.common.InputPDFPopupMemory);
  const ConfirmPopupMemory = useAppSelector((state) => state.common.ConfirmPopupMemory)
  const [LoginDetails, setLoginDetails] = useState<any>({})
  const [selectedOption, setSelectedOption] = useState("ID");
  const [searchTerm, setSearchTerm] = useState("");
  const [esignDoc, setEsignDoc] = useState("")

  // const [columns, setcolumns] = useState<any>([{
  //   Header: "1",
  //   columns: [
  //     { Header: "app Id", accessor: "ID", },
  //     { Header: "Habitation Name", accessor: "LOC_HAB_NAME", },
  //     { Header: "Schedule No", accessor: "SCHEDULE_NO", },
  //     { Header: "Village", accessor: "VILLNAME", },
  //     { Header: "Total Extent", accessor: "TOTAL_EXTENT" }
  //   ],
  // }]);

  const columns = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        { Header: "app Id", accessor: "ID", },
        // { Header: "Habitation Name", accessor: "LOC_HAB_NAME", },
        { Header: "Schedule No", accessor: "SCHEDULE_NO", },
        { Header: "Village", accessor: "VILLNAME", },
        { Header: "Total Extent", accessor: "TOTAL_EXTENT" },
        { Header: "Submitted Time(Minutes)", accessor: "SUBMIT_DATE" }
      ],
    },
  ], []);


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
        if(Memory[0].access && Memory[0].access.ANY_AUTH) {
          if(Memory[0].Status != 'ITINER') {
            setLoginDetails(Memory[0]);
            CallAnywhereAuthorization(Memory[0].SR_CODE);
            const resubmitDoc = localStorage.getItem("FinalResubmittedDoc")
            if(resubmitDoc != null){
              const data = JSON.parse(decryptData(resubmitDoc));
              if(data && data.title != null){
                const { title, inputs, pdf, buttons, type, passData } = data
                ShowPDFPopup(title, inputs, pdf, buttons, type, passData);
              }
            }
          }
          else {
            router.push("/pdeScrutinyList");
          }
        }
        else {
          ShowAlert(false, "Invalid Login", "/", "4000");
        }
      }
  }, [])

  useEffect(() => {
    if (InputPDFPopupMemory.enable == false && InputPDFPopupMemory.result && InputPDFPopupMemory.type == "VerifyDoc") {
      ClearPDFPopup();
      if (InputPDFPopupMemory?.result?.button == "Submit") {
        // let base = getBase64(InputPDFPopupMemory.result.PP_DOC);
        // console.log(base)
        // console.log(InputPDFPopupMemory.result);
        // window.alert("hit");
        // return;
        CallSaveAnywhereComment(InputPDFPopupMemory.result, InputPDFPopupMemory.passData)
      }
    }
  }, [InputPDFPopupMemory])
    ;
  const CallSaveAnywhereComment = async (EnteredData, passData) => {
    let data = {
      STATUS: "Y",
      REJECT_REASON: EnteredData.REJECT_REASON,
      PP_CHECK: EnteredData.PP_CHECK,
      MV_CHECK: EnteredData.MV_CHECK,
      PP_COMMENT: EnteredData.PP_COMMENT?EnteredData.PP_COMMENT:"",
      MV_COMMENT: EnteredData.MV_COMMENT?EnteredData.MV_COMMENT:"",
      ID: passData.ID,
      SCHEDULE_NO: passData.SCHEDULE_NO,
      SR_CODE: LoginDetails.SR_CODE,
      PP_DOC: EnteredData.PP_DOC_BASE64?EnteredData.PP_DOC_BASE64:"",
      MV_DOC: EnteredData.MV_DOC_BASE64?EnteredData.MV_DOC_BASE64:"",
      STAMP_DUTY: EnteredData.STAMP_DUTY || 0 ,
      REGISTRATION_FEE: EnteredData.REGISTRATION_FEE || 0,
      USER_CHARGES: EnteredData.USER_CHARGES || 0,
      FINAL_CHARGEABLE_VALUE: EnteredData.FINAL_CHARGEABLE_VALUE || 0,
      OTHER_DOC: EnteredData.OTHER_DOC_BASE64?EnteredData.OTHER_DOC_BASE64:""
    }
    let result = await CallingAxios(SaveAnywhereComment(data));
    if (result.status) {
      ShowAlert(true, "Document comment saved successfully.", "");
      CallAnywhereAuthorization(LoginDetails.SR_CODE);
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  // useEffect(() => {

  //   if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "RejectAuth") {
  //     ClearInputPopup();
  //     CallRejectDoc(InputPopupMemory.result, InputPopupMemory.passData)
  //   }
  // }, [InputPopupMemory])


  // useEffect(() => {
  //   if (ConfirmPopupMemory.enable == false && ConfirmPopupMemory.result && (ConfirmPopupMemory.type == "ApproveAuth" || InputPopupMemory.type == "RejectAuth")) {
  //     ClearConfirmAlert();
  //   }
  // }, [ConfirmPopupMemory])

  // const CallRejectDoc = async (RejectReason, index) => {

  //   let filterData = AnywhereAuthorizationList[index]
  //   let data = {
  //     ID: filterData.ID,
  //     STATUS: "N",
  //     REASON: RejectReason.reason + " - " + RejectReason.comment,
  //     SR_CODE: LoginDetails.SR_CODE
  //   }
  //   let result = await UseActionAnywhereAuthorization(data);
  //   if (result.status) {
  //     CallAnywhereAuthorization(LoginDetails.SR_CODE);
  //     ShowConfirmAlert("Document Rejected ", ["OK"], "RejectAuth", "");

  //   }
  // }


  const CallAnywhereAuthorization = async (SR_CD) => {
    let result = await CallingAxios(UseGetAnywhereAuthorization(SR_CD));
    let result1;
      if(result.status) {
        result1 = await CallingAxios(getCurrentTime());
      }
    if (result.status && result1.status) {
      let newData = [];
      result.data.map(x => {
        newData.push({ ...x, TOTAL_EXTENT_UNIT: x.TOTAL_EXTENT + x.TOTAL_EXT_UNIT,SUBMIT_DATE:calculateTimeElapsed(x.ENTRY_DATE, result1.data[0].CURRENT_DATE) })
      })
      setAnywhereAuthorizationList(newData);
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }


  const PendingTable = ({ columns, data }) => {
    const { getTableProps, page, prepareRow, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable(
      { columns, data, initialState: { pageIndex: 0, pageSize: 5 }, },
      usePagination
    );


    // const OnclickApprove = async (index) => {
    //   let filterData = AnywhereAuthorizationList[index];
    //   let data = {
    //     ID: filterData.ID,
    //     SR_CODE: LoginDetails.SR_CODE,
    //     STATUS: "Y",
    //     REASON: "",
    //   }
    //   let result = await UseActionAnywhereAuthorization(data);
    //   if (result.status) {
    //     CallAnywhereAuthorization(LoginDetails.SR_CODE);
    //     ShowConfirmAlert("Document Approved successfully", ["OK"], "ApproveAuth", "");
    //   }
    // }

    // const OnClickReject = async (index) => {
    //   let options = [
    //     { label: "Name expansion" },
    //     { label: "Surname is not matching" },
    //     { label: "Documents are not proper" },
    //     { label: "Residence proofs wrong" },
    //     { label: "Witness" },
    //     { label: "Other" }
    //   ];
    //   let inputs = [
    //     { name: "reason", type: "select", label: "Reject Reason", options: options, keyName: "label", keyValue: "label" },
    //     { name: "comment", type: "textaera", label: "Comment", required: true, maxLength: 1000, }
    //   ];
    //   ShowInputPopup("Application List Reject", inputs, "RejectAuth", index);
    // }


    // const View_CheckSlip_Doc = async (index: any, type) => {
    //   // window.alert(index)
    //   let filterData = filteredData[index]
    //   let data = {
    //     docNo: filterData.ID,
    //     type: type == "cs" ? "checkSlip" : type == "Edc" ? "engDocs" : "telugu"
    //   }
    //   let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
    //   if (result.Success) {
    //     let base64Data = result.dataBase64;
    //     openPdfInNewTab(base64Data);
    //   }
    //   else {
    //     ShowAlert(false, result.message, "");
    //   }
    // }

    const OnclickAddComment = async (index) => {
      // window.alert(index);
      let filterData = filteredData[index]
      let checkStatus = LoginDetails.Status === 'ITINER' ? false : true;
      if(checkStatus === true) {
      let data = {
        docNo: filterData.ID,
        type: "checkSlip"
      }
      let challans = [], cashReceiptSro = '';
      if(filterData.RESUBMIT_CHALLANS){
        challans = JSON.parse(filterData.RESUBMIT_CHALLANS).map(item => {
          const [receipt, regYear] = item.split('/').map(Number);
          return { receipt, regYear };
        });

        cashReceiptSro = filterData.ID.slice(2, 6); 
        if (cashReceiptSro.startsWith('0')) {
          cashReceiptSro = cashReceiptSro.slice(1);
        }
      }
      // ShowConfirmAlert("Are you sure you wish to mark document: " + filterData.APP_NO + " as Verified ?", ["YES", "NO"], "confirmVerify", filterData);
      let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
      if (result.Success) {
        let inputs : any = []
        inputs.push(
          {name: "PP_CHECK", type: "radio", title: "Is PP Check Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12, defaultValue: "No" },
          { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 },
          { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 },
          { name: "PP_COMMENT", type: "textaera", label: "PP Check Comment", required: true, maxLength: 2000, enableOn: "PP_CHECK", enableValue: "N" },
          { name: "PP_DOC", type: "file", label: "PP Check Document", required: true, enableOn: "PP_CHECK", enableValue: "N" },
          { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 },
          { name: "MV_CHECK", type: "radio", title: "Is market value Clear?", options: [{ label: "Yes", value: "Y" }, { label: "No", value: "N" }], keyName: "label", keyValue: "value", required: false, maxLength: 12 },
        )
        if(filterData.RESUBMITTED == 1){
          inputs.push(
            { name: "RESUBMIT", type: "list", title: "Resubmitted cash Receipts", value: filterData.RESUBMIT_CHALLANS ? challans : [], cashReceiptSro: cashReceiptSro, maxLength: 12 },
            {name: "ESIGN", type: "button", title: "eSign", value: esignDoc, maxLength: 12 },
            { name: "MV_COMMENT", type: "textaera", label: "Market Value Comment", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", resubmitted: filterData.RESUMITTED || 0 }, 
            { name: "MV_DOC", type: "file", label: "Market Value Document", required: true, enableOn: "MV_CHECK", enableValue: "N" },
            { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 }
          )
        }else{
          inputs.push(
            { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 },
            { name: "", type: "", label: "",enableOn: "MV_CHECK", maxLength: 2000 },
          ) 
        }

        if(filterData.RESUBMITTED != 1){
          inputs.push(
            { name: "STAMP_DUTY", type: "number", label: "Stamp Duty Value", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", defaultValue: 0, resubmitted: filterData.RESUMITTED || 0 } ,
            { name: "REGISTRATION_FEE", type: "number", label: "Registration fee", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", defaultValue: 0 },
            { name: "USER_CHARGES", type: "number", label: "User Charges", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", defaultValue: 0 },
            { name: "FINAL_CHARGEABLE_VALUE", type: "number", label: "Final Chargeable Value", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", defaultValue: 0 },
            { name: "MV_DOC", type: "file", label: "Market Value Document", required: true, enableOn: "MV_CHECK", enableValue: "N" },
            { name: "MV_COMMENT", type: "textaera", label: "Market Value Comment", required: true, maxLength: 2000, enableOn: "MV_CHECK", enableValue: "N", resubmitted: filterData.RESUMITTED || 0 }, 
          )
        }
        inputs.push(
          { name: "othChk", type: "radio", title: "Any Other Comment?", options: [{ label: "Yes" }, { label: "No" }], keyName: "label", keyValue: "label", required: false, maxLength: 12 },
          { name: "REJECT_REASON", type: "textaera", label: "Other Comment", required: true, maxLength: 2000, enableOn: "othChk", enableValue: "Yes" },
          { name: "OTHER_DOC", type: "file", label: "Other Document", required: true, enableOn: "othChk", enableValue: "Yes" },
        )
        ShowPDFPopup("Verify Document", inputs, result.dataBase64, ["Submit"], "VerifyDoc", filterData);
      }
    }
      else {
      ShowAlert(false, "Not Authorized to access","");
    }
    }

    

    // Render the UI for your table
    return (
      <div className="tableWithPagination table-responsive">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr>
              <th className="text-center">App ID</th>
              {/* <th className="text-center">Habitation Name</th> */}
              <th className="text-center">Schedule No</th>
              <th className="text-center">Village</th>
              <th className="text-center">Total Extent</th>
              <th className="text-center">Submitted Time(Minutes)</th>
              <th className="text-center">Documents</th>
              <th className="text-center">Anywhere Documents</th>
              {Status == "N" || !Status ? <th className="text-center">Action</th> : null}
            </tr>
          </thead>
          <tbody {...getTableProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr key={i}>
                  {
                    row.cells.map((cell, index) => {
                      return (
                        (cell.column.id =='ID' && cell.row.original.RESUBMITTED === 1) 
                          ?
                          <td key={index} className="text-center"> {cell.render("Cell")}(RS)</td>
                              :
                          <td key={index} className="text-center"> {cell.render("Cell")}</td>
                      );
                    })
                  }
                  <td className="text-center">
                    <button data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() =>{ let data = filteredData[i + (pageIndex * pageSize)].ID; DownloadDocument(data)}}>
                      <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                      {/* <small>Check Slip</small> */}
                    </button>
                  </td>

                  <td className="text-center">
                     <button data-bs-toggle="modal" data-bs-target="#viewdetails" className="basicDetails" onClick={() =>{ let data = filteredData[i + (pageIndex * pageSize)].ID; anywhereDownloadDocument(data)}}>
                       <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                       {/* <small>Check Slip</small> */}
                     </button>
                   </td>

                  {Status != "A" && Status != "P" ? <td className="text-center">
                    <div className="d-flex justify-content-center">
                      <button className="Verifybtn" onClick={() => OnclickAddComment(i + (pageIndex * pageSize))}>Add Comment</button>
                      {/* <button className="Acceptbtn" onClick={() => OnclickApprove(i + (pageIndex * pageSize))}>Approve</button> */}
                      {/* <button className="Acceptbtn Amendbtn" onClick={() => { OnClickReject(i + (pageIndex * pageSize)) }} >Reject</button> */}
                    </div>
                  </td> : null}
                </tr>
              );
            })}
          </tbody>
        </table>
        {(AnywhereAuthorizationList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 15, 20].map((pageSize) => (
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
              <a className="page-link"> <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" /></a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link"><Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" /></a>
            </li>
          </ul>
        </div>
      </div>
    );
  }


  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };

  const filterData = () => {
    return AnywhereAuthorizationList.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
    });
  };

  const filteredData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '5%', marginLeft: '4%' }}>
          <Head>
            <title>AnywhereAuthorization - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Anywhere Authorization</h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Tab.Container defaultActiveKey="pending">
                  <div className="pageTabsMain">
                    <div className="pageTableTabs">
                      <Row className="tableMarginTop">
                        <Col lg={4} md={6} sm={12} className="d-flex mb-2">
                          <div className={styles.searchdropdown}>
                            <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                          </div>
                          <div className={styles.searchBar}>
                            <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                          </div>
                        </Col>
                      </Row>
                      <PendingTable columns={columns} data={filteredData} />
                    </div>
                  </div>
                </Tab.Container>
              </div>
              {/* <div className="modal fade modal-lg modal-heightt" id="viewdetails" aria-labelledby="viewdetails" aria-hidden="true">
                <div className="modal-dialog pdeModal">
                  <div className="modal-content">
                    <div className="d-flex align-items-end flex-column pt-4">
                      <button type="button" className="btn-close px-5" data-bs-dismiss="modal" aria-label="Close">
                        <Image width={20} height={20} src="/card/images/popup-close.svg" alt="PopupClose" />
                      </button>
                    </div>
                    <div className="modal-body modalCheckSlip">
                      <Tabs defaultActiveKey="Check Slip Report" id="justify-tab-example" className="mb-3" justify>
                        <Tab eventKey="Check Slip Report" title="Check Slip Report" className="text-center scrollable">
                          <Image width={500} height={800} src="/card/images/checkslip.svg" alt="checkslip" />
                        </Tab>
                        <Tab eventKey="Slot Booking Slip" title="Slot Booking Slip" className="text-center scrollable">
                          <Image width={800} height={1000} src="/card/images/form60.svg" alt="slotbooking" />
                        </Tab>
                        <Tab eventKey="Acknowledgement Slip" title="Acknowledgement Slip" className="text-center scrollable">
                          <Image width={800} height={500} src="/card/images/acknowledgement.svg" alt="AcknowledgementSlip" />
                        </Tab>
                        <Tab eventKey="Form 60/61" title="Form 60/61" className="text-center scrollable">
                          <Image width={800} height={500} src="/card/images/form60.svg" alt="Form60/61" />
                        </Tab>
                      </Tabs>
                    </div>
                  </div>view
                </div>
              </div> */}
              {/* //checkslip modal */}
              {/* <div className="modal fade modal-lg modal-heightt" id="view" aria-labelledby="view" aria-hidden="true">
                <div className="modal-dialog pdeModal">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title" id="exampleModalLabel">Check Slip Report</h1>
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                        <Image width={20} height={20} src="/card/images/popup-close.svg" alt="close" />
                      </button>
                    </div>
                    <div className="modal-body modalCheckSlip text-center">
                      <div className="scrollable">
                        <Image width={500} height={800} src="/card/images/checkslip.svg" alt="checkslip" />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* Nature of document modal */}
              {/* <div className="modal fade modal-lg modal-heightt" id="natureDocument" aria-labelledby="natureDocumnet" aria-hidden="true">
                <div className="modal-dialog pdeModal">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title" id="exampleModalLabel">Document Generation - Sale Deed</h1>
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                        <Image width={20} height={20} src="/card/images/popup-close.svg" alt="close" />
                      </button>
                    </div>
                    <div className="modal-body modalCheckSlip text-center">
                      <div className="scrollable">
                        <Image width={800} height={500} src="/card/images/saledeed.svg" alt="Nature Document" />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* refuse icon popups modal */}
              {/* <div className="modal fade modal-md" id="refusedetails" aria-labelledby="refusedetails" aria-hidden="true">
                <div className="modal-dialog pdeModal">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title" id="exampleModalLabel">Application List Refuse</h5>
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                        <Image alt="Image" width={20} height={20} src="/card/images/popup-close.svg" />
                      </button>
                    </div>
                    <div className="modal-body">
                      <Row>
                        <select className="form-select form-select form-data mb-3">
                          <option selected>Select Reason</option>
                          <option value="1">Fake Documents</option>
                          <option value="2">Third party Person</option>
                          <option value="3">Property tax receipts</option>
                          <option value="4">Others</option>
                        </select>
                      </Row>
                      <Row>
                        <textarea className="form-control form-select inputcomment" rows={5} id="comment" placeholder="comments" />
                      </Row>
                      <Row>
                        <Col>
                          <div className="d-flex justify-content-center mt-3">
                            <button data-bs-toggle="modal" data-bs-target="#checkdetails" type="button" className="bluebuttonclass">Submit</button>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="modal fade modal-md" id="checkdetails" aria-labelledby="checkdetails" aria-hidden="true">
                <div className="modal-dialog pdeModal">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title" id="exampleModalLabel">Application No: 456787654</h5>
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                        <Image alt="Image" width={20} height={20} src="/card/images/popup-close.svg" />
                      </button>
                    </div>
                    <div className="modal-body">
                      <Row>
                        <div className="text-center">
                          <div><Image alt="Image" width={80} height={80} src="/card/images/accept1.svg" /></div>
                          <h5>Acknowledgement No: <strong>345</strong></h5>
                        </div>
                        <div className="text-center">
                          <h5>Check Slip No: <strong>212</strong></h5>
                        </div>
                        <div className="text-center">
                          <h5>has been generated successfully.</h5>
                        </div>
                      </Row>
                      <div className="table-responsive">
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div style={{ height: '102px' }}></div> */}
            </div>
          </div>
        </div>
        {/* <pre>{Status}</pre> */}
        {/* <pre style={{marginLeft:'30px'}}>{JSON.stringify(AnywhereAuthorizationList, null, 2)}</pre> */}
      
        {/* <pre style={{marginLeft:'30px'}}>{JSON.stringify(LoginDetails, null, 2)}</pre> */}
      </div>
    </div>
  );
};

export default AnywhereAuthorization;
