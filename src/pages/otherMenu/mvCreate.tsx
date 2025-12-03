import { Container, Col, Row, Form, Button, Modal, Tab, Nav, NavLink } from "react-bootstrap"
import Image from "next/image";
import { useState } from "react";
import TableInputText from "../../components/TableInputText"
import React from "react";
import TableDropDown from "../../components/TableDropDown";
import { useTable } from "react-table";
function Table1({ columns, data }) {
  const {
    getTableProps,
    headerGroups,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 7 },
    },

  );
  const [codeList1, setcodeList1] = useState({ 0: "", 1: "", 2: "", 3: "" });
  const onChangeHandler1 = (e, index) => {
    setcodeList1({ ...codeList1, [index]: e.target.value });

  };
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup,i) => (
            <tr key={i} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th  key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr >
            <th rowSpan={2} className="text-center "><Form.Check

              type="checkbox"

            /></th>
            <th rowSpan={2} className="text-center p-3">Ward No</th>
            <th rowSpan={2} className="text-center p-3">Block No</th>
            <th rowSpan={2} className="text-center p-3">Door No</th>
            <th rowSpan={2} className="text-center p-1">Bi Number</th>
            <th rowSpan={2} className="text-center p-4">House Number</th>
            <th rowSpan={2} className="text-center p-3">Unit Rate</th>
            <th colSpan={3} className=" text-center p-3">Notified Gazette</th>
            <th rowSpan={2} className="text-center p-5">Remarks</th>
          </tr>
          <tr>
            <th className="text-center smallFont">Ground Floor</th>
            <th className="text-center smallFont p-3"> First Floor</th>
            <th className="text-center smallFont p-3">Other Floor</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index: number) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check

                    type="checkbox"

                  />
                </td>
                <td>{item.blockno1}</td>
                <td>{item.wardno1}</td>
                <td>{item.doorno1}</td>
                <td>{item.bino1}</td>
                <td>{item.hno1}</td>
                <td>{item.unit1}</td>
                <td>{item.gf1}</td>
                <td>{item.ff1}</td>
                <td>{item.of1}</td>
                <td>{item.remarks1}</td>
              </tr>
            );
          })}

        </tbody>
      </table>
    </div>
  );
}

function Table2({ columns, data }) {
  const {
    getTableProps,
    headerGroups,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 7 },
    },

  );
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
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
          <tr >
            <th rowSpan={2} className="text-center"><Form.Check

              type="checkbox"

            /></th>
            <th rowSpan={2} className="text-center p-2">Ward No</th>
            <th rowSpan={2} className="text-center p-2">Block No</th>
            <th rowSpan={2} className="text-center p-2">Door No</th>
            <th rowSpan={2} className="text-center p-1">Bi Number</th>
            <th rowSpan={2} className="text-center p-2">House Number</th>
            <th rowSpan={2} className="text-center p-2">Unit Rate</th>
            <th colSpan={3} className=" text-center p-2">Notified Gazette</th>
            <th rowSpan={2} className="text-center p-5 mx-5">Remarks</th>

          </tr>
          <tr>
            <th className="text-center smallFont">Ground Floor</th>
            <th className="text-center smallFont p-3"> First Floor</th>
            <th className="text-center smallFont p-3">Other Floor</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index: number) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check

                    type="checkbox"

                  />
                </td>
                <td>{item.blockno2}</td>
                <td>{item.wardno2}</td>
                <td>{item.doorno2}</td>
                <td>{item.bino2}</td>
                <td>{item.hno2}</td>
                <td>{item.unit2}</td>
                <td>{item.gf2}</td>
                <td>{item.ff2}</td>
                <td>{item.of2}</td>
                <td>{item.remarks2}</td>
              </tr>
            );
          })}

        </tbody>
      </table>
    </div>
  );
}

