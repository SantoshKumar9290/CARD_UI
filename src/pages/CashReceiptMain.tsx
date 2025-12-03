import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Link from "next/link";
import { DatePicker } from 'antd';
import TableDropDown from "../components/TableDropDown";
import { UseGetPendingAssign } from "../axios";
import { CallingAxios, ShowAlert } from "../GenericFunctions";
import { useRouter } from "next/router";
import { MonthList } from "../MasterData";
import Stepper from "../components/Stepper";



const CashReceiptMain = () => {
  let router = useRouter();
  const [PendingAssignList, setPendingAssignList] = useState<any>([]);
  const [PendingAssignListForMonth, setPendingAssignListForMonth] = useState<any>([]);
  const [PageMemory, setPageMemory] = useState({ year: "2022", month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }])

  const columns = React.useMemo(() => [
    {
      Header: "1",
      columns: [
        { Header: "ACK No.", accessor: "ACK_NO", },
        { Header: " Year", accessor: "REG_YEAR", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        { Header: "CS No. & Ack No. Generated Date & Time", accessor: "DT_PURCH_STAMP", },
        { Header: "presenter name", accessor: "P_NAME", },
        { Header: "book number", accessor: "BOOK_NO", },
        { Header: "Nature of Document", accessor: "TRANDESC", },
      ],
    },
  ], []);

  useLayoutEffect(() => {
    YearListCreater();
    CallPendingAssign("2022");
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
    let TempDetails:any = { ...PageMemory }
    if (addName == "year") {
      CallPendingAssign(addValue)
      TempDetails = {...TempDetails,month:13}
    }
    else if (addName == "month") {
      if (PendingAssignListForMonth?.length) {
        if(addValue ==13){
        setPendingAssignList(PendingAssignListForMonth);  
        }
        else{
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
  const CallPendingAssign = async (year) => {
    let data = {
      sroCode: "612",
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
    let SelectedPendingAssign = PendingAssignList[index];
    localStorage.setItem("SelectedPendingAssign", JSON.stringify(SelectedPendingAssign));
    router.push("/cashReceipt");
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
              <th className="text-center">Ack.No</th>
              <th className="text-center">Year</th>
              <th className="text-center">CS No.</th>
              <th className="text-center">Accepted<br />Date & Timestamp</th>
              <th className="text-center">Presenter Name</th>
              <th className="text-center">Book <br />Number</th>
              <th className="extraFont text-center">Nature of Document</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr key={i} {...row.getRowProps()}>
                  {row.cells.map((cell,j) => {
                    return (<td key={j} className="text-center" {...cell.getCellProps()}>{cell.render("Cell")}</td>);
                  })}
                  <td className="text-center">
                    <button className="print" onClick={() => SelectPendingAssign(i+(pageIndex*pageSize))}>
                      {" "}
                      <Image alt="Image" width={25} height={25} src="/card/images/AadharEsign.svg" />
                      <small>Cash Receipt</small>
                    </button>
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

  return (
    <><div><Stepper showReason1={true} /></div><Stepper showReason={false} />
    <div className="pageMainWrap innerpage">
      <Head>
        <title>Cash Receipt Landing Page - CARD</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
      <div className="mainWrapper">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>Cash Receipt</h4>
          </div>
          <div className="documentsTable pageTableMain pageTableContainer">
            <Row className="my-1">
              <Col lg={6}
                md={3} sm={12} className="float-end">
                {/* <input type="text" className="justify-content-end float-end search-click" name="" placeholder=" Please search with - CS No / Ack No / App No / Presentant Name" /> */}
              </Col>
              <Col lg={2} md={3} sm={12}>
                {/* <button className="today float-end" onClick={() => { CallPendingAssign(new Date().getFullYear()); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: '13' }); } }>Today</button> */}
              </Col>
              <Col lg={2} md={6} sm={12}>
                {/* <TableDropDown required={false} onChange={ } options={undefined} name={"dropdownValue"} keyName={"label"} label={"Month"} errorMessage={""} keyValue={"value"} /> */}
                <TableDropDown required={true} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
              </Col>
              <Col lg={2} md={6} sm={12}>
                <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
              </Col>
            </Row>
            <div className="table-responsive">
              <Table columns={columns} data={PendingAssignList} />
            </div>
          </div>
        </div>
      </div>
      {/* <pre>{JSON.stringify(PendingAssignList, null, 2)}</pre> */}
      {/* <pre>{JSON.stringify(PageMemory,null,2)}</pre> */}
      {/* <pre>{JSON.stringify(YearList,null,2)}</pre> */}
    </div></>
  );
}
export default CashReceiptMain;
