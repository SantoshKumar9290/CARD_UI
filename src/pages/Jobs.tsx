import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import styles from '../styles/Mixins.module.scss';
import { Col, Row } from "react-bootstrap";
import TableDropDown from "../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ClearInputPopup, Loading, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import { UseDeleteJob, UseSaveJob, useGetJobslist } from "../axios";
import Button from "../components/Button";

const Jobs = () => {
    const [Pendingjobs, setPendingjobs] = useState<any>([])
    const [selectedOption, setSelectedOption] = useState("JOB_CODE");
    const [searchTerm, setSearchTerm] = useState("");
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    const Loading = useAppSelector((state) => state.common.Loading);
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory)

    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "JobDetails") {
            let result = {...InputPopupMemory.result};
            result.JOB_DESC = result.JOB_DESC ? `${result.JOB_DESC}`.toUpperCase() : '';
            result.JOB_NO = result.JOB_NO ? `${result.JOB_NO}`.toUpperCase() : '';
            CallSaveJob(result)
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallPendingJobs()
        }
    }, []);

    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            const jobCode = ConfirmPopup.passData
            ClearConfirmAlert();
            handleDelete(jobCode);
        }
    }, [ConfirmPopup]);

    const Deleteaction = (JOB_CODE) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete JOB_CODE: ${JOB_CODE}?`, ["YES", "NO"], "delete", `${JOB_CODE}`);
    }

    const OnclickAccept = async (filteredData) => {
        let inputs = [
            { name: "JOB_NO", type: "text", label: "Job No", required: true,txtNum: false },
            { name: "JOB_DESC", type: "text", label: "Job Desc", required: true,txtNum: false },
        ];
        ShowInputPopup("Add New Job", inputs, "JobDetails", filteredData);
    }

    const CallPendingJobs = async () => {
        let result: any = await CallingAxios(useGetJobslist());
        console.log(result);
        if (result.status) {
            const sortedData = result.data
                .map(item => ({ ...item, JOB_CODE: item.JOB_CODE < 10 ? `0${item.JOB_CODE}` : item.JOB_CODE }))
                .sort((a, b) => a.JOB_CODE - b.JOB_CODE);
            setPendingjobs(sortedData)
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const CallSaveJob = async (prohibitionData) => {
        const lastJobCode = Pendingjobs.reduce((maxCode, item) => Math.max(maxCode, item.JOB_CODE), 0);
        const newJobCode = lastJobCode + 1;
        let data = {
            JOB_CODE: newJobCode,
            JOB_NO1: prohibitionData.JOB_NO,
            JOB_DESC2: prohibitionData.JOB_DESC,
        }
        let result = await CallingAxios(UseSaveJob(data));
        if (result.status) {
            // setPendingjobs(prevList => [...prevList, data]);
            ShowAlert(true, `Added Prohibition Data successfully: JOB CODE - ${newJobCode}, JOB DESC - ${prohibitionData.JOB_DESC}`, "");
            CallPendingJobs();
        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const handleDelete = async (jobCode) => {
        const result = await UseDeleteJob({ JOB_CODE: jobCode });
        if (result.status) {
            setPendingjobs(prevList => prevList.filter(item => item.JOB_CODE !== jobCode));
            ShowAlert(true, `Job Deleted Successfully :JOB CODE - ${jobCode}`, "");
            CallPendingJobs();

        } else {
            ShowAlert(false, result.message, "");
        }
    };

    function TableJobs({ columns, data }) {
        const {
            getTableProps, getTableBodyProps, headerGroups, prepareRow, page, canPreviousPage, canNextPage, pageOptions, nextPage, previousPage, setPageSize, state: { pageIndex, pageSize },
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
                            <th className="text-center">Job Code</th>
                            <th className="text-center">Job No</th>
                            <th className="text-center">Job Desc</th>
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
                                    {/* <td className="text-center d-flex justify-content-around">
                                        <button className="basicDetails"
                                            onClick={() => Deleteaction(row.values.JOB_CODE)}
                                        // onClick={() => { handleDelete(row.values.JOB_CODE) }}
                                        >
                                            {" "}
                                            <Image alt="Image" width={20} height={27} src="/card/images/delete-red.svg" />
                                            <small>Delete Job</small>
                                        </button>
                                    </td> */}
                                    <td className={styles.ListviewMain}>
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                                            <button onClick={() => Deleteaction(row.values.JOB_CODE)}>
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
                {(Pendingjobs.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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
                    { Header: "Job Code", accessor: "JOB_CODE", },
                    { Header: "Job No", accessor: "JOB_NO", },
                    { Header: "Job Desc", accessor: "JOB_DESC", },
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
        return Pendingjobs.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };
    const filteredData = filterData();
    return (
        <div >
            <div >
                <div className="pageMainWrap innerpage" >
                    <Head>
                        <title>Jobs - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper mt-2 mx-3">
                        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                            <div className="acknowledgement">
                                <h4>Jobs</h4>
                            </div>
                            <div className="documentsTable pageTableMain pageTableContainer">
                                <Row className="my-1 mx-1">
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
                                        <div className="pageNextBtn my-2 p-0">
                                            <Button onClick={() => OnclickAccept(Pendingjobs)} className="next"> ADD New Job </Button>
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
                                    <TableJobs columns={columnsAmmend} data={filteredData} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <pre>{JSON.stringify(Pendingjobs, null, 2)}</pre> */}
            </div>
        </div>
    );
}
export default Jobs;