function Table({ columns, data }) {
  const {
    getTableProps,
    headerGroups,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 7 },
    },

  );
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr key={i}{...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr >
            <th rowSpan={2} className="text-center"><Form.Check

              type="checkbox"

            /></th>
            <th rowSpan={2} className="text-center p-3">Ward No</th>
            <th rowSpan={2} className="text-center p-2">Block No</th>
            <th rowSpan={2} className="text-center p-2">Local</th>
            <th rowSpan={2} className="text-center p-1">Locality/ Street/ Road</th>
            <th rowSpan={2} className="text-center p-2">LSR</th>
            <th rowSpan={2} className="text-center">Classification</th>
            <th colSpan={2} className=" text-center p-2">Door Number</th>
            <th rowSpan={2} className="text-center p-3">Unit Rate</th>
            <th colSpan={3} className=" text-center p-3">Notified Gazette</th>
            <th rowSpan={2} className="text-center p-5">Remarks</th>
          </tr>
          <tr>
            <th className="text-center smallFont p-3"> From</th>
            <th className="text-center smallFont p-4">To</th>
            <th className="text-center smallFont">Ground Floor</th>
            <th className="text-center smallFont p-3"> First Floor</th>
            <th className="text-center smallFont p-3">Other Floor</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index: number) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check

                    type="checkbox"

                  />
                </td>
                <td>{item.blockno}</td>
                <td>{item.wardno}</td>
                <td>{item.local}</td>
                <td>{item.lsr}</td>
                <td>{item.lsrr}</td>
                <td>{item.classification}</td>
                <td>{item.from}</td>
                <td>{item.to}</td>
                <td>{item.unit}</td>
                <td>{item.gf}</td>
                <td>{item.ff}</td>
                <td>{item.of}</td>
                <td>{item.remarks}</td>
              </tr>
            );
          })}

        </tbody>
      </table>
    </div>
  );
}
function Table5({ columns, data }) {
  const { getTableProps, headerGroups } = useTable({
    columns,
    data,
    initialState: { pageIndex: 0, pageSize: 7 },
  });
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr key={i}{...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th className="text-center">
              <Form.Check type="checkbox" />
            </th>
            <th className="text-center p-3">Village Name</th>
            <th className="text-center p-3">Habitation Name</th>
            <th className="text-center p-3">Grade of Local Body</th>
            <th className="text-center p-3">Local Body Name</th>
            <th className="text-center p-3">Classification</th>
            <th className="text-center p-3">Value of Acre</th>
            <th className="text-center p-3">Units </th>
            <th className="text-center p-5">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index: number) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check type="checkbox" />
                </td>
                <td>{item.villagename}</td>
                <td>{item.habitationname}</td>
                <td>{item.gradeoflocalbody}</td>
                <td>{item.localbodyname}</td>
                <td>{item.classification}</td>
                <td>{item.valueofacre}</td>
                <td>{item.units}</td>
                <td>{item.remarks}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
function Table7({ columns, data }) {
  const { getTableProps, headerGroups } = useTable({
    columns,
    data,
    initialState: { pageIndex: 0, pageSize: 7 },
  });
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr key={i} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th  key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th className="text-center">
              <Form.Check type="checkbox" />
            </th>
            <th className="text-center p-3">Village Name</th>
            <th className="text-center p-3">Habitation Name</th>
            <th className="text-center p-3">Grade of Local Body</th>
            <th className="text-center p-3">Local Body Name</th>
            <th className="text-center p-3">Classification</th>
            <th className="text-center p-3">Value of Acre</th>
            <th className="text-center p-3">Units </th>
            <th className="text-center p-5">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index: number) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check type="checkbox" />
                </td>
                <td>{item.villagename}</td>
                <td>{item.habitationname}</td>
                <td>{item.gradeoflocalbody}</td>
                <td>{item.localbodyname}</td>
                <td>{item.classification}</td>
                <td>{item.valueofacre}</td>
                <td>{item.units}</td>
                <td>{item.remarks}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
function Table6({ columns, data }) {
  const { getTableProps, headerGroups } = useTable({
    columns,
    data,
    initialState: { pageIndex: 0, pageSize: 7 },
  });
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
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
            <th rowSpan={2} className="text-center p-3">
              <Form.Check type="checkbox" />
            </th>
            <th rowSpan={2} className="text-center p-3">
              Survey/LPM No.
            </th>
            <th rowSpan={2} className="text-center p-3">
              Sub Survey No.
            </th>

            <th rowSpan={2} className="text-center p-3">
              Classification
            </th>
            <th rowSpan={2} className="text-center p-3">
              Value/Acre
            </th>
            <th rowSpan={2} className="text-center p-1">
              Units
            </th>
            <th rowSpan={2} className="text-center p-4">
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check type="checkbox" />
                </td>
                <td>{item.surveyLPM}</td>
                <td>{item.subsurveyno}</td>
                <td>{item.classification1}</td>
                <td>{item.valueacre}</td>
                <td>{item.units}</td>
                <td>{item.remarks1}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
function Table8({ columns, data }) {
  const { getTableProps, headerGroups } = useTable({
    columns,
    data,
    initialState: { pageIndex: 0, pageSize: 7 },
  });
  return (
    <div className="tableWithPagination table-responsive-xl table-responsive-lg">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup, i) => (
            <tr  key={i} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, i) => (
                <th key={i} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th rowSpan={2} className="text-center p-3">
              <Form.Check type="checkbox" />
            </th>
            <th rowSpan={2} className="text-center p-3">
              Survey/LPM No.
            </th>
            <th rowSpan={2} className="text-center p-3">
              Sub Survey No.
            </th>

            <th rowSpan={2} className="text-center p-3">
              Classification
            </th>
            <th rowSpan={2} className="text-center p-3">
              Value/Acre
            </th>
            <th rowSpan={2} className="text-center p-1">
              Units
            </th>
            <th rowSpan={2} className="text-center p-4">
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={index} className="text-center">
                <td>
                  <Form.Check type="checkbox" />
                </td>
                <td>{item.surveyLPM}</td>
                <td>{item.subsurveyno}</td>
                <td>{item.classification1}</td>
                <td>{item.valueacre}</td>
                <td>{item.units}</td>
                <td>{item.remarks1}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
const MarketValueUrban = () => {

  const [mandal, setMandal] = useState('123');
  const [habitation, setHabitation] = useState('1');
  const [unit, setUnit] = useState('Acres');
  const [activeTab, setActiveTab] = useState('first');
  const handleNextClick = () => {
    if (activeTab === 'first') {
      setActiveTab('second');
    } else if (activeTab === 'second') {
      setActiveTab('third');
    }
  };
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [tabs2, settabs2] = useState("new")
  const [tabs4, settabs4] = useState("new")
  const [tabs, settabs] = useState("new")
  const [tabs1, settabs1] = useState("urban")
  const columns6 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "VillageName",
            accessor: "villagename",
          },
          {
            Header: " HabitationName",
            accessor: "habitationname",
          },
          {
            Header: "GradeofLocalBody",
            accessor: "gradeoflocalbody",
          },
          {
            Header: "LocalBodyName",
            accessor: "localbodyname",
          },
          {
            Header: "Classification",
            accessor: "classification",
          },

          {
            Header: "Valueofacre",
            accessor: "valueofacre",
          },

          {
            Header: " Units",
            accessor: "units",
          },
          {
            Header: " Remarks",
            accessor: "remarks",
          },
        ],
      },
    ],
    []
  );
  const columns8 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "VillageName",
            accessor: "villagename",
          },
          {
            Header: " HabitationName",
            accessor: "habitationname",
          },
          {
            Header: "GradeofLocalBody",
            accessor: "gradeoflocalbody",
          },
          {
            Header: "LocalBodyName",
            accessor: "localbodyname",
          },
          {
            Header: "Classification",
            accessor: "classification",
          },

          {
            Header: "Valueofacre",
            accessor: "valueofacre",
          },

          {
            Header: " Units",
            accessor: "units",
          },
          {
            Header: " Remarks",
            accessor: "remarks",
          },
        ],
      },
    ],
    []
  );
  const columns7 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "  Survey/LPM No.",
            accessor: "surveyLPM",
          },
          {
            Header: " Sub Survey No.",
            accessor: "subsurveyno",
          },
          {
            Header: " Classification",
            accessor: "classification1",
          },
          {
            Header: " Value/Acre",
            accessor: "valueacre",
          },
          {
            Header: "Units",
            accessor: "units",
          },
          {
            Header: " Remarks",
            accessor: "remarks1",
          },
        ],
      },
    ],
    []
  );
  const columns9 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "  Survey/LPM No.",
            accessor: "surveyLPM",
          },
          {
            Header: " Sub Survey No.",
            accessor: "subsurveyno",
          },
          {
            Header: " Classification",
            accessor: "classification1",
          },
          {
            Header: " Value/Acre",
            accessor: "valueacre",
          },
          {
            Header: "Units",
            accessor: "units",
          },
          {
            Header: " Remarks",
            accessor: "remarks1",
          },
        ],
      },
    ],
    []
  );
  const columns1 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "  Code",
            accessor: "wardno1",
          },
          {
            Header: " Description",
            accessor: "blockno1",
          },
          {
            Header: " Amount to pay by Challan",
            accessor: "doorno1",
          },
          {
            Header: " By CFMS",
            accessor: "bino1",
          },
          {
            Header: "Bifurcation/ Allocation",
            accessor: "hno1",
          },
          {
            Header: " By DD",
            accessor: "unit2",
          },
          {
            Header: " By DD",
            accessor: "gf2",
          },
          {
            Header: " By DD",
            accessor: "ff2",
          },
          {
            Header: " By DD",
            accessor: "of2",
          },
          {
            Header: " By DD",
            accessor: "remarks2",
          },
        ],
      },
    ],
    []
  );
  const columns2 = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "  Code",
            accessor: "wardno2",
          },
          {
            Header: " Description",
            accessor: "blockno2",
          },
          {
            Header: " Amount to pay by Challan",
            accessor: "doorno2",
          },
          {
            Header: " By CFMS",
            accessor: "bino2",
          },
          {
            Header: "Bifurcation/ Allocation",
            accessor: "hno2",
          },
          {
            Header: " By DD",
            accessor: "unit2",
          },
          {
            Header: " By DD",
            accessor: "gf2",
          },
          {
            Header: " By DD",
            accessor: "ff2",
          },
          {
            Header: " By DD",
            accessor: "of2",
          },
          {
            Header: " By DD",
            accessor: "remarks2",
          },
        ],
      },
    ],
    []
  );
  let data2 = [
    {
      wardno1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      blockno1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      doorno1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      bino1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      hno1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      unit1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      gf1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      ff1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      of1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks1: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image"  width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>

      ),
    },


  ];
  let data4 = [
    {
      wardno2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      blockno2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      doorno2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      bino2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      hno2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      unit2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      gf2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      ff2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      of2: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks2: (
        <Row className="justify-content-center mx-1">
        <Col lg={3}>
          <div className="d-flex flex-column align-items-center">
            <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
            <span className='icontext'>
              <small className="text-sm icontext">Notify</small>
            </span>
          </div>
        </Col>
        <Col lg={3}>
          <div className="d-flex flex-column align-items-center">
            <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
            <span className='icontext'>
              <small className="text-sm icontext">Edit</small>
            </span>
          </div>
        </Col>
        <Col lg={3}>
          <div className="d-flex flex-column align-items-center">
            <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
            <span className='icontext'>
              <small className="text-sm icontext">Delete</small>
            </span>
          </div>
        </Col>
        <Col lg={3}>
          <div className="d-flex flex-column align-items-center">
            <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
            <span className='icontext'>
              <small className="text-sm icontext ">Duplicate</small>
            </span>
          </div>
        </Col>
      </Row>

        




      ),
    },


  ];
 
  const addedRow1 = {
    wardno1: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    blockno1: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    doorno1: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    bino1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    hno1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    unit1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    gf1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    ff1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    of1:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    remarks1:
    <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ,
  }
  const addedRow2 = {
    wardno2: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    blockno2: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    doorno2: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    bino2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    hno2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    unit2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    gf2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    ff2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    of2:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    remarks2:
    <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ,
  }
  const [data3, setTableData1] = useState(data2);
  const handleAddRow1 = () => {
    const lastIndex1 = data3.length;
    setTableData1([
      ...data3.slice(0, lastIndex1),
      addedRow1
      ,
    ]);
  };
  const [data5, setTableData2] = useState(data4);
  const handleAddRow2 = () => {
    const lastIndex2 = data5.length;
    setTableData2([
      ...data5.slice(0, lastIndex2),
      addedRow2
      ,
    ]);
  };
  const columns = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          {
            Header: "  Code",
            accessor: "wardno",
          },
          {
            Header: " Description",
            accessor: "blockno",
          },
          {
            Header: " Amount to pay by Challan",
            accessor: "local",
          },
          {
            Header: " By CFMS",
            accessor: "lsr",
          },
          {
            Header: "Bifurcation/ Allocation",
            accessor: "lsrr",
          },
          {
            Header: " By Stock",
            accessor: "classification",
          },
          {
            Header: "By CFMS + Stock Holding",
            accessor: "from",
          },
          {
            Header: " By Cash",
            accessor: "to",
          },
          {
            Header: " By DD",
            accessor: "unit",
          },
          {
            Header: " By DD",
            accessor: "gf",
          },
          {
            Header: " By DD",
            accessor: "ff",
          },
          {
            Header: " By DD",
            accessor: "of",
          },
          {
            Header: " By DD",
            accessor: "remarks",
          },
        ],
      },
    ],
    []
  );
  let data1 = [
    {
      wardno: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      blockno: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      local: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <Form.Check

              type="checkbox"

            />
          </Col>
        </Row>
      ),
      lsr: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      lsrr: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      classification: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      from: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      to: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      unit: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      gf: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      ff: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      of: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>


      ),
    },


  ];
  const addedRow = {
    wardno: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    blockno: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <form className="md-form">
          <div className={`input-group md-form form-sm form-1 pl-0`}>
            <input
              className={`form-control form-control-sm ml-3 w-50`}
              type="text"
              placeholder=""
              aria-label=""
            />
          </div>
        </form>
      </Col>
    </Row>,
    local: <Row className="justify-content-md-center">
      <Col lg={12} md={12} xs={12} className="pageTableSearch">
        <Form.Check

          type="checkbox"

        />
      </Col>
    </Row>,
    lsr:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    lsrr:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    classification:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    from:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    to:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    unit:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    gf:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ,
    ff:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    of:
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>,
    remarks:
    <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ,
  }
  const [data, setTableData] = useState(data1);
  const handleAddRow = () => {
    const lastIndex = data.length;
    setTableData([
      ...data.slice(0, lastIndex),
      addedRow
      ,
    ]);
  };

  let data13 = [
    {
      surveyLPM: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      subsurveyno: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),

      classification1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      valueacre: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      units: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks1: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
      ),
    },
  ];
  let data14 = [
    {
      surveyLPM: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      subsurveyno: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),

      classification1: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      valueacre: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      units: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks1: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
      ),
    },
  ];
  let data11 = [
    {
      villagename: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      habitationname: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      gradeoflocalbody: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      localbodyname: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      classification: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      valueofacre: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      units: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
      ),
    },
  ];
  let data15 = [
    {
      villagename: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      habitationname: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      gradeoflocalbody: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      localbodyname: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      classification: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      valueofacre: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      units: (
        <Row className="justify-content-md-center">
          <Col lg={12} md={12} xs={12} className="pageTableSearch">
            <form className="md-form">
              <div className={`input-group md-form form-sm form-1 pl-0`}>
                <input
                  className={`form-control form-control-sm ml-3 w-50`}
                  type="text"
                  placeholder=""
                  aria-label=""
                />
              </div>
            </form>
          </Col>
        </Row>
      ),
      remarks: (
        <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
      ),
    },
  ];
  const addedRow10 = {
    villagename: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    habitationname: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    gradeoflocalbody: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    localbodyname: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    classification: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    valueofacre: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    units: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    remarks: (
      <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ),
  };
  const addedRow17 = {
    villagename: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    habitationname: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    gradeoflocalbody: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    localbodyname: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    classification: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    valueofacre: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    units: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    remarks: (
      <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ),
  };
  const addedRow12 = {
    surveyLPM: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    subsurveyno: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    classification1: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    valueacre: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    units: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    remarks1: (
      <Row className="justify-content-center mx-1">
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image  alt="Image"width={13} height={13} src="/card/images/checkcircle.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Notify</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={3}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
    ),
  };
  const addedRow16 = {
    surveyLPM: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    subsurveyno: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    classification1: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    valueacre: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),

    units: (
      <Row className="justify-content-md-center">
        <Col lg={12} md={12} xs={12} className="pageTableSearch">
          <form className="md-form">
            <div className={`input-group md-form form-sm form-1 pl-0`}>
              <input
                className={`form-control form-control-sm ml-3 w-50`}
                type="text"
                placeholder=""
                aria-label=""
              />
            </div>
          </form>
        </Col>
      </Row>
    ),
    remarks1: (
      <Row className="justify-content-center mx-1">
  
  <Col lg={4}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/edit1.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Edit</small>
      </span>
    </div>
  </Col>
  <Col lg={4}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Delete.svg" />
      <span className='icontext'>
        <small className="text-sm icontext">Delete</small>
      </span>
    </div>
  </Col>
  <Col lg={4}>
    <div className="d-flex flex-column align-items-center">
      <Image alt="Image" width={13} height={13} src="/card/images/Duplicate.svg" />
      <span className='icontext'>
        <small className="text-sm icontext ">Duplicate</small>
      </span>
    </div>
  </Col>
</Row>
      
    ),
  };
  const [data10, setTableData10] = useState(data11);
  const handleAddRow10 = () => {
    const lastIndex = data10.length;
    setTableData10([...data10.slice(0, lastIndex), addedRow10]);
  };

  const [data12, setTableData12] = useState(data13);
  const handleAddRow12 = () => {
    const lastIndex = data12.length;
    setTableData12([...data12.slice(0, lastIndex), addedRow12]);
  };

  const [data16, setTableData16] = useState(data14);
  const handleAddRow16 = () => {
    const lastIndex = data16.length;
    setTableData16([...data16.slice(0, lastIndex), addedRow16]);
  };


  const [data17, setTableData17] = useState(data15);
  const handleAddRow17 = () => {
    const lastIndex = data17.length;
    setTableData17([...data17.slice(0, lastIndex), addedRow17]);
  };
  return (
    <>
      <div className="pageMainWrap innerpage">
        <div>
          <div className="mainWrapper">
            <div className="wrapperInner">
              <div className="pageTableContainer">
                <div className="acknowledgement">
                  <button onClick={() => { settabs1("urban") }} className={`${tabs1 === "urban" ? "active imaging px-2" : "imaging"
                    }`}>Urban</button>
                  <button onClick={() => { settabs1("rural") }} className={`${tabs1 !== "urban" ? "active imaging px-2" : "imaging"
                    }`}>Rural</button>
                </div>

                <div className="pageTableContainer pageTableMain">
                  <div className=" justify-content-center">

                    {tabs1 == "urban" ?
                      <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                        <Row >
                          <Col >
                            <Nav variant="pills" className="d-flex ">
                              <Nav.Item >
                                <Nav.Link eventKey="first" className={`small text-xs ant-picker-suffix  ${activeTab === "first" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                  Form 1
                                </Nav.Link>
                              </Nav.Item>
                              <Nav.Item >
                                <Nav.Link eventKey="second" className={`small text-xs ant-picker-suffix ${activeTab === "second" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix" : "text-decoration-none"}`}>
                                  Form 2
                                </Nav.Link>
                              </Nav.Item>
                            </Nav></Col>


                          <Col className="text-end" eventKey="first">
                            <Tab.Content>
                              <Tab.Pane eventKey="first" className="text-end">
                                <div className="mb-2">
                                  <h6 className="notetext">SRO Name: 617-KANKIPADU</h6>
                                </div>
                                <div className="mb-2">
                                  <h6 className="notetext">Dist Name: Krishna</h6>
                                </div>
                              </Tab.Pane></Tab.Content>

                            <Tab.Content>
                              <Tab.Pane eventKey="second" className="text-end">
                                <div className=" text-end">
                                  <h6 className="notetext mt-2">Dist Name: Krishna</h6>
                                </div>
                              </Tab.Pane></Tab.Content></Col>
                        </Row>

                        &ensp;
                        <Tab.Content>
                          <Tab.Pane eventKey="first">
                            <Row >
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <TableInputText type="number" name="mandal" value={mandal} label={"Mandal Name"} errorMessage={"Mandal Name is Required"} required={true} disabled={false} maxLength={1} onChange={undefined} dot={false} />

                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3 ">
                                <TableInputText type="number" name="habitation" value={habitation} label={"Habitation"} errorMessage={"Habitation is Required"} required={true} disabled={false} maxLength={1} onChange={undefined} dot={false} />

                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3 ">
                                <TableDropDown required={true} onChange={undefined}
                                options={[
                                  { value: 0, label: "Please Select" },
                                  { value: 10, label: "Structure/Buildings" },
                                  { value: 20, label: "Guntur" },
                                  { value: 30, label: "Ongole" },
                                ]}
                                name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Minor Panchayat"} errorMessage={"Registration Type is Required"} disabled={false} value={""} />

                              </Col>
                              <Col lg={2} md={6} xs={12} className="mb-3">
                                <TableInputText type="number" name="habitation" value={habitation} errorMessage={"Habitation is Required"} required={true} disabled={false} maxLength={1} onChange={undefined} dot={false} label={""} />
                              </Col>
                              <Col lg={4} md={12} xs={12} className=" mb-5 text-end">
                                <div className="tabsList-pd mb-5">
                                  <Nav variant="pills" className="d-flex ">
                                    <Nav.Item className="mr-0 d-flex text-right ms-auto text-inline ">
                                      <Nav.Link className="small  text-xs d-flex  justify-content-between">
                                        <Image alt="Image"
                                          width={16}
                                          height={16}
                                          src="/card/images/upload.svg"
                                        />
                                        Upload
                                      </Nav.Link>
                                      <Nav.Link className="small  text-xs text-center  ">
                                        User Notes
                                      </Nav.Link>
                                      <Nav.Link className="small  text-xs text-center ">
                                        Class Record
                                      </Nav.Link>
                                    </Nav.Item></Nav></div>
                              </Col>
                            </Row>
                            <Row className="mb-4">
                              <Col lg={9} md={12} xs={12}>
                                <Row>
                                 <Col lg={3} md={3} xs={12} >
                                    <Form.Check
                                      inline
                                      name="group1"
                                      type="radio"
                                      id="inline-radio-1"
                                      className="text-dutyfee" /><Form.Label>
                                      <span className="text-dutyfee">Ward Only Applicable</span>
                                    </Form.Label></Col>
                                  <Col lg={3} md={3} xs={12} >
                                    <Form.Check
                                      inline
                                      name="group1"
                                      type="radio"
                                      id="inline-radio-2" /><Form.Label>
                                      <span className="text-dutyfee ">Block Only Applicable</span>
                                    </Form.Label></Col>
                                  <Col lg={3} md={3} xs={12} >
                                    <Form.Check
                                      inline
                                      name="group1"
                                      type="radio"
                                      id="inline-radio-2" /><Form.Label>
                                      <span className="text-dutyfee">Both Applicable</span>
                                    </Form.Label></Col>
                                  <Col lg={3} md={3} xs={12} >
                                    <Form.Check
                                      inline
                                      name="group1"
                                      type="radio"
                                      id="inline-radio-2" /><Form.Label>
                                      <span className="text-dutyfee ">No Block No Block</span>
                                    </Form.Label></Col>
                                  </Row></Col>
                            </Row>
                                  <div>

                            <div className=" ">
                              <Table columns={columns} data={data} />
                            </div></div>
                            <div className="pageNextBtn mb-4">
                              <Button onClick={handleAddRow} className="next ">
                                ADD
                              </Button>
                              <Button className="next ms-1">Save</Button>
                            </div>


                            <hr className="mt-4 mb-2" />
                          </Tab.Pane>
                        </Tab.Content>
                        <Tab.Content>
                          <Tab.Pane eventKey="second">
                            <Row className="mb-5">

                              <Col lg={3} md={12} xs={12} className="mt-3"> <TableInputText type="text" name="Habitation" label={"Habitation"} errorMessage={" "} required={true} disabled={false} onChange={() => { }} value={""} /></Col>
                              <Col lg={1} md={0} xs={12} ></Col>
                              <Col lg={8} md={12} xs={12} >
                                <div className="pageNextBtn ">
                                  <Button className="clear  " >{" "} <Image alt="Image"
                                    width={16}
                                    height={16}
                                    src="/card/images/upload.svg"
                                  />{" "}Upload
                                  </Button>
                                  <Button className="next ms-4" >
                                    Notify
                                  </Button>
                                  <Button className="next ms-4" disabled={tabs !== "new"} onClick={handleShow}>
                                    Update Value
                                  </Button>
                                </div></Col>
                            </Row>
                            <Modal show={show} onHide={handleClose} >
                              <Modal.Header closeButton>
                                <Modal.Title>Upload Values</Modal.Title>
                              </Modal.Header>
                              <Modal.Body>


                                <Row className="mb-4 ">
                                  <Col lg={2} md={2} xs={12} className="mb-3"></Col>
                                  <Col lg={4} md={4} xs={12} className="mt-3">
                                    <h6>Unit Rate</h6>
                                  </Col>
                                  <Col lg={5} md={5} xs={12} className="mb-3">
                                    <form className="md-form">
                                      <div className={`input-group md-form form-sm form-1 pl-0`}>
                                        <input
                                          className={`form-control form-control-sm ml-3 w-50`}
                                          type="text"
                                          placeholder=""
                                          aria-label=""
                                        />

                                      </div>
                                    </form>
                                  </Col>
                                </Row>
                                <Row className="mb-4 ">
                                  <Col lg={2} md={2} xs={12} className="mb-3"></Col>
                                  <Col lg={4} md={4} xs={12} className="mt-3">
                                    <h6>Ground Floor</h6>
                                  </Col>
                                  <Col lg={5} md={5} xs={12} className="mb-3">
                                    <form className="md-form">
                                      <div className={`input-group md-form form-sm form-1 pl-0`}>
                                        <input
                                          className={`form-control form-control-sm ml-3 w-50`}
                                          type="text"
                                          placeholder=""
                                          aria-label=""
                                        />

                                      </div>
                                    </form>
                                  </Col>
                                </Row>
                                <Row className="mb-4 ">
                                  <Col lg={2} md={2} xs={12} className="mb-3"></Col>
                                  <Col lg={4} md={4} xs={12} className="mt-3">
                                    <h6>First Floor</h6>
                                  </Col>
                                  <Col lg={5} md={5} xs={12} className="mb-3">
                                    <form className="md-form">
                                      <div className={`input-group md-form form-sm form-1 pl-0`}>
                                        <input
                                          className={`form-control form-control-sm ml-3 w-50`}
                                          type="text"
                                          placeholder=""
                                          aria-label=""
                                        />

                                      </div>
                                    </form>
                                  </Col>
                                </Row>
                                <Row className="mb-4 ">
                                  <Col lg={2} md={2} xs={12} className="mb-3"></Col>
                                  <Col lg={4} md={4} xs={12} className="mt-3">
                                    <h6>Other Floor</h6>
                                  </Col>
                                  <Col lg={5} md={5} xs={12} className="mb-3">
                                    <form className="md-form">
                                      <div className={`input-group md-form form-sm form-1 pl-0`}>
                                        <input
                                          className={`form-control form-control-sm ml-3 w-50`}
                                          type="text"
                                          placeholder=""
                                          aria-label=""
                                        />

                                      </div>
                                    </form>
                                  </Col>
                                </Row>
                              </Modal.Body>
                              <Modal.Footer >
                                <Button className="submit px-5 mb-4" onClick={handleClose}>
                                  Update
                                </Button>
                              </Modal.Footer>
                            </Modal>


                            <div className="otherMenuwrapperInner1">
                              <div className="acknowledgement">


                                <button onClick={() => { settabs("new") }} className={`${tabs === "new" ? "active imaging px-2" : "imaging"
                                  }`}>New</button>
                                <button onClick={() => { settabs("revised") }} className={`${tabs !== "new" ? "active imaging px-2" : "imaging"
                                  }`}>Revised</button>
                              </div>
                              {tabs == "new" ?
                                <div>
                                  <div className=" mx-3">
                                    <Table1 columns={columns1} data={data3} />
                                  </div>
                                  <div className="pageNextBtn mb-4 me-3">
                                    <Button onClick={handleAddRow1} className="next">
                                      ADD
                                    </Button>
                                    <Button className="next ms-1">Save</Button>
                                  </div>
                                </div>
                                : <div><div className=" mx-3">
                                  <Table2 columns={columns2} data={data5} />
                                </div>
                                  <div className="pageNextBtn mb-4 me-3">
                                    <Button onClick={handleAddRow2} className="next">
                                      ADD
                                    </Button>
                                    <Button className="next ms-1">Save</Button>
                                  </div>
                                </div>
                              }
                            </div>
                          </Tab.Pane>
                        </Tab.Content></Tab.Container> :
                      <div>
                        <div className="pageTableContainer pageTableMain ">
                          <div className=" justify-content-center">
                            <Tab.Container
                              activeKey={activeTab}
                              onSelect={(key) => setActiveTab(key)}
                            >

                              <Row >
                                <Col >
                                  <Nav variant="pills" className="d-flex ">
                                    <Nav.Item >
                                      <Nav.Link eventKey="first" className={`small text-xs ant-picker-suffix  ${activeTab === "first" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix " : "text-decoration-none"}`} >
                                        Form 3
                                      </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item >
                                      <Nav.Link eventKey="second" className={`small text-xs ant-picker-suffix ${activeTab === "second" ? "text-decoration-underline active bg-transparent text-dark fw-bold ant-picker-suffix" : "text-decoration-none"}`}>
                                        Form 4
                                      </Nav.Link>
                                    </Nav.Item>
                                  </Nav></Col>


                                <Col className="text-end" eventKey="first">
                                  <Tab.Content>
                                    <Tab.Pane eventKey="first" className="text-end">
                                      <div>
                                        <h6 className="notetext mt-2">SRO Name:617-KANKIPADU</h6>
                                      </div>
                                    </Tab.Pane></Tab.Content>

                                  <Tab.Content>
                                    <Tab.Pane eventKey="second" className="text-end">
                                      <div className=" text-end">
                                        <h6 className="notetext mt-2">SRO Name:617-KANKIPADU</h6>
                                      </div>
                                    </Tab.Pane></Tab.Content></Col>
                              </Row>
                              &ensp;
                              <Tab.Content>
                                <Tab.Pane eventKey="first">
                                  <Row className="mb-3">
                                    <Col lg={3} md={3} xs={12} className="mb-1" >
                                      <TableInputText
                                        type="text"
                                        name="mandal"
                                        label={"Mandal Name"}
                                        errorMessage={""}
                                        required={true}
                                        disabled={false}
                                        maxLength={10}
                                        dot={false} value={""} onChange={undefined}                                      />
                                    </Col>
                                    <Col lg={6} md={6} xs={12}></Col>
                                    <Col lg={3} md={3} xs={12} className="mb-1">
                                      <TableInputText
                                        type="text"
                                        name="Dist"
                                        label={"Dist Name"}
                                        errorMessage={""}
                                        required={true}
                                        disabled={false}
                                        maxLength={10}
                                        dot={false} value={""} onChange={undefined}                                      />{" "}
                                    </Col>
                                  </Row>
                                  <div className="pageNextBtn mb-5 ">
                                    <Button className="clear">
                                      {" "}
                                      <Image alt="Image"
                                        width={18}
                                        height={18}
                                        src="/card/images/upload.svg"
                                      />{" "}
                                      Upload
                                    </Button>
                                    <Button className="next ms-1">Save</Button>
                                  </div>

                                  <div className="otherMenuwrapperInner1 px-2">
                                    <div className="acknowledgement">
                                      <button onClick={() => { settabs2("new") }} className={`${tabs2 === "new" ? "active imaging px-2" : "imaging"
                                        }`}>New</button>
                                      <button onClick={() => { settabs2("revised") }} className={`${tabs2 !== "new" ? "active imaging px-2" : "imaging"
                                        }`}>Revised</button>
                                    </div>
                                    {tabs2 == "new" ?
                                      <div>
                                        <div className=" mx-3">
                                          <Table5 columns={columns6} data={data10} />
                                        </div>
                                        <div className="pageNextBtn mb-4 me-3">
                                          <Button onClick={handleAddRow10} className="next">
                                            ADD
                                          </Button>
                                        </div>
                                        <div className="pageNextBtn mb-4">
                                                        <Button className="clear  me-3">
                                                        Cancel
                                                        </Button>
                                                        <Button className="next ms-1  me-3">Save</Button>
                                                    </div>
                                        </div> :
                                      <div>
                                        <div>
                                          <div className=" mx-3">
                                            <Table6 columns={columns7} data={data12} />
                                          </div>
                                          <div className="pageNextBtn mb-4 me-3">
                                            <Button onClick={handleAddRow12} className="next">
                                              ADD
                                            </Button>
                                          </div>

                                          <div className="pageNextBtn mb-4">
                                                        <Button className="clear  me-3">
                                                        Cancel
                                                        </Button>
                                                        <Button className="next ms-1  me-3">Save</Button>
                                                    </div>
                                        </div>
                                      </div>
                                    }



                                  </div>
                                </Tab.Pane>
                              </Tab.Content>
                              <Tab.Content>
                                <Tab.Pane eventKey="second">
                                  <Row className=" ">
                                    <Col lg={2} md={1} xs={12} className="my-1">
                                      <TableInputText
                                        type="text"
                                        name="mandalname"
                                        label={"Mandal Name"}
                                        required={true}
                                        disabled={false}
                                        onChange={() => { }}
                                        value={""}
                                        errorMessage={""}
                                      />
                                    </Col>
                                    <Col lg={2} md={1} xs={12} className="my-1">
                                      <TableInputText
                                        type="text"
                                        name="villagename"
                                        label={"village Name"}
                                        required={true}
                                        disabled={false}
                                        onChange={() => { }}
                                        value={""}
                                        errorMessage={""}
                                      />
                                    </Col>

                                    <Col lg={3} md={1} xs={12}></Col>
                                    <Col lg={2} md={1} xs={12}></Col>

                                    <Col lg={3} md={1} xs={12} className="my-1" >
                                      {" "}
                                      <TableInputText
                                        type="text"
                                        name="distname"
                                        label={"Dist Name"}
                                        required={true}
                                        disabled={false}
                                        onChange={() => { }}
                                        value={""}
                                        errorMessage={""}
                                      />
                                    </Col>
                                  </Row>

                                  <div className="pageNextBtn mb-5 ">
                                    <Button className="clear">
                                      {" "}
                                      <Image alt="Image"
                                        width={18}
                                        height={18}
                                        src="/card/images/upload.svg"
                                      />{" "}
                                      Upload
                                    </Button>
                                    <Button className="next ms-1">Save</Button>
                                  </div>



                                  <div className="otherMenuwrapperInner1 px-2">
                                    <div className="acknowledgement">
                                      <button
                                        onClick={() => {
                                          settabs4("new");
                                        }}
                                        className={`${tabs4 === "new"
                                          ? "active imaging px-2"
                                          : "imaging"
                                          }`}
                                      >
                                        New
                                      </button>
                                      <button
                                        onClick={() => {
                                          settabs4("revised");
                                        }}
                                        className={`${tabs4 !== "new"
                                          ? "active imaging px-2"
                                          : "imaging"
                                          }`}
                                      >
                                        Revised
                                      </button>
                                    </div>

                                    {tabs4 == "new" ?
                                      <div>
                                        <div className=" mx-3">
                                          <Table8 columns={columns9} data={data16} />
                                        </div>
                                        <div className="pageNextBtn mb-4 me-3">
                                          <Button onClick={handleAddRow16} className="next">
                                            ADD
                                          </Button>
                                        </div>
                                        <div className="pageNextBtn mb-4">
                                                        <Button className="clear me-3">
                                                        Cancel
                                                        </Button>
                                                        <Button className="next ms-1 me-3">Save</Button>
                                                    </div>
                                        </div> :
                                      <div>
                                        <div>
                                          <div className=" mx-3">
                                            <Table7 columns={columns8} data={data17} />
                                          </div>
                                          <div className="pageNextBtn mb-4 me-3">
                                            <Button onClick={handleAddRow17} className="next">
                                              ADD
                                            </Button>
                                          </div>
                                          <div className="pageNextBtn mb-4">
                                                        <Button className="clear  me-3">
                                                        Cancel
                                                        </Button>
                                                        <Button className="next ms-1  me-3">Save</Button>
                                                    </div>
                                        </div>
                                      </div>
                                    }

                                  </div>
                                </Tab.Pane>
                              </Tab.Content>
                            </Tab.Container>
                          </div>
                        </div>

                      </div>}


                  </div></div><div>







                </div>



              </div>
            </div>
          </div>
        </div>
      </div></>
  );
};
export default MarketValueUrban;
