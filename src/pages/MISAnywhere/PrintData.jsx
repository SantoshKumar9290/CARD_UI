import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReactToPrint } from "react-to-print";
import Head from "next/head";
import { Col, Container, Row, Table } from "react-bootstrap";
import { useRouter } from "next/router";

const PrintedData = () => {
  const [revData, setRevData] = useState({});
  const PDF = useRef();
  const router = useRouter();

  useEffect(() => {
    const storedData = localStorage.getItem("RECORD-ANYWHERE");
    if (storedData) {
      setRevData(JSON.parse(storedData));
    }
  }, []);

  const generatePDF = useReactToPrint({
    content: () => PDF.current,
    documentTitle: "printed sro list",
  });

  const handleBackButtonClick = () => {
    window.opener.postMessage({ action: "navigateBack", data: revData }, "*");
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
        <title>Printed Data - IGRS</title>
        <meta name="description" content="Printed Data" />
        <link rel="icon" href="/igrs/igrsfavicon.ico" />
      </Head>
      <main className="mainWrapper mt-5 mx-3">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>Anywhere Document </h4>
          </div>
          <div className="msTable">
            <Row>
              <Col lg={12} md={12} xs={12}>
                <Col lg={2} md={12} xs={12}>
                  <div className="d-flex justify-content-between">
                    <button onClick={generatePDF} className="printBtn">
                      Print PDF
                    </button>
                    <button
                      onClick={handleBackButtonClick}
                      className="printBtn"
                    >
                      BACK
                    </button>
                  </div>
                </Col>
                <div ref={PDF}>
                  <div className="pt-4 p-2">
                    <div className="sroDetails">
                      <Row>
                        <Col lg={3} md={6} xs={12}>
                          <h6>District: {revData.selectedDistrict}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>Type Of Document: {revData.typeOfDocument}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>From Date: {formatDate(revData.fromDate)}</h6>
                        </Col>
                        <Col lg={3} md={6} xs={12}>
                          <h6>To Date: {formatDate(revData.toDate)}</h6>
                        </Col>
                      </Row>
                    </div>
                  </div>
                  <Row>
                    <div className="pageTableMain">
                      <div className="page-inner-content p-2">
                        <div className="table-responsive table-container">
                          <Table
                            striped
                            bordered
                            className="tableData listData tableheadBg table text-center"
                          >
                            <thead>
                              <tr>
                                <th>S No</th>
                                <th>APPLICATION ID</th>
                                <th>PP COMMENTS</th>
                                <th>MV COMMENTS</th>
                                <th>JURISDICTION NAME</th>
                                <th>JURISDICTION</th>
                                <th>SRO NAME</th>
                              </tr>
                            </thead>
                            <tbody>
                              {revData &&
                                Array.isArray(revData.dataToPrint) &&
                                revData.dataToPrint.map((eachitem, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{eachitem.ID}</td>
                                    <td>{eachitem.PP_COMMENTS}</td>
                                    <td>{eachitem.MV_COMMENTS}</td>
                                    <td>{eachitem.JURISDICTION_NAME}</td>
                                    <td>{eachitem.JURISDICTION}</td>
                                    <td>{eachitem.SR_NAME}</td>
                                  </tr>
                                ))}
                            </tbody>
                          </Table>
                        </div>
                      </div>
                    </div>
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
