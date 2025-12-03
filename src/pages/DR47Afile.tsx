import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/Mixins.module.scss"
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Table } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { useRouter } from "next/router";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert } from "../GenericFunctions";
import { UseGetDR47ADOC, UseGetSROListbyDR } from "../axios";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";

const DR47ADocuments = () => {
  let router = useRouter();
  const [EndorsementLandingData, setEndorsementLandingData] = useState<any>([])
  const [EndorsementLandingDataForMonth, setEndorsementLandingDataForMonth] = useState<any>([])
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" })
  const Loading = useAppSelector((state) => state.common.Loading);
  const [activeTab, setActiveTab] = useState(0);
  const [tabledisplay, settabledisplay] = useState(false);
  const [getsrorescandetails, setgetsrorescandetails] = useState({ EVENT: "", SR_NAME: "", SR_CD: "", STATUS: "" });
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : '', role:"" })
  const [SROList, setSROList] = useState([]);
  const [filteroption, setFilteroption] = useState("DOCT_NO");
  const [search, setSearch] = useState("");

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
        { Header: "Application Id", accessor: "APP_ID", },
        { Header: "CS No.", accessor: "DOCT_NO", },
        { Header: " Ack Year", accessor: "ACK_YEAR", },
        { Header: "presenter name", accessor: "P_NAME", },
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
      CallPendingAssign(String(new Date().getFullYear()), Memory[0].SR_CODE, Memory[0].role);
    }
  }, [])

  const YearListCreater = () => {
    let FinalList: any = [];
    let CurrentYear = new Date().getFullYear()
    for (let i = Number(CurrentYear); i >= 2025; i--) {
      FinalList.push({ label: String(i) })
    }
    setYearList(FinalList);
  }

  const OnChange = (e: any) => {
    let addName = e.target.name;
    let addValue = e.target.value;
    let TempDetails: any = { ...PageMemory }
    if (addName == "year") {
      CallPendingAssign(addValue, (LoginDetails as any).SR_CODE, (LoginDetails as any).role)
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

  const CallPendingAssign = async (year:any, SR_CD:any, role) => {
    let data = {
      sroCode: SR_CD,
      regYear: year,
     role : role
    };
    let result = await CallingAxios(UseGetDR47ADOC(data));
  
    if (result.status) {
      setEndorsementLandingData(result.data);
      setEndorsementLandingDataForMonth(result.data);
    } else {
      ShowAlert(false, result.message, "");
    }
  };


  const SelectPendingAssign = (index: number) => {
    const selectedData = EndorsementData[index];
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((selectedData.TRAN_MAJ_CODE === '01' && selectedData.TRAN_MIN_CODE === '25') || (selectedData.TRAN_MAJ_CODE === '06' && selectedData.TRAN_MIN_CODE === '02') || (selectedData.TRAN_MAJ_CODE === '08' && selectedData.TRAN_MIN_CODE === '05')) ? true : false : true;
    if(checkStatus === true) {
      localStorage.setItem("SelectedPendingAssign", JSON.stringify(selectedData));
      router.push("/DR47ADocument");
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
              <th className="text-center">CS No.</th>
              <th className="text-center">Year</th>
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
                      <td key={i} className="text-center" {...cell.getCellProps()}>
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                  <td className={styles.ListviewMain}>
                    <div >
                      <Row>
                      <Col lg={12} sm={4} xs={12} className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                      <button className="print" onClick={() => SelectPendingAssign(i + (pageIndex * pageSize))}>

                        <Image
                          alt="Image"
                          width={25}
                          height={25}
                          src="/card/images/BundleEndorsement.svg"
                        />
                        <span className={styles.tooltiptext} style={{ marginLeft: "-68px" }}>Verify Document</span>
                      </button>
                      </Col>
                      </Row>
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
                <Image alt="Image" width={15} height={18} src="/images/pagination-prev.jpg" />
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

   const CallGetSRList = async (DR_CD: any) => {
          let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
          if (result.status) {
              setSROList(result.data)
          }
      }
      useEffect(() => {
          let Memory = CheckStorageData(["loginDetails"])
          if (!Memory[0]) {
              ShowAlert(false, "Invalid Login", "/", "4000");
          } else {
              setLoginDetails(Memory[0])
              CallGetSRList(Memory[0].DR_CD);
          }
      }, [])

      const Onchange = (event) => {
        setActiveTab(0);
        let addName = event.target.name;
        let addValue = event.target.value;
        let TempDetails = { ...getsrorescandetails };
      
        setgetsrorescandetails({ ...TempDetails, [addName]: addValue });
        settabledisplay(false);
      
        if (addName === "SR_NAME") {
          // Find the selected SRO's code from the list
          const selectedSRO = SROList.find((sro) => sro.SR_NAME === addValue);
          
          if (selectedSRO && selectedSRO.SR_CD) {
            CallPendingAssign(PageMemory.year, selectedSRO.SR_CD,(LoginDetails as any).role);
          } else {
            ShowAlert(false, "Please select a valid SRO", "");
          }
        }
      };
  const filterData = () => {
    return EndorsementLandingData.filter((item) => {
      if(filteroption==='RDOCT_NO'){
        return  filteroption && item[filteroption] ? search === '' || String(item[filteroption]).toLowerCase().includes(search.toLowerCase()) : search === ''
      }else{
       return filteroption ? item[filteroption] ? String(item[filteroption]).toLowerCase().includes(search.toLowerCase()) : true : true;
   }
      // return filteroption ? item[filteroption] ? String(item[filteroption]).toLowerCase().includes(search.toLowerCase()) : true : true;
    });
  };

  const EndorsementData = filterData();

  return (
    <div style={{ display: 'flex', width: '100%' }}>
      <div style={{ width: '100%' }}>
        <div className="pageMainWrap innerpage" style={{ marginTop: '-5%', marginLeft: '3%' }}>
          <Head>
            <title>Section 47A Documents - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner ">
              <div className="acknowledgement">
                <h4>Section 47A Documents </h4>
              </div>
              <div className="documentsTable pageTableMain pageTableContainer">
                <Row>
                <Col lg={2} md={2} sm={12} >
                    <TableDropDown required={true} onChange={Onchange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"SR Name"} errorMessage={""} keyValue={"SR_NAME"} value={getsrorescandetails.SR_NAME} />
                     </Col>
                </Row>
                <Row className="my-1">
                  <Col lg={4} md={6} sm={12} className="d-flex mt-3">
                    <div className={styles.searchdropdown}>
                      <TableDropDown required={false} onChange={handleFilterChange} options={columns[0].columns} name={""} value={filteroption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                    </div>
                    <div className={styles.searchBar}>
                      <input type="text" className={styles.searchBarInput} placeholder="Search..." value={search} onChange={handleSearchChange} />
                    </div>
                  </Col>
                  <Col lg={2}></Col>
                  <Col lg={2} md={3} sm={12}>
                  </Col>
                  <Col lg={2} md={6} sm={12} className="mt-3">
                    <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                  </Col>
                  <Col xxl={2} xl={2} lg={4} md={6} sm={12} className="mt-3">
                    <div className="searchFiler">
                      <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
                    </div>
                  </Col>
                </Row>
                <div className="table-responsive">
                  <Table columns={columns} data={EndorsementData} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <pre>{JSON.stringify(EndorsementLandingData, null, 2)}</pre>  */}

      </div>
    </div>

  )
}

export default DR47ADocuments