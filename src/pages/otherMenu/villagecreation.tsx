import { Col, Row, Form, Button, Container, Modal } from "react-bootstrap"
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import TableInputText from "../../components/TableInputText";
import { StyleSheetTuple } from "next/dist/client/page-loader";
import TableDropDown from "../../components/TableDropDown";
import { useTable, usePagination } from "react-table";
import { FloatButton } from "antd";
import Pagination from 'react-bootstrap/Pagination';
import { AlignEnd } from "react-bootstrap-icons";
const Villagecreation = () => {
  const [show, setShow] = useState(false);
  // const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);
  const [showModal1, setShowModal1] = useState(false);
  const [inputs, setinputs] = useState({ dropdownValue: "" })
  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name
    let addValue = e.target.value
    if (addname == "dropdownValue") {
      setinputs({ ...inputs, [addname]: addValue })
    }
  }
  const [dropdownValue, setDropdownValue] = useState('');
  const onClickHandler = () => {
    if (inputs.dropdownValue === "") {
      setDropdownValue("SRO Name is Required.");
    } else {
      setDropdownValue("");
    }
    if (inputs.dropdownValue !== "") {
      setShowModal1(true);
    }
  };
  return (
    <>

      <div className="pageMainWrap innerpage">
        <Head>
          <title>Digital Sign - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="partyDetails active">New Village/habitation</button>

            </div>
            <div className="pageTableContainer">
              <Container className="p-0">
                <Row className="devicedata ">
                  <Col lg={1} md={1} sm={12}></Col>
                  <Col lg={10} md={10} sm={12}>
                    <Row>
                      <Col lg={4} md={4} sm={12} className="pl-0 " ></Col>
                      <Col lg={4} md={4} sm={12} className="pl-0"></Col>
                      <Col lg={4} md={4} sm={12} ><button className="habitation-a ">Create New</button></Col>
                    </Row>
                  </Col>
                  <Col lg={1} md={1} sm={12}></Col>
                </Row>

                <Row className="pt-5">
                  <Col lg={1} md={1} sm={12}></Col>
                  <Col lg={10} md={10} sm={12}>
                    <Row>
                      <Col lg={4} md={4} sm={12} className="ml-0 mb-2" >
                        <TableDropDown required={true} name={"District"} keyName={"District"} label={"District"} errorMessage={""} value={""} keyValue={"SR_NAME"} onChange={undefined} options={undefined} />
                      </Col>
                      <Col lg={4} md={4} sm={12} className=" mb-2">
                        <TableInputText type="text" name="sro" value={""} label={"Mandal"} errorMessage={"Mandal is Required"} required={true} maxLength={1} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                      </Col>
                      <Col lg={4} md={4} sm={12} >

                        <Row xs={2} md={2} lg={9} className="sessiondata">
                          <Col className="pr-1"><button className="clear-b ">Verify</button></Col>
                          <Col><button className="clear-a ">Clear</button></Col>
                        </Row>
                      </Col>
                    </Row>

                    <div className="pt-4 ">
                      <Col lg={12} md={12} sm={12} >
                        <table className="habitation-table">
                          <tbody>
                            <tr className="brownray-aa">
                              <th>S.No</th>
                              <th>Habitation</th>
                              <th>Village Name</th>
                            </tr>
                            <tr className="brownray_a">
                              <td>1</td>
                              <td>Chodavaram</td>
                              <td>0618001 - Enamala Koduru</td>
                            </tr>
                            <tr className="brownray">
                              <td>2</td>
                              <td>Enamala Koduru</td>
                              <td>0618001 - Enamala Koduru</td>
                            </tr>
                            <tr className="brownray_a">
                              <td>3</td>
                              <td>Ganguru</td>
                              <td>0618004 - Ganguru</td>
                            </tr>
                            <tr className="brownray">
                              <td>4</td>
                              <td>Kovuru</td>
                              <td>0618010 - Kovuru</td>
                            </tr>
                          </tbody>
                        </table>
                      </Col>
                    </div>
                    <Row className="pt-3 pb-5">
                      <Col lg={5} md={4} sm={12} ></Col>
                      <Col lg={7} md={8} sm={12} >
                        {/* <Pagination className="table-responsive">
                          <Pagination.First />
                          <Pagination.Prev />
                          <Pagination.Item>{1}</Pagination.Item>
                          <Pagination.Ellipsis />

                          <Pagination.Item>{10}</Pagination.Item>
                          <Pagination.Item>{11}</Pagination.Item>
                          <Pagination.Item active>{12}</Pagination.Item>
                          <Pagination.Item>{13}</Pagination.Item>
                          <Pagination.Item disabled>{14}</Pagination.Item>

                          <Pagination.Ellipsis />
                          <Pagination.Item>{20}</Pagination.Item>
                          <Pagination.Next />
                          <Pagination.Last />
                        </Pagination> */}
                        <div className="paginationMain">
                          <ul className="pagination d-flex align-items-center justify-content-end">
                            <li className="PageItems">
                              Items per page:{" "}
                              <select


                              >

                              </select>
                            </li>
                            <li className="pagesList">
                              <a className="page-link">
                                Page 1  of  2
                              </a>
                            </li>
                            <li
                              className="paginationPrev pageNav"

                            >
                              <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                              </a>
                            </li>
                            <li
                              className="paginationNext pageNav"

                            >
                              <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                              </a>
                            </li>
                          </ul>
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </div>
      </div >
    </>
  );
};
export default Villagecreation;
