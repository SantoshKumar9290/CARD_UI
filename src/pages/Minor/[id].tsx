import React, { useEffect,useState } from "react";
import Head from "next/head";
import styles from '../../styles/Mixins.module.scss';
import { Col, Row } from "react-bootstrap";
import TableDropDown from "../../components/TableDropDown";
import Image from "next/image";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, ClearConfirmAlert, ClearInputPopup, ShowAlert, ShowConfirmAlert, ShowInputPopup } from "../../GenericFunctions";
import { useAppSelector } from "../../redux/hooks";
import { useRouter } from "next/router";
import { UseDeleteMinor, UseSaveMinor, useGetMinorrlist } from "../../axios";
import Button from "../../components/Button";

const Minor = () => {
    const [Minor, setminor] = useState<any>([]);
    const router = useRouter();
    const [selectedOption, setSelectedOption] = useState("TRAN_MIN_CODE");
    const [searchTerm, setSearchTerm] = useState("");
    const InputPopupMemory = useAppSelector((state) => state.common.InputPopupMemory);
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory)
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            CallPendingMinor()
        }
    }, [])
    useEffect(() => {
        if (InputPopupMemory.enable == false && InputPopupMemory.result && InputPopupMemory.type == "MinordocDetails") {
            // let result = InputPopupMemory.result;
            let result = {...InputPopupMemory.result};
            result.TRAN_DESC = result.TRAN_DESC ? `${result.TRAN_DESC}`.toUpperCase() : '';
            CallSaveMinor(result);
            ClearInputPopup();
        }
    }, [InputPopupMemory])

    useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "delete") {
            // const results = ConfirmPopup.result;
            const result = ConfirmPopup.passData
            ClearConfirmAlert();
            handleDelete(result);
        }
    }, [ConfirmPopup])

    useEffect(() => {
      if(!router.query.id){
       router.push('/Major');
      }
    }, [])
    
    const Deleteaction = (TRAN_MIN_CODE, TRAN_MAJ_CODE) => {
        ShowConfirmAlert(`Are You Sure You Wish To Delete Minor Code: ${TRAN_MIN_CODE} ?`, ["YES", "NO"], "delete", { TRAN_MAJ_CODE, TRAN_MIN_CODE });
    }

    const OnclickAccept = async (filteredData) => {
        let inputs = [
            { type: "label", label: "Major Code - " + router.query.id },
            { name: "TRAN_DESC", type: "text", label: "Tran Desc", maxLength: 50, required: true, txtNum: false},
        ];
        ShowInputPopup("Add New Minor", inputs, "MinordocDetails", filteredData);
    }

    const CallPendingMinor = async () => {
        let result: any = await CallingAxios(useGetMinorrlist({
            TRAN_MAJ_CODE: router.query.id,
        }));
        console.log(result);

        if (result.status) {
              const filteredData = result.data
                .filter(item => item.TRAN_MIN_CODE !== '00')
            //     .sort((a, b) => a.TRAN_MIN_CODE - b.TRAN_MIN_CODE);
            setminor(filteredData);
        } else {
            ShowAlert(false, result.message, "");
        }
    };
  
    const CallSaveMinor = async (Penjobs) => {
        const lastJobCode = Minor.reduce((maxCode, item) => Math.max(maxCode, item.TRAN_MIN_CODE), 0);
        const newJobCode = lastJobCode + 1;
        let Calldata = {
            TRAN_MIN_CODE: newJobCode,
            TRAN_MAJ_CODE: router.query.id,
            TRAN_DESC: Penjobs.TRAN_DESC,
        }
        let result = await CallingAxios(UseSaveMinor(Calldata))
        if (result.status) {
            const formattedJobCode = newJobCode < 10 ? `0${newJobCode}` : newJobCode;
            const alertMessage = `Minor Document saved Successfully: Minor CODE - ${formattedJobCode}, Minor DESC - ${Penjobs.TRAN_DESC}`;
            ShowAlert(true, alertMessage, "");
            CallPendingMinor();
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const handleDelete = async (data) => {
        const Calldata = {
            TRAN_MAJ_CODE: data.TRAN_MAJ_CODE,
            TRAN_MIN_CODE: data.TRAN_MIN_CODE
        };
        const result = await UseDeleteMinor(Calldata);
        if (result.status) {
            setminor(prevList => prevList.filter(item => item.TRAN_MAJ_CODE !== data.TRAN_MAJ_CODE || item.TRAN_MIN_CODE !== data.TRAN_MIN_CODE));
            ShowAlert(true, `Minor Document Deleted Successfully :Minor CODE - ${data.TRAN_MIN_CODE}`, "");
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    function TableMinor({ columns, data }) {
        const {getTableProps,getTableBodyProps,headerGroups,prepareRow,page,canPreviousPage,canNextPage,pageOptions,nextPage,previousPage,setPageSize,state: { pageIndex, pageSize },
        } = useTable(
            {columns,data,initialState: { pageIndex: 0, pageSize: 5 },},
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
                            <th className="text-center">TRAN Minor Code</th>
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
                                    {/* <td className="text-center">
                                        <div className="d-flex justify-content-center">
                                            <div className="w-50 mx-1">
                                                <button className="Verifybtn"
                                                    onClick={() => Deleteaction(row.values.TRAN_MIN_CODE, row.values.TRAN_MAJ_CODE)}
                                                // onClick={() => { handleDelete(row.values.TRAN_MAJ_CODE, row.values.TRAN_MIN_CODE) }}
                                                >Delete</button>
                                            </div>
                                        </div>
                                    </td> */}
                                     <td className={styles.ListviewMain}>
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`}>
                                            <button onClick={() => Deleteaction(row.values.TRAN_MIN_CODE,row.values.TRAN_MAJ_CODE)}>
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
                        Header: "TRAN Major Code",
                        accessor: "TRAN_MAJ_CODE",
                    },
                    {
                        Header: "TRAN Minor Code",
                        accessor: "TRAN_MIN_CODE",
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
        return Minor.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };
    const filteredData = filterData();
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...Minor }
        setminor({ ...TempDetails, [addname]: addValue });
    }
    return (
        <div>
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
                                <h4>Nature of the Document - Minor</h4>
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
                                    <Col lg={2} md={12} sm={12} ></Col>
                                    <Col lg={6} md={3} sm={12}>
                                        <div className="d-flex justify-content-end">
                                        <div className="my-2 mx-2">
                                        <Button btnName={"ADD NEW"} type={"button"} onClick={OnclickAccept}/></div>
                                        <div className="my-2">
                                        <Button btnName={"BACK"} type={"button"} onClick={() => { router.push("/Major") }} />
                                            {/* <Button className="next" onClick={() => OnclickAccept(filteredData)}>Add New</Button> */}
                                            {/* <Button className="next mx-2" onClick={() => { router.push("/Major") }}>Back</Button> */}
                                        </div>
                                        </div>
                                    </Col>
                                </Row>
                                <div className="table-responsive">
                                    <TableMinor columns={columnsAmmend} data={filteredData} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <pre>{JSON.stringify(Minor, null, 2)}</pre> */}
            </div>
        </div>
    );
}
export default Minor;
