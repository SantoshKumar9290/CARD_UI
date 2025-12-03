import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import Head from "next/head";
import { Col, Row, Table } from "react-bootstrap";
import { useRouter } from "next/router";

const PrintedData = ({
  data,
  district,
  SR_NAME,
  typeOfDocument,
  SingleApplication,
}) => {
  const [revdata, setRevData] = useState({});
  const [flag, setFlag] = useState("");
  const PDF = useRef();
  const router = useRouter();

  useEffect(() => {
    const recordData = localStorage.getItem("RECORD-DATA");
    if (recordData) {
      setRevData(JSON.parse(recordData));
    }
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
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year}`;
  };

  useEffect(() => {
    if (flag === "generatePDF") {
      generatePDF();
      setFlag("");
    }
  }, [flag, generatePDF]);

  return (
    <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
      <Head>
        <title>Printed Data - IGRS</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/igrs/igrsfavicon.ico" />
      </Head>
      <main className="mainWrapper mt-5 mx-3">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>MIS Statistics</h4>
          </div>
          <div className="msTable">
            <Row>
              <Col lg={12} md={12} xs={12}>
                {flag !== "generatePDF" && (
                  <div className="p-3"> 
                    <button
                      onClick={() => setFlag("generatePDF")}
                      className="printBtn"
                    >
                      Print PDF
                    </button>{" "}
                    <button onClick={handleBackButtonClick} className="printBtn">
                      BACK
                    </button>
                  </div>
                )}
                <div ref={PDF}>
                  <div className="pt-3 p-4">
                  <div className="sroDetails">
                    <Row>
                      <Col lg={3} md={6} xs={12}>
                        <h6>District : {revdata.selectedDistrict || ""}</h6>
                      </Col>
                      <Col lg={3} md={6} xs={12}>
                        <h6>Type Of Document : {revdata.typeOfDocument || ""}</h6>
                      </Col>
                      <Col lg={3} md={6} xs={12}>
                        <h6>From Date : {formatDate(revdata.fromDate) || ""}</h6>
                      </Col>
                      <Col lg={3} md={6} xs={12}>
                        <h6>To Date : {formatDate(revdata.toDate) || ""}</h6>
                      </Col>
                    </Row>
                  </div>
                  <div className="pageTableMain">
                    <div className="table-responsive table-container">
                      <Table
                        striped
                        bordered
                        className="tableData listData tableheadBg table table-responsive text-center"
                      >
                        <thead>
                          <tr>
                            <th>S.No</th>
                            <th>SRO CODE</th>
                            <th>SRO NAME</th>
                            <th>BOOK NO</th>
                            <th>DOCUMENT NUMBER</th>
                            <th>REG YEAR</th>
                            <th>R DOCUMENT NUMBER</th>
                          </tr>
                        </thead>
                        <tbody>
                          {revdata &&
                            Array.isArray(revdata.dataToPrint) &&
                            revdata.dataToPrint.map((eachitem, index) => (
                              <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{eachitem.SR_CODE}</td>
                                <td>{eachitem.SR_NAME}</td>
                                <td>{eachitem.BOOK_NO}</td>
                                <td>{eachitem.DOCT_NO}</td>
                                <td>{eachitem.REG_YEAR}</td>
                                <td>{eachitem.RDOCT_NO}</td>
                              </tr>
                            ))}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                 </div>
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
