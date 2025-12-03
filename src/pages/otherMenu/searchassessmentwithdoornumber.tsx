import React, { useState, useEffect, useMemo } from "react";
import Head from "next/head";
import styles from "../../styles/pages/otherMenu/CheckSlip.module.scss";
import { getSearchAssessmentNumberWithDoorNumber, getUlbName } from "../../axios";
import {
  CallingAxios,
  CheckStorageData,
  ShowAlert,
} from "../../GenericFunctions";
import Button from "../../components/Button";
import { Row, Col, Table } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import Image from "next/image";
import { IoArrowBackCircle } from "react-icons/io5";
import TableDropDown from "../../components/TableDropDown";

const AssessmentSearch = () => {
  const [fetchassessmentnumData, setFetchAssessmentNumData] = useState([]);
  const [display, setDisplay] = useState({
    inputs: true,
    assessmentnumberTableData: false,
  });
  const [formData, setFormData] = useState({
    ulbCode: "",
    ulbName: "",
    doorNo: "",
  });
  const [ulbnum, setUlbNum] = useState("");

  useEffect(() => {
    const checkLoginDetails = async () => {
      let memory = CheckStorageData(["loginDetails"]);
      if (!memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        let result = await CallingAxios(getUlbName());
        if (!result.status) {
          ShowAlert(false, result.message, "");
        } else {
          const mappedData = result.data.map((item) => ({
            id: item.MUNI_CODE,
            name: `${item.MUNI_NAME} - (${item.MUNI_CODE})`,
          }));
          setUlbNum(mappedData);
        }
      }
    };

    checkLoginDetails();
  }, []);

  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleClear = () => {
    setFormData({
      ulbCode: "",
      ulbName: "",
      doorNo: "",
    });
  };

  const handleSubmit = async () => {
    try {
      let data = {
        ulbCode: formData.ulbCode,
        doorNo: formData.doorNo,
      };

      const result = await CallingAxios(
        getSearchAssessmentNumberWithDoorNumber(data)
      );

      if (result.status) {
        if (result.data) {
          const ulb_data = Array.isArray(ulbnum)
            ? ulbnum.find((item) => item.id == formData.ulbCode)
            : null;
          setFormData({
            ...formData,
            ulbName: ulb_data?.name,
          });
          setFetchAssessmentNumData(result.data);
          setDisplay({
            ...display,
            inputs: false,
            assessmentnumberTableData: true,
          });
          setCurrentPage(1);
          setPageSize(10);
        } else {
          // ShowAlert(false, "No Data Found", "");
          setFetchAssessmentNumData([]);
        }
      } else {
        // ShowAlert(false, result.message, "");
        setFetchAssessmentNumData([]);
      }
    } catch (error) {
      console.error("Error fetching Assessment Search details:", error);
      // ShowAlert(false, error.message, "");
      setFetchAssessmentNumData([]);
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [PageSize, setPageSize] = useState(10);
  const totalPages = Math.ceil(fetchassessmentnumData.length / PageSize);
  const fetcheddata = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return fetchassessmentnumData.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, PageSize, fetchassessmentnumData]);

  const handleBack = () => {
    setDisplay({
      ...display,
      inputs: true,
      assessmentnumberTableData: false,
    });
    setFetchAssessmentNumData([]);
    setFormData({
      ...formData,
      ulbCode: "",
      doorNo: "",
      ulbName: "",
    });
    setCurrentPage(1);
    setPageSize(10);
  };

  return (
    <>
      <Head>
        <title> Assessment Search - CARD </title>
        <meta name="description" content="Assessment Search" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>

      <div className={`pageMainWrap innerpage`}>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>Assessment Search</h4>
            </div>

            {display.inputs && (
              <div>
                <div className="randomInfoform py-4">
                  <div className="randomMain">
                    <div>
                      <Row>
                        <Col lg={4} md={12} xs={12}></Col>
                        <Col lg={4} md={12} xs={12} className="">
                          <TableDropDown
                            multi={true}
                            required={true}
                            keyName=""
                            keyValue=""
                            label="ULB Code"
                            errorMessage=""
                            value={formData.ulbCode}
                            name="ulbCode"
                            options={Array.isArray(ulbnum) ? ulbnum : []}
                            onChange={handleChange}
                          />
                        </Col>
                        <Col lg={4} md={12} xs={12}></Col>
                      </Row>
                      <Row>
                        <Col lg={4} md={12} xs={12}></Col>
                        <Col lg={4} md={12} xs={12} className="mt-3">
                          <TableInputText
                            name="doorNo"
                            value={formData.doorNo}
                            required={true}
                            onChange={handleChange}
                            errorMessage=""
                            type="text"
                            label="Door No."
                            autoComplete={false}
                          />
                        </Col>
                        <Col lg={4} md={12} xs={12}></Col>
                      </Row>
                    </div>
                    <div className={styles.btnDiv}>
                      <Button
                        type="submit"
                        btnName={"GET DETAILS"}
                        onClick={() => {
                          handleSubmit();
                        }}
                        disabled={!formData.doorNo || !formData.ulbCode}
                      />
                      <Button
                        type="button"
                        btnName={"CLEAR"}
                        onClick={() => {
                          handleClear();
                        }}
                        disabled={!formData.doorNo && !formData.ulbCode}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {display.assessmentnumberTableData && (
              <div className="px-5">
                <div>
                  <div>
                    <Row>
                      <Col lg={6} md={12} xs={12} className="mt-2">
                        <span className="fw-bold">Search value ULB Code:</span>{" "}
                        {formData.ulbName}
                      </Col>
                      <Col lg={4} md={6} xs={12} className="mt-2">
                        <span className="fw-bold">Search value Door No.:</span>{" "}
                        {formData.doorNo}
                      </Col>
                      <Col lg={2} md={12} xs={12} className="text-end">
                        <div>
                          <button
                            className="printBtn py-1 px-3"
                            style={{
                              borderColor: "#55AD9B",
                              marginRight: "10px",
                            }}
                            onClick={handleBack}
                          >
                            <IoArrowBackCircle color="#ffffff" size={18} /> BACK
                          </button>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </div>
                <div className="pageTableMain">
                  <div className="tableWithPagination">
                    <div className="table-responsive">
                      <Table className="tableData tableheadBg text-center mt-2">
                        <thead>
                          <tr>
                            <th>Si. No.</th>
                            <th>Assessment Number</th>
                            <th>Door Number</th>
                            <th>Name of the Owner</th>
                          </tr>
                        </thead>
                        <tbody>
                          {fetchassessmentnumData.length > 0 ? (
                            fetcheddata.map((item, index) => (
                              <tr key={index}>
                                <td>
                                  {index + 1 + (currentPage - 1) * PageSize}
                                </td>
                                <td>{item.assessmentNo}</td>
                                <td>{item.houseNo ? item.houseNo : "-"}</td>
                                <td>
                                  {item.ownerDetails &&
                                  item.ownerDetails.length > 0 &&
                                  item.ownerDetails[0].ownerName
                                    ? item.ownerDetails[0].ownerName
                                    : "-"}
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
                <Row>
                  <Col lg={12} md={12} xs={12}>
                    <div className="pagination d-flex justify-content-end">
                      <div className="paginationMain ">
                        <ul className="pagination d-flex justify-content-end">
                          <li className="PageItems">
                            Items per page:{" "}
                            <select
                              className="text-center"
                              value={PageSize}
                              onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setCurrentPage(1);
                              }}
                            >
                              {[10, 20, 30, 40, 50].map((pageSize) => (
                                <option key={pageSize} value={pageSize}>
                                  {pageSize}
                                </option>
                              ))}
                            </select>
                          </li>
                          <li className="pagesList my-0">
                            <a className="page-link">
                              Page {currentPage} of{" "}
                              {Math.ceil(fetchassessmentnumData.length / PageSize)}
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
                            }}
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
                            }}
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
                    </div>
                  </Col>
                </Row>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default AssessmentSearch;