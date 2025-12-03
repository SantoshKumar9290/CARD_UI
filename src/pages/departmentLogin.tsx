import React, { useEffect, useState } from "react";
import Head from "next/head";
import styles from "../styles/Mixins.module.scss";
import stylesBtn from "../styles/components/Button.module.scss";
import {
  Col,
  Modal,
  Row,
  Button as BootstrapButton,
  Tab,
} from "react-bootstrap";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import {
  CallingAxios,
  CheckStorageData,
  ClearConfirmAlert,
  ShowAlert,
  ShowConfirmAlert,
} from "../GenericFunctions";
import Button from "../components/Button";
import {
  UseDeleteRow,
  UseSaveDetail,
  GetDepartmentuserloginStatus,
} from "../axios";
import TableInputText from "../components/TableInputText";
import { useAppSelector } from "../redux/hooks";
// import { DatePicker } from 'antd';
import TableDropDown from "../components/TableDropDown";
import UploadContainer from "../components/UploadContainer";
// const { RangePicker } = DatePicker;

const UserLogin = () => {
  const [NewUserData, setNewUserData] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  let ConfirmPopup = useAppSelector((state) => state.common.ConfirmPopupMemory);
  const [agencyDetails, setAgencyDetails] = useState({AGENCY_NAME: "", EMAIL: "", AGENCY_DESC: "", ADDRESS: "", CONTACT_PERSON: "", PHONE: "", PDF_FILE: "",});
  const [showModal, setShowModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState("AGENCY_NAME");
  const Loading = useAppSelector((state) => state.common.Loading);
  const [UploadDocument, setUploadDocument] = useState({
    docName: "",
    status: "",
  });

  const [fileBase64, setFileBase64] = useState('');
  const [fileError, setFileError] = useState('');
  const [subRegister, setSubRegister] = useState('');


  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"]);
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      getUserData();
    }
  }, []);

  const getUserData = async () => {
    try {
      const result = await CallingAxios(GetDepartmentuserloginStatus());
      if (result.status) {
        setNewUserData(result.data);
      } else {
        ShowAlert(false, result.message, "");
        setNewUserData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      ShowAlert(false, error.message, "");
      setNewUserData([]);
    }
  };
  useEffect(() => {
    if (
      ConfirmPopup.enable == false &&
      ConfirmPopup.result == "YES" &&
      ConfirmPopup.type == "delete"
    ) {
      const prohData = ConfirmPopup.passData;
      ClearConfirmAlert();
      handleDelete(prohData);
    }
  }, [ConfirmPopup]);

  const Deleteaction = (AGENCY_NAME) => {
    ShowConfirmAlert(
      `Are You Sure You Wish To Delete AGENCY_NAME: ${AGENCY_NAME}?`,
      ["YES", "NO"],
      "delete",
      `${AGENCY_NAME}`
    );
  };
  const OnChange = async (event) => {
    let tempDetails = { ...agencyDetails };
    let addName = event.target.name;
    let addValue = event.target.value;

    if (addName === "PDF_FILE") {
      addValue = event.target.files ? event.target.files[0] : null;
    }

    if (addName === "AGENCY_NAME") {
      addValue = addValue.toUpperCase().replace(/[^a-zA-Z0-9\s\-]/g, "");
    }
  
    if (addName === "AGENCY_DESC") {
      addValue = addValue.toUpperCase().replace(/[^a-zA-Z0-9\s\-,._]/g, "");
    }
    if (addName === "ADDRESS") {
      addValue = addValue.toUpperCase().replace(/[^a-zA-Z0-9\s\-,.]/g, "");
    }
    if (addName === "CONTACT_PERSON") {
      addValue = addValue.toUpperCase().replace(/[^a-zA-Z\s\-\.]/g, "");
    }
    tempDetails = { ...tempDetails, [addName]: addValue };
    setAgencyDetails({ ...tempDetails, [addName]: addValue });
  };

    const handleFileChange = (e) => {
      const file = e.target.files[0];

      const reader = new FileReader();
      reader.onload = (event) => {
          const base64String = event.target.result as string;
          const base64WithoutType = base64String.split(',')[1];
          setFileBase64(base64WithoutType);
          setFileError('');
      };
      reader.readAsDataURL(file);
      const minFileSizeInBytes = 5 * 1024 * 1024;
      if (file < minFileSizeInBytes) {
          alert('Please select a file with a minimum size of 5 MB.');
          return;
      }
      setAgencyDetails((prevDetails) => ({
        ...prevDetails,
        PDF_FILE: file
      }));

  };


  const handlepreview = (data, index) => {
    console.log(data,'1234');
    if (data.PDF_FILE.data) {
      const binaryPdf = data.PDF_FILE.data;
      const uint8Array = new Uint8Array(binaryPdf);
      console.log(uint8Array,'1234');
      const blob = new Blob([uint8Array], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      window.open(url);
    } 
  }

  const AddNewUser = async () => {
    let isValid = true;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    console.log(agencyDetails);
    if (
      !agencyDetails.AGENCY_NAME ||
      !agencyDetails.EMAIL ||
      !agencyDetails.AGENCY_DESC ||
      !agencyDetails.ADDRESS ||
      !agencyDetails.CONTACT_PERSON ||
      !agencyDetails.PHONE ||
      !agencyDetails.PDF_FILE 
    ) {
      ShowAlert(false, "Please fill in all fields.", "");
      return;
    }
    if (!fileBase64) {
      setFileError('Please select a file.');
      isValid = false;
    }
    if (!/^[6-9]\d{9}$/.test(agencyDetails.PHONE)) {
      ShowAlert(
        false,
        "Phone number must start with 6, 7, 8, or 9 and be 10 digits long.",
        ""
      );
      return;
    }
    if (!emailPattern.test(agencyDetails.EMAIL)) {
      ShowAlert(false, "Please enter a valid email address.", "");
      return;
    }

    const isAgencyNameExist = NewUserData.some(
      (user) => user.AGENCY_NAME === agencyDetails.AGENCY_NAME
    );
    const isEmailExist = NewUserData.some(
      (user) => user.EMAIL === agencyDetails.EMAIL
    );

    if (isAgencyNameExist && isEmailExist) {
      ShowAlert(false, "Agency Name and Email already exist.", "");
      return;
    } else if (isAgencyNameExist) {
      ShowAlert(false, "Agency Name already exists.", "");
      return;
    } else if (isEmailExist) {
      ShowAlert(false, "Email already exists.", "");
      return;
    }

    let Calldata = {
      AGENCY_NAME: agencyDetails.AGENCY_NAME,
      EMAIL: agencyDetails.EMAIL,
      AGENCY_DESC: agencyDetails.AGENCY_DESC,
      ADDRESS: agencyDetails.ADDRESS,
      CONTACT_PERSON: agencyDetails.CONTACT_PERSON,
      PHONE: agencyDetails.PHONE,
      PDF_FILE: fileBase64,
    };
    // console.log(Calldata,'preremefe');

    let result = await CallingAxios(UseSaveDetail(Calldata));
    if (result.status) {
      ShowAlert(
        true,
        `Created New ${agencyDetails.AGENCY_NAME} Agency Name Successfully`,
        ""
      );
      getUserData();
      setShowModal(false);
    } else {
      ShowAlert(false, result.message, "");
    }
  };

  const onCancelUpload = () => {};

  const handleDelete = async (rowData) => {
    const result = await CallingAxios(UseDeleteRow({ AGENCY_NAME: rowData }));
    if (result.status) {
      ShowAlert(true, `Deleted ${rowData} Agency Name Successfully`, "");
      getUserData();
      setShowModal(false);
    } else {
      ShowAlert(false, result.message, "");
    }
  };

  const openModal = () => {
    setAgencyDetails({
      AGENCY_NAME: "",
      EMAIL: "",
      AGENCY_DESC: "",
      ADDRESS: "",
      CONTACT_PERSON: "",
      PHONE: "",
      PDF_FILE: null,
    });
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
  };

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
                  <th key={index} {...column.getHeaderProps()}>
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <thead>
            <tr>
              <th className="text-center"> Agency Name</th>
              <th className="text-center">Agency Email</th>
              <th className="text-center">Agency Desc</th>
              <th className="text-center">Address</th>
              <th className="text-center">Contact Person</th>
              <th className="text-center">Phone No.</th>
              <th className="text-center">View Agency Attachment</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row, i) => {
              prepareRow(row);
              console.log(row, i);
              return (
                <tr key={i} {...row.getRowProps()}>
                  {row.cells.map((cell, i) => {
                    return (
                      <td
                        key={i}ion
                        className="text-center p-3"
                        {...cell.getCellProps()}
                      >
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                  <td className={styles.ListviewMain}>
                    <button onClick={() => { handlepreview(row.original, i) }}>
                      <Image width={18} height={18} src="/card/images/Viewdetails.svg" alt="img" />
                            <small>View Agency Details</small>
                    </button>
                  </td>
                  <td className={styles.ListviewMain}>
                    <div
                      className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}
                    >
                      <button
                        onClick={() => Deleteaction(row.values.AGENCY_NAME)}
                      >
                        <Image
                          alt="Image"
                          height={25}
                          width={25}
                          src="/card/images/delete-red.svg"
                        />
                        <span
                          className={styles.tooltiptext}
                          style={{ marginLeft: "-35px" }}
                        >
                          Delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {NewUserData.length == 0 && Loading.enable == false ? (
          <table className="noDataText mb-3">
            <thead>
              <tr>
                <th>No Data Available</th>
              </tr>
            </thead>
          </table>
        ) : null}
        <div className="paginationMain">
          <ul className="pagination d-flex align-items-center justify-content-end">
            <li className="PageItems">
              Items per page:{" "}
              <select
                className="text-center"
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
                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg"/>
              </a>
            </li>
            <li className="paginationNext pageNav" onClick={() => nextPage()}>
              <a className="page-link">
                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg"/>
              </a>
            </li>
          </ul>
        </div>
      </div>
    );
  }
  const columns = React.useMemo(
    () => [
      {
        Header: "1",
        columns: [
          { Header: "Agency Name", accessor: "AGENCY_NAME" },
          { Header: " Agency Email", accessor: "EMAIL" },
          { Header: "Agency Desc", accessor: "AGENCY_DESC" },
          { Header: "Address", accessor: "ADDRESS" },
          { Header: "Contact Person", accessor: "CONTACT_PERSON" },
          { Header: "Phone No.", accessor: "PHONE" },
        ],
      },
    ],
    []
  );

  const handleDropdownChange = (e) => {
    setSelectedOption(e.target.value);
  };
  const handleSearchInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue.length <= 20) {
      setSearchTerm(inputValue);
    } else {
      setSearchTerm(inputValue.slice(0, 20));
    }
  };
  const filterData = () => {
    return NewUserData.filter((item) => {
      console.log(selectedOption);
      return selectedOption
        ? item[selectedOption]
          ? String(item[selectedOption])
              .toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            String(item[selectedOption]).includes(searchTerm)
          : item[selectedOption] === ""
        : true;
    });
  };

  const filteredData = filterData();

  return (
    <div>
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Agency-Creation</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper mt-2 mx-3">
          <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
            <div className="acknowledgement">
              <h4>DEPARTMENT LOGIN USER</h4>
            </div>
            <div className="documentsTable pageTableMain pageTableContainer">
              <Row>
                <Col lg={4} md={6} sm={12} className="d-flex">
                  <div className={styles.searchdropdown}>
                    <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true}/>
                  </div>
                  <div className={styles.searchBar}>
                    <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange}/>
                  </div>
                </Col>
                <Col lg={6} sm={12}></Col>
                <Col lg={2} md={3} sm={12}>
                  <div className=" my-2 d-flex justify-content-end">
                    <Button btnName={"CREATE NEW"} type={"button"} onClick={openModal}/>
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
      <Modal show={showModal} onHide={closeModal} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>CREATE DEPARTMENT LOGIN USER</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pb-2">
          <div className="d-flex flex-column gap-3">
            <TableInputText required={true} type={"text"} onChange={OnChange} name={"AGENCY_NAME"} label={"AGENCY NAME"} errorMessage={""} value={agencyDetails.AGENCY_NAME} maxLength={30}/>
            <TableInputText required={true} type={"text"} onChange={OnChange} name={"EMAIL"} label={"AGENCY EMAIL"} errorMessage={""} value={agencyDetails.EMAIL} maxLength={40}/>
            <TableInputText required={true} type={"text"} onChange={OnChange} name={"AGENCY_DESC"} label={"AGENCY DESC"} errorMessage={""} value={agencyDetails.AGENCY_DESC} splChar={false} maxLength={40}/>
            <TableInputText required={true} type={"text"} onChange={OnChange} name={"ADDRESS"} label={"ADDRESS"} errorMessage={""} value={agencyDetails.ADDRESS} autoComplete={false} maxLength={50} splChar={false}/>
            <TableInputText required={true} type={"text"} onChange={OnChange} name={"CONTACT_PERSON"} label={"CONTACT PERSON"} errorMessage={""} value={agencyDetails.CONTACT_PERSON} maxLength={40} splChar={false}/>
            <TableInputText required={true} type={"number"} onChange={OnChange} name={"PHONE"} label={"Phone Number"} errorMessage={""} maxLength={10} splChar={false} value={agencyDetails.PHONE}/>
            {/* <TableInputText required={false} type={"file"} onChange={handleFileChange} name={"PDF_FILE"} label={"Upload File"} errorMessage={"fileError "} accept={"application/pdf"}/> */}
            <div className={styles.inputGroup}>
              <label>UPLOAD PDF FILE</label>
              <input
                type="file"
                name="PDF_FILE"
                accept=".pdf"
                onChange={handleFileChange}
              />
              {fileError && <span className="error">{fileError}</span>}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-center mb-3">
          <BootstrapButton className={stylesBtn.button} style={{ backgroundColor: "#274c77" }} variant="primary" onClick={AddNewUser}>Save</BootstrapButton>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
export default UserLogin;