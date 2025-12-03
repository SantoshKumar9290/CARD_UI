import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { Row, Col, Nav, Tab, Modal, Button, Table, Container } from "react-bootstrap";
import { CreateFund, fetchVendors, UseGetFrankList, UseGetChallanStatus, GetSRListforDDO, UseSaveCashReceipts } from "../axios";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, ShowPDFPopup, Sort, formatDate, z } from "../GenericFunctions";
import TableInputText from "../components/TableInputText";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";

interface Vendor {
  aadharNumber?: string;
  licenseNo?: string;
  machineNo?: string;
  typeofLicense?: string;
}

interface Challan {
  CHUID: string;
  amount: string;
  date: string;
  [key: string]: string;
}

function FrankingPage() {
  const modalRef = useRef(null);
  const dispatch = useAppDispatch();
  const Loading = useAppSelector((state) => state.common.Loading);
  const showDetails = useAppSelector(state => state.docUsers.showElements);
  const [tabledisplay, settabledisplay] = useState(false)
  const [index, setindex] = useState<any>(-1)
  const [activeTab, setActiveTab] = useState(0)
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOption, setSelectedOption] = useState("RDOCT_NO");
  const [details, setDetails] = useState({ meterNo: "", licenseNo: "", challanNo: "", challanAmount: "", amountCredit: "", commissionPercentage: "", challanDate: "", emailId: "", remarks: "" })
  const [showModal, setShowModal] = useState<any>(false);
  const [data, setData] = useState<any>([])
  const [frCode, setFRCode] = useState<any>({ ddoCodeList: "" })
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [error, setError] = useState('');
  const [days, setDays] = useState(2);
  const [previousDays, setPreviousDays] = useState(2);
  const [OnlineChallanList, setOnlineChallanList] = useState<Challan[]>([]);
  const [DisplayOnlineChallanList, setDisplayOnlineChallanList] = useState<Challan[]>([]);
  const [challanSearchTerm, setChallanSearchTerm] = useState('');
  const [LoginData, setLoginData] = useState<any>({})
  const [SROList, setSROList] = useState([]);
  const [selectedSR, setSelectedSR] = useState();
  const [srOptions, setSrOptions] = useState([]);
  const [srcode, setSROCode] = useState([]);
  const [SelectedReceiptDetails, setSelectedReceiptDetails] = useState({ DOCT_NO: '', REG_YEAR: '', BOOK_NO: '', TRANDESC: "MISCASH", P_NAME: "", SR_CODE: "", TRAN_MAJ_CODE: "", TRAN_MIN_CODE: "", RDOCT_NO: "", RYEAR: "", E_DATE: "28-02-2024", AUDIT_TYPE: '', PROPERTY_TYPE: '' });
  const [selectedChallanData, setSelectedChallanData] = useState(null);
  const [selectedSRCode, setSelectedSRCode] = useState("");




  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    }
    else {
      if (Memory[0].Status != 'ITINER') {
        let login = Memory[0];
        setLoginData(login);
        if (login.role == "DR") {
          CallGetSRList(login.DR_CD)
        }
      }
    }
  }, [])


  const [columns, setcolumns] = useState<any>([{
    Header: "1",
    columns: [
      { Header: "Machine No.", accessor: "machineNo" },
      { Header: "License No.", accessor: "licenseNo" },
      { Header: "Aadhar Number", accessor: "aadharNumber" },
      { Header: "Type Of License", accessor: "typeofLicense" },
    ],
  }]);

  const filterData = () => {
    if (Array.isArray(vendors)) {
      return vendors.filter((item) => {
        return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
      });
    } else {
      return [];
    }
  };

  const filteredData = filterData();

  function TableData({ columns, data }) {
    setindex(index)
    setActiveTab(activeTab)
    const {
      getTableProps,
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

    const openModal = (vendor: Vendor) => {
      setDetails({
        meterNo: vendor.machineNo,
        licenseNo: vendor.licenseNo,
        challanNo: "",
        challanAmount: "",
        amountCredit: "",
        commissionPercentage: "",
        challanDate: "",
        emailId: "",
        remarks: ""
      });
      setShowModal(true);
    };

    const closeModal = () => {
      setShowModal(false);
    };

    return (
      <div className="tableWithPagination">
        <table
          className="tableData listData editindexTable"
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
              <th className="text-center">Machine No.</th>
              <th className="text-center">License No.</th>
              <th className="text-center">Aadhar No.</th>
              <th className="text-center">Type Of Stamp</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(vendors).flat().map((vendor, index) => (
              <tr key={index}>
                <td className="text-center">{vendor.machineNo}</td>
                <td className="text-center">{vendor.licenseNo}</td>
                <td className="text-center">{vendor.aadharNumber}</td>
                <td className="text-center">{vendor.typeofLicense}</td>
                <td className="text-center">
                  <button className="actionbtnInfo" onClick={() => openModal(vendor)}>
                    <Image alt="Image" width={23} height={23} src="/card/images/payment.svg" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(vendors.length === 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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


  const handleFetchVendors = async () => {
    try {
      // const token = await fetchToken(data);
      const payload = {
        ddoCodeList: [frCode.ddoCodeList]
      };
      if (frCode.selectedSR === "" || frCode.ddoCodeList === "") {
        ShowAlert(false, "Please Select SRO", "");
      }
      else {
        const result = await CallingAxios(fetchVendors(payload.ddoCodeList));
        if (result.status) {
          setVendors(result.data);
          settabledisplay(true);
          ShowAlert(true, "Data Fetched Successfully", "");
          setError(null);
        }
        else {
          ShowAlert(false, "No data received", "");
        }
      }
    } catch (error) {
      ShowAlert(false, "Something Went Wrong", "");
    }
    // }
  }

  const getChallanList = (e: any) => {
    const searchValue = e.target.value;
    console.log("Search Value:", searchValue);
    console.log("OnlineChallanList:", OnlineChallanList);
    setChallanSearchTerm(searchValue);
    setDetails(prev => ({
      ...prev,
      challanNo: searchValue
    }));

    if (!searchValue) {
      setDisplayOnlineChallanList([]);
      return;
    }
    const filteredChallans = OnlineChallanList.filter(challan =>
      challan.SR_CODE === selectedSRCode &&
      challan.CHUID.toLowerCase().includes(searchValue.toLowerCase())
    );
    if (searchValue !== details.challanNo) {
      setDisplayOnlineChallanList(filteredChallans);
    }
    console.log("Filtered Challans:", filteredChallans);
    setDisplayOnlineChallanList(filteredChallans);
    console.log("Updated DisplayOnlineChallanList:", filteredChallans);
  };


  useEffect(() => {
    setSelectedReceiptDetails(prevState => ({
      ...prevState,
      DOCT_NO: '999999',
      BOOK_NO: '9',
      REG_YEAR: String(new Date().getFullYear()),
      TRAN_MAJ_CODE: "99",
      TRAN_MIN_CODE: "99",
      RDOCT_NO: "999999",
      RYEAR: String(new Date().getFullYear()),
      // PROPERTY_TYPE : ''
    }));

  }, []);


  const passDataFormater = () => {
    const date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    return [
      {
        type: "Online",
        SR_CODE: srcode,
        BOOK_NO: SelectedReceiptDetails.BOOK_NO,
        DOCT_NO: SelectedReceiptDetails.DOCT_NO,
        REG_YEAR: SelectedReceiptDetails.REG_YEAR,
        REGN_TYPE: "F",
        TRAN_MAJ_CODE: SelectedReceiptDetails.TRAN_MAJ_CODE,
        TRAN_MIN_CODE: SelectedReceiptDetails.TRAN_MIN_CODE,
        PARTY_NAME: details.meterNo,
        CHARGEABLE_VALUE: selectedChallanData?.BANKAMOUNT,
        RDOCT_NO: SelectedReceiptDetails.RDOCT_NO,
        RYEAR: SelectedReceiptDetails.RYEAR,
        ENTRY_DATE: `${day}-${month}-${year}`,
        ACC_CANC: "A",
        FROM_YEAR: null,
        TO_YEAR: null,
        ACC_CLOSED: "N",
        ENT_USER: LoginData.EMPL_ID,
        BANK_CHALLAN_NO: null,
        BANK_CHALLAN_DT: null,
        BANK_DD_NO: null,
        BANK_DD_DT: null,
        BANK_NAME: null,
        BANK_BRANCH: null,
        PROPERTY_TYPE: null,
        LOCAL_BODY_NAME: null,
        TD: null,
        DSD: null,
        CHK_DT: null,
        STATUS: "Y",
        RCPTYR: `${year}`,
        ECHALLAN_ID: selectedChallanData?.DEPTTRANSID,
        ECHALLAN_NO: details.challanNo,
        STOCK_HOLDING_ID: null,
        STOCK_HOLDING_DT: null,
        cashPaid: [
          {
            ACCOUNT_CODE: 61,
            AMOUNT: 0,
            AMOUNT_BY_CHALLAN: null,
            AMOUNT_BY_DD: null,
            AMOUNT_BY_ONLINE: selectedChallanData?.BANKAMOUNT,
            AMOUNT_BY_SHC: null,
            AMOUNT_TO_PAY: null
          },
        ],
        ONLINE_ID: selectedChallanData?.DEPTTRANSID,
        ENTRY_BY: LoginData.EMPL_NAME,
        CFMS_CHALLAN: details.challanNo
      }
    ];
  };

  const CallSaveCashReceipts = async () => {
    let data: any = passDataFormater();
    if (data.length === 0) {
      ShowAlert(false, "Kindly fill the Cash Receipt details properly", "")
    } else {
      let result = await UseSaveCashReceipts(data, srcode);
      if (result.status) {
        setShowModal(false)
        ShowAlert(true, result.message, "");
      } else {
        ShowAlert(false, result.message, "");
      }
    }
  };

  const CallGetChallanList = async () => {
    try {
      if (!selectedSRCode) {
        ShowAlert(false, "Please select an SRO first", "");
        return;
      }

      let data = {
        'days': days,
        'srCode': selectedSRCode
      }
      let result = await CallingAxios(UseGetFrankList(data));
      if (result.status) {
        console.log("Fetched Challans:", result);
        const filteredChallans = result.data.filter(challan =>
          challan.SR_CODE === selectedSRCode
        );

        if (filteredChallans.length === 0) {
          ShowAlert(false, "No challans found for selected SRO", "");
          setOnlineChallanList([]);
          setDisplayOnlineChallanList([]);
          return;
        }
        setOnlineChallanList(filteredChallans);
        setDisplayOnlineChallanList(filteredChallans);
        ShowAlert(true, "Challans Fetched Successfully", "");
      } else {
        ShowAlert(false, "Failed to fetch challans", "");
      }
    } catch (error) {
      console.error("Error fetching challans:", error);
      ShowAlert(false, "Error occurred while fetching challans", "");
    }
  };

  useEffect(() => {
    if (details) {
      console.log("bhuvan:", details);
      const currentVendor = Object.values(vendors).flat().find(vendor => vendor.machineNo === details.meterNo && vendor.licenseNo === details.licenseNo);
      const isStampVendor = currentVendor && currentVendor.typeofLicense === 'Stamp_Vendor';
      const commission = isStampVendor ? 97.8 : 100;
      const amount = Number(details.challanAmount);
      if (!isNaN(amount) && commission) {
        const math = Math.floor((amount * 100) / commission).toString();
        details.commissionPercentage = commission.toString();
        details.amountCredit = math;
      }
    }
  }, [details, vendors]);

  const OnchangeFrank = (e) => {
    const { name, value } = e.target;
    setDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const onSubmit = (e: any) => {
    e.preventDefault();
  }

  const AddData = async () => {
    let Calldata = {
      meterNo: details.meterNo,
      licenseNo: details.licenseNo,
      challanNo: details.challanNo,
      challanAmount: details.challanAmount,
      amountCredit: details.amountCredit,
      commissionPercentage: details.commissionPercentage,
      challanDate: details.challanDate,
      emailId: details.emailId,
      remarks: details.remarks,
      sharedSecret: '_pbbq_'
    };

    try {
      if (details.challanNo === "") {
        ShowAlert(false, "Please fetch challan List", "")
      } else {
        const result: any = await CallingAxios(CreateFund(Calldata));
        if (result?.status === true) {
          ShowAlert(true, "Data Saved Successfully", "");
          setShowModal(false);
          CallSaveCashReceipts();
        } else if (details.emailId === "" || details.remarks === "") {
          ShowAlert(false, "Please Enter Email ID & Remarks", "");
        }
        else if (result?.status === false) {
          ShowAlert(false, `Challan Number ${details.challanNo} of Amount ${details.challanAmount} is already processed/credited on ${details.challanDate} with License Number ${details.licenseNo}.`, "");
        } else {
          ShowAlert(false, "Something Went Wrong", "");
        }
      }
    } catch (error: any) {
      console.error("Error", error);
      ShowAlert(false, "Please try again.", "");
    }
  };


  const CallGetSRList = async (DR_CD: string) => {
    try {
      let result = await CallingAxios(GetSRListforDDO(DR_CD));
      if (result.status) {
        let sortedData = Sort(result.data, "SR_NAME");
        setSROList(sortedData);
        const dropdownOptions = [
          ...sortedData.map(sr => {
            return {
              value: sr.SR_NAME,
              ddo: sr.DDO_CODE,
              srcode: sr.SR_CODE
            }
          })
        ];
        setSrOptions(dropdownOptions);
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      ShowAlert(false, "Error fetching SR list", "");
    }
  };

  const OnChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "srSelect") {
      const selectedSRData = srOptions.find((sr) => sr.value === value);
      setSelectedSR(value);
      if (selectedSRData) {
        setSelectedSRCode(selectedSRData.srcode);
        setSROCode(selectedSRData.srcode);
      }
      setFRCode((prevFRCode) => ({
        ...prevFRCode,
        ddoCodeList: selectedSRData?.ddo || "",
      }));
      setOnlineChallanList([]);
      setDisplayOnlineChallanList([]);
      setSelectedChallanData(null);
      setDetails(prev => ({
        ...prev,
        challanNo: "",
        challanAmount: "",
        // challanDate: ""
      }));
    } else {
      setFRCode((prevFRCode) => ({
        ...prevFRCode,
        [name]: value,
      }));
    }
  };

  const handleChallanSelection = (challan) => {
    const { BANKDATE } = challan;
    const formatChallanDate = DateConverter(BANKDATE);

    setSelectedChallanData(challan);
    setDetails(prev => ({
      ...prev,
      challanNo: challan.CHALLANNO,
      challanAmount: challan.BANKAMOUNT,
      challanDate: formatChallanDate
    }));
    setDisplayOnlineChallanList([challan]);
    setChallanSearchTerm('');
  };

  const DateConverter = (dateString) => {
    if (!dateString || dateString.length !== 8) {
      console.error('Invalid date format:', dateString);
      return null;
    }
    const [year, month, day] = [dateString.substring(0, 4), dateString.substring(4, 6), dateString.substring(6, 8)];
    return `${day}${month}${year}`;
  };

  return (
    <>
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Franking</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/igrsfavicon.ico" />
        </Head>
        <div className="mainWrapper mt-5 mx-3">
          <div className="otherMenuwrapperInner1">
            <div className="acknowledgement">
              <h4>Franking Details</h4>
            </div>
            <div className="documentsTable pageTableMain pageTableContainer mb-4">
              <Tab.Container>
                <div className="pageTabsMain">
                  <div className="pageTableTabs">
                    <div className="frankingForm">
                      <Row className="ml-3 mb-2">
                        <Col lg={5} md={12} sm={12}>
                          <TableDropDown
                            required={true} onChange={OnChange} options={srOptions} name="srSelect" value={selectedSR} keyName="value" keyValue="label" label={"Select SRO"} errorMessage="" />
                        </Col>
                        <Col lg={5} md={12} xs={12}>
                          <TableInputText type="text" name="ddoCodeList" label={"DDO CODE"} required={true} value={frCode.ddoCodeList} onChange={OnChange} disabled={true} errorMessage={""} />
                        </Col>
                        <Col lg={2} md={12} xs={12} className="text-center">
                          <Button type="submit" onClick={() => { handleFetchVendors() }} >SUBMIT</Button>
                        </Col>

                      </Row>
                    </div>
                    {tabledisplay &&
                      <>
                        <TableData columns={columns} data={filteredData} />
                      </>}
                  </div>
                </div>
              </Tab.Container>
            </div>
            <Modal
              show={showModal}
              onHide={() => setShowModal(false)}
              size="lg"
              backdrop="static"
            >
              <Modal.Header closeButton>
                <Modal.Title>Fund Deposit</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div>
                  <div className="frankingForm w-100">
                    <Row>
                      <Col lg={8} md={6} xs={8} className="mb-3">
                        <TableInputText
                          type="text"
                          name="days"
                          label={"Challans fetched since (in days)"}
                          errorMessage={" "} required={true} disabled={false} maxLength={5}
                          onChange={(e) => {
                            if (e.target.value) {
                              if (/^\d+$/.test(e.target.value)) {
                                setDays(e.target.value);
                              }
                            } else {
                              setDays(e.target.value);
                            }
                          }}
                          value={`${days}`}
                        />
                      </Col>
                      <Col lg={4} md={6} xs={4}>
                        {days && previousDays !== days && (
                          <Button type="button"
                            onClick={() => {
                              CallGetChallanList();
                              setPreviousDays(days);
                            }}> Get Challans </Button>)}
                      </Col>
                    </Row>
                  </div>
                </div>
                <form onSubmit={onSubmit}>
                  <div className="newUserModalbody">
                    <Row>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.meterNo} onChange={() => { }} name={'meterNo'} label={'Meter No.'} disabled={true} errorMessage={''} />
                        </div>
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.licenseNo} onChange={() => { }} name={'licenseNo'} label={'License No.'} disabled={true} errorMessage={''} />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={6} md={6} xs={12}>
                        <div className="combo-box w-100 pb-2">
                          <TableInputText required={true} type={'text'} value={details.challanNo} onChange={getChallanList} name={'challanNo'} label={'Challan No.'} errorMessage={''} />
                          {DisplayOnlineChallanList.length > 0 && challanSearchTerm && (
                            <div>
                              <ul className="suggestions frankingsug">
                                {DisplayOnlineChallanList.map((challan, index) => (
                                  <li
                                    key={index}
                                    className="challan-item"
                                    onClick={() => handleChallanSelection(challan)}
                                  >
                                    {challan.CHALLANNO}
                                  </li>
                                ))
                                }
                              </ul>
                            </div>
                          )}
                        </div>

                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.challanAmount} onChange={() => { }} name={'challanAmount'} label={'Challan Amount'} errorMessage={''} disabled={true} />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText
                            required={true} type={'text'} value={details.commissionPercentage} onChange={() => { }} name={'commissionPercentage'} label={'Commission Percentage'} disabled={true} errorMessage={''} />
                        </div>
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.amountCredit} onChange={() => { }} name={'amountCredit'} label={'Amount Credit'} disabled={true} errorMessage={''} />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.challanDate} onChange={() => { }} name={'challanDate'} label={'Challan Date'} disabled={true} errorMessage={''} />
                        </div>
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'mail'} value={details.emailId} onChange={OnchangeFrank} name={'emailId'} label={'Email Id'} errorMessage={''} />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={6} md={6} xs={12}>
                        <div className="pb-2">
                          <TableInputText required={true} type={'text'} value={details.remarks} onChange={OnchangeFrank} name={'remarks'} label={'Remarks'} errorMessage={''} />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={12} md={12} xs={12}>
                        <div className="mt-4 text-center justify-content-center">
                          <Button className="usersuBtn" type="button" onClick={() => {
                            AddData();
                          }}>Save</Button>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </form>
              </Modal.Body>
            </Modal>
          </div>
        </div>
        {/* Debugging outputs - remove in production */}
        {/* <pre>{JSON.stringify(DisplayOnlineChallanList, null, 2)}</pre> */}
        {/* <pre>{JSON.stringify(OnlineChallanList, null, 2)}</pre> */}
      </div>
    </>
  );
}

export default FrankingPage;