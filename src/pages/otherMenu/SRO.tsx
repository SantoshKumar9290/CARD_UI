import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Container, Row, Col, Form } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
// import { DatePickerComponent } from "@syncfusion/ej2-react-calendars";
import TableInputText from "../../components/TableInputText";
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
  // Render the UI for your table
  return (
    <Row className="justify-content-md-center text-center">
      <Col lg={6} md={6} xs={12}>
        <div className="tableWithPagination table-responsive ">
          <table
            className="tableData listData tableheadBg table"
            {...getTableProps()}
          >
            <thead className="hiddenHead">
              {headerGroups.map((headerGroup, i) => (
                <tr key={i}{...headerGroup.getHeaderGroupProps()}>
                  {headerGroup.headers.map((column, i) => (
                    <th key={i} {...column.getHeaderProps()}>
                      {column.render("Header")}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <thead>
              <tr>
                <th rowSpan={2} className="text-center">
                  Assigned SROs
                </th>
                <th rowSpan={2} className="text-center">
                  From Date
                </th>
                <th rowSpan={2} className="text-center">
                  To Date
                </th>
                <th rowSpan={2} className="text-center">
                  Edit
                </th>
              </tr>
            </thead>
            <tbody {...getTableBodyProps()}>
              {page.map((row, i) => {
                prepareRow(row);
                return (
                  <tr key={i} {...row.getRowProps()} className="text-center">
                    {row.cells.map((cell, i) => {
                      return (
                        <td key={i} {...cell.getCellProps()}>{cell.render("Cell")}</td>
                      );
                    })}
                    <td className="text-center">
                      <Image alt="Image" width={20} height={30} src="/card/images/Edit.svg" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="paginationMain mb-4">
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
      </Col>
    </Row>
  );
}

function SRO() {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  const columns = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "Assigned SROs",
            accessor: "AssignedSROs",
          },
          {
            Header: "From Date",
            accessor: "FromDate",
          },
          {
            Header: "To Date",
            accessor: "ToDate",
          },
        ],
      },
    ],
    []
  );
  const data = [
    {
      AssignedSROs: "Chandu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Bindu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Sindu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Nandu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Sindu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Nandu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Sindu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Nandu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Sindu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
    {
      AssignedSROs: "Nandu",
      FromDate: "18-01-2023",
      ToDate: "21-01-2023",
    },
  ];
  const [inputs, setInputs] = useState({ FromDate: "", ToDate: "" });
  const [FromDate, setFromDate] = useState("");
  const [ToDate, setToDate] = useState("");
  const onChangeHandlerInputs = (e: any) => {
    let addname = e.target.name;
    let addValue = e.target.value;
    setInputs({ ...inputs, [addname]: addValue });
    // if (addname == "FromDate" || addname == "ToDate") {
    //   addValue = addValue.replace(/[^a-zA-Z0-9\/\-]/g, "");

    // }
  };
  const onClickHandler = () => {
    // if (inputs.FromDate === "") {
    //   setFromDate("From Date is Required");
    // } else {
    //   setFromDate("");
    // }
    // if (inputs.ToDate === "") {
    //   setToDate("To Date is Required");
    // } else {
    //   setToDate("");
    // }
  };
  return (
    <>
      <div className="pageMainWrap innerpage">
        <Head>
          <title>SRO of The Day - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="otherMenuwrapperInner1">
            <div className="acknowledgement">
              <h4>SRO For The Day</h4>
            </div>
            <Container className="align-items-center">
              <Container>
                <Row className="justify-content-md-center">
                  <Col lg={6} md={6} xs={12} className="pageTableSearch">
                    <form className="md-form">
                      <div
                        className={`input-group md-form form-sm form-1 pl-0`}
                      >
                        <input
                          className={`form-control form-control-sm ml-3 w-75`}
                          type="text"
                          placeholder="Search"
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
              </Container>
              <Container>
                <br></br>
                <Row className="justify-content-center">
                  <Col lg={3} md={3} xs={12} className="mb-3">
                    {/* <Form.Floating>
                      <Form.Control
                        id="date"
                        type="date"
                        placeholder="Stamp Purchase Date"
                        name="FromDate"
                        value={inputs.FromDate}
                        onChange={onChangeHandlerInputs}
                        autoComplete="off"
                        max="9999-12-31"
                      />
                      <Form.Label htmlFor="floatingInputCustom">
                        From Date
                      </Form.Label>
                    </Form.Floating> */}
                    {/* {FromDate && (
                      <Form.Text className="text-danger">{FromDate}</Form.Text>
                    )} */}
                      <TableInputText
                      type="date"
                      name="FromDate"
                      value={inputs.FromDate}
                      // max="9999-12-31"
                      label={"From Date"}
                      errorMessage={"From Date is Required"}
                      required={true}
                      disabled={false}
                      onChange={onChangeHandlerInputs}
                    />
                  </Col>
                  <Col lg={3} md={3} xs={12} className="mb-3">
                    {/* <Form.Floating>
                      <Form.Control
                        id="floatingInputCustom"
                        type="date"
                        placeholder="Execution Date"
                        name="ToDate"
                        value={inputs.ToDate}
                        onChange={onChangeHandlerInputs}
                        autoComplete="off"
                        max="9999-12-31"
                      />
                      <Form.Label htmlFor="floatingInputCustom">
                        To Date
                      </Form.Label>
                    </Form.Floating>
                    {ToDate && (
                      <Form.Text className="text-danger">{ToDate}</Form.Text>
                    )} */}
                     <TableInputText
                      type="date"
                      name="ToDate"
                      value={inputs.ToDate}
                      // max="9999-12-31"
                      label={"To Date"}
                      errorMessage={"To Date is Required"}
                      required={true}
                      disabled={false}
                      onChange={onChangeHandlerInputs}
                    />
                  </Col>
                </Row>
                <br />
                <Row className="justify-content-center">
                  <Col lg={6} md={6} xs={12}>
                    {/* <textarea rows={5} style={{ width: '100%', borderColor: '#AEAEAE', borderRadius: '3px' }}
                                            placeholder={'Comments/Optional'}
                                            name="Comments(Optional)">
                                        </textarea> */}
                    <Form.Floating>
                      <Form.Control
                        id="floatingInputCustom"
                        type="text"
                        placeholder="Comments(Optional)"
                        autoComplete="off"
                        style={{ height: "180px" }}
                      />
                      <Form.Label htmlFor="floatingInputCustom">
                        Comments(Optional)
                      </Form.Label>
                    </Form.Floating>
                  </Col>
                </Row>
              </Container>
              <Row className="justify-content-md-center ">
                <Col lg={2} md={2} xs={12}>
                  <div className="pageNextBtn1">
                    <button className="next p-1 mt-4" onClick={onClickHandler}>
                      Assign SRO of the Day
                    </button>
                  </div>
                </Col>
              </Row>
              <br />
              <Container>
                <Row className="justify-content-center  ">
                  <Col lg={6} md={6} xs={12}>
                    <h5 className="pl-3"> History</h5>
                  </Col>
                </Row>
              </Container>
              <Row className="pb-1">
                <Col>
                  <div className="documentsTable pageTableMain pageTableContainer">
                    <div className="pageTableTabs"></div>
                    <Table columns={columns} data={data} />
                  </div>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
}
export default SRO;
