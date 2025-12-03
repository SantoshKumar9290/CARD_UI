import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import { useReactToPrint } from "react-to-print";
import Head from "next/head";
import { Col, Container, Row, Table } from "react-bootstrap";
import Image from "next/image";

const PrintedData = ({
  data,
  district,
  SR_NAME,
  typeOfDocument,
  SingleApplication,
}) => {
  const [revdata, setRevData] = useState({});
  const PDF = useRef();
  const [flag, setFlag] = useState("");
  const router = useRouter();

  useEffect(() => {
    setRevData(JSON.parse(localStorage.getItem("RECORD-PROHB")));
  }, []);

  const generatePDF = useReactToPrint({
    content: () => PDF.current,
    documentTitle: "printed sro list",
  });

  const handleBackButtonClick = () => {
    window.opener.postMessage({ action: "navigateBack", data: revdata }, "*");
    window.close();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
      <Head>
        <title>Pri Data - IGRS</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/igrs/igrsfavicon.ico" />
      </Head>
      <main className="mainWrapper mt-5 mx-3">
        <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>Grant Approval Status</h4>
            </div>
            <div className="msTable">
              <Row>
                <Col lg={12} md={12} xs={12}>
                  <Col lg={2} md={2} xs={12}>
                  {flag !== "generatePDF" ? (
                    <div className="d-flex justify-content-between">
                      <button
                        onClick={() => {
                          setFlag("generatePDF");
                          setTimeout(() => {
                            generatePDF();
                            setFlag("");
                          }, 0);
                        }}
                        className="printBtn"
                      >
                        Print PDF
                      </button>
                      &nbsp;
                      <button
                        onClick={handleBackButtonClick}
                        className="printBtn"
                      >
                        BACK
                      </button>
                    </div>
                  ) : null}</Col>
                   <div ref={PDF}>
                  <div className="pt-4">
                    <div className="sroDetails">
                      <Row className="p-2">
                        <Col lg={3} md={6} xs={12}>
                          <h6>District : {revdata.selectedDistrict}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>Type Of Document : {revdata.typeOfDocument}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>From Date : {formatDate(revdata.fromDate)}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>To Date : {formatDate(revdata.toDate)}</h6>
                        </Col>
                      </Row>
                    </div>
                  </div>
                  <Row>
                    <Col lg={12} md={12} xs={12}>
                      <div className="pageTableMain">
                        <div className="page-inner-content p-2">
                          <div className="table-container">
                            <Table
                              striped
                              bordered
                              className="tableData listData tableheadBg table table-responsive text-center"
                            >
                              <thead>
                                <tr>
                                  <th>S No.</th>
                                  <th>APPLICATION ID</th>
                                  <th>SRO CODE</th>
                                  <th>SRO NAME</th>
                                  <th>REG YEAR</th>
                                  <th>VILLAGE CODE</th>
                                  <th>VILLAGE NAME</th>
                                  <th>SURVEY NO</th>
                                  <th>TIMESTAMP</th>
                                  <th>COMMENTS</th>
                                </tr>
                              </thead>
                              <tbody>
                                {revdata &&
                                  Array.isArray(revdata.dataToPrint) &&
                                  revdata.dataToPrint.map((eachitem, index) => (
                                    <tr key={index}>
                                      <td>{index + 1}</td>
                                      <td>{eachitem.APP_ID}</td>
                                      <td>{eachitem.SR_CODE}</td>
                                      <td>{eachitem.SR_NAME}</td>
                                      <td>{eachitem.REG_YEAR}</td>
                                      <td>{eachitem.VILLAGE_CD}</td>
                                      <td>{eachitem.VILLAGE_NAME}</td>
                                      <td>{eachitem.SURVEY_NO}</td>
                                      <td>{formatDate(eachitem.TIMESTAMP)}</td>
                                      <td>{eachitem.COMMENTS}</td>
                                    </tr>
                                  ))}
                              </tbody>
                            </Table>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  </div>
                </Col>
              </Row>
            </div>
        </div>
      </main>
    </div>
  );
};

export default PrintedData;
