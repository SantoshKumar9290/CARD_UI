import React, { useState, useEffect, useMemo } from "react";
import Head from "next/head";
import styles from "../../styles/pages/otherMenu/CheckSlip.module.scss";
import { getAnywhereDocStatus } from "../../axios";
import {
  ShowAlert,
  CallingAxios,
  CheckStorageData,
} from "../../GenericFunctions";
import Button from "../../components/Button";
import { Row, Col, Table } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";

const AnywhereDocStatus = () => {
  const [loginDetails, setLoginDetails] = useState({
    SR_NAME: "",
    SR_CODE: "",
    DR_CD: "",
    role : "",
  });
  const [appstatusData, setAppStatusData] = useState([]);
  const [showTable, setShowTable] = useState({
    show: true,
    showTable: false,
  });
  const [formData, setFormData] = useState({ app_id: "" });

  useEffect(() => {
    const checkLoginDetails = async () => {
      let memory = CheckStorageData(["loginDetails"]);
      if (!memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        setLoginDetails(memory[0]);
      }
    };

    checkLoginDetails();
  }, []);

  const handleChange = (e) => {
    let fData = { ...formData };
    let name = e.target.name;
    let value = e.target.value;
    if (!/^\d*$/.test(value)) {
      return;
    }
    setFormData({
      ...fData,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    try {
      let data = {
        APP_ID: formData.app_id,
        JURISDICTION: loginDetails.SR_CODE,
        DR_CODE: loginDetails.role == 'SRO' ? '' :loginDetails.DR_CD,
      };

      const result = await CallingAxios(getAnywhereDocStatus(data));
      if (result.status) {
        if (result.data) {
          setAppStatusData(result.data);
          setShowTable({
            ...showTable,
            show: false,
            showTable: true,
          });
        } else {
          // ShowAlert(false, "No Data Found", "");
          setAppStatusData([]);
        }
      } else {
        // ShowAlert(false, result.message, "");
        setAppStatusData([]);
      }
    } catch (error) {
      console.error("Error fetching Anywhere Document Status details:", error);
      // ShowAlert(false, error.message, "");
      setAppStatusData([]);
    }
  };

  const handleBack = () => {
    setShowTable({
      ...showTable,
      show: true,
      showTable: false,
    });
    setAppStatusData([]);
    setFormData({
      ...formData,
      app_id: "",
    });
  };

  return (
    <>
      <Head>
        <title>Anywhere Document Status - CARD</title>
        <meta name="description" content="Anywhere Document status" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>

      <div className={`pageMainWrap innerpage`}>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>Anywhere Document Status</h4>
            </div>

            {showTable.show && (
              <div className={styles.container}>
                <div>
                  <Row>
                    <Col className="mt-5">
                      <TableInputText
                        name="app_id"
                        value={formData.app_id}
                        required={true}
                        onChange={handleChange}
                        errorMessage=""
                        type="text"
                        label="Application Id"
                        maxLength={16}
                        autoComplete={false}
                      />
                    </Col>
                  </Row>
                </div>
                <div className={styles.btnDiv}>
                  <Row>
                    <Col>
                      <Button
                        type="button"
                        btnName={"GET DETAILS"}
                        onClick={() => {
                          handleSubmit();
                        }}
                        disabled={!formData.app_id}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            )}

            {showTable.showTable && (
              <div className="mx-5 mt-5">
                <div className="pageTableMain">
                  <div className="tableWithPagination">
                    <div className="table-responsive">
                      <Table className="tableData tableheadBg text-center">
                        <thead>
                          <tr>
                            <th>Application Id</th>
                            <th>Jurisdiction</th>
                            <th>SRO</th>
                            <th>Schedule</th>
                            <th>Status</th>
                            <th>MV Check</th>
                            <th>PP Check</th>
                            <th>MV Comment</th>
                            <th>PP Comment</th>
                            <th>Other Comment</th>
                          </tr>
                        </thead>
                        <tbody>
                          {appstatusData.length > 0 ? (
                            appstatusData.map((item) => (
                              <tr key={item.ID}>
                                <td>{item.ID}</td>
                                <td>
                                  {item.JURISDICTION_NAME} - (
                                  {item.JURISDICTION})
                                </td>
                                <td>
                                  {item.SR_NAME} - ({item.SR_CODE})
                                </td>
                                <td>{item.SCHEDULE_NO}</td>
                                <td>
                                  {(item.RESUBMITTED && item.STATUS === "PENDING") ? "RESUBMITTED" : item.STATUS}
                                </td>
                                <td>
                                  {item.MV_CHECK === "N"
                                    ? "NO"
                                    : item.MV_CHECK === "Y"
                                    ? "YES"
                                    : "-"}
                                </td>
                                <td>
                                  {item.PP_CHECK === "N"
                                    ? "NO"
                                    : item.PP_CHECK === "Y"
                                    ? "YES"
                                    : "-"}
                                </td>
                                <td
                                  style={{
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {item.MV_COMMENTS ?? "-"}
                                </td>
                                <td
                                  style={{
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {item.PP_COMMENTS ?? "-"}
                                </td>
                                <td
                                  style={{
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {item.REJECT_REASON ?? "-"}
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td
                                colSpan={10}
                                className="text-center text-danger"
                              >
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
                  <div className="my-2">
                    <Button
                      type="button"
                      btnName={"BACK"}
                      onClick={handleBack}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AnywhereDocStatus;