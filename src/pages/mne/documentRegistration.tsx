import React, { useState,useMemo } from 'react';
import Head from "next/head";
import { Row, Col, Button, Modal } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from '../../components/Stepper';
import { Form } from 'react-bootstrap';
import { DatePicker } from 'antd';
import {Tab,Nav,} from "react-bootstrap";
import TableInputText from '../../components/TableInputText';
import TableDropDown from '../../components/TableDropDown';
const { RangePicker } = DatePicker;
import Image from "next/image";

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
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1 = () => setShow1(true);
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
                            Page {pageIndex + 1} of {pageOptions.length}
                        </a>
                    </li>
                    <li
                        className="paginationPrev pageNav"
                        onClick={() => previousPage()}
                        // disabled={!canPreviousPage}
                    >
                        <a className="page-link">
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image  alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function WeblandCheckTable({ columns, data }) {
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
        <div>
            <div className="tableWithPagination table-responsive">
                <table
                    className="tableData listData tableheadBg table headColSpacing"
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
                            <th className="text-center">
                                Sur. No.
                                <span>వరుస సంఖ్య</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Total Extent
                                <span>పూర్తి విస్తీర్ణం</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Land Nature
                                <span>భూమి స్వభావం</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Tax<span>       </span><br></br>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Land Class
                                <span>భూమి వివరణ</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Khata No.
                                <span>ఖాతా నంబరు</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Pattadhar Name
                                <span>పట్టాదారు పేరు(తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Occupent Name
                                <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Occ Ext
                                <span>అనుభవ విస్తీర్ణం</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Enjoyment Nature
                                <span>అనుభవ స్వభావం</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Occupent Father
                                <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Pattadhar Father
                                <span>పట్టాదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Village Name   <span></span>  <br></br>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Mut Date <span></span><br></br>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Aadhar No.
                                <span>ఆధార్</span>
                            </th>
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
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function MarketvalueTable({ columns, data }) {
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
                            <th rowSpan={2} className="text-center">S No</th>
                            <th rowSpan={2} className="text-center">Survey No</th>
                            <th rowSpan={2} className="text-center">Sub No</th>
                            <th rowSpan={2} className="text-center">Land Rate Rs per Acre</th>
                            <th rowSpan={2} className="text-center">Effective Date(DD/MM/YY)</th>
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
                            <Image  alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function PPCTable1({ columns, data }) {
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
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function MarketvalueTable1({ columns, data }) {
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
                            <th rowSpan={2} className="text-center">S No</th>
                            <th rowSpan={2} className="text-center">Survey No</th>
                            <th rowSpan={2} className="text-center">Sub No</th>
                            <th rowSpan={2} className="text-center">Land Rate Rs per Acre</th>
                            <th rowSpan={2} className="text-center">Effective Date(DD/MM/YY)</th>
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
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image alt='Image'width={15} height={18}  src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function WeblandCheckTable1({ columns, data }) {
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
        <div>
            <div className="tableWithPagination table-responsive">
                <table
                    className="tableData listData tableheadBg table headColSpacing"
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
                            <th rowSpan={2} className="text-center">
                                Sur. No.
                                <span>వరుస సంఖ్య</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Total Extent
                                <span>పూర్తి విస్తీర్ణం</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Land Nature
                                <span>భూమి స్వభావం</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Tax<span>       </span><br></br>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Land Class
                                <span>భూమి వివరణ</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Khata No.
                                <span>ఖాతా నంబరు</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Pattadhar Name
                                <span>పట్టాదారు పేరు(తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className="text-center">
                                Occupent Name
                                <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Occ Ext
                                <span>అనుభవ విస్తీర్ణం</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Enjoyment Nature
                                <span>అనుభవ స్వభావం</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Occupent Father
                                <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Pattadhar Father
                                <span>పట్టాదారు పేరు (తండ్రి/భర్త)</span>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Village Name   <span></span>  <br></br>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Mut Date <span></span><br></br>
                            </th>
                            <th rowSpan={2} className=" text-center">
                                Aadhar No.
                                <span>ఆధార్</span>
                            </th>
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
                            <Image alt='Image'width={15} height={18}  src="/card/images/pagination-prev.jpg" />
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function PaginationTesting() {
    const tableData = [
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2321, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2322, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2323, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2324, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2325, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2326, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2327, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2328, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2329, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2330, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2322, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2323, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2324, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2325, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2326, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2327, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2328, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2329, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2330, ackYear: 2022, presentantName: 'Presentant Name' },
    ]
    const [activeTab, setActiveTab] = useState('first');
    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const currentTableData = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return tableData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, tableData]);
    const totalPages = Math.ceil(tableData.length / PageSize);
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1 = () => setShow1(true);
    const [show2, setShow2] = useState(false);
    const handleClose2 = () => setShow2(false);
    const handleShow2 = () => setShow2(true);
    const [show3, setShow3] = useState(false);
    const handleClose3 = () => setShow3(false);
    const handleShow3 = () => setShow3(true);
    const [show4, setShow4] = useState(false);
    const handleClose4 = () => setShow4(false);
    const handleShow4 = () => setShow4(true);
    const [show5, setShow5] = useState(false);
    const handleClose5 = () => setShow5(false);
    const handleShow5 = () => setShow5(true);
    const [selectedOption, setSelectedOption] = useState("S/o");
    const handleOptionClick = (event) => { setSelectedOption(event.target.textContent); };
    const [inputs, setinputs] = useState({ SROCode: "", SROCode1: "", SROCode2: "", villagename: "", villagename1: "", villagename2: "", surveynumber: "", surveynumber1: "", surveynumber2: "", major1: "", minor1: "", SROCode3: "", SROCode4: "", SROCode5: "", villagename3: "", villagename4: "", villagename5: "", surveynumber3: "", surveynumber4: "", surveynumber5: "" });
    const onChangeHandlerInputs = (e: any) => {
        let addname = e.target.name
        let addValue = e.target.value
        setinputs({ ...inputs, [addname]: addValue });
    };
    const [selectedOption3, setSelectedOption3] = useState("");
    const [major1, setmajor1] = useState("");
    const [selectedOption2, setSelectedOption2] = useState("");
    const [minor1, setminor1] = useState("");
    const onClickHandler6 = () => {
        if ((selectedOption3 !== '0' && selectedOption2 !== '0') && (selectedOption3 !== '' && selectedOption2 !== '')) {
            handleShow5();
        }
    };
    const [show6, setShow6] = useState(false);
    const handleClose6 = () => setShow6(false);
    const handleShow6 = () => setShow6(true);
    const [show7, setShow7] = useState(false);
    const handleClose7 = () => setShow7(false);
    const handleShow7 = () => setShow7(true);
    const [show8, setShow8] = useState(false);
    const handleClose8 = () => setShow8(false);
    const handleShow8 = () => setShow8(true);
    const [show9, setShow9] = useState(false);
    const handleClose9 = () => setShow9(false);
    const handleShow9 = () => setShow9(true);
    const [selectedOption1, setSelectedOption1] = useState("S/o");
    const handleOptionClick1 = (event) => { setSelectedOption1(event.target.textContent); };
    const tableData1 = [
        { userName: 'User Name', ackNo: 1, ackYear: 2022, presentantName: 'Presentant Name', },
        { userName: 'User Name', ackNo: 2, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 3, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2322, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2323, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
        { userName: 'User Name', ackNo: 2320, ackYear: 2022, presentantName: 'Presentant Name' },
    ]
    const [currentPage1, setCurrentPage1] = useState(1);
    const [PageSize1, setPageSize1] = useState(5);
    const totalPages1 = Math.ceil(tableData1.length / PageSize1);
    const VerifiedTableData = useMemo(() => {
        const firstPageIndex = (currentPage1 - 1) * PageSize1;
        const lastPageIndex = firstPageIndex + PageSize1;
        return tableData1.slice(firstPageIndex, lastPageIndex);
    }, [currentPage1, PageSize1, tableData1]);
    const columns1 = React.useMemo(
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
    const data1 = [
        {
            SurveyNo: "406",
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
            SurveyNo: "583",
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
            SurveyNo: "215",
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
            SurveyNo: "216",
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
            SurveyNo: "127",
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
            SurveyNo: "186",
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
            SurveyNo: "243",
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
            SurveyNo: "116",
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
            SurveyNo: "109",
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
            SurveyNo: "541",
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
    const webcolumns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Sur. No.",
                        accessor: "surNo",
                    },
                    {
                        Header: "Total Extent",
                        accessor: "totalExtent",
                    },
                    {
                        Header: "Land Nature",
                        accessor: "landNature",
                    },
                    {
                        Header: "Tax",
                        accessor: "tax",
                    },
                    {
                        Header: "Land Class",
                        accessor: "landClass",
                    },
                    {
                        Header: "Khata No",
                        accessor: "khataNo",
                    },
                    {
                        Header: "Pattadhar Name",
                        accessor: "pattadharName",
                    },
                    {
                        Header: "Occupent Name",
                        accessor: "occupentName",
                    },
                    {
                        Header: "Occ Ext",
                        accessor: "occExt",
                    },
                    {
                        Header: "Enjoyment Nature",
                        accessor: "enjoymentNature",
                    },
                    {
                        Header: "Occupent Father",
                        accessor: "occupentFather",
                    },
                    {
                        Header: "Pattadhar Father.",
                        accessor: "pattadharFather",
                    },
                    {
                        Header: "Village Name.",
                        accessor: "villageName",
                    },
                    {
                        Header: "Mut Date.",
                        accessor: "mutDate",
                    },
                    {
                        Header: "Aadhar No.",
                        accessor: "aadharno.",
                    },
                ],
            },
        ],
        []
    );
    const webdata = [
        {
            surNo: "100",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "391",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "265",
            totalExtent: "",
            landNature: "",
            tax: "",
            landClass: "",
            khataNo: "",
            pattadharName: "",
            occupentName: "",
            occExt: "",
            EnjoymentNature: "",
            occupentFather: "1448",
            pattadharFather: "పొట్నూరి శ్రీమన్నారాయణ (అప్పల రాములు)",
            villageName: "పొట్నూరి శ్రీమన్నారాయణ (అప్పల రాములు)",
            mutDate: "0.1800",
            aadharno: "కొనుగోలు",
        },
        {
            surNo: "610",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "363",
            totalExtent: "13/2",
            landNature: "1.1500",
            tax: "0.0000",
            landClass: "1.1500",
            khataNo: "పట్టా",
            pattadharName: "9.55",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "1.1500",
            occupentFather: "464",
            pattadharFather: "భీమవరపు పార్వతి(గిరిరెడ్డి)",
            villageName: "భీమవరపు పార్వతి(గిరిరెడ్డి)",
            mutDate: "5400",
            aadharno: "ధాఖలు",
        },
        {
            surNo: "195",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
    ];
    const marketcolumns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "S No",
                        accessor: "SNo",
                    },
                    {
                        Header: "Survey No",
                        accessor: "SurveyNo",
                    },
                    {
                        Header: "Sub No",
                        accessor: "SubNo",
                    },
                    {
                        Header: "Land Rate Rs per Acre",
                        accessor: "LandRateRsperAcre",
                    },
                    {
                        Header: "Effective Date(DD/MM/YY)",
                        accessor: "EffectiveDate",
                    },
                ],
            },
        ],
        []
    );
    const marketdata = [
        {
            SNo: "166",
            SurveyNo: "2",
            SubNo: "1",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "200",
            SurveyNo: "2",
            SubNo: "2",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "376",
            SurveyNo: "2",
            SubNo: "3A",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "477",
            SurveyNo: "2",
            SubNo: "3B",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "164",
            SurveyNo: "2",
            SubNo: "1",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "146",
            SurveyNo: "2",
            SubNo: "1",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "159",
            SurveyNo: "2",
            SubNo: "1",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
    ];
    const columns6 = React.useMemo(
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
    const data6 = [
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
    const marketcolumns1 = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "S No",
                        accessor: "SNo",
                    },
                    {
                        Header: "Survey No",
                        accessor: "SurveyNo",
                    },
                    {
                        Header: "Sub No",
                        accessor: "SubNo",
                    },
                    {
                        Header: "Land Rate Rs per Acre",
                        accessor: "LandRateRsperAcre",
                    },
                    {
                        Header: "Effective Date(DD/MM/YY)",
                        accessor: "EffectiveDate",
                    },
                ],
            },
        ],
        []
    );
    const marketdata1 = [
        {
            SNo: "900",
            SurveyNo: "2",
            SubNo: "1",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "901",
            SurveyNo: "2",
            SubNo: "2",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "903",
            SurveyNo: "2",
            SubNo: "3A",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "904",
            SurveyNo: "2",
            SubNo: "3B",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "906",
            SurveyNo: "2",
            SubNo: "3B",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
        {
            SNo: "907",
            SurveyNo: "2",
            SubNo: "3B",
            LandRateRsperAcre: "0",
            EffectiveDate: "14/05/2018",
        },
    ];
    const webcolumns1 = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Sur. No.",
                        accessor: "surNo",
                    },
                    {
                        Header: "Total Extent",
                        accessor: "totalExtent",
                    },
                    {
                        Header: "Land Nature",
                        accessor: "landNature",
                    },
                    {
                        Header: "Tax",
                        accessor: "tax",
                    },
                    {
                        Header: "Land Class",
                        accessor: "landClass",
                    },
                    {
                        Header: "Khata No",
                        accessor: "khataNo",
                    },
                    {
                        Header: "Pattadhar Name",
                        accessor: "pattadharName",
                    },
                    {
                        Header: "Occupent Name",
                        accessor: "occupentName",
                    },
                    {
                        Header: "Occ Ext",
                        accessor: "occExt",
                    },
                    {
                        Header: "Enjoyment Nature",
                        accessor: "enjoymentNature",
                    },
                    {
                        Header: "Occupent Father",
                        accessor: "occupentFather",
                    },
                    {
                        Header: "Pattadhar Father.",
                        accessor: "pattadharFather",
                    },
                    {
                        Header: "Village Name.",
                        accessor: "villageName",
                    },
                    {
                        Header: "Mut Date.",
                        accessor: "mutDate",
                    },
                    {
                        Header: "Aadhar No.",
                        accessor: "aadharno.",
                    },
                ],
            },
        ],
        []
    );
    const webdata1 = [
        {
            surNo: "188",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "189",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "190",
            totalExtent: "",
            landNature: "",
            tax: "",
            landClass: "",
            khataNo: "",
            pattadharName: "",
            occupentName: "",
            occExt: "",
            EnjoymentNature: "",
            occupentFather: "1448",
            pattadharFather: "పొట్నూరి శ్రీమన్నారాయణ (అప్పల రాములు)",
            villageName: "పొట్నూరి శ్రీమన్నారాయణ (అప్పల రాములు)",
            mutDate: "0.1800",
            aadharno: "కొనుగోలు",
        },
        {
            surNo: "1923",
            totalExtent: "13/2",
            landNature: "1.1500",
            tax: "0.0000",
            landClass: "1.1500",
            khataNo: "పట్టా",
            pattadharName: "9.55",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "1.1500",
            occupentFather: "464",
            pattadharFather: "భీమవరపు పార్వతి(గిరిరెడ్డి)",
            villageName: "భీమవరపు పార్వతి(గిరిరెడ్డి)",
            mutDate: "5400",
            aadharno: "ధాఖలు",
        },
        {
            surNo: "168",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
        {
            surNo: "188",
            totalExtent: "13/1",
            landNature: "0.2000",
            tax: "0.0000",
            landClass: "0.2000",
            khataNo: "పట్టా",
            pattadharName: "40.00",
            occupentName: "పుంజ",
            occExt: "బోరునీరు",
            EnjoymentNature: "0.2000",
            occupentFather: "1008",
            pattadharFather: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            villageName: "అన్నపురేడా శివప్రసాద్ రెడ్డి (స్వామి రెడ్డి)",
            mutDate: "0.0200",
            aadharno: "క్రయం",
        },
    ];
    return (
        <>
        <div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Document Registration</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Document Registration</h4>
                        </div>
                        <Tab.Container activeKey={activeTab} 
                        // onSelect={(key) => setActiveTab(key)}
                        >
                            <div className="documentsTable pageTableMain pageTableContainer">
                                <Row >
                                    <Col lg={3} md={12} sm={12} className="pageTableTabs pageTableMain  tabsList-pd">
                                        <Nav variant="pills" >
                                            <Nav.Item >
                                                <Nav.Link eventKey="first" className="small  text-xs p-1 " >
                                                    Pending
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="second" className="small  text-xs p-1">
                                                    Verified
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="third" className="small  text-xs p-1 ">
                                                    Rejected
                                                </Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </Col>
                                    <Col lg={0} md={0} sm={0}></Col>
                                    <Col lg={5} md={10} sm={12} className="float-end my-1">
                                        <input
                                            type="text"
                                            className="justify-content-end float-end search-click"
                                            name=""
                                            placeholder=" Please search with - CS No / Ack No / App No / Presentant Name"
                                        />
                                    </Col>
                                    <Col lg={1} md={9} sm={12} className="my-1 mx-2 px-1">
                                        <button className="today">Today</button>
                                    </Col>
                                    <Col lg={2} md={6} sm={12} className="my-1">
                                        <div className="searchFiler">
                                            <RangePicker />
                                        </div>
                                    </Col>
                                </Row>
                                <Tab.Content>
                                    <Tab.Pane eventKey="first">
                                        <div className="table-responsive">
                                            <table className='tableData listData tableheadBg table'
                                            >
                                                <thead>
                                                    <tr>
                                                        <th rowSpan={2} className="extraFont text-center">User </th>
                                                        <th rowSpan={2} className="extraFont text-center">Ack.No</th>
                                                        <th rowSpan={2} className=" text-center">Ack. Year</th>
                                                        <th rowSpan={2} className=" text-center">presentation Name</th>
                                                        <th colSpan={6} className=" text-center"> Document Verification Nature of Document </th>
                                                        <th rowSpan={2} className=" text-center">Action</th>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-center smallFont">PP Check</th>
                                                        <th className="text-center smallFont"> Web Land/CDMA Check</th>
                                                        <th className="text-center smallFont">Market Value</th>
                                                        <th className="text-center smallFont">Basic Details</th>
                                                        <th className="text-center smallFont">Major</th>
                                                        <th className="text-center smallFont">Minor</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <Modal show={show1} onHide={handleClose1} className='documentModal modal-lg '>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Prohibited Property Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" /><h5 className='mt-3 mx-3 mb-4 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode" value={inputs.SROCode}  label={"SRO Code"} errorMessage={"SROCode is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename" value={inputs.villagename}  label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber" value={inputs.surveynumber}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 " >Check</Button>
                                                                    </div>
                                                                    <div className="col"></div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <PPCTable columns={columns1} data={data1} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show2} onHide={handleClose2} className='documentModal modal-lg'>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Market Value Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image  alt='Image'width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" /><h5 className='mt-3 mx-3 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode1" value={inputs.SROCode1}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename1" value={inputs.villagename1} label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber1" value={inputs.surveynumber1}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 " >Check</Button>
                                                                    </div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <MarketvalueTable columns={marketcolumns} data={marketdata} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show3} onHide={handleClose3} className='documentModal modal-lg'>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Web Land Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" /><h5 className='mt-3 mx-3 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode2" value={inputs.SROCode2}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename2" value={inputs.villagename2}  label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber2" value={inputs.surveynumber2}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 ">Check</Button>
                                                                    </div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <WeblandCheckTable columns={webcolumns} data={webdata} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show4} onHide={handleClose4} className='documentModal modal-lg'>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Basic Details </Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='px-5 py-5'>
                                                                    <div className='px-5 py-5'>
                                                                        <div >
                                                                            <Row>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Presentant Name"
                                                                                            value="Srinivas" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Presentant Name
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Nominee Name"
                                                                                            value="Swapna" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Nominee Name
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <h5 className="mt-4 mb-3">Consider Presentant As</h5>
                                                                            <div className="mb-4">
                                                                                <Form.Check
                                                                                    value="Executant"
                                                                                    type="radio"
                                                                                    aria-label="Executant"
                                                                                    label="Executant" checked />
                                                                            </div>
                                                                            <Row>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="ID Proof"
                                                                                            value="Aadhar Number" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            ID Proof
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="ID Number"
                                                                                            value="xxxx xxxx xxxx" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            ID Number
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Age"
                                                                                            value="101" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Age
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <div className="input-group">
                                                                                        <button
                                                                                            className="btn btn-outline-secondary dropdown-toggle "
                                                                                            type="button"
                                                                                            data-bs-toggle="dropdown"
                                                                                            aria-expanded="false"
                                                                                            style={{ color: "#4D4D4D", borderRadius: "12px 0px 0px 12px", borderColor: "#6096BA", backgroundColor: "#F6F9FB" }}
                                                                                        >
                                                                                            {selectedOption}
                                                                                        </button>
                                                                                        <ul className="dropdown-menu">
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>S/o</a></li>
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>D/o</a></li>
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>W/o</a></li>
                                                                                        </ul>
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="text"
                                                                                                placeholder="Relation Name"
                                                                                                className="form-control"
                                                                                                value="venkateswara rao" readOnly
                                                                                            />
                                                                                            <label htmlFor="floatingInputCustom">
                                                                                                Relation Name
                                                                                            </label>
                                                                                        </Form.Floating>
                                                                                    </div>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={8} md={8} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Address"
                                                                                            value="Flat-101/ secundrabad, Hyderabad" readOnly
                                                                                        />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Address
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Presentant Date"
                                                                                            value="5" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            no.of schedules
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="No of Sheets"
                                                                                            value="10/01/2023" readOnly
                                                                                        />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            presentant Date
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Registration Type"
                                                                                            value="2 " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Stamp Duty Borne by Document
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Book Type"
                                                                                            value="10" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            No.of Sheets
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Book Type"
                                                                                            value="Registration Type" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Registration Type
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show5} onHide={handleClose5}>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Success Message</Modal.Title>
                                                        </Modal.Header>
                                                        <Modal.Body className="justify-content-center text-center">
                                                            <Image alt='Image' width={60} height={60}
                                                                src="/card/images/accept1.svg" />
                                                            <h6>CS Number 1234 has been generated successfully</h6>
                                                        </Modal.Body>
                                                        <Modal.Footer className="justify-content-center">
                                                        </Modal.Footer>
                                                    </Modal>
                                                    {currentTableData.map((item, i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <td className='text-center p-3'>{item.userName}</td>
                                                                <td className='text-center p-3'>{item.ackNo}</td>
                                                                <td className='text-center p-3'>{item.ackYear}</td>
                                                                <td className='text-center p-3'>{item.presentantName}</td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow1}>Check</Button>
                                                                </td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow3}>Check
                                                                </Button>
                                                                </td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow2}>Check
                                                                </Button>
                                                                </td>
                                                                <td className='text-center p-3 pageNextBtn' onClick={handleShow4}><Button className='bluebuttonclass'>View
                                                                </Button></td>
                                                                <td className='text-center p-3'>
                                                                    <TableDropDown required={true} onChange={(e) => setSelectedOption3(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "01" },
                                                                        { value: 20, label: "02" },
                                                                        { value: 30, label: "03" },
                                                                        { value: 40, label: "04" }
                                                                    ]}
                                                                    name={"major1"} keyName={"label"} keyValue={"value"} label={"Major"} errorMessage={"Major is Required."} disabled={false} value={''} />
                                                                </td>
                                                                <td className='text-center p-3'>
                                                                    <TableDropDown required={true} onChange={(e) => setSelectedOption2(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "01" },
                                                                        { value: 20, label: "02" },
                                                                        { value: 30, label: "03" },
                                                                        { value: 40, label: "04" }
                                                                    ]}
                                                                    name={"minor1"} keyName={"label"} keyValue={"value"} label={"Minor"} errorMessage={"Minor is Required."} disabled={false} value={''} />
                                                                </td>
                                                                <td className="text-center d-flex ">
                                                                    <button
                                                                        className="basicDetails"
                                                                    >
                                                                        {" "}
                                                                        <Image alt='Image'
                                                                            width={25}
                                                                            height={60}
                                                                            onClick={() => {
                                                                                onClickHandler6();
                                                                            }}
                                                                            src="/card/images/check-mark.svg" />
                                                                        <small className='pb-3'>Verify</small>
                                                                    </button>
                                                                    <button className="print">
                                                                        {" "}
                                                                        <Image alt='Image' width={25} height={60} src="/card/images/Cancel.svg" />
                                                                        <small className='pb-3'>Cancel/Reject</small>
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                            <div className="pagination d-flex align-items-center justify-content-end">
                                                <div className="paginationMain mb-4">
                                                    <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                                        <li className="PageItems">
                                                            Items per page:{" "}
                                                            <select className='text-center'
                                                                value={PageSize}
                                                                onChange={(e) => {
                                                                    setPageSize(Number(e.target.value));
                                                                    setCurrentPage(1)
                                                                }}
                                                            >
                                                                {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (
                                                                    <option key={pageSize} value={pageSize}>
                                                                        {pageSize}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </li>
                                                        <li className="pagesList">
                                                            <a className="page-link">
                                                                Page {currentPage} of {Math.ceil(tableData.length / PageSize)}
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className='paginationMain d-flex'>
                                                    <ul className='pagination d-flex'>
                                                        <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)}
                                                        //  disabled={currentPage === 1}
                                                        >
                                                            <a className="page-link mb-5"  >
                                                                <Image  alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                                            </a>
                                                        </li>
                                                        <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                                                        //  disabled={currentPage === totalPages}
                                                         >
                                                            <a className="page-link mb-5">
                                                                <Image  alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="second">
                                        <div className="table-responsive">
                                            <table className='tableData listData tableheadBg table'>
                                                <thead>
                                                    <tr>
                                                        <th rowSpan={2} className="extraFont text-center">User </th>
                                                        <th rowSpan={2} className="extraFont text-center">Ack.No</th>
                                                        <th rowSpan={2} className=" text-center">Ack. Year</th>
                                                        <th rowSpan={2} className=" text-center">presentation Name</th>
                                                        <th colSpan={6} className=" text-center"> Document Verification Nature of Document </th>
                                                        <th rowSpan={2} className=" text-center">Action</th>
                                                    </tr>
                                                    <tr>
                                                        <th className="text-center smallFont">PP Check</th>
                                                        <th className="text-center smallFont"> Web Land/CDMA Check</th>
                                                        <th className="text-center smallFont">Market Value</th>
                                                        <th className="text-center smallFont">Basic Details</th>
                                                        <th className="text-center smallFont">Major</th>
                                                        <th className="text-center smallFont">Minor</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <Modal show={show6} onHide={handleClose6} className='documentModal modal-lg  '>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Prohibited Property Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" />
                                                                    <h5 className='mt-3 mx-3 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode3" value={inputs.SROCode3}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename3" value={inputs.villagename3}  label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber3" value={inputs.surveynumber3}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 ">Check</Button>
                                                                    </div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <PPCTable1 columns={columns6} data={data6} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show8} onHide={handleClose8} className='documentModal modal-lg  '>
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Web Land Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" /><h5 className='mt-3 mx-3 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode4" value={inputs.SROCode4} label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename4" value={inputs.villagename4}  label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber4" value={inputs.surveynumber4}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 ">Check</Button>
                                                                    </div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <WeblandCheckTable1 columns={webcolumns1} data={webdata1} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show7} onHide={handleClose7} className='documentModal modal-lg ' >
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Market Value Check</Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='d-flex'>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/leftArrow.svg" /><h5 className='mt-3 mx-3 crop-image-text'>Schedule 1-Rural</h5>
                                                                    <Image alt='Image' width={15} height={60}
                                                                        src="/card/images/rightArrow.svg" />
                                                                </div>
                                                                <div className="row ">
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="number" name="SROCode5" value={inputs.SROCode5}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-4 mt-4">
                                                                        <TableInputText type="text" name="villagename5" value={inputs.villagename5} label={"Village Name"} errorMessage={"Village Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col-md-2 mt-4">
                                                                        <TableInputText type="text" name="surveynumber5" value={inputs.surveynumber5}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                                                    </div>
                                                                    <div className="col"></div>
                                                                    <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                                                        <Button className="next mb-4 ">Check</Button>
                                                                    </div>
                                                                </div>
                                                                <hr></hr>
                                                                <div className="row mt-5 ">
                                                                    <div className="col ">
                                                                    </div>
                                                                    <div className="col" >
                                                                    </div>
                                                                    <div className="col">
                                                                        <input type="text" className="justify-content-end float-end search-click mb-4" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                                                    </div>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <MarketvalueTable1 columns={marketcolumns1} data={marketdata1} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    <Modal show={show9} onHide={handleClose9} className='documentModal modal-lg ' >
                                                        <Modal.Header closeButton>
                                                            <Modal.Title>Basic Details </Modal.Title>
                                                        </Modal.Header>
                                                        <div className='mx-3'>
                                                            <div className="documentsTable pageTableMain pageTableContainer">
                                                                <div className='px-5 py-5'>
                                                                    <div className='px-5 py-5'>
                                                                        <div >
                                                                            <Row>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Presentant Name"
                                                                                            value="Ashok" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Presentant Name
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Nominee Name"
                                                                                            value="Karthik " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Nominee Name
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <h5 className="mt-4 mb-3">Consider Presentant As</h5>
                                                                            <div className="mb-4">
                                                                                <Form.Check
                                                                                    value="Executant"
                                                                                    type="radio"
                                                                                    aria-label="Executant"
                                                                                    label="Executant" checked />
                                                                            </div>
                                                                            <Row>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="ID Proof"
                                                                                            value="Aadhar Number" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            ID Proof
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="ID Number"
                                                                                            value="xxxx xxxx xxxx " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            ID Number
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Age"
                                                                                            value=" 102" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Age
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <div className="input-group">
                                                                                        <button
                                                                                            className="btn btn-outline-secondary dropdown-toggle "
                                                                                            type="button"
                                                                                            data-bs-toggle="dropdown"
                                                                                            aria-expanded="false"
                                                                                            style={{ color: "#4D4D4D", borderRadius: "12px 0px 0px 12px", borderColor: "#6096BA", backgroundColor: "#F6F9FB" }}
                                                                                        >
                                                                                            {selectedOption1}
                                                                                        </button>
                                                                                        <ul className="dropdown-menu">
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick1}>S/o</a></li>
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick1}>D/o</a></li>
                                                                                            <li><a className="dropdown-item" href="#" onClick={handleOptionClick1}>W/o</a></li>
                                                                                        </ul>
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="text"
                                                                                                placeholder="Relation Name"
                                                                                                className="form-control"
                                                                                                value="venkateswara rao" readOnly
                                                                                            />
                                                                                            <label htmlFor="floatingInputCustom">
                                                                                                Relation Name
                                                                                            </label>
                                                                                        </Form.Floating>
                                                                                    </div>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={8} md={8} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Address"
                                                                                            value="Block-14/14, Kukatpally,Hyderabad" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Address
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Presentant Date"
                                                                                            value="2 " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            no.of schedules
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <Row>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="No of Sheets"
                                                                                            value="10/01/2023" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            presentant Date
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Registration Type"
                                                                                            value="6 " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Stamp Duty Borne by Document
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Book Type"
                                                                                            value="20 " readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            No.of Sheets
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            placeholder="Book Type"
                                                                                            value=" Registration Type" readOnly />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Registration Type
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Modal>
                                                    {VerifiedTableData.map((item, i) => {
                                                        return (
                                                            <tr key={i} >
                                                                <td className='text-center p-3'>{item.userName}</td>
                                                                <td className='text-center p-3'>{item.ackNo}</td>
                                                                <td className='text-center p-3'>{item.ackYear}</td>
                                                                <td className='text-center p-3'>{item.presentantName}</td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow6} >Check</Button></td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow8}  >Check</Button></td>
                                                                <td className='text-center p-3 pageNextBtn'><Button className='bluebuttonclass' onClick={handleShow7} >Check</Button></td>
                                                                <td className='text-center p-3 pageNextBtn' ><Button className='bluebuttonclass' onClick={handleShow9} >View</Button></td>
                                                                <td className='text-center p-3'>
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            placeholder="01"
                                                                            value="03" readOnly
                                                                            autoComplete="off" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Major
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </td>
                                                                <td className='text-center p-3'>
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            placeholder="01"
                                                                            value="02" readOnly
                                                                            autoComplete="off" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Minor
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </td>
                                                                <td className="text-center d-flex ">
                                                                    <button
                                                                        className="basicDetails"
                                                                    >
                                                                        {" "}
                                                                        <Image alt='Image'
                                                                            width={25}
                                                                            height={60}
                                                                            src="/card/images/print.svg" />
                                                                        <small className='pb-3'>Print</small>
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                            <div className="pagination d-flex align-items-center justify-content-end">
                                                <div className="paginationMain mb-4">
                                                    <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                                        <li className="PageItems">
                                                            Items per page:{" "}
                                                            <select className='text-center'
                                                                value={PageSize1}
                                                                onChange={(e) => {
                                                                    setPageSize1(Number(e.target.value));
                                                                    setCurrentPage1(1);
                                                                }}
                                                            >
                                                                {[5, 10, 15, 20, 30, 40, 50].map((pageSize1) => (
                                                                    <option key={pageSize1} value={pageSize1}>
                                                                        {pageSize1}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </li>
                                                        <li className="pagesList ">
                                                            <a className="page-link">
                                                                Page {currentPage1} of {Math.ceil(tableData1.length / PageSize1)}
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className='paginationMain d-flex'>
                                                    <ul className='pagination d-flex'>
                                                        <li className='paginationPrev pageNav' onClick={() => setCurrentPage1(currentPage1 > 1 ? currentPage1 - 1 : currentPage1)} 
                                                        // disabled={currentPage1 === 1}
                                                        >
                                                            <a className="page-link mb-5"  >
                                                                <Image  alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                                            </a>
                                                        </li>
                                                        <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)} 
                                                        // disabled={currentPage1 === totalPages1}
                                                        >
                                                            <a className="page-link mb-5">
                                                                <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                </Tab.Content>
                            </div>
                        </Tab.Container>
                    </div>
                </div>
            </div>
        </>
    );
}
export default PaginationTesting;
