import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert } from "../GenericFunctions";
import { UseGetPendingAssign, MutateDoc, previewBeforeMutation } from "../axios";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import {get} from 'lodash';
import PModal from '../components/PModal';
import router from "next/router";

const ScanningUpload = ()  => {
  const [Digitalsign, setDigitalsign] = useState<any>([])
  const [DigitalsignForMonth, setDigitalsignForMonth] = useState<any>([])
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "" });
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");
  const [arr, setArr] = useState<any>({});
  const [isOpen, setIsOpen] = useState<any>(false);
  const [buttons, setButtons] = useState<any>([]);


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      YearListCreater();
      CallDigitalsign(String(new Date().getFullYear()), Memory[0].SR_CODE);
    }

  }, [])

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
}, []);

const closeModal = (flag=false) => {
  if(flag){
    setArr([]);
    setIsOpen(false);
    setButtons([]);
  }
}

const callMutation =  async (row) => {
  let docId = get(row, 'original.DOCT_NO', '')
  if (docId) {
      let query = {
          'bookNo': get(row, 'original.BOOK_NO', ''),
          'docNo': docId,
          'regYear': get(row, 'original.REG_YEAR', ''),
          'srCode': get(row, 'original.SR_CODE', '')
      }
  let result = await CallingAxios(MutateDoc(query), "Your request is being processed. Please donot hit refresh or back");
  if(result.status){
      closeModal(true);
      setTimeout(() => {
        ShowAlert(true, result.message, '');
      }, 0)
  } else {
      let buttons = [{'btnName': 'Resend', onClick: () => {callMutation(row);}}]
      setButtons(buttons);
      ShowAlert(false, result.message, '');
  }
  }
}

const showPreview = async(row) => {
  let docId = get(row, 'original.DOCT_NO', '')
  if (docId) {
      let query = {
          'bookNo': get(row, 'original.BOOK_NO', ''),
          'docNo': docId,
          'regYear': get(row, 'original.REG_YEAR', ''),
          'srCode': get(row, 'original.SR_CODE', '')
      }
  let result = await CallingAxios(previewBeforeMutation(query));
  if(result.status){
      if(result.code === 0){
          ShowAlert(true, result.message, '');
          CallDigitalsign(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', ''));
      } else {
          let buttons = [{'btnName': 'AutoMutate', onClick: () => {callMutation(row);}}];
          setArr(JSON.parse(JSON.stringify(result)));
          setIsOpen(true);
          setButtons(buttons);
      }
  } else {
      ShowAlert(false, result.message, '');
  }
}}

const startMutationProcess = row => {
  ShowAlert(true, 'Digital Sign Successfull', '');
  setTimeout(() => {
    showPreview(row)
  }, 0);
}

const SelectDigitalSign = (index: number) => {
  const selectedData = filteredData[index];
  localStorage.setItem("SelectedDigitalSign", JSON.stringify(selectedData));
  router.push("/SignerDigiPDF");
}

  function Table({ columns, data }) {
    const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize }, } = useTable(
      { columns, data, initialState: { pageIndex: 0, pageSize: 5 }, }, usePagination);

    // Render the UI for your table
    return (
      <div className="tableWithPagination">
        <table
          className="tableData listData tableheadBg table"  {...getTableProps()} >
          <thead className="hiddenHead">
            {headerGroups.map((headerGroup, index) => (
              <tr key={index} {...headerGroup.getHeaderGroupProps()}>  {headerGroup.headers.map((column) => (<th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>))}</tr>))}
          </thead>
          <thead>
            <tr>
              <th className="text-center">Application Id</th>
              <th className="text-center">Year</th>
              <th className="text-center">CS No.</th>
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
                <tr key={i}  {...row.getRowProps()}>{row.cells.map((cell, index) => {

                  return (
                    <td key={index} className="text-center"{...cell.getCellProps()}>{cell.render("Cell")}</td>
                  );
                })}
                  <td className={styles.ListviewMain}>
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                      {/* <button className="print" onClick={() => {startMutationProcess(row)}}><Image alt="image" width={25} height={25} src="/card/images/DigiSign.svg" /> */}
                      <button className="print" onClick={() => SelectDigitalSign(i + (pageIndex * pageSize))}><Image alt="image" width={25} height={25} src="/card/images/DigiSign.svg" />
                        <span className={styles.tooltiptext} style={{marginLeft:"-55px", width: "max-content"}}>Digital Sign</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(Digitalsign.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3 '><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems"> Items per page:{" "} <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }} > {[5, 10, 20, 30, 40, 50].map((pageSize) => (<option key={pageSize} value={pageSize}> {pageSize} </option>))} </select> </li>
            <li className="pagesList"><a className="page-link"> Page {pageIndex + 1} of {pageOptions.length}{" "}  </a></li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}> <a className="page-link"><Image width={15} height={20} alt="image" src="/card/images/pagination-prev.jpg" /> </a> </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()} ><a className="page-link"><Image alt="image" width={15} height={20} src="/card/images/pagination-next.jpg" /></a></li></ul>
        </div>
      </div>
    );
  }

  const columns = React.useMemo(() => [{
    Header: "1",
    columns: [
      { Header: "Application Id", accessor: "APP_ID", },
      { Header: " Year", accessor: "REG_YEAR", },
      { Header: "CS No.", accessor: "DOCT_NO", },
      { Header: "presenter name", accessor: "P_NAME", },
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
      CallDigitalsign(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }

    }
    else if (addName == "month") {
      if (DigitalsignForMonth?.length) {
        if (addValue == 13) {
          setDigitalsign(DigitalsignForMonth);
        }
        else {
          let NewList = [];
          DigitalsignForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setDigitalsign(NewList);

        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }


  const CallDigitalsign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "F"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setDigitalsign(result.data)
      setDigitalsignForMonth(result.data);
    }
    else { ShowAlert(false, result.message, ""); }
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
    return Digitalsign.filter((item) => {
      return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
    });
  };

  const filteredData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <MyVTab />
      <PModal title={'Mutation Preview'} isOpen={isOpen} arr={arr} buttons={buttons} />
      <div style={{ width: '100%' }}>
        <MyTab />
        <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
          <Head>
            <title>Digital Sign - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement"><h4>Digital Sign</h4></div>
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
                  <Col lg={2}></Col>
                  <Col lg={2} md={3} sm={12}>
                    {/* <button className="today float-end" onClick={() => { CallDigitalsign((new Date().getFullYear()), LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
                  </Col>
                  <Col lg={2} md={6} sm={12}>
                    <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                  </Col>
                  <Col xxl={2} xl={2} lg={4} md={6} sm={12}><div className="searchFiler">
                    {/* <RangePicker /> */}
                    <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                  </div> </Col>
                  {/* <Col xxl={2} xl={2} lg={3} md={4} sm={12} className=""> <button className={checked >= 2 ? "digital-sign-btn-enable" : "digital-sign-btn"} > Bulk Digital Sign</button> </Col> */}
                </Row>
                <div className="table-responsive">
                  <Table columns={columns} data={filteredData} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <pre>{JSON.stringify(Digitalsign, null, 2)}</pre> */}
      </div>
    </div>
  );
}
export default ScanningUpload;
