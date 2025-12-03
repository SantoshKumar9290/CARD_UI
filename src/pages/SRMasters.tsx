import React, { useEffect, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import stylesBtn from '../styles/components/Button.module.scss';
import { Col, Modal, Row, Button as BootstrapButton, Tab } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ShowAlert, ShowConfirmAlert } from "../GenericFunctions";
import Button from "../components/Button";
import { UseCreateNewSR, UseDeleteSRCode, UseGetDRCodes, UseGetDRMaster, UseGetDigCode, UseGetNewSRCode, UseGetSRMasters } from "../axios";
import TableInputText from "../components/TableInputText";
import { useAppSelector } from "../redux/hooks";

const SRMasters = () => {
    const [selectedOption, setSelectedOption] = useState("SR_CD");
    const [searchTerm, setSearchTerm] = useState("");
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory);
    const [SRMasterList, setSRMasterList] = useState<any>([])
    const [DigList, setDigList] = useState([]);
    const [DrList, setDrList] = useState([]);
    const [SrList, setSrList] = useState([]);
    const [SRDetails, setSRDetails] = useState({ DIG_CD: "", DR_CD: "", SR_NAME: "", SR_EMAIL: "", IP_ADDRESS: "", IP_FROM: "", IP_TO: "", PHONE_NO: "", SR_CD: "" });
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallGetSRMasters();
        }
    }, [])

    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            const prohData = ConfirmPopup.passData
            ClearConfirmAlert();
            handleDelete(prohData);
        }
    }, [ConfirmPopup])

    const Deleteaction = (SR_CD) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete SR_CD: ${SR_CD}?`, ["YES", "NO"], "delete", `${SR_CD}`);
    }

    const OnChange = async (event) => {
        let tempDetails = { ...SRDetails };
        let addName = event.target.name;
        let addValue = event.target.value;

        if (addName == "DIG_CD") {
            await CallGetDrList(addValue);
        }
        if (addName === "DR_CD") {
            let SR_CD = await CallGetNewSRCode(addValue);
            if (SR_CD) {
                tempDetails = { ...tempDetails, SR_CD: SR_CD[0]?.SR_CD || "" };
            }
        }
        if (addName === "SR_EMAIL") {
            addValue = addValue.replace(/[~`|\\]/g, "");
            if (addValue.endsWith('@')) {
                addValue += "igrs.ap.gov.in";
            }
            if (event.nativeEvent.inputType === "deleteContentBackward") {
                if (addValue.endsWith("igrs.ap.gov.in")) {
                    addValue = addValue.slice(0, -"igrs.ap.gov.in".length);
                } else if (addValue.endsWith("@igrs.ap.gov.in")) {
                    addValue = addValue.slice(0, -"@igrs.ap.gov.in".length);
                }
            }
            tempDetails = { ...tempDetails, [addName]: addValue };
        }
        if (addName === "SR_NAME") {
            addValue = addValue.toUpperCase().replace(/[@~`|\\]/g, "");
        }
        if (addName === "IP_ADDRESS") {
            const numericRegex = /^[0-9.]*$/;
            const dotCount = (addValue.match(/\./g) || []).length;

            if (!numericRegex.test(addValue) || dotCount > 3 || addValue.startsWith(".")) {
                ShowAlert(false, "Please enter a valid IP Address.", "");
                return;
            }
        }

        setSRDetails({ ...tempDetails, [addName]: addValue })
    };

    const CallGetSRMasters = async () => {
        let result: any = await CallingAxios(UseGetSRMasters());
        if (result.status) {
            setSRMasterList(result.data)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallGetDIGCodes = async () => {
        let result: any = await CallingAxios(UseGetDigCode());
        if (result.status) {
            setDigList(result.data)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallGetDrList = async (DIG_CD) => {
        let result = await CallingAxios(UseGetDRMaster(DIG_CD))
        if (result.status) {
            setDrList(result.data);
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetNewSRCode = async (DR_CD) => {
        let result: any = await CallingAxios(UseGetNewSRCode(DR_CD));
        if (result.status) {
            setSrList(result.data);
            return result.data;
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const AddNewSR = async () => {
        if (!SRDetails.DIG_CD || !SRDetails.DR_CD || !SRDetails.SR_CD || !SRDetails.SR_NAME || !SRDetails.SR_EMAIL || !SRDetails.IP_ADDRESS || !SRDetails.IP_FROM || !SRDetails.IP_TO || !SRDetails.PHONE_NO) {
            ShowAlert(false, "Please fill in all fields.", "");
            return;
        }
        if (SRDetails.PHONE_NO.length !== 10) {
            ShowAlert(false, "Phone number must be 10 digits long.", "");
            return;
        }
        if (SRDetails.IP_TO <= SRDetails.IP_FROM) {
            ShowAlert(false, "IP_TO must be greater than IP_FROM", "");
            return;
        }
        if (!SRDetails.SR_EMAIL.endsWith('@igrs.ap.gov.in')) {
            ShowAlert(false, "SR Email must include the @igrs.ap.gov.in domain.", "");
            return;
        }
        if (SRDetails.SR_EMAIL.startsWith('@')) {
            ShowAlert(false, "SR Email should not start with '@'.", "");
            return;
        }
        
        let Calldata = {
            DIG_CD: SRDetails.DIG_CD,
            DR_CD: SRDetails.DR_CD,
            SR_CD: SRDetails.SR_CD,
            SR_NAME: SRDetails.SR_NAME,
            SR_EMAIL: SRDetails.SR_EMAIL,
            IP_ADDRESS: SRDetails.IP_ADDRESS,
            IP_FROM: SRDetails.IP_FROM,
            IP_TO: SRDetails.IP_TO,
            PHONE_NO: SRDetails.PHONE_NO,
        }
        let result = await CallingAxios(UseCreateNewSR(Calldata))
        if (result.status) {
            ShowAlert(true, `Created New ${SRDetails.SR_CD} SR Code successfully`, "");
            // setSRDetails({ DIG_CD: "", DR_CD: "", SR_NAME: "", SR_EMAIL: "", IP_ADDRESS: "", IP_FROM: "", IP_TO: "", PHONE_NO: "", SR_CD: "" });
            setShowModal(false);
            CallGetSRMasters();
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    const handleDelete = async (rowData) => {
        const result = await CallingAxios(UseDeleteSRCode({ SR_CD: rowData }));
        if (result.status) {
            setSRMasterList(prevList => prevList.filter(item => item.SR_CD !== rowData))
            ShowAlert(true, `Deleted ${rowData} SR Code successfully`, "");
            CallGetSRMasters();
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    const openModal = () => {
        setSRDetails({ DIG_CD: "", DR_CD: "", SR_NAME: "", SR_EMAIL: "", IP_ADDRESS: "", IP_FROM: "", IP_TO: "", PHONE_NO: "", SR_CD: "" });
        CallGetDIGCodes();
        setShowModal(true);
    };

    const closeModal = () => { setShowModal(false); };

    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length <= 20) {
            setSearchTerm(inputValue);
        } else {
            setSearchTerm(inputValue.slice(0, 20));
        }
    };

    function TableAmmend({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
        } = useTable(
            { columns, data, initialState: { pageIndex: 0, pageSize: 5 }, }, usePagination
        );

        return (
            <div className="tableWithPagination">
                <table
                    className="tableData listData tableheadBg table"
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
                            <th className="text-center">SR Code</th>
                            <th className="text-center">SR Name</th>
                            <th className="text-center">SR Email</th>
                            <th className="text-center">DR Code</th>
                            <th className="text-center">DIG Code</th>
                            <th className="text-center">IP Address</th>
                            <th className="text-center">IP From</th>
                            <th className="text-center">IP To</th>
                            <th className="text-center">Phone No</th>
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
                                            <td key={i} className="text-center p-2" {...cell.getCellProps()}>
                                                {cell.render("Cell")}
                                            </td>
                                        );
                                    })}
                                    <td className={styles.ListviewMain}>
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                                            <button onClick={() => Deleteaction(row.values.SR_CD)}>
                                                <Image alt="Image" height={25} width={25} src="/card/images/delete-red.svg" />
                                                <span className={styles.tooltiptext} style={{ marginLeft: "-35px" }}>Delete</span>
                                            </button>
                                        </div>
                                    </td>

                                </tr>
                            );
                        })}
                    </tbody>
                </table>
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
    const columns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    { Header: "SR Code", accessor: "SR_CD", },
                    { Header: "SR Name", accessor: "SR_NAME", },
                    { Header: "SR Email", accessor: "SR_EMAIL", },
                    { Header: "DR Code", accessor: "DR_CD", },
                    { Header: "DIG Code", accessor: "DIG_CD", },
                    { Header: "IP Address", accessor: "IP_ADDRESS", },
                    { Header: "IP From", accessor: "IP_FROM", },
                    { Header: "IP To", accessor: "IP_TO", },
                    { Header: "Phone No", accessor: "PHONE_NO", },
                ],
            },
        ], []);

    const filterData = () => {
        return SRMasterList.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
        });
    };
    const filteredData = filterData();

    const DigOptions = DigList.map(option => ({
        ...option,
        DigNames: `${option.DIG_CD} - ${option.DIG_NAME}`
    }));

    const DrOptions = DrList.map(option => ({
        ...option,
        DrNames: `${option.DR_CD} - ${option.DR_NAME}`
    })).sort((a, b) => a.DrNames.localeCompare(b.DrNames));

    return (
        <div >
            <div className="pageMainWrap innerpage" >
                <Head>
                    <title>SR-Masters - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper mt-2 mx-3">
                    <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                        <div className="acknowledgement">
                            <h4>SR Masters</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row >
                                <Col lg={4} md={6} sm={12} className="d-flex">
                                    <div className={styles.searchdropdown}>
                                        <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                                    </div>
                                    <div className={styles.searchBar}>
                                        <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                    </div>
                                </Col>
                                <Col lg={6} sm={12}></Col>
                                <Col lg={2} md={3} sm={12}>
                                    <div className=" my-2 d-flex justify-content-end">
                                        <Button btnName={"ADD NEW"} type={"button"} onClick={openModal} />
                                    </div>
                                </Col>

                            </Row>
                            <div className="table-responsive">
                                <TableAmmend columns={columns} data={filteredData} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal show={showModal} onHide={closeModal} backdrop="static">
                <Modal.Header closeButton>
                    <Modal.Title>Add New SR Master</Modal.Title>
                </Modal.Header>
                <Modal.Body className="pb-2">
                    <div className="d-flex flex-column gap-2">
                        <TableDropDown required={true} onChange={OnChange} options={DigOptions} name={"DIG_CD"} value={SRDetails.DIG_CD} keyName={"DigNames"} label={"DIG Code"} errorMessage={""} keyValue={"DIG_CD"} />
                        <TableDropDown required={true} onChange={OnChange} options={DrOptions} name={"DR_CD"} value={SRDetails.DR_CD} keyName={"DrNames"} label={"DR Code"} errorMessage={""} keyValue={"DR_CD"} />
                        <TableInputText disabled={true} required={true} type={"text"} onChange={OnChange} name={"SR_CD"} label={"SR Code"} errorMessage={""} value={SRDetails.SR_CD} maxLength={4}/>
                        <TableInputText required={true} type={"text"} onChange={OnChange} name={"SR_NAME"} label={"SR Name"} errorMessage={""} value={SRDetails.SR_NAME} autoComplete={false} maxLength={30} splChar={false} txtNum={false} dot={false}/>
                        <TableInputText required={true} type={"text"} onChange={OnChange} name={"SR_EMAIL"} label={"SR Email"} errorMessage={""} value={SRDetails.SR_EMAIL} autoComplete={false} maxLength={100} splChar={true} />
                        {/* <span >@igrs.ap.gov.in</span> */}
                        <TableInputText required={true} type={"text"} onChange={OnChange} name={"IP_ADDRESS"} label={"IP Address"} errorMessage={""} value={SRDetails.IP_ADDRESS} splChar={false} maxLength={15} />
                        <Row>
                            <Col lg={6} >
                                <TableInputText required={true} type={"number"} onChange={OnChange} name={"IP_FROM"} label={"IP From"} errorMessage={""} value={SRDetails.IP_FROM} maxLength={3} splChar={false} />
                            </Col>
                            <Col lg={6}>
                                <TableInputText required={true} type={"number"} onChange={OnChange} name={"IP_TO"} label={"IP To"} errorMessage={""} value={SRDetails.IP_TO} maxLength={3} splChar={false} />
                            </Col>
                        </Row>
                        <TableInputText required={true} type={"number"} onChange={OnChange} name={"PHONE_NO"} label={"Phone Number"} errorMessage={""} maxLength={10} splChar={false} value={SRDetails.PHONE_NO} />
                    </div>
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-center mb-3">
                    <BootstrapButton className={stylesBtn.button} style={{ backgroundColor: "#274c77" }} variant="primary" onClick={AddNewSR}>Save</BootstrapButton>
                </Modal.Footer>
            </Modal>
            {/* <pre>{JSON.stringify(DigList, null, 2)}</pre> */}
        </div>
    );
}
export default SRMasters;