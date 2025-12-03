import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { useReactToPrint } from "react-to-print";
import axios from "axios";
import PrintedData from "./PrintedData";
import { CSVLink } from "react-csv";
import { Col, Container, Row, Table } from "react-bootstrap";
import { CallingAxios } from "../../GenericFunctions";
import moment from "moment";
import { getDistlist,getSROlist,getData,getmisDrildown,getMutationlist } from "../../axios";

const Misfinalreport = () => {
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [sroCodes, setSroCodes] = useState([]);
  const [selectedSroCode, setSelectedSroCode] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedOption, setSelectedOption] = useState("option1");
  const [apiParameter, setApiParameter] = useState("param1");
  const [count, setCount] = useState([]); 
  const PDF = useRef();
  const [showTable, setShowTable] = useState(false);
  let [maxD,setMaxD]= useState(Date)

  const handleTableRowClick = async(selectedSroCode) => {
    
    try{
    const params= {
      srocode: selectedSroCode,
      fromdate: fromDate,
      todate: toDate,
      parameter: apiParameter
    }
   let response= await CallingAxios(getmisDrildown(params))
      if(response.status) {
        const dataToPrint = response.data;
        localStorage.setItem(
          "RECORD-DATA",
          JSON.stringify({
            dataToPrint,
            selectedDistrict: districts.filter(
              (d) => d.DR_CD == selectedDistrict
            )[0].DR_NAME,
            fromDate,
            toDate,
            apiParameter,
            typeOfDocument: radioOptions.filter(
              (r) => r.value === selectedOption
            )[0].label,
          })
        );
        setTimeout(() => {
          window.open("/card/reports/PrintedData", "_blank");
        }, 0);

        <PrintedData
          data={dataToPrint}
          district={selectedDistrict}
          sroName={selectedSroCode}
          typeOfDocument={apiParameter}
        />;
      }
    }catch(error)  {
        console.error("Error fetching data from other API:", error);
      };
  };

  const fetchDistrictList = async() => {
    try{
    const response = await CallingAxios(getDistlist())
      if(response.status) {
        const data = response.data;
        if (Array.isArray(data)) {
          const sortedDistrictList = data.sort((a, b) =>
            a.DR_NAME.localeCompare(b.DR_NAME)
          );
          setDistricts(sortedDistrictList);
        } else {
          console.error("Error: Response data is not an array.");
        }
      }
    }
    catch(error) {
        console.error("Error fetching district:", error);
      };
  };

  useEffect(() => {
    fetchDistrictList();
  }, []);

  useEffect(()=>{
    let cDate = new Date();
    let dd = String(new Date(cDate).getDate()).padStart(2,"0")
    let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!
    let yyyy = new Date(cDate).getFullYear();
    setMaxD(yyyy+'-'+mm+'-'+dd)
},[]) 

