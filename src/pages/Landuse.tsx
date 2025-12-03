import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import { Col, Row } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ClearInputPopup, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import { UseDeleteLanduse, UseSaveLanduse, useGetJobslist, useGetLanduselist } from "../axios";
import Button from "../components/Button";
import TableInputText from "../components/TableInputText";

const Landuse = () => {
    const [Landuse, setLanduse] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("CLASS_CODE");
    const [searchTerm, setSearchTerm] = useState("");
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory)
    
    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "NomineeDetails") {
            let result = InputPopupMemory.result;
            CallSaveLanduse(result)
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallPendingLanduse()
        }
    }, [])
    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            const result = ConfirmPopup.passData
            ClearConfirmAlert();
            handleDelete(result);
        }
    }, [ConfirmPopup])

    const Deleteaction = (CLASS_CODE) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete LAND USE CODE: ${CLASS_CODE}?`, ["YES", "NO"], "delete", `${CLASS_CODE}`);
    }
   
    const OnclickAccept = async (filteredData) => {
        let inputs = [
            { name: "CLASS_CODE", type: "text", label: "Land Use Code", required: true, maxLength: 12 },
            { name: "CLASS_DESC", type: "text", label: "Land Use Description", maxLength: 50, required: true, txtNum: false},
            { name: "CLASS_TYPE", type: "text", label: "Land Use Type", maxLength: 1, required: true, txtNum: false },
            { name: "GO_CODE", type: "number", label: "Go Code", maxLength: 2, required: true,txtNum: true },
        ];
        ShowInputPopup("Land Use Details", inputs, "NomineeDetails", filteredData);
    }

    const CallPendingLanduse = async () => {
        let result: any = await CallingAxios(useGetLanduselist());
        console.log(result);
        if (result.status) {
            setLanduse(result.data)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallSaveLanduse = async (Penjobs) => {
        let Calldata = {
            CLASS_CODE: Penjobs.CLASS_CODE,
            CLASS_DESC: Penjobs.CLASS_DESC,
            CLASS_TYPE: Penjobs.CLASS_TYPE,
            GO_CODE: Penjobs.GO_CODE,
        }
        let result = await CallingAxios(UseSaveLanduse(Calldata))
        if (result.status) {
            ShowAlert(true, "Landuse Saved Successfully", "");
            CallPendingLanduse();
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const handleDelete = async (localBodyCode) => {
        const result = await UseDeleteLanduse({ CLASS_CODE: localBodyCode });
        if (result.status) {
            setLanduse(prevList => prevList.filter(item => item.CLASS_CODE !== localBodyCode));
            ShowAlert(true, `Landuse Code Deleted Successfully :LAND USE CODE - ${localBodyCode}`, "");
        } else {
            ShowAlert(false, result.message, "");
        }
    };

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
        return Landuse.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };

    const filteredData = filterData();

    function TableAmmend({ columns, data }) {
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
                            <th className="text-center">Land Use Code</th>
                            <th className="text-center">Land Use Description</th>
                            <th className="text-center">Type</th>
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
                                    {/* <td className="text-center d-flex justify-content-around">
                                        <button className="basicDetails"
                                            // onClick={() => { handleDelete(row.values.CLASS_CODE) }}
                                            onClick={() => Deleteaction(row.values.CLASS_CODE)}
                                        >
                                            {" "}
                                            <Image alt="Image" width={20} height={27} src="/card/images/delete-red.svg"/>
                                            <small>Delete Landuse</small>
                                        </button>
                                    </td> */}
                                    <td className={styles.ListviewMain}>
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                                            <button onClick={() => Deleteaction(row.values.CLASS_CODE)}>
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
                        Header: "Land Use Code",
                        accessor: "CLASS_CODE",
                    },
                    {
                        Header: "Land Use Description",
                        accessor: "CLASS_DESC",
                    },
                    {
                        Header: "Type",
                        accessor: "CLASS_TYPE",
                    },

                ],
            },
        ],
        []
    );
    return (
        <div >
            <div >
                <div className="pageMainWrap innerpage" >
                    <Head>
                        <title>Land Use - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper mt-2 mx-3">
                        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                            <div className="acknowledgement">
                                <h4>Land Use</h4>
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
                                            <Button className="next" onClick={() => OnclickAccept(Landuse)}>Add New</Button>
                                        </div>
                                    </Col> */}
                                    <Col lg={6} md={12} sm={12}>
                                    </Col>
                                    <Col lg={2} md={3} sm={12}>
                                        <div className=" my-2 d-flex justify-content-end">
                                            <Button btnName={"ADD NEW"} type={"button"} onClick={OnclickAccept} />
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
                 {/* <pre>{JSON.stringify(Landuse, null, 2)}</pre> */}
            </div>
        </div>
    );
}
export default Landuse;
