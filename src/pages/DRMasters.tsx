import React, { useEffect, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ShowAlert, ShowConfirmAlert } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import { UseCreateNewDR, UseGetDRLanding, UseGetDRMaster, UseGetDigCodes } from "../axios";
import instance from "../redux/api";
import { Col, Modal, Row, Button as BootstrapButton } from "react-bootstrap";
import TableInputText from "../components/TableInputText";
import Button from "../components/Button";

function DRMasters() {
    const [DRLanding, setDRLanding] = useState([])
    const [selectedOption, setSelectedOption] = useState("DIG_CD");
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [DrDetails, setDrDetails] = useState({ DR_NAME: "", DR_EMAIL: "", PHONE_NO: "", DIG_CD: "", NewDrCode: "" })
    const [Drlist, setDrlist] = useState([]);
    const [DigList, setDigList] = useState([])
    const Loading = useAppSelector((state) => state.common.Loading);
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            DRMasterData();
        }
    }, [])


    const openModal = () => {
        setDrDetails({ DR_NAME: "", DR_EMAIL: "", PHONE_NO: "", DIG_CD: "", NewDrCode: "" });
        GetDigCodes();
        setShowModal(true);
    };
    const closeModal = () => { setShowModal(false); };
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory)
    const handleDropdownChange = (e) => { setSelectedOption(e.target.value); };
    const handleSearchInputChange = (e) => {
        const inputValue = e.target.value;
        if (inputValue.length <= 20) {
            setSearchTerm(inputValue);
        } else {
            setSearchTerm(inputValue.slice(0, 20));
        }
    };

    useEffect(() => {
        DRMasterData();
        GetDigCodes();
    }, []);

    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            const DRCode = ConfirmPopup.passData
            console.log("result", DRCode)
            ClearConfirmAlert();
            DeleteDr(DRCode);
        }
    }, [ConfirmPopup])
    const Deleteaction = (DR_CD) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete DR Code: ${DR_CD} ${DrDetails.DR_NAME}?`, ["YES", "NO"], "delete", `${DR_CD}`);
    }
    const formattedOptions = DigList.map(option => ({
        ...option,
        formattedLabel: `${option.DIG_CD} - ${option.DIG_NAME}`
    }));

    const OnChange = async (event) => {
        let tempDetails = { ...DrDetails };
        let addName = event.target.name;
        let addValue = event.target.value;
        if (addName === "DR_NAME") {
            addValue = addValue.toUpperCase().replace(/[@~`\|]/g, "").trim();
        }
        if (addName == "DIG_CD") {
            let NewDrCode = await CallGetDrList(addValue)
            if (NewDrCode) {
                tempDetails = { ...tempDetails, NewDrCode: NewDrCode }
            }
        }
        if (addName === "DR_EMAIL") {
            if (!/^[a-z@.]*$/.test(addValue)) {
                return;
            }
            // Limit to one "@" symbol 
            const atSymbolCount = (addValue.match(/@/g) || []).length;
            if (atSymbolCount > 1) {
                return;
            }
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
        }
        //  valdation to Allow  6, 7, 8, and 9 for PHONE_NO
        if (addName === "PHONE_NO" && !/^[6789]*$/.test(addValue)) {
            return;
        }
        setDrDetails({ ...tempDetails, [addName]: addValue })
    };


    const DRMasterData = async () => {
        let result: any = await CallingAxios(UseGetDRLanding());
        console.log(result);
        if (result.status) {
            setDRLanding(result.data)
        }
        else { ShowAlert(false, result.message, ""); }
    }
    const GetDigCodes = async () => {
        let result = await CallingAxios(UseGetDigCodes(""));
        if (result.status) {
            setDigList(result.data);
        } else {
            ShowAlert(false, result.message, "");
        }
    };
    const CallGetDrList = async (DIG_CD) => {
        let result = await CallingAxios(UseGetDRMaster(DIG_CD))
        if (result.status) {
            setDrlist(result.data);
            let NewCode = NewCodeGenerator(result.data)
            return NewCode
        }
        else {
            return false;
        }
    }


    const AddNewDR = async () => {
        if (!DrDetails.DIG_CD || !DrDetails.DR_NAME || !DrDetails.DR_EMAIL || !DrDetails.PHONE_NO) {
            ShowAlert(false, "Please fill in all fields.", "");
            return;
        }
        if (DrDetails.PHONE_NO.length !== 10) {
            ShowAlert(false, "Please Enter Valid Phone Number.", "");
            return;
        }
        if (DrDetails.DR_NAME.length < 3) {
            ShowAlert(false, "DR Name must be at least 3 characters.", "");
            return;
        }
        // if (DrDetails.DR_EMAIL.startsWith('@')) {
        //     ShowAlert(false, "DR Email cannot start with '@'.", "");
        //     return;
        // }
        // const atSymbolCount = (DrDetails.DR_EMAIL.match(/@/g) || []).length;
        // if (atSymbolCount !== 1) {
        //     ShowAlert(false, "DR Email must contain only one '@' symbol.", "");
        //     return;
        // }
        // if (!DrDetails.DR_EMAIL.endsWith('@igrs.ap.gov.in')) {
        //     ShowAlert(false, "DR Email must include the @igrs.ap.gov.in at the end.", "");
        //     return;
        // }
        const atSymbolCount = (DrDetails.DR_EMAIL.match(/@/g) || []).length;
        if (DrDetails.DR_EMAIL.startsWith('@') || atSymbolCount !== 1 || !DrDetails.DR_EMAIL.endsWith('@igrs.ap.gov.in')) {
            ShowAlert(false, "Please Enter Valid Email.", "");
            return;
        }
        const drEmail = DrDetails.DR_EMAIL + "@igrs.ap.gov.in";
        let Calldata = {
            DIG_CD: DrDetails.DIG_CD,
            DR_CD: DrDetails.NewDrCode,
            DR_NAME: DrDetails.DR_NAME,
            DR_EMAIL: drEmail,
            PHONE_NO: DrDetails.PHONE_NO,
        }
        let result = await CallingAxios(UseCreateNewDR(Calldata))
        if (result.status) {
            setDrDetails({ DR_NAME: "", DR_EMAIL: "", PHONE_NO: "", DIG_CD: "", NewDrCode: "" });
            ShowAlert(true, ` New DR ${DrDetails.NewDrCode} Add Successfully`, "");
            DRMasterData();
            setShowModal(false);
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    const NewCodeGenerator = (data) => {
        let Alist = [];
        let Blist = [];
        let FinalResult = "";
        data.map(x => {
            if (x.DR_CD) {
                let codes = x.DR_CD.split("_");
                Alist.push(Number(codes[0]));
            }
        })
        let MaxNumA = Math.max(...Alist);
        data.map(x => {
            let codes = x.DR_CD.split("_");
            if (codes[0] == MaxNumA) { Blist.push(Number(codes[1])); }
        })
        let MaxNumB = Math.max(...Blist);
        // if (MaxNumB == 9) { FinalResult = String(MaxNumA + 1) + "_1" }
        // else { FinalResult = String(MaxNumA) + "_" + String(MaxNumB + 1) }
        if (MaxNumB == 9) {
            FinalResult = `${(MaxNumA + 1).toString().padStart(2, '0')}_1`; // Add leading zero to MaxNumA
        } else {
            FinalResult = `${MaxNumA.toString().padStart(2, '0')}_${(MaxNumB + 1).toString()}`; // Add leading zeros to MaxNumA and MaxNumB
        }
        return FinalResult;
    }

    // const DeleteDrByCode = async (DR_CD) => {
    //     try {
    //         // window.alert("Action")
    //         const response = await instance.delete(`/cardMaster/delete?DR_CD=${DR_CD}`);
    //         return response.data;
    //     } catch (error) {
    //         console.error("Error deleting doctor:", error);
    //         return {
    //             message: error.response?.data?.message || 'Server error',
    //             status: false
    //         };
    //     }
    // };
    // const DeleteDr = async (DR_CD) => {
    //     const deleteResult = await CallingAxios(DeleteDrByCode(DR_CD))
    //     if (deleteResult.status) {
    //         ShowAlert(true, "DR Deleted Succesfully", "")
    //         DRMasterData();
    //     } else {
    //         ShowAlert(false, deleteResult.message, "");
    //     }
    // };
    const DeleteDr = async (DR_CODE) => {
        try {
            const response = await instance.delete(`/cardMaster/delete?DR_CD=${DR_CODE}`);
            const deleteResult = response.data;
            if (deleteResult.status) {
                setDRLanding(prevList => prevList.filter(item => item.DR_CODE !== DR_CODE));
                ShowAlert(true, ` DR ${DR_CODE} Deleted Successfully`, "");
                DRMasterData();
            } else {
                ShowAlert(false, deleteResult.message, "");
            }
        } catch (error) {
            console.error("Error deleting doctor:", error);
            ShowAlert(false, error.response?.data?.message || 'Server error', "");
        }
    };
    function TableAmmend({ columns, data }) {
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
        // Render the UI for your table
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
                            <th className="text-center">DIG Code</th>
                            <th className="text-center">DR Code</th>
                            <th className="text-center">DR Name</th>
                            <th className="text-center">DR Email</th>
                            <th className="text-center">Phone No.</th>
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
                                            <button onClick={() => Deleteaction(row.values.DR_CD)}>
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
                {(DRLanding.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
                        // disabled={!canPreviousPage}
                        >
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li
                            className="paginationNext pageNav"
                            onClick={() => nextPage()}
                        // disabled={!canNextPage}
                        >
                            <a className="page-link">
                                <Image alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div >
        );
    }
    const columnsAmmend = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    { Header: "DIG Code", accessor: "DIG_CD", },
                    { Header: "DR Code", accessor: "DR_CD", },
                    { Header: "DR Name", accessor: "DR_NAME", },
                    { Header: "DR Email", accessor: "DR_EMAIL", },
                    { Header: "Phone No.", accessor: "PHONE_NO", },
                ],
            },
        ],
        []
    );
    const filterData = () => {
        return DRLanding.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };
    const filteredData = filterData();
    return (
        <div>
            <div >
                <div >
                    <div className="pageMainWrap innerpage" >
                        <Head>
                            <title>DR Masters - CARD</title>
                            <meta name="description" content="login" />
                            <link rel="icon" href="/card/images/APGovtLogo.png" />
                        </Head>
                        <div className="mainWrapper mt-2 mx-3">
                            <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                                <div className="acknowledgement">
                                    <h4>District Registrar</h4>
                                </div>
                                <div className="documentsTable pageTableMain pageTableContainer">
                                    <Row >
                                        <Col lg={4} md={6} sm={12} className="d-flex my-1">
                                            <div className={styles.searchdropdown}>
                                                <TableDropDown required={false} onChange={handleDropdownChange} options={columnsAmmend[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                                            </div>
                                            <div className={styles.searchBar}>
                                                <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                            </div>
                                        </Col>
                                        {/* <Col lg={5} md={12} sm={12}></Col>
                                        <Col lg={3} md={3} sm={12}>
                                            <div className="pageNextBtn mb-1">
                                                <Button className="next" onClick={openModal}>Add New</Button>
                                            </div>
                                        </Col> */}
                                        <Col lg={6} md={12} sm={12}></Col>
                                        <Col lg={2} md={3} sm={12}>
                                            <div className=" my-2 d-flex justify-content-end">
                                                <Button btnName={"ADD NEW"} type={"button"} onClick={openModal} />
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="table-responsive">
                                        <TableAmmend columns={columnsAmmend} data={filteredData} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal show={showModal} onHide={closeModal} className="mt-5" backdrop="static">
                <Modal.Header closeButton>
                    <Modal.Title>Create New District Registrar</Modal.Title>
                </Modal.Header>
                <Modal.Body className="pb-1">
                    <div className="d-flex flex-column gap-1">
                        <div >
                            <div className='mb-3'><TableDropDown required={true} onChange={OnChange} name={"DIG_CD"} value={DrDetails.DIG_CD} keyName={"formattedLabel"} label={"DIG Code"} errorMessage={""} keyValue={"DIG_CD"} removeRoundBoundary={false} options={formattedOptions} /></div>
                            <div className='mb-3'><TableInputText type="text" name="NewDrCode" label={"DR Code"} required={true} disabled={true} value={DrDetails.NewDrCode} onChange={OnChange} errorMessage={""} /></div>
                            <div className='mb-3'><TableInputText type="text" name="DR_NAME" label={"DR Name"} required={true} disabled={false} value={DrDetails.DR_NAME} onChange={OnChange} txtNum={false} splChar={false} maxLength={100}  errorMessage={""} /></div>
                            <div className='mb-3'><TableInputText type="text" name="DR_EMAIL" label={"DR Email"} required={true} disabled={false} value={DrDetails.DR_EMAIL} onChange={OnChange} maxLength={80} emailSplChar={true} errorMessage={""} /></div>
                            <div className='mb-3'><TableInputText type="number" name="PHONE_NO" label={" Phone No"} required={true} disabled={false} value={DrDetails.PHONE_NO} onChange={OnChange} maxLength={10} splChar={false} dot={false} errorMessage={""} /></div>
                            {/* <div className='mb-1'> <button type="button" className="next mb-3" onClick={AddNewDR} >Submit</button></div> */}
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-center mb-3">
                    <BootstrapButton style={{ backgroundColor: "#274c77" }} variant="primary" onClick={AddNewDR} >Submit</BootstrapButton>
                </Modal.Footer>
            </Modal>
            {/* <pre>{JSON.stringify(DRLanding, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(DigList, null, 2)}</pre> */}
        </div>
    );
}
export default DRMasters;
