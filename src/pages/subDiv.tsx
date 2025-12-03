import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert } from "../GenericFunctions";
import { UseGetPendingAssign, previewBeforeDivide, sendSubDivisionRequest } from "../axios";
import { useRouter } from "next/router";
import { get } from 'lodash';
import { useAppDispatch } from "../redux/hooks";
import { setGetUsersReqParams } from "../redux/docUsersSlice";
import { useAppSelector } from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import CardModal from "../components/Modal";
import PModal from '../components/PModal';

const EkycLandingPage = () => {
    const [PendingKycList, setPendingKycList] = useState<any>([]);
    const router = useRouter();
    const Loading = useAppSelector((state) => state.common.Loading);
    const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" });
    const [YearList, setYearList] = useState([{ label: "", value: "" }]);
    const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : "" });
    const [PendingKycListForMonth, setPendingKycListForMonth] = useState<any>([]);
    const [selectedOption, setSelectedOption] = useState("DOCT_NO");
    const [searchTerm, setSearchTerm] = useState("");
    
    const closeModal = (flag=false) => {
        if(flag){
            setPModalInfo({
                'arr': [],
                'isOpen': false,
                'buttons': []
            });
        } else {
            setModalInfo({
                messages: [],
                arr: [],
                isOpen: false,
                buttons: []
            })
        }
    }

    const [modalInfo, setModalInfo] = useState({
        'arr': [],
        'isOpen': false,
        'messages': [],
        'buttons': []
    });

    const [pModalInfo, setPModalInfo] = useState({
        'arr': [],
        'isOpen': false,
        'buttons': []
    })

    const dispatch = useAppDispatch();

    const redirectToPage = (location: string) => {
        setTimeout(() => {
            router.push({
                pathname: location,
            })
        }, 0)
    }
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0])
            YearListCreater();
            CallPendingKyc(String(new Date().getFullYear()), Memory[0].SR_CODE);
        }

    }, [])

    const callSubdivision =  async (row) => {
        let docId = get(row, 'original.DOCT_NO', '')
        if (docId) {
            let query = {
                'bookNo': get(row, 'original.BOOK_NO', ''),
                'docNo': docId,
                'regYear': get(row, 'original.REG_YEAR', ''),
                'srCode': get(row, 'original.SR_CODE', '')
            }
       
            let result = await CallingAxios(sendSubDivisionRequest(query), 'Your request is being processed. Please donot hit refresh or back');
      
        console.log(result)
        if(result.status){
            if(result.docStatusUpdate){
                CallPendingKyc(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', ''));
            }
            if(result.data.map(d=>d.result.length)){
                let buttons = [{'btnName': 'Close', 'onClick': () => closeModal()}];
                let ms = result.data.filter(d => d.message != 'success');
                if(ms.length || !result.docStatusUpdate){
                    console.log("3",result.data)
                    buttons = [{'btnName': 'Retry Subdivision', onClick: () => callSubdivision(row)}, ...buttons];
                    if(ms.length === 0){
                        console.log("4",result.data)
                        ms = [{'message':'Document status update failed.'}];
                    }
                }
                let arr=[]
                result.data.map(d => {
                    if(Array.isArray(d.result)){
                        let t=[...d.result]
                        return arr.push(...t)
                    }
                    else{
                        return arr.push(d.result) 
                    }
                })
            
            // if(result.data.filter(d => d.result.length)){
            //     console.log("2",result.data)
            //     let buttons = [{'btnName': 'Close', 'onClick': () => closeModal()}];
            //     let ms = result.data.filter(d => d.message != 'success');
            //     if(ms.length || !result.docStatusUpdate){
            //         console.log("3",result.data)
            //         buttons = [{'btnName': 'Retry Subdivision', onClick: () => callSubdivision(row)}, ...buttons];
            //         if(ms.length === 0){
            //             console.log("4",result.data)
            //             ms = [{'message':'Document status update failed.'}];
            //         }
            //     }
            //     console.log("5",result.data)
            //     let ar = [];
            //     // result.data.forEach(element => {
            //     //     return ar.push(...(element.result))
            //     // });
            //     console.log("7",ar)
            //     result.data.filter(d => d.result.length).forEach(r => {
            //         if(Array.isArray(r.result)){
            //             return ar = [...ar,...r.result]
            //         }else
            //         { 
            //             return ar = [...ar, ...r.result]
            //         }
            //     })
            //     ar=[...ar]
            console.log(':::::::::::::::',arr)
                setModalInfo({
                    'arr': arr,
                    'messages': ms.map(m => m.message),
                    'isOpen': true,
                    buttons
                })

            } else if(result.docStatusUpdate){
                ShowAlert(true, "No need to sub divide. Status updated successfully", '');   
            }
        } else {
            ShowAlert(false, 'Subdivision Request failed due to khata number or total extent not matching', '');
        }
        }
    }

    const showPreview = async(row) => {
        let checkStatus = LoginDetails.Status === 'ITINER' ? ((row.original.TRAN_MAJ_CODE === '01' && row.original.TRAN_MIN_CODE === '25') || (row.original.TRAN_MAJ_CODE === '06' && row.original.TRAN_MIN_CODE === '02') || (row.original.TRAN_MAJ_CODE === '08' && row.original.TRAN_MIN_CODE === '05')) ? true : false : true;
        if(checkStatus === true) {
        let docId = get(row, 'original.DOCT_NO', '')
        if (docId) {
            let query = {
                'bookNo': get(row, 'original.BOOK_NO', ''),
                'docNo': docId,
                'regYear': get(row, 'original.REG_YEAR', ''),
                'srCode': get(row, 'original.SR_CODE', '')
            }
        let result = await CallingAxios(previewBeforeDivide(query));
        if(result.status){
            if(result.code === 0){
                ShowAlert(true, result.message, '');
                CallPendingKyc(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', ''));
            } else if(result.data) {
                let buttons = [{'btnName': 'Subdivide', onClick: () => {callSubdivision(row); closeModal(true)}}, {'btnName': 'Close', 'onClick': () => closeModal(true)}];
                let d = [];
                result.data.forEach(r => {
                    d = [...d, ...r.list]
                });
                setPModalInfo({
                    'arr': d,
                    'isOpen': true,
                    buttons
                })
            }
        } else {
            ShowAlert(false, result.message, '');
        }
    }
    else {
    ShowAlert(false, "Not Authorized to access","");
    }
    }}

    const CallPendingKyc = async (year, SR_CODE) => {
        let data = {
            sroCode: SR_CODE,
            regYear: year,
            status: "W"
        }
        let result: any = await CallingAxios(UseGetPendingAssign(data));
        if (result.status) {
            setPendingKycList(result.data)
            setPendingKycListForMonth(result.data);

        }
        else {
            ShowAlert(false, result.message, "");

        }
    }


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
                                    <th key={index} {...column.getHeaderProps()}>{column.render("Header")}</th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            <th className="text-center">Application Id</th>
                            {/* <th className="text-center">Ack.No.</th> */}
                            <th className="text-center"> Year</th>
                            <th className="text-center">CS No.</th>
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
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`} onClick={() => {
                                            // callSubdivision(row)
                                            showPreview(row)
                                        }}>
                                            <div className="mx-2">
                                                <button className="Verifybtn">Preview</button>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {(PendingKycList.length == 0 && Loading.enable == false) ? <table className='noDataText mb-3'><thead><tr><th>No Data Available</th></tr></thead></table> : null}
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

    // const closeModal = () => {
    //     setModalInfo({
    //         messages: [],
    //         arr: [],
    //         isOpen: false,
    //         buttons: []
    //     })
    // }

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
            CallPendingKyc(addValue, LoginDetails.SR_CODE)
            TempDetails = { ...TempDetails, month: 13 }

        }
        else if (addName == "month") {
            if (PendingKycListForMonth?.length) {
                if (addValue == 13) {
                    setPendingKycList(PendingKycListForMonth);
                }
                else {
                    let NewList = [];
                    PendingKycListForMonth.map((singleRow) => {
                        let RowMonth = MonthFinder(singleRow.TIME_STAMP);
                        if (RowMonth == addValue) {
                            NewList.push(singleRow);
                        }
                    })
                    setPendingKycList(NewList);
                }
            }
        }
        setPageMemory({ ...TempDetails, [addName]: addValue })
    }

    const columns = React.useMemo(() => [
        {
            Header: "1",
            columns: [
                { Header: "Application Id", accessor: "APP_ID", },
                // { Header: " Ack.No", accessor: "ACK_NO", },
                { Header: " Ack Year", accessor: "ACK_YEAR", },
                { Header: "CS No.", accessor: "DOCT_NO", },
                { Header: "presenter name", accessor: "P_NAME", },
                { Header: "book number", accessor: "BOOK_NO", },
                { Header: "Nature of Document", accessor: "TRANDESC", },
            ],
        },
    ],
        []
    );
    const columnsAmmend = React.useMemo(() => [
        {
            Header: "1",
            columns: [
                { Header: "App No.", accessor: "appNo", },
                { Header: " Ack.No/ Year", accessor: "ackNo", },
                { Header: "CS No.", accessor: "csNo", },
                { Header: "No. of Schedule", accessor: "presenterName", },
                { Header: "CS No. & Ack No. Generated Date & Time", accessor: "noofSchedule", },
                { Header: "Book Number", accessor: "generateddatetime", },
                { Header: "No.of schedule", accessor: "bookNumber", },
                { Header: "Nature of Document", accessor: "min", },
            ],
        },
        { Header: "Ammend Reason", accessor: "ammendreason", },
        { Header: "Ammend Comments", accessor: "ammendcomments", },
    ], []);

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
        return PendingKycList.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };

    const filteredData = filterData();

    return (
        <>
        <CardModal title={'Sub Division Result'} isOpen={
            modalInfo.isOpen
        } arr={modalInfo.arr} messages={
            modalInfo.messages
            } buttons={modalInfo.buttons}/>

        <PModal title={'Preview'} isOpen={pModalInfo.isOpen} arr={pModalInfo.arr} buttons={pModalInfo.buttons} />
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <Head>
                        <title>Sub Division - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>Sub Division</h4>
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
                                    </Col>

                                    <Col lg={2} md={6} sm={12}>
                                        <TableDropDown required={false} options={MonthList} name={"month"} value={PageMemory.month} keyName={"label"} keyValue={"value"} label={"Select a Month"} disabled={false} errorMessage={""} onChange={OnChange} />
                                    </Col>
                                    <Col xxl={2} xl={2} lg={4} md={6} sm={12}>
                                        <div className="searchFiler">
                                            <TableDropDown required={false} onChange={OnChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={PageMemory.year} keyValue={"label"} />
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
            </div>
        </div>
        </>
    );
}
export default EkycLandingPage;
