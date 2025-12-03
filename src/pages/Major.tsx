import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import {Col, Row } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearInputPopup, Loading, ShowAlert, ShowInputPopup } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import Link from "next/link";
import { UseSaveMajor, useGetMajorlist } from "../axios";
import Button from "../components/Button";

const Major = () => {
    const [Major, setmajor] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("TRAN_MAJ_CODE");
    const [searchTerm, setSearchTerm] = useState("");
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const Loading = useAppSelector((state) => state.common.Loading);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallPendingMajor()
        }
    }, [])
    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "MajorDocDetails") {
            let result = InputPopupMemory.result;
            CallSaveMajor(result)
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    const OnclickAccept = async (filteredData) => {
        let inputs = [
            { name: "TRAN_DESC", type: "text", label: "Description", maxLength: 50, required: true, txtNum: false },
        ];
        ShowInputPopup("Add Major Type", inputs, "MajorDocDetails", filteredData);
    }

    const CallPendingMajor = async () => {
        let result: any = await CallingAxios(useGetMajorlist());
        console.log(result);
        if (result.status) {
            const sortedData = result.data
                .sort((a, b) => a.TRAN_MAJ_CODE - b.TRAN_MAJ_CODE);
            setmajor(sortedData)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallSaveMajor = async (Penjobs) => {
        const lastJobCode = Major.reduce((maxCode, item) => Math.max(maxCode, item.TRAN_MAJ_CODE), 0);
        const newJobCode = lastJobCode + 1;
        let Calldata = {
            TRAN_MAJ_CODE: newJobCode,
            TRAN_DESC: Penjobs.TRAN_DESC,
        }
        let result = await CallingAxios(UseSaveMajor(Calldata))
        if (result.status) {
            ShowAlert(true, `Major Document saved Successfully: Major CODE - ${newJobCode}, Major DESC - ${Penjobs.TRAN_DESC}`, "");
            CallPendingMajor();
        }
        else { ShowAlert(false, result.message, ""); }
    }


    function TableMajor({ columns, data }) {
        const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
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
                            <th className="text-center">TRAN Major Code</th>
                            <th className="text-center">TRAN DESC</th>
                            <th className="text-center">Actions</th>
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
                                    <td className="text-center">
                                        <Link href={`/Minor/${row.original.TRAN_MAJ_CODE}`}>
                                            {/* <div className="my-2 d-flex justify-content-center">
                                                <button className="Verifybtn">Add</button>
                                                <Button btnName={"ADD"} type={"button"}/>
                                            </div> */}
                                            <div className="mx-2">
                                                <button className="Verifybtn">ADD</button>
                                            </div>
                                        </Link>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {(Major.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
                                <Image alt="Image" width={20} height={27} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li
                            className="paginationNext pageNav"
                            onClick={() => nextPage()}
                        >
                            <a className="page-link">
                                <Image alt="Image" width={20} height={27} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
    const columnsAmmend = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [

                    {
                        Header: "Major Code",
                        accessor: "TRAN_MAJ_CODE",
                    },
                    {
                        Header: "TRAN_DESC",
                        accessor: "TRAN_DESC",
                    },

                ],
            },

        ],
        []
    );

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
        return Major.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };

    const filteredData = filterData();
    return (
        <div >
            <div >
                <div className="pageMainWrap innerpage" >
                    <Head>
                        <title>Nature of Documents - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper mt-2 mx-3">
                        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                            <div className="acknowledgement">
                                <h4>Nature of the Document - Major</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer">
                                <Row>
                                    <Col lg={4} md={6} sm={12} className="d-flex my-2">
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
                                            <Button className="next" onClick={() => OnclickAccept(filteredData)}>Add New</Button>
                                        </div>
                                    </Col> */}
                                    <Col lg={6} md={12} sm={12}></Col>
                                    <Col lg={2} md={3} sm={12}>
                                        <div className="my-2 d-flex justify-content-end">
                                            <Button btnName={"ADD NEW"} type={"button"} onClick={OnclickAccept} />
                                        </div>
                                    </Col>
                                </Row>
                                <div className="table-responsive">
                                    <TableMajor columns={columnsAmmend} data={filteredData} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <pre>{JSON.stringify(Major, null, 2)}</pre> */}
            </div>
        </div>
    );
}
export default Major;
