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
import { useRouter } from "next/router";
import { get } from 'lodash';
import { useAppDispatch } from "../redux/hooks";
import { setGetUsersReqParams } from "../redux/docUsersSlice";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import { KYCDetailsAction } from "../redux/KYCSlice";


function RefusalDocumentPage() {
  const [PendingKycList, setPendingKycList] = useState<any>([]);
  const [clicked, setclicked] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" });
  const [YearList, setYearList] = useState([{ label: "", value: "" }]);
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "" });
  const [PendingKycListForMonth, setPendingKycListForMonth] = useState<any>([]);
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");
  const [showExecutant, setShowExecutant] = useState({})


  const dispatch = useAppDispatch();

  const redirectToPage = (location: string) => {
    setTimeout(() => {
      router.push({
        pathname: location,
      })
    }, 0)
  }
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
      CallPendingKyc(String(new Date().getFullYear()), Memory[0].SR_CODE);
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
            {headerGroups.map((headerGroup, index) => (
              <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column, index) => (
                  <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                ))}
              </tr>
            ))}
          </thead>
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              {/* <th className="text-center">Ack.No.</th> */}
              <th className="text-center"> Year</th>
              <th className="text-center">CS No.</th>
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
              console.log(row, i)
              return (
                <tr key={i} {...row.getRowProps()}>
                  {row.cells.map((cell, i) => {
                    return (
                      <td key={i} className="text-center p-3" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                    );
                  })}
                  <td className={styles.ListviewMain} width={90}>
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`} onClick={() => {
                      console.log(row)
                      let docId = get(row, 'original.DOCT_NO', '')
                      if (docId) {
                        let query = {
                          'BOOK_NO': get(row, 'original.BOOK_NO', ''),
                          'DOCT_NO': docId,
                          'REG_YEAR': get(row, 'original.REG_YEAR', ''),
                          'SR_CODE': get(row, 'original.SR_CODE', ''),
                        }
                        localStorage.setItem("SelectedRefuseDoc", JSON.stringify(query))
                        // let query = {
                        //   'BOOK_NO': 1,
                        //   'DOCT_NO': 1368,
                        //   'REG_YEAR': 2022,
                        //   'SR_CODE': 612
                        // }
                        dispatch(setGetUsersReqParams(query));
                        dispatch(KYCDetailsAction(get(row,'original')))
                        redirectToPage(`/refuse/${docId}`)
                      }
                    }}>
                      <Image alt="Image" width={25} height={25} className="refusalImg" src="/card/images/Refusal.svg" />
                      <span className={`${styles.tooltiptext} ${styles.refTooltip}`}>Refusal</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PendingKycList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
          className="TableviewData listData tableheadBg table"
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
              <th className="text-center">Ack.No/ Year</th>
              <th className="text-center">App No.</th>
              <th className="text-center">CS No.</th>
              <th className="text-center">Presenter Name</th>
              <th className="text-center">No. of Schedule</th>
              <th className="text-center">Accepted Date</th>
              <th className="text-center">Book Number</th>
              <th className="text-center">Nature of Document</th>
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
                      <button>
                        {" "}
                        <Image alt="Image" width={20} height={27} src="/card/images/party-details.svg" />
                        <small>Party Details</small>
                      </button>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PendingKycList.length == 0 && Loading.enable == false) ? <><p className="text-center">No Data Available</p></> : null}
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
      CallPendingKyc(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }

    }
    else if (addName == "month") {
      if (PendingKycListForMonth?.length) {
        if (addValue == 13) {
          setPendingKycList(PendingKycListForMonth);
        }
        else {
          let NewList = [];
          PendingKycListForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setPendingKycList(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }
  const CallPendingKyc = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "P"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    // console.log(result);
    if (result.status) {
      setPendingKycList(result.data)
      setPendingKycListForMonth(result.data);

    }
    else {
      ShowAlert(false, result.message, "");

    }
  }

  const columns = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        { Header: "Application Id", accessor: "APP_ID", },
        // { Header: " Ack.No", accessor: "ACK_NO", },
        { Header: " Ack Year", accessor: "ACK_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        // { Header: "Accepted Date", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        // { Header: "No of schedule", accessor: "noofSchedule",},
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },
      ],
    },
  ],
    []
  );
  const columnsAmmend = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        { Header: "App No.", accessor: "appNo", },
        { Header: " Ack.No/ Year", accessor: "ackNo", },
        { Header: "CS No.", accessor: "csNo", },
        { Header: "No. of Schedule", accessor: "presenterName", },
        { Header: "CS No. & Ack No. Generated Date & Time", accessor: "noofSchedule", },
        { Header: "Book Number", accessor: "generateddatetime", },
        { Header: "No.of schedule", accessor: "bookNumber", },
        { Header: "Nature of Document", accessor: "min", },
      ],
    },
    { Header: "Ammend Reason", accessor: "ammendreason", },
    { Header: "Ammend Comments", accessor: "ammendcomments", },
  ], []);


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
    return PendingKycList.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      {/* <MyVTab /> */}
      <div style={{ width: '100%' }}>
        {/* <MyTab /> */}
        <div className="pageMainWrap innerpage p-2">
          <Head>
            <title>Refusal Re-Presenttion - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Refusal Re - Presentation</h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Row className="my-1">
                  <Col lg={4} md={6} sm={12} className="d-flex">
                    <div className={styles.searchdropdown}>
                      <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                    </div>
                    <div className={styles.searchBar}>
                      <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                    </div>
                  </Col>
                  <Col lg={2} md={12} sm={12}></Col>
                  <Col lg={2} md={3} sm={12}>
                    {/* <button className="today float-end" onClick={() => { CallPendingKyc((new Date().getFullYear()),LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
                  </Col>

                  <Col lg={2} md={6} sm={12}>
                    {/* <TableDropDown required={false} onChange={ } options={undefined} name={"dropdownValue"} keyName={"label"} label={"Month"} errorMessage={""} keyValue={"value"} /> */}
                    <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                  </Col>
                  <Col xxl={2} xl={2} lg={4} md={6} sm={12}>
                    <div className="searchFiler">
                      {/* <RangePicker /> */}
                      <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                    </div>
                  </Col>
                </Row>
                <div className="table-responsive">
                  {/* {clicked ? (
                  <TableAmmend columns={columnsAmmend} data={dataAmmend} />
                ) : (
                  <Table columns={columns} data={PendingKycList} />
                )} */}
                  <Table columns={columns} data={filteredData} />
                  {/* {PendingKycList.length == 0 ? (
                  <>No data</>
                ) :null} */}
                </div>
              </div>
            </div>
          </div>
          {/* <pre>{JSON.stringify(PendingKycList, null, 2)}</pre> */}
        </div>
      </div>
    </div>

  );
}
export default RefusalDocumentPage;


