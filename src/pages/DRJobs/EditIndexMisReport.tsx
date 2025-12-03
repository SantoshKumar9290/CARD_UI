import { useEffect, useState } from "react";
import {
  
  getSRODetailsAPI,

  getEditIndexMisReportDetails,
  getEditIndexPdfReport,
  getEditIndexMisSummary,
} from "../../axios";
import TableDropDown from "../../components/TableDropDown";
import { Col, Row, Table } from "react-bootstrap";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import {
  CallingAxios,
  CheckStorageData,
  ShowAlert,
} from "../../GenericFunctions";
import { CSVLink } from "react-csv";
import TableSelectDate from "../../components/TableSelectDate";
import { RiFileExcel2Fill } from "react-icons/ri";
import { FaFilePdf } from "react-icons/fa6";

const EitIndexMisReport = () => {
  const [summaryCounts, setSummaryCounts] = useState([]); // Added summaryCounts state
  const [sroDetails, setSroDetails] = useState([]);
  const [selectedSro, setSelectedSro] = useState("");
  const [reportDetails, setReportDetails] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [DrCode, setDRCODE] = useState('')
  const [toDate, setToDate] = useState("");
  const [maxD, setMaxD] = useState("");
  const [refTypeFilter, setRefTypeFilter] = useState("");
  const [showSummary, setShowSummary] = useState(false); // Added showSummary state

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"]);
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      // setLoginDetails(Memory[0])
      setDRCODE(Memory[0].DR_CD)
      getSRODetailsAPI(Memory[0].DR_CD)
        .then((response) => {
          setSroDetails(response.data);
        })
        .catch((error) => {
          console.error("Error fetching SRO details:", error);
        });
    }
  }, []);

  const handleSroChange = (item: any) => {
    const value = item.target.value;
    setSelectedSro(value);
    setReportDetails([]);
    setSummaryCounts([]);
    setFromDate("");
    setToDate("");
    setSelectedStatus("");
  };

  const handleDateChange = (item: any) => {
    const { name, value } = item.target;
    if (name === "fromDate") {
      setFromDate(value);
      setToDate("");
    } else if (name === "toDate") {
      setToDate(value);
    }
    setReportDetails([]);
    setSelectedStatus("");
  };
  const handleSummaryClick = async (srCode: string, status: string) => {
    setSelectedStatus(status);
    setSelectedSro(srCode);
    let result: any = await CallingAxios(
      getEditIndexMisSummary({
        SR_CODE: Number(srCode),
        FROM_DATE: fromDate,
        TO_DATE: toDate,
        STATUS: status,
      })
    );
    if (result && result.status) {
        if (Array.isArray(result.data)) {
          setReportDetails(result.data);
          setRefTypeFilter("");
          setShowSummary(false);
          if (result.data.length === 0) {
            ShowAlert(false, "No details found for Given Details",'');
          }
        } else {
            ShowAlert(false, "Unexpected response format: data is not an array",'');
        }
      } 
       else {
      ShowAlert(false, result.message, "");
    }
  };

  const handleBack = () => {
    setReportDetails([]);
    setSelectedStatus("");
    setShowSummary(true);
  };

  const handleGetDetailsR = async () => {
    setReportDetails([]);
    setShowSummary(false);
    let result: any = await CallingAxios(
      getEditIndexMisReportDetails(
        selectedSro,
        fromDate,
        toDate,
        DrCode
        // selectedStatus
      )
    );
    if (result && result.status) {
        if (Array.isArray(result.data)) {
          setSummaryCounts(result.data);
          setRefTypeFilter("");
          setShowSummary(true);
          if (result.data.length === 0) {
            ShowAlert(false, "No details found for Given Details",'');
          }
        } else {
            ShowAlert(false, "Unexpected response format: data is not an array",'');
        }
      } 
       else {
      ShowAlert(false, result.message, "");
    }
  };


  
  const exportToExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Edit Index MIS");
  
    const isSummary = showSummary === true;
  
    let headers = [];
    if (isSummary) {
      headers = [
        "S.No.",
        "SRO Name",
        "SRO Code",
        "Total Requests",
        "Total Approved",
        "Total Rejected",
        "Total Pending",
      ];
    } else {
      headers = [
        "S.No.",
        "SRO Name",
        "SRO Code",
        "Book No",
        "Cs.No",
        "Reg.Year",
        "Reg.Doct.No",
        "R Year",
        "Request By",
        "Requested Date & Time",
        "Request Reason",
      ];
  
      if (selectedStatus === "R") {
        headers.push("Reject Reason");
      }
  
      headers.push("Reference ID");
    }
    const totalCols = headers.length;
  
    const formatDate = (dateStr) => {
      const [yyyy, mm, dd] = dateStr.split("-");
      return `${dd}-${mm}-${yyyy}`;
    };
  
    const formattedFromDate = formatDate(fromDate);
    const formattedToDate = formatDate(toDate);
  
    // Title and Period Rows
    worksheet.mergeCells(1, 1, 1, totalCols);
    worksheet.getCell("A1").value = "Government of Andhra Pradesh - Edit Index MIS Report";
    worksheet.getCell("A1").alignment = { horizontal: "center" };
    worksheet.getCell("A1").font = { bold: true, size: 14 };
  
    worksheet.mergeCells(2, 1, 2, totalCols);
    worksheet.getCell("A2").value = `Report Period: ${formattedFromDate} to ${formattedToDate}`;
    worksheet.getCell("A2").alignment = { horizontal: "center" };
    worksheet.getCell("A2").font = { italic: true, size: 12 };
  
    // Header Row
    worksheet.addRow(headers);
  
    // Apply style to header row
    const headerRow = worksheet.getRow(3);
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFFF00" },
      };
      cell.font = { bold: true };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  
    // Add Data Rows
    if (isSummary) {
      summaryCounts.forEach((item, index) => {
        worksheet.addRow([
          index + 1,
          item.SR_NAME || "-",
          item.SR_CODE || "-",
          item.TOTAL_REQUESTS || "-",
          item.DR_FREEZED_COUNT || 0,
          item.DR_REJECTED_COUNT || 0,
          item.DR_PRIMARY_APPROVAL_PENDING || 0,

        ]);
      });
    } else {
      const filteredData = reportDetails.filter(
        (item) =>
          !refTypeFilter ||
          (item.REFERENCE_ID && item.REFERENCE_ID.startsWith(refTypeFilter))
      );
  
      filteredData.forEach((item, index) => {
        const row = [
          index + 1,
          item.SR_NAME || "-",
          item.SR_CODE || "-",
          item.BOOK_NO || "-",
          item.DOCT_NO || "-",
          item.REG_YEAR || "-",
          item.RDOCT_NO || "-",
          item.RYEAR || "-",
          item.EMPL_DETAILS || "-",
          item.REQUEST_DATE || "-",
          item.REQUEST_REASONS || "-",
        ];
  
        if (selectedStatus === "R") {
          row.push(item.REJECT_REASONS || "-");
        }
  
        row.push(item.REFERENCE_ID || "-");
        worksheet.addRow(row);
      });
    }
  
    // Set column widths (optional)
    worksheet.columns.forEach((col) => {
      col.width = 20;
    });
  
    // Write file and trigger download
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, "Edit_Index_MISReport.xlsx");
  };

  const handleGetDetailsUPDF = async () => {
    try {
      const result = await CallingAxios(
        getEditIndexPdfReport({
          SR_CODE: selectedSro,
          FROM_DATE: fromDate,
          TO_DATE: toDate,
          STATUS: selectedStatus,
          REF_TYPE: refTypeFilter,
          SHOW_SUMMARY: showSummary == true ? "Y" : "N",
          DR_CODE: DrCode
        })
      );
      if (result.status && result.data.pdf) {
        const binaryPdf = atob(result.data.pdf);
        // Convert binary to ArrayBuffer
        const arrayBuffer = new ArrayBuffer(binaryPdf.length);
        const uint8Array = new Uint8Array(arrayBuffer);
        for (let i = 0; i < binaryPdf.length; i++) {
          uint8Array[i] = binaryPdf.charCodeAt(i);
        }

        // Create a Blob from ArrayBuffer
        const blob = new Blob([uint8Array], { type: "application/pdf" });

        // Create a URL for the Blob
        const url = URL.createObjectURL(blob);

        // Open the PDF in a new tab
        window.open(url);
      } else {
        ShowAlert(false, "No Data Found", "");
      }
    } catch (error) {
      console.error("Error in handleFormPdf:", error);
      ShowAlert(false, error.message, "");
    }
  };

  return (
    <div className={`pageMainWrap innerpage`}>
      <div className="mainWrapper">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>EditIndex MisReport</h4>
          </div>
          <div className="postMain p-2">
            <div className="postCon">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <Row className="mainHead">
                  <Col lg={4} md={6} xs={12}>
                    <TableDropDown
                      required={true}
                      name={"sro"}
                      keyName={"SR_NAME"}
                      label={"Select SRO"}
                      errorMessage={""}
                      keyValue={"SR_CD"}
                      onChange={handleSroChange}
                      disabled={false}
                      options={[{ SR_NAME: "All", SR_CD: "ALL" }, ...sroDetails]}
                      value={selectedSro}
                    />
                  </Col>

                  <Col lg={4} md={6} xs={12}>
                    <TableSelectDate
                      name="fromDate"
                      label="FROM DATE"
                      max={maxD}
                      errorMessage=""
                      value={fromDate}
                      disabled={false}
                      onChange={handleDateChange}
                      placeholder=""
                      required={true}
                    />
                  </Col>

                  <Col lg={4} md={6} xs={12}>
                    <TableSelectDate
                      name="toDate"
                      label="TO DATE"
                      min={fromDate}
                      max={maxD}
                      errorMessage=""
                      value={toDate}
                      disabled={false}
                      onChange={handleDateChange}
                      placeholder=""
                      required={true}
                    />
                  </Col>
                </Row>

                <div className="d-flex justify-content-center mt-4">
                  <span className="m-1">
                    {" "}
                    {selectedSro && fromDate && toDate && (
                      <button
                        type="button"
                        className="printBtn"
                        style={{
                          borderColor: "#55AD9B",
                          marginRight: "2px",
                        }}
                        onClick={handleGetDetailsR}
                        hidden={reportDetails.length > 0}
                      >
                        Get Details
                      </button>
                    )}
                  </span>
                  {(reportDetails.length !== 0 || summaryCounts.length !== 0) ? (
                    <span className="m-1">
                      <button
                        type="button"
                        className="printBtn"
                        style={{
                          borderColor: "#55AD9B",
                          marginRight: "2px",
                        }}
                        onClick={handleGetDetailsUPDF}
                        disabled={
                          (
                            reportDetails.filter(
                              (item) =>
                                !refTypeFilter ||
                                (item.REFERENCE_ID && item.REFERENCE_ID.startsWith(refTypeFilter))
                            ).length === 0 && showSummary === false
                          ) || summaryCounts.length === 0 && showSummary === true
                        }
                      >
                        <FaFilePdf color="#ffffff" size={18} /> Print Pdf
                      </button>
                    </span>
                  ):''}
                  {(reportDetails.length !== 0 || summaryCounts.length !== 0) ? (
                    <span className="m-1">
                      <button
                        type="button"
                        className="printBtn"
                        onClick={exportToExcel}
                        style={{
                          borderColor: "#55AD9B",
                          marginRight: "2px",
                        }}
                        disabled={
                          (
                            reportDetails.filter(
                              (item) =>
                                !refTypeFilter ||
                                (item.REFERENCE_ID && item.REFERENCE_ID.startsWith(refTypeFilter))
                            ).length === 0 && showSummary === false
                          ) || summaryCounts.length === 0 && showSummary === true
                        }
                      >
                        {" "}
                        <RiFileExcel2Fill color="#ffffff" size={18} /> Print
                        Excel
                      </button></span>
                  ):""}
                </div>
              </form>
            </div>
          </div>
          {reportDetails.length > 0 && (
            <Row> <Col><button
            onClick={handleBack}
            disabled={reportDetails.length === 0}
            className="EditIndexbtn back-btn d-flex justify-content-start"
            style={{
              borderColor: "#55AD9B",
            }}              >
           <span className="custom-icon">&#8592;</span><span>Back</span></button>
           </Col>
           <Col>
            <div className="d-flex justify-content-end px-3 mb-3">
             
              <div
                className="d-flex align-items-center bg-light border rounded-2 px-3 py-1 shadow-sm"
                style={{ gap: "8px" }}
              >
                <span className="fw-semibold text-secondary">
                  Filter Request Type:
                </span>
                <select
                  className="form-select form-select-sm border-0 bg-transparent"
                  style={{ width: "150px", boxShadow: "none" }}
                  value={refTypeFilter}
                  onChange={(e) => setRefTypeFilter(e.target.value)}
                >
                  <option value="">All</option>
                   <option value="A">Add</option>
                  <option value="E">Edit</option>
                  <option value="D">Delete</option>
                </select>
              </div>
            </div></Col>
            </Row>
          )}
{showSummary && summaryCounts.length > 0 && (
  <div className="accountTableInfo m-3">
    <Table className="TableviewData header accountTable">
      <thead style={{ backgroundColor: "#274c77" }}>
        <tr>
          <th>Sro Name</th>
          <th>Sro Code</th>
          <th>Total Requests</th>
          <th>Total Approved</th>
          <th>Total Rejected </th>
          <th>Total Pending</th>
        </tr>
      </thead>
      <tbody>
        {summaryCounts.map((row, index) => (
          <tr key={index}>
            <td>{row.SR_NAME}</td>
            <td>{row.SR_CODE}</td>
            <td>{row.TOTAL_REQUESTS}</td>
            <td
    onClick={row.DR_FREEZED_COUNT > 0 ? () => handleSummaryClick(row.SR_CODE, "D") : undefined}
    style={{ cursor: row.DR_FREEZED_COUNT > 0 ? "pointer" : "default" }}
  >
    {row.DR_FREEZED_COUNT}
  </td>

  <td
    onClick={row.DR_REJECTED_COUNT > 0 ? () => handleSummaryClick(row.SR_CODE, "R") : undefined}
    style={{ cursor: row.DR_REJECTED_COUNT > 0 ? "pointer" : "default" }}
  >
    {row.DR_REJECTED_COUNT}
  </td>

  <td
    onClick={row.DR_PRIMARY_APPROVAL_PENDING > 0 ? () => handleSummaryClick(row.SR_CODE, "P") : undefined}
    style={{ cursor: row.DR_PRIMARY_APPROVAL_PENDING > 0 ? "pointer" : "default" }}
  >
    {row.DR_PRIMARY_APPROVAL_PENDING}
  </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </div>
)}

          {reportDetails.length > 0 && (
            <div className="accountTableInfo m-3">
              <Table className="TableviewData header accountTable">
                <thead style={{ backgroundColor: "#274c77" }}>
                  <tr>
                    <th>S.No.</th>
                    <th>Sro Name</th>
                    <th>Sro Code</th>
                    <th>Cs.No</th>
                    <th>Book No</th>
                    <th>Reg Year</th>
                    <th>R DoctNo</th>
                    <th>R Year</th>
                    <th>Request By</th>
                    <th>Requested Date & Time</th>
                    <th>Request Reason</th>
                    <th>Status</th>
                    {selectedStatus === "R" && <th>Reject Reason</th>}
                    <th>Reference ID</th>
                  </tr>
                </thead>
                <tbody>
                  {reportDetails
                    .filter(
                      (item) =>
                        !refTypeFilter ||
                        (item.REFERENCE_ID &&
                          item.REFERENCE_ID.startsWith(refTypeFilter))
                    )
                    .map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.SR_NAME ? item.SR_NAME : "-"}</td>
                        <td>{item.SR_CODE ? item.SR_CODE : "-"}</td>
                        <td>{item.DOCT_NO ? item.DOCT_NO : "-"}</td>
                        <td>{item.BOOK_NO ? item.BOOK_NO : "-"}</td>
                        <td>{item.REG_YEAR ? item.REG_YEAR : "-"}</td>
                        <td>{item.RDOCT_NO ? item.RDOCT_NO : "-"}</td>
                        <td>{item.RYEAR ? item.RYEAR : "-"}</td>
                        <td>{item.EMPL_DETAILS ? item.EMPL_DETAILS : "-"}</td>
                        <td>{item.REQUEST_DATE ? item.REQUEST_DATE : "-"}</td>
                        <td>
                          {item.REQUEST_REASONS ? item.REQUEST_REASONS : "-"}
                        </td>
                        <td>{{
                                P: 'Pending',
                                A: 'Pending',
                                S: 'Pending',
                                D: 'Approved',
                                R: 'Rejected'
                              }[item.STATUS] || (item.STATUS ? '' : '-')}
                          </td>
                          { (selectedStatus === "R") &&
                          <td
                            style={{
                              maxWidth: "200px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              cursor: "pointer",
                            }}
                            title={item.REJECT_REASONS || "-"}
                          >
                            {item.REJECT_REASONS || "-"}
                          </td>
                        }
                        <td>{item.REFERENCE_ID ? item.REFERENCE_ID : ""}</td>
                      </tr>
                    ))}
                </tbody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EitIndexMisReport;
