import { Col, Row, Form, Button, Modal, Tab, Dropdown } from "react-bootstrap"
import Image from "next/image";
import { useEffect, useState } from "react";
import React from "react";
import { useTable, usePagination } from "react-table";
function PPCTable1({ columns, data }) {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        prepareRow,
        page,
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
        <div>
            <div className="tableWithPagination table-responsive">
                <table
                    className="tableData listData tableheadBg table"
                    {...getTableProps()}
                >
                    <thead className="hiddenHead">
                        {headerGroups.map((headerGroup ,i) => (
                            <tr key={i}{...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column, i) => (
                                    <th key={i}{...column.getHeaderProps()}>{column.render("Header")}</th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <thead>
                        <tr>
                            <th rowSpan={2} className="text-center">Ward</th>
                            <th rowSpan={2} className="text-center">Block</th>
                            <th rowSpan={2} className="text-center">Door No.</th>
                            <th rowSpan={2} className="text-center">Plot No.</th>
                            <th rowSpan={2} className="text-center">Extent</th>
                            <th rowSpan={2} className="text-center">Units</th>
                            <th colSpan={2} className="extraFont text-center">Prohibited </th>
                            <th colSpan={2} className="extraFont text-center">Notified Gazette </th>
                            <th rowSpan={2} className=" text-center">Other Reference </th>
                            <th rowSpan={2} className=" text-center">Entry Date </th>
                            <th rowSpan={2} className=" text-center"> Holder Name </th>
                        </tr>
                        <tr>
                            <th className="text-center smallFont">Code</th>
                            <th className="text-center smallFont">Description</th>
                            <th className="text-center smallFont">No</th>
                            <th className="text-center smallFont">Date</th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {row.cells.map((cell, i) => {
                                        return (
                                            <td key={i} className="text-center" {...cell.getCellProps()}>
                                                {cell.render("Cell")}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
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
    const [codeList, setcodeList] = useState({ 0: "", 1: "", 2: "", 3: "" });
    const onChangeHandler = (e, index) => {
        setcodeList({ ...codeList, [index]: e.target.value });
        console.log(codeList)
    };
    return (
        <div className="tableWithPagination table-responsive">
            <table
                className="tableData listData tableheadBg table"
                {...getTableProps()}
            >
                <thead className="hiddenHead">
                    {headerGroups.map((headerGroup, i) => (
                        <tr key={i} {...headerGroup.getHeaderGroupProps()}>
                            {headerGroup.headers.map((column, i) => (
                                <th key={i}  {...column.getHeaderProps()}>{column.render("Header")}</th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <thead>
                    <tr >

                        <th rowSpan={2} className="text-center">Ward No</th>
                        <th rowSpan={2} className="text-center ">Block No</th>
                        <th rowSpan={2} className="text-center">Door No</th>
                        <th rowSpan={2} className="text-center">Plot No</th>
                        <th rowSpan={2} className="text-center">Extent</th>
                        <th rowSpan={2} className="text-center">Units</th>
                        <th colSpan={2} className=" text-center">Prophibited</th>
                        <th colSpan={2} className=" text-center">Notified Gazette</th>
                        <th rowSpan={2} className="text-center">Other Reference</th>
                        <th rowSpan={2} className="text-center">Entry Date</th>
                        <th rowSpan={2} className="text-center">Holder Name</th>
                    </tr>
                    <tr>
                        <th className="text-center smallFont"> Code</th>
                        <th className="text-center smallFont">Description</th>
                        <th className="text-center smallFont">No</th>
                        <th className="text-center smallFont"> Date</th>
                    </tr>
                </thead>
                <tbody {...getTableBodyProps()}>
                    {page.map((row, i) => {
                        prepareRow(row);
                        return (
                            <tr  key={i} {...row.getRowProps()}>
                                {row.cells.map((cell, i) => {
                                    return (
                                        <td key={i} className="text-center" {...cell.getCellProps()}>
                                            {cell.render("Cell")}
                                        </td>
                                    );
                                })}

                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <div className="paginationMain mb-4">
                <ul className="pagination d-flex align-items-center justify-content-end">
                    <li className="PageItems">
                        Items per page:{" "}
                        <select className='text-center'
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
        </div>

    );
}
function PPCTable({ columns, data }) {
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
    const [show6, setShow6] = useState(false);
    const handleClose6 = () => setShow6(false);
    const handleShow6 = () => setShow6(true);
    return (
        <div>
            <div className="tableWithPagination table-responsive">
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
                            <th rowSpan={2} className="text-center">Survey No</th>
                            <th rowSpan={2} className="text-center">Sub Survey No</th>
                            <th rowSpan={2} className="text-center">Plot.No</th>
                            <th rowSpan={2} className="text-center">Extent</th>
                            <th rowSpan={2} className="text-center">Units</th>
                            <th colSpan={2} className="extraFont text-center">Prohibited </th>
                            <th colSpan={2} className="extraFont text-center">Notified Gazette </th>
                            <th rowSpan={2} className=" text-center">Other Reference </th>
                            <th rowSpan={2} className=" text-center">Entry Date </th>
                            <th rowSpan={2} className=" text-center"> Holder Name </th>
                        </tr>
                        <tr>
                            <th className="text-center smallFont">Code</th>
                            <th className="text-center smallFont">Description</th>
                            <th className="text-center smallFont">No</th>
                            <th className="text-center smallFont">Date</th>
                        </tr>
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row, i) => {
                            prepareRow(row, i);
                            return (
                                <tr key={i} {...row.getRowProps()}>
                                    {row.cells.map((cell, i) => {
                                        return (
                                            <td key={i} className="text-center" {...cell.getCellProps()}>
                                                {cell.render("Cell")}
                                            </td>
                                        );
                                    })}

                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className="paginationMain mb-4">
                <ul className="pagination d-flex align-items-center justify-content-end">
                    <li className="PageItems">
                        Items per page:{" "}
                        <select className='text-center'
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
                            <Image  alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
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
        </div>
    );
}
const PPRegisterUrban = () => {
    const [tabs1, settabs1] = useState("urban")
    const [activeTab, setActiveTab] = useState('first');
    const [selectedItem, setSelectedItem] = useState('');
    const handleItemClick = (item) => {
        setSelectedItem(item);
    };
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const [tabs, settabs] = useState("new")
    const [selectedItem1, setSelectedItem1] = useState('');

    const handleItemClick1 = (item) => {
        setSelectedItem1(item);
    };
    const columns9 = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Survey No",
                        accessor: "SurveyNo",
                    },
                    {
                        Header: "Sub Survey No",
                        accessor: "SubSurveyNo",
                    },
                    {
                        Header: "Plot.No",
                        accessor: "PlotNo",
                    },
                    {
                        Header: "Extent",
                        accessor: "Extent",
                    },
                    {
                        Header: "Units",
                        accessor: "Units",
                    },
                    {
                        Header: "Other Reference",
                        accessor: "OtherReference",
                    },
                    {
                        Header: "EntryDate",
                        accessor: "EntryDate",
                    },
                    {
                        Header: "Holder Name",
                        accessor: "HolderName",
                    },
                ],
            },
            {
                Header: "Prohibited ",
                columns: [
                    {
                        Header: "Code",
                        accessor: "Code",
                    },
                    {
                        Header: "Description",
                        accessor: "Description",
                    },
                ],
            },
            {
                Header: "Notified Gazette ",
                columns: [
                    {
                        Header: "No",
                        accessor: "No",
                    },
                    {
                        Header: "Date",
                        accessor: "Date",
                    },
                ]
            },
        ],
        []
    );
    const data9 = [
        {
            SurveyNo: "351",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "222",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "351",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "113",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "351",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "198",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "351",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
        {
            SurveyNo: "861",
            SubSurveyNo: "",
            PlotNo: "1",
            Extent: "1.02",
            Units: "A",
            Code: "1",
            Description: "Govt Land",
            No: "Revesecolas r/6/16",
            Date: "14/05/2018",
            OtherReference: "Collector Krishna Machilipatnam",
            EntryDate: "16-Sept-2018",
            HolderName: "Section 22(A)(1)(B)",
        },
    ];
    const columns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "  Code",
                        accessor: "wardno",
                    },
                    {
                        Header: " Description",
                        accessor: "blockno",
                    },
                    {
                        Header: " Amount to pay by Challan",
                        accessor: "doorno",
                    },
                    {
                        Header: " By CFMS",
                        accessor: "plotno",
                    },
                    {
                        Header: "Bifurcation/ Allocation",
                        accessor: "extent",
                    },
                    {
                        Header: " By Stock",
                        accessor: "units",
                    },
                    {
                        Header: "By CFMS + Stock Holding",
                        accessor: "code",
                    },
                    {
                        Header: " By Cash",
                        accessor: "description",
                    },
                    {
                        Header: " By DD",
                        accessor: "no",
                    },
                    {
                        Header: " By DD",
                        accessor: "date",
                    },
                    {
                        Header: " By DD",
                        accessor: "otherref",
                    },
                    {
                        Header: " By DD",
                        accessor: "entrydate",
                    },
                    {
                        Header: " By DD",
                        accessor: "holdername",
                    },
                ],
            },
        ],
        []
    );
    let data1 = [
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        }, {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
        {
            wardno: "1",
            blockno: "1",
            doorno: "7",
            plotno: "1",
            extent: "91.2",
            units: "y",
            code: "6",
            description: "Assigned Land",
            no: "iano.200/11",
            date: "27/12/2021",
            otherref: "Certified by MRO Vellamilli",
            entrydate: "17/10/2021",
            holdername: "Karamsetty Raju",
        },
    ];
    const [data, setTableData] = useState(data1);
    const [showModal1, setShowModal1] = useState(false);
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const columns6 = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Ward",
                        accessor: "ward",
                    },
                    {
                        Header: "Block",
                        accessor: "block",
                    },
                    {
                        Header: "Door No.",
                        accessor: "doorno",
                    },
                    {
                        Header: "Plot No.",
                        accessor: "plotno",
                    },
                    {
                        Header: "Extent",
                        accessor: "Extent",
                    },
                    {
                        Header: "Units",
                        accessor: "Units",
                    },
                    {
                        Header: "Other Reference",
                        accessor: "OtherReference",
                    },
                    {
                        Header: "EntryDate",
                        accessor: "EntryDate",
                    },
                    {
                        Header: "Holder Name",
                        accessor: "HolderName",
                    },
                ],
            },
            {
                Header: "Prohibited ",
                columns: [
                    {
                        Header: "Code",
                        accessor: "Code",
                    },
                    {
                        Header: "Description",
                        accessor: "Description",
                    },
                ],
            },
            {
                Header: "Notified Gazette ",
                columns: [
                    {
                        Header: "No",
                        accessor: "No",
                    },
                    {
                        Header: "Date",
                        accessor: "Date",
                    },
                ]
            },
        ],
        []
    );
    const data6 = [
        {
            ward: "7",
            block: "7",
            doorno: "10",
            plotno: "2",
            Extent: "96.8",
            Units: "Y",
            Code: "8",
            Description: "Assigned Land",
            No: "iano.200/11",
            Date: "27/07/2021",
            OtherReference: "Cerified by MRO Vellamilli",
            EntryDate: "10/7/2021",
            HolderName: "Karamsetty Rama Raju",
        },
        {
            ward: "6",
            block: "5",
            doorno: "10",
            plotno: "3",
            Extent: "118.54",
            Units: "Y",
            Code: "9",
            Description: "Covered by Court",
            No: "Ldisa(A)95/2005",
            Date: "12/02/2021",
            OtherReference: "Osno.788/2011.3rd addl sr.civil judge",
            EntryDate: "8/2/2021",
            HolderName: "Darmala Kanthrao",
        },
        {
            ward: "5",
            block: "8",
            doorno: "12",
            plotno: "4",
            Extent: "157.3",
            Units: "Y",
            Code: "10",
            Description: "Assigned Land",
            No: "AeS.120/01",
            Date: "8/02/2021",
            OtherReference: "Cerified by MRO Tadepalligudem",
            EntryDate: "5/2/2021",
            HolderName: "Kodati Varala Raju",
        },
        {
            ward: "4",
            block: "2",
            doorno: "7-10",
            plotno: "5",
            Extent: "100.2",
            Units: "Y",
            Code: "11",
            Description: "Covered by Court",
            No: "Nmena(B)34/2004",
            Date: "2/02/2021",
            OtherReference: "Isno.122/2001.1st addl sr.civil judge",
            EntryDate: "1/2/2021",
            HolderName: "Manpeddi Harikumarai",
        },
    ];
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Row className="mb-5 mx-2">

                    <Col lg={3} md={3} xs={3} className="mt-3"> <h5 className="notetext mt-5">Prohibited Property</h5></Col>
                    <Col lg={1} md={1} xs={1} ></Col>
                    <Col lg={8} md={8} xs={8} >
                        <div className="pageNextBtn text-md-end text-sm-end text-xxs-start text-lg-end">
                            <Button className="next  " onClick={() => setShowModal1(true)} >
                                Print
                            </Button>
                        </div></Col>
                    <Modal
                        show={showModal1} onHide={() => setShowModal1(false)}
                        dialogClassName="modal-90w"
                        aria-labelledby="example-custom-modal-styling-title"
                    >
                        <Modal.Header closeButton >
                            <Modal.Title id="example-custom-modal-styling-title">
                                Urban  Locality - Form 1
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body className="ack-modal">
                            <div className='mx-3'>
                                <div className="documentsTable pageTableMain pageTableContainer">
                                    <Row className='text-center mb-3'>
                                        <Col lg={4} md={4} xs={4}></Col>
                                        <Col lg={4} md={4} xs={4}>
                                            <div className="text-center">
                                                <Image 
                                                    width={480}
                                                    height={150}
                                                    src="/card/images/dutyfee.svg" alt="Image" /></div>
                                        </Col>
                                        <Col lg={4} md={4} xs={4}></Col>
                                    </Row>
                                    <Row className="ppregistertextbox mb-4 mx-5 py-2">
                                        <Col>SRO Name :<br></br><span className='fw-bolder'> 617 kankipadu </span>  </Col>
                                        <Col>Village Name :<br></br><span className='fw-bolder'> 123 Godavarru </span>  </Col>
                                        <Col> Dist Name : <br></br><span className='fw-bolder'>Krishna</span> </Col>
                                    </Row>
                                    <div className="table-responsive mt-5 mx-5">
                                        <PPCTable1 columns={columns6} data={data6} />
                                    </div>
                                    <Row className='mb-5'>
                                        <Col lg={3} md={3} xs={3}></Col>
                                        <Col lg={4} md={4} xs={4}>
                                            <div className="pageNextBtn">
                                                <button className="next">Print</button>
                                            </div>
                                        </Col>
                                        <Col lg={3} md={3} xs={3}></Col>
                                    </Row>
                                </div>
                            </div>
                        </Modal.Body>
                    </Modal>
                </Row>
                <div className="my-5">
                    <div className="mainWrapper my-5">
                        <div className="wrapperInner">
                            <div className="pageTableContainer">
                                <div className="acknowledgement">
                                    <button onClick={() => { settabs1("urban") }} className={`${tabs1 === "urban" ? "active imaging px-2" : "imaging"
                                        }`}>Urban</button>
                                    <button onClick={() => { settabs1("rural") }} className={`${tabs1 !== "urban" ? "active imaging px-2" : "imaging"
                                        }`}>Rural</button>
                                </div>
                                <div className="pageTableContainer pageTableMain mt-4">
                                    <div className=" justify-content-center">
                                        {tabs1 == "urban" ?
                                            <div>
                                                <Row className="mb-4">
                                                    <Col lg={1} md={1} xs={12} className="mb-1 justify-content-center"></Col>
                                                    <Col lg={4} md={4} xs={12} className="mb-1 justify-content-center">
                                                        <div className="drop-section">
                                                            <Form.Floating>
                                                                <Dropdown onSelect={handleItemClick}>
                                                                    <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                        {selectedItem || 'SRO Code'}
                                                                    </Dropdown.Toggle>
                                                                    <Dropdown.Menu>
                                                                        <table className="tableData listData tableheadBg table mb-0">
                                                                            <thead>
                                                                                <tr>
                                                                                    <th className="text-center">S Code</th>
                                                                                    <th className="text-center">Sr Name</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="text-center">101</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Kankipadu'
                                                                                        >
                                                                                            Kankipadu
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">102</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Kotabommali'>
                                                                                            Kotabommali
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">103</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Mandasa'>
                                                                                            Mandasa
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">104</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Palakonda'>
                                                                                            Palakonda
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">105</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Ichapuram'>
                                                                                            Ichapuram
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </Form.Floating>
                                                        </div>
                                                    </Col>
                                                    <Col lg={4} md={4} xs={12} className=" justify-content-center">
                                                        <div className="drop-section">
                                                            <Form.Floating>
                                                                <Dropdown onSelect={handleItemClick}>
                                                                    <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                        {selectedItem || 'Village Name'}
                                                                    </Dropdown.Toggle>
                                                                    <Dropdown.Menu>
                                                                        <table className="tableData listData tableheadBg table mb-0">
                                                                            <thead>
                                                                                <tr>
                                                                                    <th className="text-center">V Code</th>
                                                                                    <th className="text-center">Village Name</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="text-center">101</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Jagannadhapuram'
                                                                                        >
                                                                                            Jagannadhapuram
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">102</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Davuluru'>
                                                                                            Davuluru
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">103</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Godavarru'>
                                                                                            Godavarru
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">104</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Kolavennu'>
                                                                                            Kolavennu
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="text-center">105</td>
                                                                                    <td>
                                                                                        <Dropdown.Item eventKey='Kunderu'>
                                                                                            Kunderu
                                                                                        </Dropdown.Item>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </Form.Floating>
                                                        </div></Col>
                                                    <Col lg={1} md={1} xs={12} className="justify-content-center">
                                                    </Col>
                                                    <Col lg={2} md={2} xs={12} className="py-1 justify-content-center text-end"><button className={`btn btn-outline-success`} type="submit">
                                                        <Image alt="Image"
                                                            width={23}
                                                            height={23}
                                                            src="/card/images/Search-icon.svg"
                                                        /></button></Col>
                                                </Row>

                                                <Row className="mb-4 ppregistertextbox mx-1">
                                                    <Col lg={3} md={4} xs={12} className="my-3">
                                                        <h6 className=""><small className="text-dutyfee">SRO Name:---</small></h6>
                                                    </Col>
                                                    <Col lg={3} md={4} xs={12} className="my-3">
                                                        <h6 ><small className="text-dutyfee">Village Code:---</small></h6>
                                                        <p ></p>
                                                    </Col>
                                                    <Col lg={3} md={4} xs={12} className="my-3">
                                                        <h6 ><small className="text-dutyfee">District Name:---</small></h6>
                                                    </Col>
                                                    <Col lg={3} md={4} xs={12} className="my-3 text-lg-end text-sm-start">
                                                        <h6 ><small className="text-dutyfee">Page 1 of 1</small></h6>
                                                    </Col>
                                                </Row>

                                                <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                                                    <div className="table-responsive my-3" >
                                                        <Table columns={columns} data={data} />
                                                    </div></Tab.Container></div> :
                                            <div>
                                                <div className="pageTableContainer pageTableMain ">
                                                    <div className=" justify-content-center">
                                                        <Row className="mb-4">
                                                            <Col lg={1} md={1} xs={12} className="mb-1 justify-content-center"></Col>
                                                            <Col lg={4} md={4} xs={12} className="mb-1 justify-content-center">
                                                                <div className="drop-section">
                                                                    <Form.Floating>
                                                                        <Dropdown onSelect={handleItemClick}>
                                                                            <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                {selectedItem || 'SRO Code'}
                                                                            </Dropdown.Toggle>
                                                                            <Dropdown.Menu>
                                                                                <table className="tableData listData tableheadBg table mb-0">
                                                                                    <thead>
                                                                                        <tr>
                                                                                            <th className="text-center">S Code</th>
                                                                                            <th className="text-center">Sr Name</th>
                                                                                        </tr>
                                                                                    </thead>
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="text-center">101</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Amadalavalasa'
                                                                                                >
                                                                                                    Amadalavalasa
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="text-center">102</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Hiramandalam'>
                                                                                                    Hiramandalam
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="text-center">103</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Ichapuram'>
                                                                                                    Ichapuram
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </Dropdown.Menu>
                                                                        </Dropdown>
                                                                    </Form.Floating>
                                                                </div>
                                                            </Col>
                                                            <Col lg={4} md={4} xs={12} className=" justify-content-center">
                                                                <div className="drop-section">
                                                                    <Form.Floating>
                                                                        <Dropdown onSelect={handleItemClick1}>
                                                                            <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                {selectedItem1 || 'Village Name'}
                                                                            </Dropdown.Toggle>
                                                                            <Dropdown.Menu>
                                                                                <table className="tableData listData tableheadBg table mb-0">
                                                                                    <thead>
                                                                                        <tr>
                                                                                            <th className="text-center">V Code</th>
                                                                                            <th className="text-center">Village Name</th>
                                                                                        </tr>
                                                                                    </thead>
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="text-center">101</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Amadalavalasa'
                                                                                                >
                                                                                                    chalivendrampalem
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="text-center">102</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Hiramandalam'>
                                                                                                    Davuluru
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="text-center">103</td>
                                                                                            <td>
                                                                                                <Dropdown.Item eventKey='Ichapuram'>
                                                                                                    Edupugallu
                                                                                                </Dropdown.Item>
                                                                                            </td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </Dropdown.Menu>
                                                                        </Dropdown>
                                                                    </Form.Floating>
                                                                </div>
                                                            </Col>
                                                            <Col lg={1} md={1} xs={12} className="justify-content-center">
                                                            </Col>
                                                            <Col lg={2} md={2} xs={12} className="py-1 justify-content-center text-end">
                                                                <input
                                                                    type="text"
                                                                    className="justify-content-end float-end search-click"
                                                                    name=""
                                                                    placeholder=" "
                                                                />
                                                            </Col>
                                                        </Row>
                                                        <Row className="mb-4 ppregistertextbox mx-1">
                                                            <Col lg={3} md={4} xs={12} className="my-3">
                                                                <h6 className=""><small className="text-dutyfee">SRO Name:617 kankipadu</small></h6>
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="my-3">
                                                                <h6 ><small className="text-dutyfee">Village Code:103 edupugallu</small></h6>
                                                                <p ></p>
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="my-3">
                                                                <h6 ><small className="text-dutyfee">District Name:Krishna</small></h6>
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="my-3 text-lg-end text-sm-start">
                                                                <h6 ><small className="text-dutyfee">Page 1 of 1</small></h6>
                                                            </Col>
                                                        </Row>
                                                        <div className="table-responsive">
                                                            <PPCTable columns={columns9} data={data9} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                                <div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div></>
    );
};
export default PPRegisterUrban;
