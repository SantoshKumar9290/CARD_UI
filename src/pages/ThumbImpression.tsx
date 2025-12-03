import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";

import { UseGetCC, Tigeneratedocument, getTiCoordinates, Tiinsertupdatedoc, Tipendingesignlist, TiupdateRemarks, TipdfPreview } from "../axios";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ShowAlert, ShowConfirmAlert } from "../GenericFunctions";
import TableInputText from "../components/TableInputText";
import TableInputLongText from "../components/TableInputLongText";
import Button from "../components/Button";
import { toBase64 } from "../util/CommonFunctions";
import Head from "next/head";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { Col, Row, Table } from "react-bootstrap";
import router from "next/router";

const ThumbImpression = () => {
  const [formState, setFormState] = useState({
    selectedOption: null,
    bookno: null,
    registrationYear: "",
    documentNo: "",
    isLoading: false,
    registrationYearError: "",
    options: [],
    fetchData: [],
  });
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
  const igrsEsign = true;
  const [esignUrl, setEsignUrl] = useState("");
  const [xmlValue, setXMLValue] = useState('');
  const [FieldName, setFieldName] = useState("esignRequest");
  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"]);
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0]);
    }
  }, []);
  useEffect(() => {
    if (sessionStorage.getItem('srocode')) {
      fetchData()
    }
  }, []);
  const fetchData = async () => {
    const data = {
      SR_CODE: sessionStorage.getItem('srocode'),
      BOOK_NO: sessionStorage.getItem('bookno'),
      REG_YEAR: sessionStorage.getItem('regyear'),
      DOCT_NO: sessionStorage.getItem('doctno'),
      esignstatus: sessionStorage.getItem('rrn') || '',
      code: sessionStorage.getItem('code'),
    };
    setFormState({
      ...formState,
      bookno: sessionStorage.getItem('bookno'),
      registrationYear: sessionStorage.getItem('regyear'),
      documentNo: sessionStorage.getItem('doctno'),
    })

    try {
      const response = await CallingAxios(Tipendingesignlist(data));
      if (response?.data?.esignstat === 'success') {
        ShowAlert(true, "eSign completed successfully", "");

      }
      else {
        if (sessionStorage.getItem('srocode')) {
          ShowAlert(false, "eSign Failed", "");
        }
        sessionStorage.removeItem('srocode');
        sessionStorage.removeItem('bookno');
        sessionStorage.removeItem('regyear');
        sessionStorage.removeItem('doctno');
        sessionStorage.removeItem('rrn');
        sessionStorage.removeItem('code');
      }
      const data1 = response?.data?.data;
      if (data1 && data1.length > 0) {
        console.log('already data available');
        setSrodetails(response.data.srodata);
        setShowesign(false);
        setFormState((prevState) => ({
          ...prevState,
          fetchData: data1,
        }));
        sessionStorage.removeItem('srocode');
        sessionStorage.removeItem('bookno');
        sessionStorage.removeItem('regyear');
        sessionStorage.removeItem('doctno');
        sessionStorage.removeItem('rrn');
        sessionStorage.removeItem('code');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  const handleFetchData = async (e) => {
    e.preventDefault();
    setSrodetails([]);
    setShowesign(true);
    setFormState((prevState) => ({
      ...prevState,
      fetchData: [],
    }));
    const { bookno, registrationYear, documentNo } =
      formState;
    let data = {
      SR_CODE: LoginDetails.SR_CODE,
      BOOK_NO: formState.bookno,
      REG_YEAR: formState.registrationYear,
      DOCT_NO: formState.documentNo,
      esignstatus: sessionStorage.getItem("rrn") || '',
    };
    if (
      !bookno ||
      !registrationYear ||
      !documentNo
    ) {
      window.alert("Please fill in all the details");
      return;
    }

    if (
      bookno &&
      registrationYear &&
      documentNo
    ) {
      try {
        const response = await CallingAxios(Tipendingesignlist(data));
        const data1 = response.data.data;
        if (data1.length > 0) {
          console.log("already data avaialable");
          setSrodetails(response.data.srodata);
          if (response.data) {
            setShowesign(false);
            setFormState((prevState) => ({
              ...prevState,
              fetchData: data1,
            }));
          }
        } else {
          try {
            let tidata = {
              SR_CODE: LoginDetails.SR_CODE,
              BOOK_NO: formState.bookno,
              REG_YEAR: formState.registrationYear,
              DOCT_NO: formState.documentNo,
            }
            const response = await CallingAxios(Tigeneratedocument(tidata));
            const data = response.data.data;
            setSrodetails(response.data.srodata);
            if (response.data.status) {
              setShowremarks(true);
              setFormState((prevState) => ({
                ...prevState,
                fetchData: data,
              }));
            }
            else {
              ShowAlert(false, "Please complete the eSign process for the document.",'')
              }
          } catch (error) {
            ShowAlert(false, "Please complete the eSign process for the document.", '')
            console.error("Error fetching data:", error);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setFormState((prevState) => ({
          ...prevState,
          isLoading: false,
        }));
      }
    }
  };
  const Deleteaction = (remarksdata) => {
    ShowConfirmAlert(
      `Are You Sure You Wish To Update the remarks?`,
      ["YES", "NO"],
      "Submit",
      remarksdata
    );
  };
  useEffect(() => {
    if (ConfirmPopup.enable === false) {
      if (ConfirmPopup.result === "YES" && ConfirmPopup.type === "Submit") {
        const remarksdata = ConfirmPopup.passData;
        ClearConfirmAlert();
        remarksupdate(remarksdata, formState.fetchData, srodetails);
      } else if (ConfirmPopup.result === "NO" && ConfirmPopup.type === "Submit") {
        ClearConfirmAlert();
      }
    }
  }, [ConfirmPopup]);
  const bookNoOptions = [
    { value: "1", label: "Book 1" },
    { value: "3", label: "Book 3" },
    { value: "4", label: "Book 4" },
  ];
  const resetFields = () => {
    setFormState((prevState) => ({
      ...prevState,
      bookno: null,
      registrationYear: "",
      registrationYearError: "",
      documentNo: "",
      imageUrl: "",
      showImageAndDownload: false,
      pdfUrl: null,
      fetchData: [],
    }));
    setRemarks([]);

    setShowesign(true);
  };
  const handleRegistrationYearChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,4}$/.test(value)) {
      setFormState((prevState) => ({
        ...prevState,
        registrationYear: value,
        registrationYearError: "",
      }));
    } else {
      setFormState((prevState) => ({
        ...prevState,
        registrationYearError: "Please enter a valid 4-digit year.",
      }));
    }
  };

  const handleRegistrationYearBlur = () => {
    const enteredYear = parseInt(formState.registrationYear, 10);
    if (
      formState.registrationYear !== "" &&
      (enteredYear < 1900 || enteredYear > currentYear)
    ) {
      setFormState((prevState) => ({
        ...prevState,
        registrationYearError: `Please enter a year between 1900 and ${currentYear}.`,
      }));
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [PageSize, setPageSize] = useState(5);
  const totalPages = Math.ceil(formState.fetchData.length / PageSize);
  const fetcheddata = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return formState.fetchData.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, PageSize, formState.fetchData]);
  const currentYear = new Date().getFullYear();
  const areFieldsValid =
    !formState.registrationYearError &&
    formState.bookno &&
    /^[1-9]\d{3}$/.test(formState.registrationYear) &&
    /^-?[0-9]\d{0,6}$/.test(formState.documentNo);

  const [remarks, setRemarks] = useState([]);
  const handleRemarks = (e, pageIndex, rowIndex) => {
    const inputValue = e.target.value.replace(/,/g, '');
    if (inputValue.length > 150) {
      ShowAlert(false, 'You can enter only 150 characters.', '');
      return;
    }
    setRemarks(prevRemarks => {
      const newRemarks = prevRemarks.map(page => page ? [...page] : []);
      if (!newRemarks[pageIndex]) newRemarks[pageIndex] = [];
      newRemarks[pageIndex][rowIndex] = inputValue;
      return newRemarks;
    });
  };
  const [showParties, setShowParties] = useState(false);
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

  useEffect(() => {
    setRemarks(Array.from({ length: Math.ceil(formState.fetchData.length / PageSize) }, () => []));
  }, [formState.fetchData]);

  const esign = async (item) => {
    let SR_CODE: any;
    let REG_YEAR: any;
    let BOOK_NO: any;
    let DOCT_NO: any;
    let aadhar: any;
    try {
      aadhar = item.AADHAR;
      SR_CODE = item.SR_CODE || fetcheddata[0].SR_CODE;
      REG_YEAR = item.REG_YEAR || fetcheddata[0].REG_YEAR;
      BOOK_NO = item.BOOK_NO || fetcheddata[0].BOOK_NO;
      DOCT_NO = item.DOCT_NO || fetcheddata[0].DOCT_NO;
      let coorddata = {
        SR_CODE: SR_CODE,
        BOOK_NO: BOOK_NO,
        REG_YEAR: REG_YEAR,
        DOCT_NO: DOCT_NO,
        aadhar: aadhar,
        code: item.CODE
      }
      const response3 = await await CallingAxios(getTiCoordinates(coorddata));
      sessionStorage.setItem("srocode", SR_CODE);
      sessionStorage.setItem("bookno", BOOK_NO);
      sessionStorage.setItem("regyear", REG_YEAR);
      sessionStorage.setItem("doctno", DOCT_NO);
      sessionStorage.setItem("code", item.CODE);

      let esigndata;
      esigndata = response3.data.Result;
      sessionStorage.setItem("rrn", esigndata.rrn);

      let esignpostUrl = response3?.data?.data?.esignPostUrl;
      let xmlvalue = response3?.data?.data?.eSignRequest;
      let filedname = response3?.data?.data?.fieldName;
      setEsignUrl(esignpostUrl);
      setXMLValue(xmlvalue);
      setFieldName(filedname);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  function normalizeArrays(arrays) {
    return arrays.map(array => {
      let newArray = [...array];
      while (newArray.length < PageSize) {
        newArray.push('');
      }
      return newArray;
    });
  }

  const remarksupdate = async (remarks, item, srodetails) => {
    const SR_CODE = item[0].SR_CODE;
    const REG_YEAR = item[0].REG_YEAR;
    const BOOK_NO = item[0].BOOK_NO;
    const DOCT_NO = item[0].DOCT_NO;

    const partylength = item.length;
    const totallength = item.length + srodetails.length;
    let normalizedData = normalizeArrays(remarks);
    let updatestatus;
    try {
      setFormState((prevState) => ({
        ...prevState,
        isLoading: true,
      }));
      let data = {
        remarks: normalizedData,
        SR_CODE: SR_CODE,
        BOOK_NO: BOOK_NO,
        REG_YEAR: REG_YEAR,
        DOCT_NO: DOCT_NO,
        totallength: totallength
      }
      // const response3 = await CallingAxios(TiupdateRemarks(data));
      // if (response3.status) {
      let stop = 0;
      for (let i = 0; i <= totallength; i++) {
        let matched = false;
        if (item.length <= i) {
          matched = true;
          if (stop == 0) {
            for (let j = 0; srodetails.length > j; j++) {
              try {
                let insertdata = {
                  SR_CODE: item[1].SR_CODE,
                  BOOK_NO: item[1].BOOK_NO,
                  DOCT_NO: item[1].DOCT_NO,
                  REG_YEAR: item[1].REG_YEAR,
                  AADHAR: srodetails[j].AADHAR,
                  NAME: srodetails[j].NAME,
                  i: i,
                  matched: matched,
                  partylength: partylength,
                  remarks: normalizedData,
                }
                await CallingAxios(Tiinsertupdatedoc(insertdata));
                stop = 1;
              } catch (error) {
                console.error("Error fetching item:", error);
              }
            }
          }
        } else {
          try {
            matched = false;
            let insertdata2 = {
              SR_CODE: item[i].SR_CODE,
              BOOK_NO: item[i].BOOK_NO,
              DOCT_NO: item[i].DOCT_NO,
              REG_YEAR: item[i].REG_YEAR,
              AADHAR: item[i].AADHAR,
              NAME: item[i].NAME,
              EC_NUMBER: item[i].EC_NUMBER,
              CODE: item[i].CODE,
              remarks: normalizedData,
              i,
              matched,
              partylength,
            }
            let Tiinsert = await CallingAxios(Tiinsertupdatedoc(insertdata2));
            if (Tiinsert.status) {
              updatestatus = true;
            }
          } catch (error) {
            console.error("Error fetching data:", error);
          }
        }
      }
      if (updatestatus) {
        const response3 = await CallingAxios(TiupdateRemarks(data));
        if (response3.status) {
          ShowAlert(true, "Remarks Updated Successfully", '')
        }
      }
      setShowesign(false);
      // }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setFormState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  };
  const handleshowParties = () => {
    setShowParties(false);
  };
  const handleSROData = () => {
    setShowParties(true);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    const isNumericField = ["bookno", "doctno", "rdoctno", "ryear", "amountdue"].includes(name);
    const numericValue = isNumericField ? /^\d*$/.test(value) ? value : formState[name] : value;
    if (name === "amountdue" && parseFloat(numericValue) === 0) {
      return;
    }
    setFormState({
      ...formState,
      bookno: numericValue
    });
  };
  const PDFPreview = async (fetchData: any[]) => {
    try {
      const { bookno, registrationYear, documentNo } = formState;
      let data = {
        SR_CODE: LoginDetails.SR_CODE,
        BOOK_NO: bookno,
        REG_YEAR: registrationYear,
        DOCT_NO: documentNo
      }
      const response2 = await await CallingAxios(
        TipdfPreview(data)
      );
      if (response2) {
        const binaryData = atob(response2);
        const byteArray = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
          byteArray[i] = binaryData.charCodeAt(i);
        }
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank')
      }
      else {
        console.error('No valid PDF data found in the response');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  let cancelaction = () => {
    setShowremarks(!showremarks)
    setFormState({ ...formState, fetchData: [] });
  }
  return (
    <div className="pageMainWrap innerpage">
      <Head>
        <title>Thumb Impression - CARD</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
      <div className="mainWrapper mt-0 mx-3">
        <div
          className="wrapperInner"
          style={{ minHeight: `calc(100vh - 228px)` }}
        >
          <div className="acknowledgement">
            <h4> THUMB IMPRESSION </h4>
          </div>
          <div className="container gettabledetails mt-4">
            <Row className="mb-4">
              <Col lg={3} md={4} xs={12} className="mb-4">
                <TableDropDown required={false} onChange={handleChange} options={[{ label: "Book 1", value: 1 }, { label: "Book 2", value: 2 }, { label: "Book 3", value: 3 }, { label: "Book 4", value: 4 }]} name={"bookno"} value={formState.bookno} keyName={"label"} label={"Book No"} errorMessage={""} keyValue={"value"} disabled={false} />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-4">
                <TableInputText
                  autoComplete={false}
                  type={"text"}
                  required={true}
                  onChange={handleRegistrationYearChange}
                  maxLength={4}
                  name={"registrationYear"}
                  value={formState.registrationYear}
                  label={"Reg Year"}
                  errorMessage={""}
                  onBlurCapture={handleRegistrationYearBlur}
                />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-4">
                <TableInputText
                  autoComplete={false}
                  type={"text"}
                  required={true}
                  value={formState.documentNo}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^-?\d{0,6}$/.test(value)) {
                      setFormState((prevState) => ({
                        ...prevState,
                        documentNo: value,
                      }));
                    }
                  }}
                  name={"registrationYear"}
                  label={"Document Number"}
                  errorMessage={""}
                />
              </Col>
              <Col lg={3} md={4} xs={12} className="mb-4 d-flex justify-content-end">
                <Button
                  btnName={"Fetch Data"}
                  type={"submit"}
                  disabled={!areFieldsValid}
                  onClick={handleFetchData}
                />
              </Col>
            </Row>
            {!showesign && (
              <div className="d-flex justify-content-center mt-3">
                <div>
                  <button
                    style={{
                      backgroundColor: showParties ? "#a9a9c2" : "#274c77",
                    }}
                    className="btn text-white ms-3 "
                    onClick={handleshowParties}
                  >
                    Parties eSign
                  </button>
                </div>
                <div>
                  <button
                    style={{
                      backgroundColor: !showParties ? "#a9a9c2" : "#274c77",
                    }}
                    className="btn text-white  mx-3"
                    onClick={handleSROData}
                  >
                    SRO eSign
                  </button>
                </div>
              </div>
            )}

            <div className="text-center text-danger" id="nodatafound"></div>
            <div className="container d-flex justify-content-center mt-2">
              <div className="attendance-table-container">
                {formState.fetchData && formState.fetchData.length > 0 && (
                  <div className="table-responsive">
                    <Table
                      className="table table-bordered table-striped  custom-table"
                    >
                      <thead style={{ backgroundColor: "#274c77" }} className="text-white">
                        <tr>
                          <th colSpan={5} className="text-center">
                            THUMB IMPRESSION REGISTER RELATING TO OFFICE ATTENDANCE
                          </th>
                        </tr>
                        <tr>
                          <th className="text-center ">S.No.</th>
                          {!showParties ? (<>
                            <th className=" text-center">Name of the Party</th>
                            {fetcheddata[0].PARTY_CODE && <> <th className=" text-center">Code</th>
                              <th className=" text-center">EC No.</th> </>}
                          </>

                          ) : (
                            <th className=" text-center">Name of the SRO</th>
                          )}
                          {!showesign ? (
                            <th className="text-center">Action</th>
                          ) : (
                            <th className="text-center">Remarks</th>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {!showParties &&
                          fetcheddata.map((item, index) => (
                            <tr key={index} >
                              <td className="text-center">
                                <td>{formState.fetchData.findIndex((x) => x == item) + 1}</td>
                              </td>
                              <td>{item.NAME}</td>
                              {item.PARTY_CODE && <td>{item.PARTY_CODE}</td>}
                              {item.EC_NUMBER && <td>{item.EC_NUMBER}</td>}
                              {!showesign ? (
                                <td className="">
                                  <td className=" text-center d-flex justify-content-center ">{item.ESIGN_STATUS == 'Y' ? <div className="fw-bold "><Image className="bg-success rounded-4 p-0 me-0" alt="Image" width={20} height={20} src="/card/images/tick.svg" /></div> : item.ESIGN_STATUS == 'Y' && !item.DN_QUALIFIER ? '' : (
                                    <Button
                                      type="button"
                                      btnName={'eSign'}
                                      onClick={(e) => esign(item)}
                                    />
                                  )}</td>
                                </td>
                              ) : (
                                <td className="text-center">
                                  <TableInputLongText
                                    required={false}
                                    value={(remarks[currentPage - 1] && remarks[currentPage - 1][index]) || ""}
                                    onChange={(e) => handleRemarks(e, currentPage - 1, index)}

                                    name={"Remarks"}
                                    label={""} placeholder={""} />
                                </td>
                              )}
                            </tr>
                          )
                          )}

                        {!showesign &&
                          showParties &&
                          srodetails.map((item, index) => (
                            <tr key={index} >
                              <td className="text-center">{index + 1}</td>
                              <td className="text-start">{item.EMPL_NAME || item.NAME}</td>
                              <td className="">
                                <td className=" text-center d-flex justify-content-center">{item.ESIGN_STATUS == 'Y' && item.DN_QUALIFIER != null ? <div className="fw-bold "><Image className="bg-success rounded-4 p-0 me-0" alt="Image" width={20} height={20} src="/card/images/tick.svg" /></div> : item.ESIGN_STATUS == 'Y' && item.DN_QUALIFIER == null ? '' : (
                                  <Button
                                    type="button"
                                    btnName={'eSign'}
                                    onClick={(e) => esign(item)}
                                  />
                                )}</td>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </Table>
                    {!showParties && (
                      <div className="pagination d-flex align-items-center justify-content-end">
                        <div className="paginationMain mb-4">
                          <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                            <li className="PageItems">
                              Items per page:{" "}
                              <select className='text-center'
                                value={PageSize}
                                onChange={(e) => {
                                  setPageSize(Number(e.target.value));
                                  setCurrentPage(1);
                                }}
                              >
                                {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (
                                  <option key={pageSize} value={pageSize}>
                                    {pageSize}
                                  </option>
                                ))}
                              </select>
                            </li>
                            <li className="pagesList mb-2 ">
                              <a className="page-link">
                                Page {currentPage} of {Math.ceil(formState.fetchData.length / PageSize)}
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div className='paginationMain d-flex'>
                          <ul className='pagination d-flex'>
                            <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)}
                            >
                              <a className="page-link mt-2 me-2 ms-0" >
                                <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                              </a>
                            </li>
                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                            >
                              <a className="page-link mb-5 mt-2 ">
                                <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    )
                    }
                  </div>
                )}

                {showremarks && showesign && (
                  <div className="d-flex justify-content-end  mb-5">
                    <div className="mx-2">
                      <Button
                        btnName={"Back"}
                        type={"submit"}
                        onClick={cancelaction} />
                    </div>
                    <div>
                      <Button
                        btnName={"Remarks Update"}
                        type={"submit"}
                        onClick={() =>
                          Deleteaction(remarks)
                        }
                      />
                    </div>
                  </div>
                )}

                {!showesign && (
                  <div className="d-flex justify-content-end mb-5">
                    <Button
                      btnName={"PDF Preview"}
                      type={"submit"}
                      onClick={() => PDFPreview(formState.fetchData)}
                    />
                  </div>
                )}
              </div>
            </div>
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
  );
};
export default ThumbImpression;