import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Link from "next/link";
import { DatePicker } from 'antd';
import TableDropDown from "../components/TableDropDown";
import { UseGetPendingAssign } from "../axios";
import { CallingAxios, CheckStorageData, ShowAlert } from "../GenericFunctions";
import { useRouter } from "next/router";
import { MonthList } from "../MasterData";
import Stepper from "../components/Stepper";
import { useAppSelector } from "../redux/hooks";

import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";


const CashReceiptLandingPage = () => {
  let router = useRouter();
  const [PendingAssignList, setPendingAssignList] = useState<any>([]);
  const [PendingAssignListForMonth, setPendingAssignListForMonth] = useState<any>([]);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }]);
  const [LoginDetails, setLoginDetails] = useState<any>({})
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const Loading = useAppSelector((state) => state.common.Loading);
  const [searchTerm, setSearchTerm] = useState("");

  const columns = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        { Header: "Application Id", accessor: "APP_ID", },
        // { Header: "ACK No.", accessor: "ACK_NO", },
        { Header: " Year", accessor: "REG_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        // { Header: "Accepted Date", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },
      ],
    },
  ], []);

  useLayoutEffect(() => {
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

  const MonthFinder = (date: string) => {
    let dateArray: any = date.split('T');
    dateArray = dateArray[0].split('-');
    return Number(dateArray[1]);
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
      if (PendingAssignListForMonth?.length) {
        if (addValue == 13) {
          setPendingAssignList(PendingAssignListForMonth);
        }
        else {
          let NewList = [];
          PendingAssignListForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setPendingAssignList(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }
  const CallPendingAssign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "C"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    if (result.status) {

      setPendingAssignList(result.data)
      setPendingAssignListForMonth(result.data);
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
    router.push("/cashReceipt");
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
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              {/* <th className="text-center">Ack.No.</th> */}
              <th className="text-center">Year</th>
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
              return (
                <tr key={i} {...row.getRowProps()}>
                  {row.cells.map((cell, j) => {
                    return (<td key={j} className="text-center p-3" {...cell.getCellProps()}>{cell.render("Cell")}</td>);
                  })}
                  <td className={styles.ListviewMain}>
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                      <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))}>
                        {" "}
                        <Image alt="Image" width={25} height={25} src="/card/images/AadharEsign.svg" />
                        <span className={styles.tooltiptext} style={{ marginLeft: "-30px" }}>Cash Receipt</span>
                        {/* <small>Cash Receipt</small> */}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PendingAssignList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center"
                value={pageSize}
                onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>{pageSize}</option>
                ))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">
                Page {pageIndex + 1} of {pageOptions.length}{" "}
              </a>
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
  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };

  const filterData = () => {
    return PendingAssignList.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();


  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Cash Receipt Landing Page - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Cash Receipt</h4>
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
                    {/* <button className="today float-end" onClick={() => { CallPendingAssign((new Date().getFullYear()), LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
                  </Col>
                  <Col lg={2} md={6} sm={12}>
                    {/* <TableDropDown required={false} onChange={ } options={undefined} name={"dropdownValue"} keyName={"label"} label={"Month"} errorMessage={""} keyValue={"value"} /> */}
                    <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                  </Col>
                  <Col lg={2} md={6} sm={12}>
                    <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                  </Col>
                </Row>
                <div className="table-responsive">
                  <Table columns={columns} data={filteredData} />
                </div>
              </div>
            </div>
          </div>
          {/* <pre>{JSON.stringify(PendingAssignList, null, 2)}</pre> */}
          {/* <pre>{JSON.stringify(PageMemory,null,2)}</pre> */}
          {/* <pre>{JSON.stringify(YearList,null,2)}</pre> */}
        </div>
      </div>
    </div>
  );
}
export default CashReceiptLandingPage;
