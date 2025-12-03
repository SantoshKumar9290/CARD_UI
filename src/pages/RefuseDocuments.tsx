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
import styles from '../styles/Mixins.module.scss';
import router from "next/router";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
const { RangePicker } = DatePicker;


function RefuseDocuments() {
  const [pedingRegistrationDoc, setpedingRegistrationDoc] = useState<any>([])
  const [PendingRegistrationDocForMonth, setpedingRegistrationDocForMonth] = useState<any>([])
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "" })
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");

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
  const columns = React.useMemo(
    () => [{
      Header: "1",
      columns: [
        { Header: "Application Id", accessor: "APP_ID", },
        { Header: " Ack.No", accessor: "ACK_NO", },
        { Header: " Ack Year", accessor: "ACK_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        { Header: "Accepted Date ", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        // { Header: "No of schedule", accessor: "noofSchedule", },
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },],
    },], []);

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
      if (PendingRegistrationDocForMonth?.length) {
        if (addValue == 13) {
          setpedingRegistrationDoc(PendingRegistrationDocForMonth);
        }
        else {
          let NewList = []
          PendingRegistrationDocForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setpedingRegistrationDoc(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }

  const CallPendingAssign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "R",
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setpedingRegistrationDoc(result.data)
      setpedingRegistrationDocForMonth(result.data);
    }

    else { ShowAlert(false, result.message, ""); }
  }

  const SelectPendingAssign = (index: number) => {
    const selectedData = filteredData[index];
    localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
    router.push("/RefuseDetails");
  }
  const Table = ({ columns, data }) => {
    const { getTableProps, getTableBodyProps, prepareRow, page, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 }, }, usePagination);

    return (
      <div className="tableWithPagination">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              <th className="text-center">Ack.No</th>
              <th className="text-center">Year</th>
              <th className="text-center">CS No.</th>
              <th className="text-center">Accepted Date </th>
              <th className="text-center">Presenter Name</th>
              <th className="text-center">Book Number</th>
              <th className="extraFont text-center">Nature of Document</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>  {page.map((row, i) => {
            prepareRow(row);
            return (
              <tr key={i}  {...row.getRowProps()}> {row.cells.map((cell, index) => { return (<td key={index} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>); })}
                <td className={styles.ListviewMain}>
                  <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                    <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))} >
                      <Image alt="Image" width={25} height={25} src="/card/images/Assigning.svg" />
                      <span className={styles.tooltiptext} style={{ marginLeft: "-38px" }}>Refuse</span>
                      {/* <small>Refuse </small> */}
                    </button>
                  </div>
                </td>
              </tr>);
          })}
          </tbody>
        </table>
        {/* {(pedingRegistrationDoc.length == 0 && Loading.enable == false) ?
          <><p className="text-center">No Data Available</p></>
          : null} */}
        {(pedingRegistrationDoc.length == 0 && Loading.enable == false) ?
          <table className='noDataText'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">  Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>{pageSize}</option>))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">  Page {pageIndex + 1} of {pageOptions.length}{" "} </a>
            </li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}>
              <a className="page-link">
                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
              </a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link">
                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
  const handleSearchInputChange = (e) => { setSearchTerm(e.target.value); };

  const filterData = () => {
    return pedingRegistrationDoc.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();


  return (
    <>

      <div className="pageMainWrap innerpage">
        <Head>
          <title>RefuseDocuments - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <h4>Refuse Documents</h4>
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
                  {/* <button className="today float-end" onClick={() => { CallPendingAssign((new Date().getFullYear()),LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month:String(new Date().getMonth()) }); }}>Today</button> */}
                </Col>
                <Col lg={2} md={6} sm={12}>
                  {/* <TableDropDown required={false} onChange={ } options={undefined} name={"dropdownValue"} keyName={"label"} label={"Month"} errorMessage={""} keyValue={"value"} /> */}
                  <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                </Col>
                <Col xxl={2} xl={2} lg={4} md={6} sm={12} >
                  <div className="searchFiler">
                    {/* <RangePicker /> */}
                    <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                  </div>
                </Col>
              </Row>
              <div className="table-responsive">
                <Table columns={columns} data={filteredData} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <pre>{JSON.stringify(PendingRegistrationDocForMonth, null, 2)}</pre> */}
    </>
  );
}
export default RefuseDocuments;


