import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import { Col, Row } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ClearInputPopup, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../GenericFunctions";
import Button from "../components/Button";
import { UseDeleteLocalBody, UseGetLocalBody, UseSaveLocalBodyCreation } from "../axios";
import { useAppSelector } from "../redux/hooks";

const Localbody = () => {
    const [selectedOption, setSelectedOption] = useState("LOCAL_BODY_CODE");
    const [searchTerm, setSearchTerm] = useState("");
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory);
    const Loading = useAppSelector((state) => state.common.Loading);
    const [LocalBodyList, setLocalBodyList] = useState<any>([])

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
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallGetLocalBody();
        }
    }, [])

    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "LocalBodyDetails") {
            // let result = InputPopupMemory.result;
            let result = {...InputPopupMemory.result};
            result.LOCAL_BODY_DESC = result.LOCAL_BODY_DESC ? `${result.LOCAL_BODY_DESC}`.toUpperCase() : '';
            CallSaveLocalBodyCreation(result)
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            const localBodyData = ConfirmPopup.passData
            ClearConfirmAlert();
            handleDelete(localBodyData);
        }
    }, [ConfirmPopup])
 
    const Deleteaction = (LOCAL_BODY_CODE) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete LOCAL BODY CODE: ${LOCAL_BODY_CODE}?`, ["YES", "NO"], "delete", `${LOCAL_BODY_CODE}`);
    }

    const CallGetLocalBody = async () => {
        let result: any = await CallingAxios(UseGetLocalBody());
        console.log(result);
        if (result.status) {
            setLocalBodyList(result.data)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallSaveLocalBodyCreation = async (localBodydata) => {
        const lastLocalCode = LocalBodyList.reduce((maxCode, item) => Math.max(maxCode, item.LOCAL_BODY_CODE), 0);
        const newLocalCode = lastLocalCode + 1;

        let data = {
            LOCAL_BODY_CODE: newLocalCode,
            LOCAL_BODY_DESC: localBodydata.LOCAL_BODY_DESC,
        }
        let result = await CallingAxios(UseSaveLocalBodyCreation(data))
        if (result.status) {
            setLocalBodyList(prevList => [...prevList, data]);
            ShowAlert(true, `Added Local Body Data successfully: LOCAL BODY CODE - ${newLocalCode}, LOCAL BODY DESC - ${localBodydata.LOCAL_BODY_DESC}`, "");
        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const handleDelete = async (localBodyData) => {
        const result = await UseDeleteLocalBody({ LOCAL_BODY_CODE: localBodyData });

        if (result.status) {
            setLocalBodyList(prevList => prevList.filter(item => item.LOCAL_BODY_CODE !== localBodyData));
            ShowAlert(true, `Deleted ${localBodyData} Local Body Data successfully`, "");
            CallGetLocalBody();
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    const OnclickAccept = async (LocalBodyList) => {
        let inputs = [
            // { name: "LOCAL_BODY_CODE", type: "number", label: "Local Body Code", required: true },
            { name: "LOCAL_BODY_DESC", type: "text", label: "Local Body Description", required: true, maxLength: 50, txtNum: false, dot: false},
        ];
        ShowInputPopup("New Local Body Entry", inputs, "LocalBodyDetails", LocalBodyList);
    }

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
                            <th className="text-center">Local Body Code</th>
                            <th className="text-center">Local Body Description</th>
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
                                            <button onClick={() => { Deleteaction(row.values.LOCAL_BODY_CODE) }}>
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
                {(LocalBodyList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
                <div className="paginationMain">
                    <ul className="pagination d-flex align-items-center justify-content-end">
                        <li className="PageItems">
                            Items per page:
                            <select className="text-center"
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                }}>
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
                    { Header: "Local Body Code", accessor: "LOCAL_BODY_CODE", },
                    { Header: "Local Body Description", accessor: "LOCAL_BODY_DESC", },
                ],
            },
        ],
        []
    );

    const filterData = () => {
        return LocalBodyList.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) || String(item[selectedOption]).includes(searchTerm) : item[selectedOption] === "" : true;
        });
    };
    const filteredData = filterData();

    return (
        <div >
            <div className="pageMainWrap innerpage" >
                <Head>
                    <title>Local Body - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper mt-2 mx-3">
                    <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                        <div className="acknowledgement">
                            <h4>Local Body</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row>
                                <Col lg={4} md={6} sm={12} className="d-flex my-2">
                                    <div className={styles.searchdropdown}>
                                        <TableDropDown required={false} onChange={handleDropdownChange} options={columns[0].columns} name={""} value={selectedOption} keyName={"Header"} label={"Select Option"} errorMessage={""} keyValue={"accessor"} removeRoundBoundary={true} />
                                    </div>
                                    <div className={styles.searchBar}>
                                        <input type="text" className={styles.searchBarInput} placeholder="Search..." value={searchTerm} onChange={handleSearchInputChange} />
                                    </div>
                                </Col>
                                <Col lg={6} md={12} sm={12}></Col>
                                <Col lg={2} md={3} sm={12}>
                                    <div className=" my-2 d-flex justify-content-end">
                                        <Button btnName={"ADD NEW"} type={"button"} onClick={OnclickAccept} />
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
            {/* <pre>{JSON.stringify(LocalBodyList, null, 2)}</pre> */}
        </div>
    );
}
export default Localbody;