useEffect(() => {
  if (selectedDistrict) {
    const fetchSROList = async () => {
      try {
        const response = await CallingAxios(getSROlist(selectedDistrict));
        if (response.status) {
          const sroData = response.data;
          setSroCodes(sroData);
        }
      } catch (error) {
        console.error("Error fetching SRO codes:", error);
      }
    };

    fetchSROList();
    }
  }, [selectedDistrict]);

  const handleDistrictChange = (event) => {
    const selectedDistrict = event.target.value;
    if (!selectedDistrict) {
      alert("Please select a district.");
      return;
    }
    setSelectedDistrict(selectedDistrict);
    setSelectedSroCode("");
    setFromDate("");
    setToDate("");
    console.log({ selectedDistrict });
  };

  const handleSroCodeChange = (event) => {
    const selectedSroCode = event.target.value;
    setSelectedSroCode(selectedSroCode);
  };

  const handleFromDateChange = (event) => {
    const selectedFromDate = event.target.value;
    setFromDate(selectedFromDate);
    setToDate("");
  };

  const handleToDateChange = (event) => {
    const selectedToDate = event.target.value;
    setToDate(selectedToDate);
  };

  const isFormValid = () => {
    return (
      fromDate.trim() !== "" &&
      toDate.trim() !== "" &&
      new Date(toDate) >= new Date(fromDate)
    );
  };

  const handleOptionChange = (event) => {
    const selectedOptionValue = event.target.value;
    if (!selectedOption) {
      alert("Please select  type of document.");
      return;
    }
    setSelectedOption(selectedOptionValue);
    setShowTable(false);
    switch (selectedOptionValue) {
      case "option1":
        setApiParameter("doc_acc");
        break;
      case "option2":
        setApiParameter("doc_ekyc");
        break;
      case "option3":
        setApiParameter("doc_cash");
        break;
      case "option4":
        setApiParameter("doc_subdiv");
        break;
      case "option5":
        setApiParameter("doc_assign");
        break;
      case "option6":
        setApiParameter("doc_endors");
        break;
      case "option7":
        setApiParameter("doc_esign");
        break;
      case "option8":
        setApiParameter("doc_digi_sign");
        break;
      case "option9":
        setApiParameter("doc_Mutation");
        break;
      case "option10":
        setApiParameter("doc_handover");
        break;
      default:
        setApiParameter("doc_acc");
        break;
    }
  };

  const handleBackButtonClick = () => {
    const parentWindow = window.opener;
    if (parentWindow) {
      parentWindow.postMessage({ action: "navigateBack", data: revdata }, "*");
      window.close();
    } else {
      // If the parent window is not found, simply navigate back
      router.push({
        pathname: "/reports/Misfinalreport",
        query: { state: JSON.stringify(revdata) },
      });
    }
  };

  const handleSubmit = async(event) => {
    event.preventDefault();
    if (!selectedDistrict && !selectedOption) {
      alert("Please select a district and a type of document.");
      return;
    }
    if (!selectedDistrict) {
      alert("Please select a district.");
      return;
    }
    if (!selectedOption || selectedOption === "option1") {
      alert("Please select a type of document.");
      return;
    }
    if (isFormValid()) {
      if (selectedOption === "option10") {
        try{
        const data= {
          "srocode": selectedSroCode,
          "fromdate": fromDate,
          "todate": toDate
        }
       const response=await CallingAxios(getMutationlist(data) )
          if(response.status){
            setCount(response.data);
            setShowTable(true);
          }
        }catch(error) {
            console.error("Error fetching mutation data:", error);
          };
      } else {
        try{
        const  params = {
          District: selectedDistrict,
          srocode: selectedSroCode,
          fromdate: fromDate,
          todate: toDate,
          parameter: apiParameter
        }
       const response= await CallingAxios(getData(params))
          if(response){
            setCount(response.data);
            setShowTable(true);
          }
        }catch(error){
            console.error("Error fetching data:", error);
          };
      }
    } else {
      console.error("Please fill in all inputs correctly.");
    }
  };
  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  // const getTodayDate = () => {
  //   const today = new Date();
  //   const year = today.getFullYear();
  //   const month = (today.getMonth() + 1).toString().padStart(2, "0");
  //   const day = today.getDate().toString().padStart(2, "0");
  //   return `${year}-${month}-${day}`;
  // };

  const getTodayDate = () => {
    return moment().format("YYYY-MM-DD");
  };

  // const getNextDay = (dateString) => {
  //   if (!dateString) return "";
  //   const date = new Date(dateString);
  //   if (isNaN(date)) return "";
  //   date.setDate(date.getDate() + 1);
  //   const year = date.getFullYear();
  //   const month = (date.getMonth() + 1).toString().padStart(2, "0");
  //   const day = date.getDate().toString().padStart(2, "0");
  //   return `${year}-${month}-${day}`;
  // };

  const getNextDayFormatted = (dateString) => {
    const nextDay = moment(dateString).add(0, "days");
    return nextDay.isValid() ? nextDay.format("YYYY-MM-DD") : ""; // Check if the next day is valid, if not return an empty string
  };

  const getNextDay = (dateString) => {
    return moment(dateString).add(0, "days").format("YYYY-MM-DD");
  };

  const generatePDE = useReactToPrint({
    content: () => PDF.current,
    documentTitle: "MIS Report",
    onAfterPrint: () => alert("data saved in pdf"),
  });

  const radioOptions = [
    { label: "Select", value: "option1" },
    { label: "Submitted", value: "option2" },
    { label: "Ekyc", value: "option3" },
    { label: "Cash Receipt", value: "option4" },
    { label: "Subdivision", value: "option5" },
    { label: "Assigning", value: "option6" },
    { label: "Endorsement", value: "option7" },
    { label: "Esign", value: "option8" },
    { label: "Scanning", value: "option9" },
    { label: "Digital Sign", value: "option10" },
    { label: "Mutation", value: "option11" },
    { label: "Document Handover", value: "option12" },
  ];

  return (
    <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
      <Head>
        <title>MIS Final Report - IGRS</title>
        <meta name="description" content="MIS Final Report" />
        <link rel="icon" href="#" />
      </Head>
      <main className="mainWrapper mt-5 mx-3">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>MIS Final Report</h4>
          </div>
          <div className="finalReportInfo">
            <Row>
              <Col lg={3} md={6} xs={12}>
                <div className="form-group">
                  <label className="mb-2"><b>Type Of Report<b className="text-danger">*</b></b></label>
                  <div className="form-group">
                    <select
                      className="columnDropDownBox"
                      placeholder="selected.."
                      id="reportType"
                      value={selectedOption}
                      onChange={handleOptionChange}
                    >
                      {radioOptions.map((option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </Col>
              <Col lg={9} md={6} xs={12}></Col>
            </Row>

            <div className="certified-main mt-3">
              <form onSubmit={handleSubmit}>
                <Row>
                  <Col lg={3} md={6} xs={12}>
                    <div className="form-group">
                      <label>
                        <b> District<b className="text-danger">*</b></b>
                      </label>
                      <select
                        className="columnDropDownBox"
                        value={selectedDistrict}
                        onChange={handleDistrictChange}
                      >
                        <option value="">District*</option>
                        {districts.map((district, index) => (
                          <option key={index} value={district.DR_CD}>
                            {district.DR_NAME}
                          </option>
                        ))}
                      </select>
                    </div>
                  </Col>
                  <Col lg={3} md={6} xs={12}>
                    <div className="form-group">
                      <label>
                        <b>SRO Code<b className="text-danger">*</b></b>
                      </label>
                      <select
                        className="columnDropDownBox"
                        value={selectedSroCode}
                        onChange={handleSroCodeChange}
                      >
                        <option value="">ALL SROs</option>
                        {Array.isArray(sroCodes) &&
                          sroCodes.map((sroCode, index) => (
                            <option key={index} value={sroCode.SR_CD}>
                              {sroCode.SR_NAME} ({sroCode.SR_CD})
                            </option>
                          ))}
                      </select>
                    </div>
                  </Col>
                  <Col lg={3} md={6} xs={12}>
                    <div className="form-group">
                      <label>
                        <b>From Date<b className="text-danger">*</b></b>
                      </label>
                      <input
                        type="date"
                        className="columnDateInputBox"
                        value={fromDate}
                        onChange={handleFromDateChange}
                        min="2023-08-01"
                        max={maxD}
                      />
                    </div>
                  </Col>

                  <Col lg={3} md={6} xs={12}>
                    <div className="form-group">
                      <label>
                        <b>To Date<b className="text-danger">*</b></b>
                      </label>
                      <input
                        type="date"
                        className="columnDateInputBox"
                        value={toDate}
                        onChange={handleToDateChange}
                        min={getNextDay(fromDate)}
                        max={maxD}
                        disabled={!fromDate}
                        placeholder={getNextDayFormatted(fromDate)}
                      />
                    </div>
                  </Col>
                </Row>

                <Row className="justify-content-center text-center mt-3">
                  <Col lg={12} md={12} xs={12}>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={handleSubmit}
                      disabled={
                        !isFormValid() ||
                        (selectedOption !== "selected.." && !apiParameter)
                      }
                      style={{ width: "150px" }}
                    >
                      Get Report
                    </button>
                  </Col>
                </Row>
              </form>
            </div>
          </div>
          <div>
            {showTable && (
              <div>
                <Row className="mx-3 pb-3 pt-3">
                  <Col lg={12} md={12} xs={12}>
                    <button onClick={generatePDE} className="printBtn">
                      Print PDF
                    </button>
                    &nbsp;
                    <CSVLink
                      data={count}
                      filename="RegisterUserData"
                      className="printBtn"
                    >
                      Print Excel
                    </CSVLink>
                    <div ref={PDF} style={{ width: "100%" }}></div>
                  </Col>
                </Row>
                <div ref={PDF} className="mt-3 msTable">
                  <div className="pageTable mx-4 table-container">
                    <div className="page-inner-content mb-5">
                      <div className="report-text">
                        <div className="page-title">
                          <h6>
                            {" "}
                           <b> MIS{" "}
                            {selectedOption
                              ? radioOptions.find(
                                  (option) => option.value === selectedOption
                                )?.label
                              : "Report"} Report</b>
                          </h6>
                        </div>
                      </div>
                      <Table
                        striped
                        bordered
                        className="tableData listData tableheadBg table table-responsive text-center"
                      >
                        <thead>
                          <tr>
                            <th>S.NO</th>
                            <th>SRO Name</th>
                            <th>SRO Code</th>
                            <th>Count of Applications</th>
                          </tr>
                        </thead>
                        <tbody>
                          {count.length > 0 ? (
                            count.map((eachitem, index) => (
                              <tr
                                key={index}
                                onClick={() =>
                                  handleTableRowClick(eachitem.SR_CODE)
                                }
                                className="finalreportrow"
                              >
                                <td>{index + 1}</td>
                                <td>
                                  <a href="#">{eachitem.SR_NAME}</a>
                                </td>
                                <td>
                                  <a href="#">{eachitem.SR_CODE}</a>
                                </td>
                                <td>
                                  <a href="#">{eachitem.COUNT}</a>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td></td>
                              <td></td>
                              <td className="text-danger text-center">
                                <strong>No data found.</strong>
                              </td>
                              <td></td>
                            </tr>
                          )}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Misfinalreport;
