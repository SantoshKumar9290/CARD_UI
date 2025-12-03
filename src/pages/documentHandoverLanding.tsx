import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from "../components/Stepper";
import Link from "next/link";
import { DatePicker } from 'antd';
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert } from "../GenericFunctions";
import { UseGetPendingAssign } from "../axios";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import router from "next/router";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";

const { RangePicker } = DatePicker;

function TableAmmend({ columns, data }) {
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
    <div className="tableWithPagination">
      <table
        className="tableData listData tableheadBg table"
        {...getTableProps()}
      >
        <thead className="hiddenHead">
          {headerGroups.map((headerGroup,index) => (
            <tr key={index} {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column, index) => (
                <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <thead>
          <tr>
            <th className="text-center">App No.</th>
            <th className="text-center">Ack.No/ Year</th>
            <th className="text-center">CS No.</th>
            <th className="text-center">DOCT.No.</th>
            <th className="text-center">Presenter Name</th>
            <th className="text-center">No. of Schedule</th>
            <th className="text-center">Accepted Date </th>
            <th className="text-center">Book Number</th>
            <th className="extraFont text-center">Nature of Document</th>
            <th className="text-center">Ammend Reason</th>
            <th className="text-center">Ammend Comments</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map((row, i) => {
            prepareRow(row);
            return (
              <tr key={i} {...row.getRowProps()}>
                {row.cells.map((cell, i) => {
                  return (
                    <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  );
                })}
                <td className="text-center d-flex justify-content-around">
                  <Link href={"/partyDetailsScroll"}>
                    <button
                    >
                      {" "}
                      <Image
                      alt="Image"
                        width={20}
                        height={27}
                        src="/images/party-details.svg" />
                      <small>Party Details</small>
                    </button>
                  </Link>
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
          >
            <a className="page-link">
              <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
            </a>
          </li>
          <li
            className="paginationNext pageNav"
            onClick={() => nextPage()}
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
function DocumentHandoverLanding() {
  const [PendingDocumentHandoverList, setPendingDocumentHandoverList] = useState<any>([])
  const [PendingDocumentHandoverForMonth, setPendingDocumentHandoverForMonth] = useState<any>([])
  const [clicked, setclicked] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState(0);
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : "" });
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      YearListCreater();
      CallPendingDochandover(String(new Date().getFullYear()), Memory[0].SR_CODE);
    }
  }, [])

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
              <th className="text-center">Application Id</th>
              {/* <th className="text-center">Ack.No</th> */}
              <th className="text-center"> Year</th>
              <th className="text-center">CS No.</th>
              <th className="text-center">DOCT.No.</th>
              {/* <th className="text-center">Accepted Date </th> */}
              <th className="text-center">Presenter Name</th>
              <th className="text-center">Book Number</th>
              <th className="text-center">Nature of Document</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr key={i} {...row.getRowProps()}>
                  {row.cells.map((cell, i) => {
                    return (
                      <td key={i} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                    );
                  })}
                  <td className={styles.ListviewMain}>
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                    <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))}>
                      <Image alt="Image"  width={60} height={35} src="/card/images/documenthandover.svg" />
                      <span className={styles.tooltiptext} style={{marginLeft:"-65px"}}>Document Handover</span>
                    </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PendingDocumentHandoverList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center"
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
            >
              <a className="page-link">
                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
              </a>
            </li>
            <li
              className="paginationNext pageNav"
              onClick={() => nextPage()}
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
  const YearListCreater = () => {
    let FinalList: any = [];
    let CurrentYear = new Date().getFullYear()
    for (let i = Number(CurrentYear); i >= 2000; i--) {
      FinalList.push({ label: String(i) })
    }
    setYearList(FinalList);
  }

  const OnChange = (e: any) => {
    let addName = e.target.name;
    let addValue = e.target.value;
    let TempDetails: any = { ...PageMemory }
    if (addName == "year") {
      CallPendingDochandover(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }

    }
    else if (addName == "month") {
      if (PendingDocumentHandoverForMonth?.length) {
        if (addValue == 13) {
          setPendingDocumentHandoverList(PendingDocumentHandoverForMonth);
        }
        else {
          let NewList = [];
          PendingDocumentHandoverForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);

            }

          })
          setPendingDocumentHandoverList(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }
  const CallPendingDochandover = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "H"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setPendingDocumentHandoverList(result.data)
      setPendingDocumentHandoverForMonth(result.data);

    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const SelectPendingAssign = (index: number) => {
    const selectedData = filteredData[index];
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((selectedData.TRAN_MAJ_CODE === '01' && selectedData.TRAN_MIN_CODE === '25') || (selectedData.TRAN_MAJ_CODE === '06' && selectedData.TRAN_MIN_CODE === '02') || (selectedData.TRAN_MAJ_CODE === '08' && selectedData.TRAN_MIN_CODE === '05')) ? true : false : true;
    if(checkStatus === true) {
        localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
        router.push("/documentHandover");
    }
    else {
      ShowAlert(false, "Not Authorized to access","");
    }
  }

  const columns = React.useMemo(() => [
      {
        Header: "1",
        columns: [
          { Header: "Application Id", accessor: "APP_ID",},
          // { Header: " Ack.No", accessor: "ACK_NO", },
          { Header: " Ack Year", accessor: "ACK_YEAR", },
          { Header: "CS No.", accessor: "DOCT_NO",},
          { Header: "DOCT.No.", accessor: "RDOCT_NO",},
          // { Header: "Accepted Date ", accessor: "DT_PURCH_STAMP",},
          { Header: "presenter name", accessor: "P_NAME",},
          // { Header: "No of schedule", accessor: "noofSchedule",},
          { Header: "book number", accessor: "BOOK_NO",},
          { Header: "Nature of Document", accessor: "TRANDESC",},
        ],
      },
    ],[]);

  const columnsAmmend = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          { Header: "App No.", accessor: "appNo",},
          { Header: " Ack.No/ Year", accessor: "ackNo",},
          { Header: "CS No.", accessor: "csNo",},
          { Header: "DOCT.No.", accessor: "RDOCT_NO",},
          { Header: "No. of Schedule", accessor: "presenterName",},
          { Header: "Accepted Date ", accessor: "noofSchedule",},
          { Header: "Book Number", accessor: "generateddatetime",},
          { Header: "No.of schedule", accessor: "bookNumber",},
          { Header: "Nature of Document", accessor: "min",},
        ],
      },
      { Header: "Ammend Reason", accessor: "ammendreason",},
      { Header: "Ammend Comments", accessor: "ammendcomments",},
    ],[]);

  const data = [
    // {
    //   appNo: "456787654",
    //   ackNo: "345/2022",
    //   csNo: "212",
    //   presenterName: "swapna hanumanthu",
    //   noofSchedule: "1",
    //   generateddatetime: "22/11/2022 @ 11: 48 AM",
    //   bookNumber: "1",
    //   maj: "Sale",
    //   min: "Sales Deed",
    // },
    // {
    //   appNo: "458888123",
    //   ackNo: "346/2022",
    //   csNo: "213",
    //   presenterName: "sreeja varma",
    //   noofSchedule: "2",
    //   generateddatetime: "22/11/2022 @ 08: 00 AM",
    //   bookNumber: "2",
    //   maj: "Mortgage",
    //   min: "Mortgage without position",
    // },
    // {
    //   appNo: "656787654",
    //   ackNo: "347/2022",
    //   csNo: "213",
    //   presenterName: "rajesh rao",
    //   noofSchedule: "1",
    //   generateddatetime: "22/11/2022 @ 10: 00 AM",
    //   bookNumber: "1",
    //   maj: "Gift",
    //   min: "Gift",
    // },
    // {
    //   appNo: "126787654",
    //   ackNo: "348/2023",
    //   csNo: "214",
    //   presenterName: "ravi teja",
    //   noofSchedule: "2",
    //   generateddatetime: "22/2/2023 @ 09: 09 AM",
    //   bookNumber: "2",
    //   maj: "Gift",
    //   min: "Gift settlement in favour of others",
    // },
    // {
    //   appNo: "346787654",
    //   ackNo: "349/2023",
    //   csNo: "215",
    //   presenterName: "Chandra Sekhar",
    //   noofSchedule: "1",
    //   generateddatetime: "20/1/2023 @ 10: 45 AM",
    //   bookNumber: "1",
    //   maj: "Partitions",
    //   min: "Partition among family members",
    // },
    // {
    //   appNo: "566787654",
    //   ackNo: "350/2022",
    //   csNo: "216",
    //   presenterName: "Sekhar sastry",
    //   noofSchedule: "2",
    //   generateddatetime: "11/10/2022 @ 07: 30 AM",
    //   bookNumber: "2",
    //   maj: "Release",
    //   min: "Release (Co-Parceners)",
    // },
    // {
    //   appNo: "796787654",
    //   ackNo: "351/2022",
    //   csNo: "217",
    //   presenterName: "Chandra Sekhar",
    //   noofSchedule: "1",
    //   generateddatetime: "22/11/2022 @ 10: 41 AM",
    //   bookNumber: "1",
    //   maj: "Release",
    //   min: "Release (Others)",
    // },
    // {
    //   appNo: "916787654",
    //   ackNo: "352/2023",
    //   csNo: "218",
    //   presenterName: "Subbarao mucharla",
    //   noofSchedule: "2",
    //   generateddatetime: "22/11/2022 @ 09: 46 AM",
    //   bookNumber: "2",
    //   maj: "Release",
    //   min: "Release (Others)",
    // },
  ];
  const dataAmmend = [
    {
      appNo: "456787654",
      ackNo: "345/2022",
      csNo: "212",
      presenterName: "swapna hanumanthu",
      noofSchedule: "1",
      generateddatetime: "22/11/2022 @ 11: 48 AM",
      bookNumber: "1",
      maj: "Sale",
      min: "Sales Deed",
      ammendreason: "Insufficient details",
      ammendcomments: "All details are not given",
    },
    {
      appNo: "916787654",
      ackNo: "352/2023",
      csNo: "218",
      presenterName: "Subbarao mucharla",
      noofSchedule: "2",
      generateddatetime: "22/11/2022 @ 09: 46 AM",
      bookNumber: "2",
      maj: "Mortgage",
      min: "Mortgage without position",
      ammendreason: "Wrong Document",
      ammendcomments: "please send correct documents",
    },
    {
      appNo: "796787654",
      ackNo: "351/2022",
      csNo: "217",
      presenterName: "Chandra Sekhar",
      noofSchedule: "1",
      generateddatetime: "22/11/2022 @ 10: 41 AM",
      bookNumber: "1",
      maj: "Gift",
      min: "Gift",
      ammendreason: "documents are not clear",
      ammendcomments: "please send documents clearly ",
    },
    {
      appNo: "456787654",
      ackNo: "345/2022",
      csNo: "212",
      presenterName: "Sekhar Varma",
      noofSchedule: "2",
      generateddatetime: "22/11/2022 @ 10: 45 AM",
      bookNumber: "2",
      maj: "Gift",
      min: "Gift settlement in favour of others",
      ammendreason: "Insufficient details",
      ammendcomments: "All details are not given",
    },
    {
      appNo: "566787654",
      ackNo: "350/2022",
      csNo: "216",
      presenterName: "Sekhar sastry",
      noofSchedule: "2",
      generateddatetime: "11/10/2022 @ 07: 30 AM",
      bookNumber: "1",
      maj: "Partitions",
      min: "Partition among family members",
      ammendreason: "Improper documents",
      ammendcomments: "Correct documents are not given",
    },
    {
      appNo: "458888123",
      ackNo: "346/2022",
      csNo: "213",
      presenterName: "sreeja varma",
      noofSchedule: "2",
      generateddatetime: "22/11/2022 @ 08: 00 AM",
      bookNumber: "2",
      maj: "Release",
      min: "Release (Co-Parceners)",
      ammendreason: "Wrong Document",
      ammendcomments: "Incorrect docs are given",
    },
    {
      appNo: "126787654",
      ackNo: "348/2023",
      csNo: "214",
      presenterName: "ravi teja",
      noofSchedule: "2",
      generateddatetime: "22/2/2023 @ 09: 09 AM",
      bookNumber: "1",
      maj: "Release",
      min: "Release (Others)",
      ammendreason: "Incorrect details",
      ammendcomments: "details are wrong",
    },
    {
      appNo: "456787654",
      ackNo: "345/2022",
      csNo: "212",
      presenterName: "Sekhar Varma",
      noofSchedule: "2",
      generateddatetime: "22/11/2022 @ 10: 45 AM",
      bookNumber: "2",
      maj: "Release",
      min: "Release (Others)",
      ammendreason: "Wrong Document",
      ammendcomments: "wrong documents provided ",
    },
  ];
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [target, setTarget] = useState(null);
  const ref = useRef(null);
  const handleClose = () => setShow1(false);
  const handleClick = (event) => {
    setShow1(!show1);
    setTarget(event.target);
  };
  const onClickHandler = () => {
    setclicked(false);
  };
  const onClickHandlerAmmend = () => {
    setclicked(true);
  };

  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };

  const filterData = () => {
    return PendingDocumentHandoverList.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
      <MyTab/>
      <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
        <Head>
          <title>DocumentHandoverLanding - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper TabWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>Document Handover</h4>
            </div>
            <div className="documentsTable pageTableMain pageTableContainer">
              <Row className="my-1">
                <Col lg={4} md={6} sm={12} className="d-flex">
                  <div className={styles.searchdropdown}>
                    <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true}/>
                  </div>
                  <div className={styles.searchBar}>
                    <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                  </div>
                </Col>
                <Col lg={2} md={12} sm={12}></Col>
                <Col lg={2} md={6} sm={12}>
                  {/* <button className="today float-end" onClick={() => { CallPendingDochandover((new Date().getFullYear()), LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
                </Col>
                <Col lg={2} md={6} sm={12}>
                  <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                </Col>
                <Col xxl={2} xl={2} lg={4} md={6} sm={12}>
                  <div className="searchFiler">
                    <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                  </div>
                </Col>
              </Row>
              <div className="table-responsive">
                {clicked ? (
                  <TableAmmend columns={columnsAmmend} data={dataAmmend} />
                ) : (
                  <Table columns={columns} data={filteredData} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <pre>{JSON.stringify(PendingDocumentHandoverList, null, 2)}</pre> */}
    </div>
    </div>
  );
}
export default DocumentHandoverLanding;