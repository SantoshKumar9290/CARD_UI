import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from "../components/Stepper";
import Link from "next/link";
import { DatePicker } from 'antd';
import { UseGetPendingAssign, getSkipeSignStatusDoc } from "../axios";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert,ShowAlertDalay6 } from "../GenericFunctions";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import { useRouter } from "next/router";
import { setGetUsersReqParams } from "../redux/docUsersSlice";
import { get } from 'lodash';

import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import { KYCDetailsAction } from "../redux/KYCSlice";
const { RangePicker } = DatePicker;


function AdmissionofExecution() {
  const router = useRouter();
  const [PendingEsignList, setPendingEsignList] = useState<any>([]);
  const [clicked, setclicked] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState(0);
  const Loading = useAppSelector((state) => state.common.Loading);
  const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" });
  const [YearList, setYearList] = useState([{ label: "", value: "" }]);
  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : '' });
  const [PendingEsignListForMonth, setPendingEsignListForMonth] = useState<any>([])
  const dispatch = useAppDispatch();
  const [selectedOption, setSelectedOption] = useState("DOCT_NO");
  const [searchTerm, setSearchTerm] = useState("");
  const [SROLocation, setSROLocation] = useState({ lat: 0, lng: 0 });

  const addAttandanceAction = async () => {
    await getCurrentLocation()
      .then((location) => {
        console.log("SRO location:", { lat: location.lat, lng: location.lng });

        setSROLocation({ lat: location.lat, lng: location.lng });
      })
      .catch((error) => {
        ShowAlert(false, "Kindly allow browser location trace", "");
      });
  }

  const getCurrentLocation = (): Promise<{ lat: number, lng: number }> => {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position: GeolocationPosition) => { const latitude = position.coords.latitude; const longitude = position.coords.longitude; resolve({ lat: latitude, lng: longitude }); }, (error: GeolocationPositionError) => { reject(error); });
      } else { reject(new Error('Geolocation is not supported by this browser.')); }
    });
  }


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      addAttandanceAction();
      setLoginDetails(Memory[0])
      YearListCreater();
      CallPendingEsign(String(new Date().getFullYear()), Memory[0].SR_CODE);
    }
  }, [])

  const CandidateLocationCheck = (PA_LAT, PA_LAN) => {
    let distance: any = calculateDistance(SROLocation.lat, SROLocation.lng, PA_LAT, PA_LAN)
    if (PA_LAT && PA_LAN && !distance) {
      ShowAlert(false, "Failed to get geo-location details", "");
      return false;
    }
    else if (PA_LAT && PA_LAN && distance > 300) {
      ShowAlert(false, "Candidate is not located near SRO officer.", "");
      return false
    }
    else {
      return true
    }
  }

  function calculateDistance(lat1, lon1, lat2, lon2) {

    if (lat1 && lon1 && lat2 && lat2) {
      const earthRadius = 6371; // Radius of the Earth in kilometers

      // Convert latitude and longitude from degrees to radians
      const lat1Rad = (Math.PI / 180) * lat1;
      const lon1Rad = (Math.PI / 180) * lon1;
      const lat2Rad = (Math.PI / 180) * lat2;
      const lon2Rad = (Math.PI / 180) * lon2;

      // Haversine formula
      const dLat = lat2Rad - lat1Rad;
      const dLon = lon2Rad - lon1Rad;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = earthRadius * c;

      return distance * 1000; // Distance in meters
    }
    else {
      return false;
    }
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
      CallPendingEsign(addValue, LoginDetails.SR_CODE)
      TempDetails = { ...TempDetails, month: 13 }
    }
    else if (addName == "month") {
      if (PendingEsignListForMonth?.length) {
        if (addValue == 13) {
          setPendingEsignList(PendingEsignListForMonth);
        }
        else {
          let NewList = [];
          PendingEsignListForMonth.map((singleRow) => {
            let RowMonth = MonthFinder(singleRow.TIME_STAMP);
            if (RowMonth == addValue) {
              NewList.push(singleRow);
            }
          })
          setPendingEsignList(NewList);
        }
      }
    }
    setPageMemory({ ...TempDetails, [addName]: addValue })
  }

  const CallPendingEsign = async (year, SR_CODE) => {
    let data = {
      sroCode: SR_CODE,
      regYear: year,
      status: "S"
    }
    let result: any = await CallingAxios(UseGetPendingAssign(data));
    console.log(result);
    if (result.status) {
      setPendingEsignList(result.data)
      setPendingEsignListForMonth(result.data)
    }
    else {
      ShowAlert(false, result.message, "");
    }
  }

  const onClickESign = async (index) => {
    // let SelectedPendingEsign = PendingEsignList[index];
    let SelectedPendingEsign = filteredData[index];
    let checkStatus = LoginDetails.Status === 'ITINER' ? ((SelectedPendingEsign.TRAN_MAJ_CODE === '01' && SelectedPendingEsign.TRAN_MIN_CODE === '25') || (SelectedPendingEsign.TRAN_MAJ_CODE === '06' && SelectedPendingEsign.TRAN_MIN_CODE === '02') || (SelectedPendingEsign.TRAN_MAJ_CODE === '08' && SelectedPendingEsign.TRAN_MIN_CODE === '05')) ? true : false : true;
    if(checkStatus === true) {
        const data = {
          SR_CODE : SelectedPendingEsign.SR_CODE,
          DOCT_NO : SelectedPendingEsign.DOCT_NO,
          REG_YEAR : SelectedPendingEsign.REG_YEAR,
          BOOK_NO : SelectedPendingEsign.BOOK_NO
        }
        const result = await CallingAxios(getSkipeSignStatusDoc(data))
        if(result.status) {
          if(result.data > 0) {
            ShowAlertDalay6(true,"The eSign process was skipped. Please check the scanning tab and complete manual signing in the endorsement section before scanning.","");
            CallPendingEsign(String(new Date().getFullYear()), LoginDetails.SR_CODE);
          }
          else {
              localStorage.setItem("SelectedPendingEsign", JSON.stringify(SelectedPendingEsign));
              let docId = get(SelectedPendingEsign, 'DOCT_NO', '')
              let query = {
                'BOOK_NO': get(SelectedPendingEsign, 'BOOK_NO', ''),
                'DOCT_NO': docId,
                'REG_YEAR': get(SelectedPendingEsign, 'REG_YEAR', ''),
                'SR_CODE': get(SelectedPendingEsign, 'SR_CODE', '')
              }
              dispatch(setGetUsersReqParams(query));
              dispatch(KYCDetailsAction(SelectedPendingEsign));
              setTimeout(() => {
                router.push("/imagingExecutant");
              }, 0);
          }
        }
        else {
          ShowAlert(false, result.message, "");
        }
    }
    else {
      ShowAlert(false, "Not Authorized to access","");
    }
  }

  function Table({ columns, data }) {
    const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
    } = useTable({ columns, data, initialState: { pageIndex: 0, pageSize: 5 } }, usePagination);

    return (
      <div className="tableWithPagination">
        <table className="tableData listData tableheadBg table" {...getTableProps()}>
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
              {/* <th className="text-center">Ack.No</th> */}
              <th className="text-center">CS No.</th>
              <th className="text-center">DOCT. No.</th>
              <th className="text-center">Year</th>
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
                      <td key={i} className="text-center p-3" {...cell.getCellProps()}>{cell.render("Cell")}</td>
                    );
                  })}
                  <td className={styles.ListviewMain}>
                    <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                      <button className="print" onClick={() => {
                        if (CandidateLocationCheck(get(row, 'original.PA_LAT', ''), get(row, 'original.PA_LAN', ''))) {
                          onClickESign(i + (pageIndex * pageSize))
                        }
                      }}>
                        {" "}
                        <Image alt="Image" width={25} height={25} src="/card/images/AadharEsign.svg" />
                        <span className={styles.tooltiptext} style={{ marginLeft: "-25px" }}>eSign</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(PendingEsignList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select className="text-center" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); }}>
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>
                    {pageSize}
                  </option>
                ))}
              </select>
            </li>
            <li className="pagesList">
              <a className="page-link">Page {pageIndex + 1} of {pageOptions.length}{" "}</a>
            </li>
            <li className="paginationPrev pageNav" onClick={() => previousPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-prev.jpg" /></a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link"> <Image width={15} height={18} alt="Image" src="/card/images/pagination-next.jpg" /></a>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const columns = React.useMemo(() => [{
    Header: "1",
    columns: [
      { Header: "Application Id", accessor: "APP_ID", },
      { Header: "CS No.", accessor: "DOCT_NO", },
      { Header: "DOCT. No.", accessor: "RDOCT_NO", },
      { Header: " Ack.No/ Year", accessor: "REG_YEAR", },
      // { Header: "CS No.", accessor: "DOCT_NO", },
      // { Header: "Accepted Date ", accessor: "DT_PURCH_STAMP", },
      { Header: "presenter name", accessor: "P_NAME", },
      { Header: "book number", accessor: "BOOK_NO", },
      { Header: "Nature of Document", accessor: "TRANDESC", },
    ],
  },], []);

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
    return PendingEsignList.filter((item) => {
      return  selectedOption && item[selectedOption] ? searchTerm === '' || String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : searchTerm === ''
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
            <title>Admission of Execution - CARD</title>
            <meta name="description" content="login" />
            <link rel="icon" href="/card/images/APGovtLogo.png" />
          </Head>
          <div className="mainWrapper TabWrapper">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>eSign</h4>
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
                    {/* <button className="today float-end" onClick={() => { CallPendingEsign((new Date().getFullYear()), LoginDetails.SR_CODE); setPageMemory({ ...PageMemory, year: String(new Date().getFullYear()), month: String(new Date().getMonth()) }); }}>Today</button> */}
                  </Col>
                  <Col lg={2} md={6} sm={12}>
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
                ) :
                 (
                  <Table columns={columns} data={PendingEsignList} />
                )}  */}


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
        </div>
        {/* <pre>{JSON.stringify(PendingEsignList, null, 2)}</pre> */}
      </div>
    </div>
  );
}
export default AdmissionofExecution;
