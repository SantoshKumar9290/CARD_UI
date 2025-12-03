import React, { useState, useEffect, useMemo } from "react";
import TableDropDown from "../components/TableDropDown";
import { getYears } from "../util/CommonFunctions";
import {
  UseGetSroDatails,
  getChallanReport,
  UseGetChallanNo,
  getChallanReportsgeneratePDF,
} from "../axios";
import { ShowAlert, CallingAxios, CheckStorageData } from "../GenericFunctions";
import Button from "../components/Button";
import { Row, Col, Table } from "react-bootstrap";
// import * as XLSX from "xlsx";
import { CSVLink } from 'react-csv';
// import Image from "next/image";

const ChallanReport = () => {
  const yearsArr = useMemo(() => getYears(), []);
  const [allsro, setAllSro] = useState([]);
  const [fetchdata, setFetchData] = useState([]);
  const [fetchdataOne, setFetchDataOne] = useState([]);
  const [showTable, setShowTable] = useState({
    showTable1: true,
    showTable2: false,
    showTable3: false,
  });
  // const [inputValues, setInputValues] = useState({});
  const [formData, setFormData] = useState({
    sro: "",
    month: "",
    reg_year: "",
    sr_name: "",
    filter:"All"
  });

  useEffect(() => {
    const checkLoginDetails = async () => {
      let memory = CheckStorageData(["loginDetails"]);
      if (!memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        let result = await CallingAxios(UseGetSroDatails());
        if (!result.status) {
          ShowAlert(false, result.message, "");
        } else {
          const mappedData = result.data.map((item) => ({
            id: item.SR_CD,
            name: item.SR_NAME,
          }));
          setAllSro(mappedData);
        }
      }
    };

    checkLoginDetails();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if(name === 'filter') {
      handleSubmit(value);
    }
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleClear = () => {
    setFormData({
      sro: "",
      month: "",
      reg_year: "",
      sr_name: "",
      filter:""
    });
  };

  const handleSubmit = async (filter) => {
    try {
      let data = {
        SR_CODE: formData.sro,
        MONTH:
          formData.month.length === 1 ? `0${formData.month}` : formData.month,
        YEAR: formData.reg_year,
        FILTER : filter?? 'All'
      };

      const result = await CallingAxios(getChallanReport(data));
      if (result.status) {
        if (result.data) {
          const sr_data = allsro.find((item) => item.id == formData.sro);
          setFormData({
            ...formData,
            filter : filter,
            sr_name: sr_data?.name,
          });
          setFetchData(result.data);
          setShowTable({
            ...showTable,
            showTable1: false,
            showTable2: true,
          });
          setCurrentPage(1);
          setPageSize(5);
        } else {
          // ShowAlert(false, "No Data Found", "");
          setFetchData([]);
        }
      } else {
        // ShowAlert(false, result.message, "");
        setFetchData([]);
      }
    } catch (error) {
      console.error("Error fetching Challan details:", error);
      // ShowAlert(false, error.message, "");
      setFetchData([]);
    }
  };

  const handleExportExcel = () => {
    const sroInfo = [
      [
        "",
        `SRO: ${
          fetchdata.length > 0 && fetchdata[0]?.SR_NAME
            ? fetchdata[0]?.SR_NAME
            : formData.sr_name
        }-${formData.sro}`,
        "",
        `Month: ${
          monthNames[parseInt(formData.month, 10) - 1] || "Invalid Month"
        }`,
        "",
        `Year: ${formData.reg_year}`,
      ],
      [],
    ];

    const headers = [
      [
        "S No.",
        "Challan No.",
        "Head Of Account",
        "Amount",
        "Defaced/Not Defaced",
        "Remarks (Remitter Name)",
      ],
    ];
   
    const rows = fetchdata.map((item, index) => [
      index + 1,
      `'${item.CHALLANNO || "-"}`,
      item.MULTI_HOA || "",
      (item.BANKAMOUNT || 0).toLocaleString("en-IN", {currency: "INR", maximumFractionDigits: 0, }),
      item.CON_STATUS === "N" ? "Not Defaced" : "Defaced",
      item.USERID || "",
    ]);

    const totalAmount = fetchdata
      .reduce((sum, item) => sum + parseFloat(item.BANKAMOUNT || 0), 0)
      .toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      });
    const defacedAmountTotal = fetchdata
      .filter((item) => item.CON_STATUS === "Y")
      .reduce((sum, item) => sum + parseFloat(item.BANKAMOUNT || 0), 0)
      .toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      });
    const notDefacedAmountTotal = fetchdata
      .filter((item) => item.CON_STATUS === "N")
      .reduce((sum, item) => sum + parseFloat(item.BANKAMOUNT || 0), 0)
      .toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      });

    const summaryRows = [
      [],
      ["", ""],
      ["", "Total Amount:", totalAmount],
      ["", "Total Defaced Amount:", defacedAmountTotal],
      ["", "Total Not Defaced Amount:", notDefacedAmountTotal],
    ];

    if (fetchdata.length === 0) {
      const noDataMessage = [
        ["", ""],
        ["", "", "", "No Data Found"],
      ];
      return [...sroInfo, ...headers, ...rows, ...noDataMessage, ...summaryRows];
    }

    // Combine headers, rows, and summary rows
    const worksheetData = [...sroInfo, ...headers, ...rows, ...summaryRows];

    return worksheetData;

    // Create a worksheet and workbook
    // const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    // const workbook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(workbook, worksheet, "Table Data");

    // Export to Excel file
    // XLSX.writeFile(workbook, "Challan Report Excel.xlsx");
  };

  const handleBack = () => {
    setShowTable({
      ...showTable,
      showTable1: true,
      showTable2: false,
      showTable3: false,
    });
    setFetchData([]);
    setFetchDataOne([]);
    setFormData({
      ...formData,
      sro: "",
      month: "",
      reg_year: "",
    });
    // setInputValues({});
    setCurrentPage(1);
    setPageSize(5);
  };

  const handleBack1 = () => {
    setShowTable({
      ...showTable,
      showTable1: false,
      showTable2: true,
      showTable3: false,
    });
    // setInputValues({});
    setFetchDataOne([]);
    setCurrentPage1(1);
    setPageSize1(5);
  };

  const CallChallanaDetails = async (item) => {
    try {
      const result = await CallingAxios(UseGetChallanNo(item.CHALLANNO));
      if (result.status) {
        if (result.data) {
          setFetchDataOne(result.data);
          setShowTable({
            ...showTable,
            showTable1: false,
            showTable2: false,
            showTable3: true,
          });
          setCurrentPage(1);
          setPageSize(5);
        } else {
          // ShowAlert(false, "No Data Found", "");
          setFetchDataOne([]);
        }
      } else {
        // ShowAlert(false, result.message, "");
        setFetchDataOne([]);
      }
    } catch (error) {
      console.error("Error fetching Challan details:", error);
      // ShowAlert(false, error.message, "");
      setFetchDataOne([]);
    }
  };

  const handlePrintPDF = async () => {
    try {
      let data = {
        SR_CODE: formData.sro,
        MONTH: formData.month,
        YEAR: formData.reg_year,
        arrayData: fetchdata,
      };
      console.log(data, "data");

      const result = await CallingAxios(getChallanReportsgeneratePDF(data));
      if (result.status) {
        const binaryPdf = atob(result.data);
        const arrayBuffer = new ArrayBuffer(binaryPdf.length);
        const uint8Array = new Uint8Array(arrayBuffer);
        for (let i = 0; i < binaryPdf.length; i++) {
          uint8Array[i] = binaryPdf.charCodeAt(i);
        }
        const blob = new Blob([uint8Array], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        window.open(url);
        ShowAlert(true, "Sucessful", "");
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error fetching Challan details:", error);
      ShowAlert(false, error.message, "");
      setFetchData([]);
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [PageSize, setPageSize] = useState(5);
  const totalPages = Math.ceil(fetchdata.length / PageSize);
  const fetcheddata = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return fetchdata.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, PageSize, fetchdata]);

  //fetchdataOne
  const [currentPage1, setCurrentPage1] = useState(1);
  const [PageSize1, setPageSize1] = useState(5);
  const totalPages1 = Math.ceil(fetchdataOne.length / PageSize1);
  const fetcheddata1 = useMemo(() => {
    const firstPageIndex1 = (currentPage1 - 1) * PageSize1;
    const lastPageIndex1 = firstPageIndex1 + PageSize1;
    return fetchdataOne.slice(firstPageIndex1, lastPageIndex1);
  }, [currentPage1, PageSize1, fetchdataOne]);

  return (
    <div className={`pageMainWrap innerpage`}>
      <div className="mainWrapper">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>Challan Report</h4>
          </div>
          {showTable.showTable1 && (
            <div className="m-5 mx-5">
              <div>
                <Row>
                  <Col lg={4} md={12} xs={12}>
                    <TableDropDown
                      multi={true}
                      required={true}
                      keyName=""
                      keyValue=""
                      label="Select SRO"
                      errorMessage=""
                      value={formData.sro}
                      name="sro"
                      options={allsro}
                      onChange={handleChange}
                    />
                  </Col>
                  <Col lg={4} md={12} xs={12}>
                    <TableDropDown
                      options={monthNames.map((month, index) => ({
                        label: month,
                        value: index + 1,
                      }))}
                      name="month"
                      onChange={handleChange}
                      required={true}
                      value={formData.month}
                      keyName="label"
                      keyValue="value"
                      errorMessage=""
                      label="Select Month"
                    />
                  </Col>
                  <Col lg={4} md={12} xs={12}>
                    <TableDropDown
                      options={yearsArr}
                      name="reg_year"
                      onChange={handleChange}
                      value={formData.reg_year}
                      label="Select Reg Year"
                      required={true}
                      errorMessage=""
                      keyName=""
                      keyValue=""
                    />
                  </Col>
                </Row>
              </div>
              <div className="m-5 mx-5">
                <Row>
                  <Col>
                    <div className="text-end d-flex justify-content-center">
                      <div className="me-4 mb-3">
                        <Button
                          type="button"
                          btnName={"GET DETAILS"}
                          onClick={() => {handleSubmit('All')}}
                          disabled={
                            !(
                              formData.reg_year &&
                              formData.month &&
                              formData.sro
                            )
                          }
                        />
                      </div>
                      <div>
                        <Button
                          type="button"
                          btnName={"CLEAR"}
                          onClick={handleClear}
                          disabled={
                            !(
                              formData.reg_year ||
                              formData.month ||
                              formData.sro
                            )
                          }
                        />
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          )}

          {showTable.showTable2 && (
            <div className="mx-5 mt-2">
              <div>
                <div>
                  <Row>
                    <Col lg={2} md={12} xs={12} className="mb-2">                     
                      <TableDropDown
                      options={[
                        { key: "All", value: "All" },
                        { key: "Defaced", value: "Defaced" },
                        { key: "Not Defaced", value: "Not Defaced" },
                      ]}
                      name="filter"
                      onChange={handleChange}
                      value={formData.filter}
                      label="Filter"
                      required={false}
                      errorMessage=""
                      keyName="key"
                      keyValue="value"
                    />
                    </Col>
                    <Col lg={2} md={12} xs={12}></Col>
                    <Col lg={4} md={12} xs={12} className="text-center">
                      <span className="fw-bold"> SRO : </span>
                      {(fetchdata.length > 0 && fetchdata[0]?.SR_NAME
                        ? fetchdata[0]?.SR_NAME
                        : formData.sr_name) +
                        "-" +
                        formData.sro}
                    </Col>
                    <Col lg={4} md={12} xs={12} className="text-end">
                      <span className="fw-bold">Month: </span>
                      {monthNames[parseInt(formData.month, 10) - 1] ||
                        "Invalid Month"}{" "}
                      &nbsp;&nbsp; <span className="fw-bold">Year:</span>{" "}
                      {formData.reg_year}
                    </Col>
                  </Row>
                </div>
              </div>

              <div className="pageTableMain">
                <div className="tableWithPagination">
                  <div
                    style={{
                      maxHeight: "250px",
                      overflowY: "auto",
                      overflowX: "auto",
                    }}
                  >
                    <Table className="tableData listData tableheadBg table table-responsive text-center mt-2">
                      <thead>
                        <tr>
                          <th>S No.</th>
                          <th>Challan No.</th>
                          <th>Head Of Account</th>
                          <th>Amount</th>
                          <th>Defaced/Not Defaced</th>
                          <th>Remarks (Remitter Name)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fetchdata.map((item, index) => (
                          <tr key={index}>
                            <td>{index + 1 + (currentPage - 1) * PageSize}</td>
                            <td
                              className={
                                item.CON_STATUS === "Y" ? "text-primary" : ""
                              }
                              style={{
                                cursor:
                                  item.CON_STATUS === "Y"
                                    ? "pointer"
                                    : "default",
                              }}
                              onClick={
                                item.CON_STATUS === "Y"
                                  ? () => CallChallanaDetails(item)
                                  : null
                              }
                            >
                              {item.CHALLANNO}
                            </td>
                            <td>{item.MULTI_HOA}</td>
                            <td>{(item.BANKAMOUNT).toLocaleString("en-IN", {currency: "INR", maximumFractionDigits: 0, })}</td>
                            <td>
                              {item.CON_STATUS === "N"
                                ? "Not Defaced"
                                : item.CON_STATUS === "Y"
                                ? "Defaced"
                                : ""}
                            </td>
                            <td>{item.USERID}</td>
                          </tr>
                        ))}
                        {fetchdata.length === 0 && (
                          <tr>
                            <td colSpan={7} className="text-danger fw-bold">
                              <strong>No Data Found</strong>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  </div>
                </div>
              </div>
              {/* <div className="pagination d-flex align-items-center justify-content-end">
                <div className="paginationMain ">
                  <ul className="pagination d-flex align-items-center justify-content-end">
                    <li className="PageItems">
                      Items per page:{" "}
                      <select
                        className="text-center"
                        value={PageSize}
                        onChange={(e) => {
                          setPageSize(Number(e.target.value));
                          setCurrentPage(1);
                          setInputValues([]);
                        }}
                      >
                        {[ 5, 10, 15, 20, 30, 40, 50].map((pageSize) => (
                          <option key={pageSize} value={pageSize}>
                            {pageSize}
                          </option>
                        ))}
                      </select>
                    </li>
                    <li className="pagesList">
                      <a className="page-link">
                        Page {currentPage} of{" "}
                        {Math.ceil(fetchdata.length / PageSize)}
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="paginationMain d-flex">
                  <ul className="pagination d-flex">
                    <li
                      className="paginationPrev pageNav"
                      onClick={() => {
                        setCurrentPage(
                          currentPage > 1 ? currentPage - 1 : currentPage
                        );
                        setInputValues([]);
                      }}
                      // disabled={currentPage === 1}
                    >
                      <a className="page-link">
                        <Image
                          alt="Image"
                          width={15}
                          height={18}
                          src="/card/images/pagination-prev.jpg"
                        />
                      </a>
                    </li>
                    <li
                      className="paginationNext pageNav"
                      onClick={() => {
                        setCurrentPage(
                          currentPage < totalPages
                            ? currentPage + 1
                            : totalPages
                        );
                        setInputValues([]);
                      }}
                      // disabled={currentPage === totalPages}
                    >
                      <a className="page-link">
                        <Image
                          alt="Image"
                          width={15}
                          height={18}
                          src="/card/images/pagination-next.jpg"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div> */}

              <div className="m-2">
                <Row>
                  <Col lg={4} md={12} xs={12}>
                    <div>
                      <span className="fw-bold">Total Amount: </span>
                      {fetchdata
                        .reduce(
                          (sum, item) => sum + parseFloat(item.BANKAMOUNT || 0),
                          0
                      ).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0, })}
                    </div>
                    <div>
                      <span className="fw-bold">Total Defaced Amount: </span>
                      {fetchdata
                        .filter((item) => item.CON_STATUS === "Y")
                        .reduce(
                          (sum, item) => sum + parseFloat(item.BANKAMOUNT || 0),
                          0
                        ).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0, })}
                    </div>
                    <div>
                      <span className="fw-bold">
                        Total Not Defaced Amount:{" "}
                      </span>
                      {fetchdata
                        .filter((item) => item.CON_STATUS === "N")
                        .reduce(
                          (sum, item) => sum + parseFloat(item.BANKAMOUNT || 0),
                          0
                        ).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0, })}
                    </div>
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <div className="d-flex justify-content-center mt-4">
                      <div className="me-3">
                        <Button
                          type="button"
                          btnName={"BACK"}
                          onClick={handleBack}
                        />
                      </div>
                      <div className="me-3">
                        <Button
                          type="button"
                          btnName={"Print PDF"}
                          onClick={handlePrintPDF}
                        />
                      </div>
                      <div>
                      <CSVLink className='' data={handleExportExcel()} filename="Challan Report Excel.csv">
                          <Button
                            type="button"
                            btnName={"Print Excel"}
                            // onClick={handleExportExcel}
                          />
                        </CSVLink>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          )}

          {showTable.showTable3 && (
            <div className="mx-5 mt-5">
              <div className="pageTableMain">
                <div className="tableWithPagination">
                  <div className="table-responsive">
                    <Table className="tableData tableheadBg text-center">
                      <thead>
                        <tr>
                          <th>Challan No</th>
                          <th>SR Code</th>
                          <th>Book No</th>
                          <th>Registration Year</th>
                          <th>CS No</th>
                          <th>Receipt NO</th>
                          <th>Receipt Year</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fetcheddata1.length > 0 ? (
                          fetcheddata1.map((item) => (
                            <tr key={item.SR_CODE}>
                              <td>{item.CFMS_CHALLAN}</td>
                              <td>{item.SR_CODE}</td>
                              <td>{item.BOOK_NO}</td>
                              <td>{item.REG_YEAR}</td>
                              <td>{item.DOCT_NO}</td>
                              <td>{item.RCPTNO}</td>
                              <td>{item.RCPTYR}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={7} className="text-center text-danger">
                              <strong>No Data Found</strong>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-center">
                <div className="mt-4">
                  <Button
                    type="button"
                    btnName={"BACK"}
                    onClick={handleBack1}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallanReport;