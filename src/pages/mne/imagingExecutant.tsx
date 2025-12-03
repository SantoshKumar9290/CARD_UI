import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Nav, Tab, Container, Form } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from "../../components/Stepper";
import Link from "next/link";
// import TableInputText from "../components/TableInputText";
function Table({ columns, data }) {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    pageOptions,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 5 },
    },
    usePagination
  );
  const [selectedColor, setSelectedColor] = useState(null);
  function handleClickBtn(index) {
    setSelectedColor(index);
  }
  return (
    <div className="tableWithPagination">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr key={i} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th className="text-center p-3">Name</th>
            <th className="text-center p-3">Capture</th>
          </tr>
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map((row, index) => {
            const isSelected = selectedColor === index;
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} key={index}>
                {row.cells.map((cell, i) => {
                  return (
                    <td key={i} className="text-center" {...cell.getCellProps()}>
                      {cell.render("Cell")}
                    </td>
                  );
                })}
                <td className="text-center">
                  {row.capture === "Re-capture" ? (
                    <div className="d-flex justify-content-center align-items-center flex-column  ">
                      <button
                        key={row.index}
                        className={` capture my-2   ImagingColor ${
                          isSelected ? "selected-ImagingColor" : ""
                        }`}
                        onClick={() => handleClickBtn(index)}
                      >
                        {" "}
                        eSign
                      </button>
                    </div>
                  ) : (
                    <button
                      className={`capture my-2 ImagingColor ${
                        isSelected ? "selected-ImagingColor" : ""
                      }`}
                      onClick={() => handleClickBtn(index)}
                    >
                      {" "}
                      eSign
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="paginationMain">
        <ul className="pagination d-flex align-items-center justify-content-end">
          <li className="PageItems">
            Items per page:{" "}
            <select
              className="text-center"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
              }}
            >
              {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  {pageSize}
                </option>
              ))}
            </select>
          </li>
          <li className="pagesList">
            <a className="page-link">
              Page {pageIndex + 1} of {pageOptions.length}{" "}
            </a>
          </li>
          <li
            className="paginationPrev pageNav"
            onClick={() => previousPage()}
            // disabled={!canPreviousPage}
          >
            <a className="page-link">
              <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
            </a>
          </li>
          <li
            className="paginationNext pageNav"
            onClick={() => nextPage()}
            // disabled={!canNextPage}
          >
            <a className="page-link">
              <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Table1({ columns, data }) {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    pageOptions,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 5 },
    },
    usePagination
  );
  const [selectedColor, setSelectedColor] = useState(null);
  function handleClickBtn(index) {
    setSelectedColor(index);
  }

  return (
    <div className="tableWithPagination">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr key={i} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th className="text-center p-3">Name</th>
            <th className="text-center p-3">Capture</th>
          </tr>
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map((row, index) => {
            const isSelected = selectedColor === index;
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} key={index}>
                {row.cells.map((cell, i) => {
                  return (
                    <td key={i} className="text-center" {...cell.getCellProps()}>
                      {cell.render("Cell")}
                    </td>
                  );
                })}
                <td className="text-center">
                  {row.capture === "Re-capture" ? (
                    <div className="d-flex justify-content-center align-items-center flex-column  ">
                      <button
                        key={row.index}
                        className={` capture my-2   ImagingColor ${
                          isSelected ? "selected-ImagingColor" : ""
                        }`}
                        onClick={() => handleClickBtn(index)}
                      >
                        {" "}
                        eSign
                      </button>
                    </div>
                  ) : (
                    <button
                      className={`capture my-2 ImagingColor ${
                        isSelected ? "selected-ImagingColor" : ""
                      }`}
                      onClick={() => handleClickBtn(index)}
                    >
                      {" "}
                      eSign
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
function ImagingExecutant() {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  const columns = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "Name",
            accessor: "Name",
          },
        ],
      },
    ],
    []
  );
  const data = [
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6>Raghav-Dayal</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6>Raghav-Dayal</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6> Raghav-Dayal</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-2 </div> <h6>Chandra Shekhar</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          <div>Executant-999-3</div> <h6>Shekhar Varma</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6>Raghav-Dayal</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6>Raghav-Dayal</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          {" "}
          <div>Executant-999-1 </div> <h6>Raghav-Dayal</h6>
        </>
      ),
    },
  ];
  const columns1 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "Name",
            accessor: "Name",
          },
        ],
      },
    ],
    []
  );
  const data1 = [
    {
      Name: (
        <>
          <div>Witness-1 </div> <h6>Krishna</h6>
        </>
      ),
    },
    {
      Name: (
        <>
          <div>Witness-2 </div> <h6>Maanas</h6>
        </>
      ),
    },
  ];
  const [IDNumber, setIDNumber] = useState("");
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const [Address, setAddress] = useState("");
  const [IDNumber1, setIDNumber1] = useState("");
  const [Name1, setName1] = useState("");
  const [Age1, setAge1] = useState("");
  const [Address1, setAddress1] = useState("");
  const [selectedOption3, setSelectedOption3] = useState("");
  const [IDProof1, setIDProof1] = useState("");
  const [selectedOption2, setSelectedOption2] = useState("");
  const [IDProof2, setIDProof2] = useState("");
  const [inputs, setinputs] = useState({
    Name: "",
    Name1: "",
    AadharNumber1: "",
    AadharNumber: "",
    // IDNumber: "",
    // IDNumber1: "",
    Age: "",
    Age1: "",
    Address: "",
    Address1: "",
    // IDProof1: "",
    // IDProof2: "",
  });
  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name;
    let addValue = e.target.value;
    setinputs({ ...inputs, [addname]: addValue });
    // if (addname == "Age" || addname == "Age1") {
    //   addValue = addValue.replace(/[a-z]/gi, "");
    //   addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //   addValue = addValue.replace(/[^\w\S]/g, "");
    //   if (addValue.length > 3) addValue = addValue.substring(0, 3);
    //
    // }
    // if (addname == "IDNumber" || addname == "IDNumber1") {
    //   addValue = addValue.replace(/[a-z]/gi, "");
    //   addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //   addValue = addValue.replace(/[^\w\S]/g, "");
    //   if (addValue.length > 12) addValue = addValue.substring(0, 12);
    //   setinputs({ ...inputs, [addname]: addValue });
    // }
    // if (addname == "Name" || addname == "Name1") {
    //   addValue = addValue.replace(/[0-9]/gi, "");
    //   addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //   setinputs({ ...inputs, [addname]: addValue });
    // } else if (addname == "Address" || addname == "Address1") {
    //   addValue = addValue.replace(/[^a-zA-Z0-9\/\-\,\s\w]/g, "");
    //   addValue = addValue.replace(/[_]/g, "");
    //   setinputs({ ...inputs, [addname]: addValue });
    // }
  };
  const [show, setShow] = useState(false);
  const onClickHandle = () => {
    // if (inputs.IDNumber === "") {
    //   setIDNumber("ID Number is required.");
    // } else {
    //   setIDNumber("");
    // }
    // if (inputs.Name === "") {
    //   setName("Name is required.");
    // } else {
    //   setName("");
    // }
    // if (inputs.Age === "") {
    //   setAge("Age is required.");
    // } else {
    //   setAge("");
    // }
    // if (inputs.Address === "") {
    //   setAddress("Address is required.");
    // } else {
    //   setAddress("");
    // }
    // if (inputs.IDNumber1 === "") {
    //   setIDNumber1("ID Number is required.");
    // } else {
    //   setIDNumber1("");
    // }
    // if (inputs.Age1 === "") {
    //   setAge1("Age is required.");
    // } else {
    //   setAge1("");
    // }
    // if (inputs.Name1 === "") {
    //   setName1("Name is required.");
    // } else {
    //   setName1("");
    // }
    // if (inputs.Address1 === "") {
    //   setAddress1("Address is required.");
    // } else {
    //   setAddress1("");
    // }
    // if (selectedOption3 === "0" || selectedOption3 === "") {
    //   setIDProof1("ID Proof required.");
    // } else {
    //   setIDProof1("");
    // }
    // if (selectedOption2 === "0" || selectedOption2 === "") {
    //   setIDProof2("ID Proof required.");
    // } else {
    //   setIDProof2("");
    // }
    // console.log("1-ID Proof", selectedOption3);
    // console.log("2-ID Proof1", selectedOption2);
    if (
      inputs.AadharNumber === "" ||
      inputs.Name === "" ||
      inputs.Address === "" ||
      inputs.Age === "" ||
      inputs.Name1 === "" ||
      inputs.Age1 === "" ||
      inputs.Address1 === "" ||
      inputs.AadharNumber1 === ""
      // selectedOption3 === "0" ||
      // selectedOption2 === "0" ||
      // selectedOption3 === "" ||
      // selectedOption2 === ""
    ) {
    } else {
      setShow(true);
    }
  };

  // const handleClickClear = () => {
  //   setinputs({
  //     Name: "",
  //     Name1: "",
  //     IDNumber: "",
  //     IDNumber1: "",
  //     Age: "",
  //     Age1: "",
  //     Address: "",
  //     Address1: "",
  //     IDProof1: "",
  //     IDProof2: "",
  //   });
  // };

  return (
    <>
      <div>
        <Stepper showReason3={true} />
      </div>

      <div className="pageMainWrap innerpage">
        <Head>
          <title>Imaging Executant - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>eSign</h4>
            </div>
            <Container>
              <div className="executanttantTable pageTableMain pageTableContainer">
                <Tab.Container defaultActiveKey="first">
                  <div className="tabsList tabsList-imaging  ">
                    <Nav variant="pills">
                      <Nav.Item>
                        <Nav.Link eventKey="first" className="button-number">
                          <span>5</span>Executant List
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second" className="button-number">
                          <span>5</span>Claimant List
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third" className="button-number">
                          <span>2</span>Witness
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </div>
                  <Tab.Content>
                    <Tab.Pane eventKey="first">
                      <Row className="justify-content-md-end mb-3 search-here mt-4">
                        <br />
                        <Col
                          lg={6}
                          md={4}
                          xs={12}
                          className="pageTableSearch mb-3 "
                        >
                          <form className="md-form">
                            <div
                              className={`input-group md-form form-sm form-1 pl-0`}
                            >
                              <input
                                className={`form-control form-control-sm ml-3 w-50`}
                                type="text"
                                placeholder="Search Here.."
                                aria-label="Search"
                              />
                              <div className={`input-group-prepend`}>
                                <button
                                  className={`btn btn-outline-success`}
                                  type="submit"
                                >
                                  <Image alt="Image"
                                    width={23}
                                    height={23}
                                    src="/card/images/Search-icon.svg"
                                  />
                                </button>
                              </div>
                            </div>
                          </form>
                        </Col>
                      </Row>
                      <div className="table-responsive  mt-4 ">
                        <Table columns={columns} data={data} />
                      </div>
                      <div className="pageNextBtn">
                        <button className="next">Next</button>
                      </div>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <Row className="justify-content-md-end mb-3 search-here mt-4">
                        <br />
                        <Col
                          lg={6}
                          md={4}
                          xs={12}
                          className="pageTableSearch mb-3 "
                        >
                          <form className="md-form">
                            <div
                              className={`input-group md-form form-sm form-1 pl-0`}
                            >
                              <input
                                className={`form-control form-control-sm ml-3 w-50`}
                                type="text"
                                placeholder="Search Here.."
                                aria-label="Search"
                              />
                              <div className={`input-group-prepend`}>
                                <button
                                  className={`btn btn-outline-success`}
                                  type="submit"
                                >
                                  <Image alt="Image"
                                    width={23}
                                    height={23}
                                    src="/card/images/Search-icon.svg"
                                  />
                                </button>
                              </div>
                            </div>
                          </form>
                        </Col>
                      </Row>
                      <div className="table-responsive mt-4 ">
                        <Table columns={columns} data={data} />
                      </div>
                      <div className="pageNextBtn">
                        <button className="next">Next</button>
                      </div>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third" className="mt-5">
                      {/* {!show && ( */}
                      {/* // <div>
                        //   <div className="witnessList witness1  ">
                        //     <h5 className=" mb-4  mt-5 witness">Witness 1</h5>
                        //     <Row>
                        //       <Col lg={10} md={9} xs={12} className="mb-3">
                        //         <Row> */}
                      {/* <Col lg={6} md={6} xs={12} className="mb-3 "> */}
                      {/* <Form.Floating>
                                      <Form.Select
                                        aria-label="IDProof"
                                        id="floatingInputCustom"
                                        value={selectedOption3}
                                        onChange={(e) =>
                                          setSelectedOption3(e.target.value)
                                        }
                                      >
                                        <option value="0">Please Select</option>
                                        <option value="1">Aadhar Card</option>
                                        <option value="2">Pan Card</option>
                                        <option value="3">Voter Id</option>
                                      </Form.Select>
                                      <Form.Label for="idproof">
                                        ID Proof
                                      </Form.Label>
                                    </Form.Floating>
                                    {IDProof1 && (
                                      <Form.Text className="text-danger">
                                        {IDProof1}
                                      </Form.Text>
                                    )} */}
                      {/* <TableInputText
                                      type="number"
                                      name="AadharNumber"
                                      value={inputs.AadharNumber}
                                      placeholder="AadharNumber"
                                      label={"Aadhar Number"}
                                      errorMessage={"Aadhar Number is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col> */}
                      {/* <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="number"
                                      name="IDNumber"
                                      value={inputs.IDNumber}
                                      placeholder="ID Number"
                                      label={"ID Number"}
                                      errorMessage={"ID Number is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col> */}
                      {/* </Row>
                                <Row>
                                  <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="text"
                                      name="Name"
                                      value={inputs.Name}
                                      placeholder="Name"
                                      label={"Name"}
                                      errorMessage={"Name is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                  <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="number"
                                      name="Age"
                                      value={inputs.Age}
                                      placeholder="Age"
                                      label={"Age"}
                                      errorMessage={"Age is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                </Row>
                                <Row>
                                  <Col lg={12} md={12} xs={12}>
                                    <TableInputText
                                      type="text"
                                      name="Address"
                                      value={inputs.Address}
                                      placeholder="Address"
                                      label={"Address"}
                                      errorMessage={"Address is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                </Row>
                              </Col> */}
                      {/* <Col lg={2} md={3} xs={12}>
                              <div className="emptyBox float-end  mb-2"></div>
                                <div className="pageNextBtn">
                                  <button className="next">Clear</button>
                                </div>
                              </Col>
                            </Row>
                          </div> */}
                      {/* <div className="witnessList witness2"> */}
                      {/* <h5 className="mb-4">Witness 2</h5> */}
                      {/* <Row> */}
                      {/* <Col lg={10} md={9} xs={12} className="mb-3"> */}
                      {/* <Row> */}
                      {/* <Col lg={6} md={6} xs={12} className="mb-3 "> */}
                      {/* <Form.Floating>
                                      <Form.Select
                                        aria-label="IDProof2"
                                        id="idproof1"
                                        value={selectedOption2}
                                        onChange={(e) =>
                                          setSelectedOption2(e.target.value)
                                        }
                                      >
                                        <option value="0">Please Select</option>
                                        <option value="1">Aadhar Card</option>
                                        <option value="2">Pan Card</option>
                                        <option value="3">Voter Id</option>
                                      </Form.Select>
                                      <Form.Label for="idproof1">
                                        ID Proof
                                      </Form.Label>
                                    </Form.Floating>
                                    {IDProof2 && (
                                      <Form.Text className="text-danger">
                                        {IDProof2}
                                      </Form.Text>
                                    )} */}
                      {/* <TableInputText
                                      type="number"
                                      name="AadharNumber1"
                                      value={inputs.AadharNumber1}
                                      placeholder="Aadhar Number"
                                      label={"Aadhar Number"}
                                      errorMessage={"Aadhar Number is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col> */}
                      {/* <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="number"
                                      name="IDNumber1"
                                      value={inputs.IDNumber1}
                                      placeholder="ID Number"
                                      label={"ID Number"}
                                      errorMessage={"ID Number is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col> */}
                      {/* </Row> */}
                      {/* <Row>
                                  <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="text"
                                      name="Name1"
                                      value={inputs.Name1}
                                      placeholder="Name"
                                      label={"Name"}
                                      errorMessage={"Name is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                  <Col lg={6} md={6} xs={12} className="mb-3">
                                    <TableInputText
                                      type="number"
                                      name="Age1"
                                      value={inputs.Age1}
                                      placeholder="Age"
                                      label={"Age"}
                                      errorMessage={"Age is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                </Row> */}
                      {/* <Row>
                                  <Col lg={12} md={12} xs={12}>
                                    <TableInputText
                                      type="text"
                                      name="Address1"
                                      value={inputs.Address1}
                                      placeholder="Address"
                                      label={"Address"}
                                      errorMessage={"Address is Required"}
                                      required={true}
                                      disabled={false}
                                      onChange={onChangeHandlerInputs}
                                    />
                                  </Col>
                                </Row> */}
                      {/* </Col> */}
                      {/* <Col lg={2} md={3} xs={12}>
                                <div className="emptyBox float-end  mb-2"></div>
                                <div className="pageNextBtn">
                                  <button className="next">Clear</button>
                                </div>
                              </Col> */}
                      {/* </Row> */}
                      {/* </div> */}
                      {/* <Row>
                            <Col lg={8} md={8} xs={2}></Col>
                            <Col lg={4} md={4} xs={10}>
                              <div className="pageNextBtn "> */}
                      {/* <button
                                  className="clear  mb-2 mx-2"
                                  // onClick={handleClickClear}
                                >
                                  Clear
                                </button> */}
                      {/* <button
                                  className="next  float-none"
                                  onClick={() => {
                                    onClickHandle();
                                  }}
                                >
                                  Next
                                </button>
                              </div>
                            </Col>
                          </Row>
                        </div> */}
                      {/* )} */}
                      {/* {show && ( */}
                      {/* <div> */}
                      {/* <Row className="justify-content-md-end mb-3 search-here mt-4">
                            <br />
                            <Col
                              lg={6}
                              md={4}
                              xs={12}
                              className="pageTableSearch mb-3 "
                            >
                              <form className="md-form">
                                <div
                                  className={`input-group md-form form-sm form-1 pl-0`}
                                >
                                  <input
                                    className={`form-control form-control-sm ml-3 w-50`}
                                    type="text"
                                    placeholder="Search Here.."
                                    aria-label="Search"
                                  />
                                  <div className={`input-group-prepend`}>
                                    <button
                                      className={`btn btn-outline-success`}
                                      type="submit"
                                    >
                                      <Image
                                        width={23}
                                        height={23}
                                        src="/images/Search-icon.svg"
                                      />
                                    </button>
                                  </div>
                                </div>
                              </form>
                            </Col>
                          </Row> */}
                      <Row className="mt-4">
                        <Col lg={6} md={6} xs={12}></Col>
                      </Row>
                      <div className="table-responsive mt-5">
                        <Table1 columns={columns1} data={data1} />
                      </div>
                      <div className="pageNextBtn">
                        <Link href="/mne/admissionofExecution">
                          <button className="next">Save</button>
                        </Link>
                      </div>
                      {/* </div> */}
                      {/* )} */}
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
}
export default ImagingExecutant;
