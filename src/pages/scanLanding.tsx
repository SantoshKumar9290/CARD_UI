import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/Mixins.module.scss"
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Table, Modal } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { useRouter } from "next/router";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert, isMutationNeeded } from "../GenericFunctions";
import { UseGetPendingAssign, getRuralDocument } from "../axios";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import styles3 from "../styles/pages/GetPahaniDetails.module.scss";

const ScanLanding = () => {
  let router = useRouter();
  const [EndorsementLandingData, setEndorsementLandingData] = useState<any>([])
  const [EndorsementLandingDataForMonth, setEndorsementLandingDataForMonth] = useState<any>([])
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const Loading = useAppSelector((state) => state.common.Loading);
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : "" })

  const [filteroption, setFilteroption] = useState("DOCT_NO");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Function to handle filter change
  const handleFilterChange = (event) => {
    setFilteroption(event.target.value);
  };

  // Function to handle search change
  const handleSearchChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearch(inputValue);
    } else {
      setSearch(inputValue.slice(0, 20));
    }
  };

  const columns = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        // { Header: "App No.", accessor: "appNo", },
        { Header: "Application Id", accessor: "APP_ID", },
        // { Header: " Ack.No", accessor: "ACK_NO", },
        { Header: " Ack Year", accessor: "ACK_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        { Header: "DOCT.No.", accessor: "RDOCT_NO", },
        // { Header: "Accepted Date", accessor: "SCAN_DATE", },
        // { Header: "Timestamp", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        // { Header: "No of schedule", accessor: "noofSchedule", },
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },
      ],
    },
  ], []);


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      YearListCreater();
      CallPendingAssign(String(new Date().getFullYear()), Memory[0].SR_CODE);
    }
  }, [])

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
      CallPendingAssign(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }

    }

    else if (addName == "month") {
      if (EndorsementLandingDataForMonth?.length) {
        if (addValue == 13) {
          setEndorsementLandingData(EndorsementLandingDataForMonth);
        }
        else {
          let NewList = [];
          EndorsementLandingDataForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setEndorsementLandingData(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }
  const CallPendingAssign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "B",
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      let filterData = [];
      result.data.map(x => {
        if(x.DOC_ENDORS == "Y" && x.DOC_BUNDLE == "N" ){
          filterData.push(x)
        }
      })
      setEndorsementLandingData(filterData)
      setEndorsementLandingDataForMonth(filterData);

    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const SelectPendingAssign = async (index: number) => {
    const selectedData = EndorsementData[index];
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((selectedData.TRAN_MAJ_CODE === '01' && selectedData.TRAN_MIN_CODE === '25') || (selectedData.TRAN_MAJ_CODE === '06' && selectedData.TRAN_MIN_CODE === '02') || (selectedData.TRAN_MAJ_CODE === '08' && selectedData.TRAN_MIN_CODE === '05')) ? true : false : true;
    if(checkStatus === true) {
      if (!isMutationNeeded(selectedData) || selectedData?.PROPERTY_TYPE == 'U') {
        localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
        router.push("/Scan");
        return;
      }
      const data = {
        SR_CODE: selectedData?.SR_CODE,
        BOOK_NO: selectedData?.BOOK_NO,
        DOCT_NO: selectedData?.DOCT_NO,
        REG_YEAR: selectedData?.REG_YEAR
      }
      const statusResult = await CallingAxios(getRuralDocument(data));
      if(statusResult.status) {
        if(statusResult?.data && ((statusResult?.data?.AdangalSchedules.length == 0 && statusResult?.data?.lpmSchedules.length == 0)
          || (statusResult?.data?.AdangalSchedules.length > 0 && statusResult?.data?.AdangalSchedules[0]?.DOC_MUTATION == 'Y') 
          || (statusResult?.data?.lpmSchedules.length > 0 && statusResult?.data?.lpmSchedules[0]?.DOC_MUTATION == 'Y'))) {
          localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
          router.push("/Scan");
        }
        else {
          setShowModal(true);
          // ShowAlert(false, "Mutation pending. Please complete it using the 'Mutation Certificate' option under Assistance", "");
        }
      }
      else {
        const message = ['Mutation is not needed for this document.','No rural schedules found in the document.'];
        if(message.includes(statusResult.message)) {
          localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
          router.push("/Scan");
        }
        else {
          ShowAlert(false, statusResult.message, "");
        }
      }
    }
    else {
      ShowAlert(false, "Not Authorized to access","");
    }
  }

  const Table = ({ columns, data }) => {
    const { getTableProps, getTableBodyProps, prepareRow, page, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable(
      { columns, data, initialState: { pageIndex: 0, pageSize: 5 }, },
      usePagination
    );
    return (
      <div className="tableWithPagination">
        <table
          className="tableData listData tableheadBg table"
          {...getTableProps()}
        >
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              {/* <th className="text-center">Ack.No</th> */}
              <th className="text-center">Year</th>
              <th className="text-center">CS No.</th>
              <th className="text-center">DOCT.No.</th>
              {/* <th className="text-center">Accepted Date</th> */}
              {/* <th className="text-center">Time Stamp</th> */}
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
                <tr key={i}{...row.getRowProps()}>
                  {row.cells.map((cell, i) => {
                    return (
                      <td key={i} style={{ color: (row.original.DOC_MUTATION == "N" && row.original.PROPERTY_TYPE == 'R' && isMutationNeeded(row.original)) ? "red" : "black" }} className="text-center" {...cell.getCellProps()}>
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                  <td className={styles.ListviewMain}>
                    {/* <Link href="/assigning">
                  <button className="basicDetails">
                    <Image width={25} height={25} src="/card/images/Assigning.svg" />
                    <small>Assigning</small>
                  </button>
                  </Link> */}
                    {/* <Link href="/endorsement"> */}
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                      <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))}>

                        <Image
                          alt="Image"
                          width={25}
                          height={25}
                          src="/card/images/BundleEndorsement.svg"
                        />
                        <span className={styles.tooltiptext} style={{ marginLeft: "-30px" }}>Scan</span>
                      </button>
                    </div>
                    {/* </Link> */}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(EndorsementLandingData.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:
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
                Page {pageIndex + 1} of {pageOptions.length}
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

  const filterData = () => {
    return EndorsementLandingData.filter((item) => {
      return filteroption ? item[filteroption] ? String(item[filteroption]).toLowerCase().includes(search.toLowerCase()) : true : true;
    });
  };

  const EndorsementData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Scan - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Scan</h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Row>
                  <div className="slotnoteText">
                    <h6>Note: <span>Documents which are showing red colour, Mutation is pending. Please complete the mutation process from Mutation Certificate option under Assistance menu.
                    </span></h6> 
                  </div>
                </Row>
                <Row className="my-1">
                  {/* <Col xxl={2} xl={2} lg={2} md={12} sm={12} className="pageTableTabs">
                    <button className="activeButton">Accept (8)</button>
                  </Col> */}
                  {/* <Col xxl={0} xl={0} lg={0} md={0} sm={0}></Col> */}
                  {/* <Col xxl={6} xl={6} lg={8} md={10} sm={12} className="float-end my-1">
                    <div className="d-flex">
                        <TableDropDown required={false} onChange={handleFilterChange} options={columns[0].columns} name={""} value={filteroption} keyName={"Header"} label={"Filter by Options"} errorMessage={""} keyValue={"accessor"}/>
                      <div>
                        <input
                        className="justify-content-end float-end search-click"
                          type="text"
                          id="search"
                          value={search}
                          onChange={handleSearchChange}
                        />
                      </div>
                    </div>
                  </Col> */}
                  <Col lg={4} md={6} sm={12} className="d-flex">
                    <div className={styles.searchdropdown}>
                      <TableDropDown required={false} onChange={handleFilterChange} options={columns[0].columns} name={""} value={filteroption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                    </div>
                    <div className={styles.searchBar}>
                      <input type="text" className={styles.searchBarInput} placeholder="Search..." value={search} onChange={handleSearchChange} />
                    </div>
                  </Col>
                  <Col lg={2}></Col>
                  <Col lg={2} md={3} sm={12}>
                    {/* <button className="today float-end" onClick={() => { CallPendingAssign((new Date().getFullYear()), LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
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
                  <Table columns={columns} data={EndorsementData} />
                </div>
              </div>
              <Modal
                    show={showModal}
                    onHide={() => {setShowModal(false)}}
                    centered
                    className={styles3.modalDiv}
                    size={"lg"}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Message</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-1">
                      <div>
                          <div className="text-danger fw-bold text-center mt-3">
                            Mutation is pending for this application. Please complete the mutation process from Mutation Certificate option under Assistance menu.
                          </div>
                          <div className="d-flex justify-content-center py-3">
                            <button className="btn btn-primary" onClick={() => {setShowModal(false)}}>Close</button>
                          </div>
                      </div>
                    </Modal.Body>
                  </Modal>
            </div>
          </div>
        </div>
        {/* <pre>{JSON.stringify(EndorsementLandingData, null, 2)}</pre>  */}

      </div>
    </div>

  )
}

export default ScanLanding;