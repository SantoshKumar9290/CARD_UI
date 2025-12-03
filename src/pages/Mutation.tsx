import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { CallingAxios, CheckStorageData, MonthFinder, ShowAlert } from "../GenericFunctions";
import { MutateDoc, Mutationclicked, UseGetPendingAssign, previewBeforeMutation } from "../axios";
import { get } from 'lodash';
import { useAppSelector ,useAppDispatch} from "../redux/hooks";
import TableDropDown from "../components/TableDropDown";
import { MonthList } from "../MasterData";
import styles from '../styles/Mixins.module.scss';
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import PModal from '../components/PModal';
import TableInputRadio from "../components/TableInputRadio";
import { LoadingAction } from "../redux/commonSlice";
import { getUrbanMutationPreview } from "../redux/docUsersSlice";
import { useRouter } from "next/router";

const Mutation = () => {
    const router = useRouter();
    const [PendingKycList, setPendingKycList] = useState<any>([]);
    const [onLoad, setOnLoad] = useState(false);
    const Loading = useAppSelector((state) => state.common.Loading);
    const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "13" });
    const [YearList, setYearList] = useState([{ label: "", value: "" }]);
    const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", Status : "" });
    const [PendingKycListForMonth, setPendingKycListForMonth] = useState<any>([]);
    const [selectedOption, setSelectedOption] = useState("DOCT_NO");
    const [searchTerm, setSearchTerm] = useState("");
    const [docType, setDocType] = useState('RURAL');
    const [errorlogdata, setErrorlogdata] = useState([]);
    const urban_preview_data = useAppSelector(state => state.docUsers.urban_preview_data);
    const urban_preview_loading = useAppSelector(state => state.docUsers.urban_preview_loading);
    const urban_preview_msg = useAppSelector(state => state.docUsers.urban_preview_msg);
    
    const dispatch = useAppDispatch();

    useEffect(() => {
        if(Object.keys(urban_preview_data).length && onLoad){
            dispatch(LoadingAction({enable: false, message: ""}));
            setTimeout(() => {
                router.push('/previewUrbanMutation');
            }, 0);
        }
    }, [urban_preview_data]);

    useEffect(() => {
        if(urban_preview_msg){
            if(urban_preview_msg === 'No Mutation needed. Status Changed Successfully'){
                ShowAlert(true, urban_preview_msg, "");
                CallPendingKyc(PageMemory.year, LoginDetails.SR_CODE, '');
            } else {
                ShowAlert(false, urban_preview_msg, "");
            }
            dispatch(LoadingAction({enable: false, message: ""}));
        }
    }, [urban_preview_msg]);

    const closeModal = (flag=false) => {
        if(flag){
            setPModalInfo({
                'arr': [],
                'isOpen': false,
                'buttons': []
            });
        }
    }

    const [pModalInfo, setPModalInfo] = useState({
        'arr': [],
        'isOpen': false,
        'buttons': []
    })

    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"]);
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setOnLoad(true);
            setLoginDetails(Memory[0])
            YearListCreater();
            CallPendingKyc(String(new Date().getFullYear()), Memory[0].SR_CODE);
            errorlist(Memory[0]);
        }

    }, [])
    const errorlist = async (details) => {
        let data = {
            'SR_CODE': details.SR_CODE,
            'mutated': 1
        };
        let response = await CallingAxios(Mutationclicked(data));
        setErrorlogdata(response.data || []);
    };

    const callSubdivision =  async (row) => {
        let docId = get(row, 'original.DOCT_NO', '')
        if (docId) {
            let query :any = {
                'bookNo': get(row, 'original.BOOK_NO', ''),
                'docNo': docId,
                'regYear': get(row, 'original.REG_YEAR', ''),
                'srCode': get(row, 'original.SR_CODE', '')
            }
        let result = await CallingAxios(MutateDoc(query), "Your request is being processed. Please donot hit refresh or back");
        if(result.status){
            ShowAlert(true, result.message, '');
            setTimeout(() => CallPendingKyc(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', '')), 0);
        } else {
            ShowAlert(false, result.message, '');
            setTimeout(() => CallPendingKyc(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', '')), 0);
        }
        }
    }

    const showPreview = async(row) => {
        let docId = get(row, 'original.DOCT_NO', '')
        if (docId) {
            let query = {
                'bookNo': get(row, 'original.BOOK_NO', ''),
                'docNo': docId,
                'regYear': get(row, 'original.REG_YEAR', ''),
                'srCode': get(row, 'original.SR_CODE', '')
            }
        let result = await CallingAxios(previewBeforeMutation(query));
        if(result.status){
            if(result.code === 0){
                ShowAlert(true, result.message, '');
                CallPendingKyc(get(row, 'original.REG_YEAR', ''), get(row, 'original.SR_CODE', ''));
            } else {
                let buttons = [{'btnName': 'AutoMutate', onClick: () => {callSubdivision(row); closeModal(true)}}, {'btnName': 'Close', 'onClick': () => closeModal(true)}];

                setPModalInfo({
                    'arr': result,
                    'isOpen': true,
                    buttons
                })
            }
        } else {
            ShowAlert(false, result.message, '');
        }
    }}

    const CallPendingKyc = async (year, SR_CODE,type='') => {
        type = type ? type : docType;
        let data = {
            sroCode: SR_CODE,
            regYear: year,
            status: type === 'RURAL' ? "F" : "U"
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

    const showUrbanPreview = (row) => {
        let docId = get(row, 'original.DOCT_NO', '')
        if (docId) {
            let query = {
                'bookNo': get(row, 'original.BOOK_NO', ''),
                'docNo': docId,
                'regYear': get(row, 'original.REG_YEAR', ''),
                'srCode': get(row, 'original.SR_CODE', ''),
                'RDOCT_NO': get(row, 'original.RDOCT_NO', ''),
                'rDOc': get(row, 'original.RDOCT_NO', '')
            };
            dispatch(LoadingAction({ enable: true, message: "" }));
            dispatch(getUrbanMutationPreview(query))
    }}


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
        const errorKeys = new Set(
        errorlogdata.map(item => `${item.DOCT_NO}_${item.BOOK_NO}_${item.REG_YEAR}`)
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
                            <th className="text-center"> Year</th>
                            <th className="text-center">CS No.</th>
                            <th className="text-center">DOCT.No.</th>
                            <th className="text-center">Presenter Name</th>
                            <th className="text-center">Book Number</th>
                            <th className="text-center">Nature of Document</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            const key = `${row.original.DOCT_NO}_${row.original.BOOK_NO}_${row.original.REG_YEAR}`;
                            const isErrorRow = errorKeys.has(key);
                            return (
                                <tr key={i} {...row.getRowProps()} style={isErrorRow ? { color: 'red', fontWeight: 'bold' } : {}}>
                                    {row.cells.map((cell, i) => {
                                        return (
                                        <td key={i} className="text-center p-3" {...cell.getCellProps()} style={isErrorRow ? { color: 'red', fontWeight: 'bold' } : {}}>{cell.render("Cell")}</td>
                                        );
                                    })}
                                    <td className={styles.ListviewMain}>
                                        <div className={`${styles.actionTitle} ${styles.actionbtn} ${styles.actionItem}`} onClick={() => {
                                            let checkStatus = LoginDetails.Status === 'ITINER' ? ((row.original.TRAN_MAJ_CODE === '01' && row.original.TRAN_MIN_CODE === '25') || (row.original.TRAN_MAJ_CODE === '06' && row.original.TRAN_MIN_CODE === '02') || (row.original.TRAN_MAJ_CODE === '08' && row.original.TRAN_MIN_CODE === '05')) ? true : false : true;
                                            if(checkStatus === true) {
                                                if(docType === 'RURAL'){
                                                    showPreview(row);
                                                } else {
                                                    showUrbanPreview(row);
                                                }
                                            }
                                        else {
                                          ShowAlert(false, "Not Authorized to access","");
                                        }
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
                { Header: "DOCT.No.", accessor: "RDOCT_NO", },
                { Header: "presenter name", accessor: "P_NAME", },
                { Header: "book number", accessor: "BOOK_NO", },
                { Header: "Nature of Document", accessor: "TRANDESC", },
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
        return PendingKycList.filter((item) => {
            return selectedOption ? item[selectedOption] ? String(item[selectedOption]).toLowerCase().includes(searchTerm.toLowerCase()) : true : true;
        });
    };

    const filteredData = filterData();

    return (
        <>
        <PModal title={'Preview'} isOpen={pModalInfo.isOpen} arr={pModalInfo.arr} buttons={pModalInfo.buttons} />
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <Head>
                        <title>AutoMutation - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>AutoMutation</h4>
                            </div>
                            <div className={styles.alignCenter}>
                                <TableInputRadio  name = "" required = {false} options={[{"label": "RURAL"}, {'label': "URBAN"}]} keyName="label" keyValue="label" defaultValue={docType} onChange={(e) => {
                                    setDocType(e.target.value);
                                    setPendingKycList([]);
                                    setPendingKycListForMonth([]);
                                    setTimeout(() => {
                                        CallPendingKyc(PageMemory.year, LoginDetails.SR_CODE, e.target.value)
                                    }, 0);
                                }}/>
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
export default Mutation;