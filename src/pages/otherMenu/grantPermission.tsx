import { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Row, Col, Table, Button, Modal } from "react-bootstrap";
import { DatePicker } from 'antd';
// import styles from './global.scss';
const { RangePicker } = DatePicker;
const GrantPermission = () => {
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const pendingtableData = [
        {
            id: 1,
            SNo: "1",
            UserName: "Krishna",
            RegType: "Urban",
            SROName: "KANKIPADU",
            DistrictName: "Krishna",
            VillageName: "Kankipadu",
            PPCheck: "",
            AllowPermission: "",
        },
        {
            id: 2,
            SNo: "2",
            UserName: "Bharat",
            RegType: "Urban",
            SROName: "KANKIPADU",
            DistrictName: "Krishna",
            VillageName: "Kankipadu",
            PPCheck: "",
            AllowPermission: "",
        },
        {
            id: 3,
            SNo: "3",
            UserName: "Rakesh",
            RegType: "Urban",
            SROName: "KANKIPADU",
            DistrictName: "Krishna",
            VillageName: "Kankipadu",
            PPCheck: "",
            AllowPermission: "",
        },
        {
            id: 4,
            SNo: "4",
            UserName: "Sudarshan",
            RegType: "Urban",
            SROName: "KANKIPADU",
            DistrictName: "Krishna",
            VillageName: "Kankipadu",
            PPCheck: "",
            AllowPermission: "",
        },
        {
            id: 5,
            SNo: "5",
            UserName: "Prashanth",
            RegType: "Urban",
            SROName: "KANKIPADU",
            DistrictName: "Krishna",
            VillageName: "Kankipadu",
            PPCheck: "",
            AllowPermission: "",
        },
    ]

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [disabledRows, setDisabledRows] = useState([]);
    const [isButtonDisabled, setIsButtonDisabled] = useState(null);

    function handleClick(index) {
        setIsModalOpen(true);
        setIsButtonDisabled(index);
        setDisabledRows([...disabledRows, index]);
    }

    function handleSubmit(index) {
        setIsModalOpen(false);
        // setIsButtonDisabled(null);
        // setDisabledRows(disabledRows.filter((rowIndex) => rowIndex !== index));
    }


    function setPageSize(arg0: number) {
        throw new Error("Function not implemented.");
    }

    function previousPage(): void {
        throw new Error("Function not implemented.");
    }

    function nextPage(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <div className="pageMainWrap">
            <Head>
                <title>Grant Permission-CARD</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>
            <div className="mainWrapper">
                <div className="otherMenuwrapperInner1">
                    <div className="acknowledgement">
                        <h4>PP Grant Permission</h4>
                    </div>
                    <div className="documentsTable pageTableMain pageTableContainer">
                        <Row >
                            <Col xxl={2} xl={2} lg={2} md={12} sm={12} >
                            </Col>
                            <Col xxl={0} xl={0} lg={0} md={0} sm={0}></Col>
                            <Col xxl={5} xl={5} lg={8} md={10} sm={12} className="float-end my-1">
                                <input
                                    type="text"
                                    className="justify-content-end float-end search-click"
                                    name=""
                                    placeholder=" Search Here"
                                />
                            </Col>
                            <Col xxl={1} xl={1} lg={12} md={9} sm={12} className="my-1 mx-2 px-1">
                                <button className="today">Today</button>
                            </Col>
                            <Col xxl={2} xl={2} lg={4} md={6} sm={12} className="my-1">
                                <div className="searchFiler">
                                    <RangePicker />
                                </div>
                            </Col>
                        </Row>
                        <div className="table-responsive">
                            <Table bordered className="tableData listData tableheadBg">
                                <thead>
                                    <tr>
                                        <th rowSpan={2} className="text-center">
                                            S.No
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            User Name
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            Reg Type
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            SRO Name
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            District Name
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            Village Name
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            PP Check
                                        </th>
                                        <th rowSpan={2} className="text-center">
                                            Allow Permission
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pendingtableData.map((item, index) => {
                                        return (
                                            <tr key={index} className={disabledRows.includes(index) ? 'disabled-row' : ''} >
                                                <td className="text-center">{item.SNo}</td>
                                                <td className="text-center">{item.UserName}</td>
                                                <td className="text-center">{item.RegType}</td>
                                                <td className="text-center">{item.SROName}</td>
                                                <td className="text-center">{item.DistrictName}</td>
                                                <td className="text-center">{item.VillageName}</td>
                                                <td className="text-center">
                                                    <div className="image-container">
                                                        <Image src="/card/images/info.svg"
                                                            width={20}
                                                            height={27}
                                                            alt="Your Image" />
                                                        <Table bordered className="tableData listData tableheadBg">
                                                            <thead>
                                                                <tr>
                                                                    <th rowSpan={2}>Survey No</th>
                                                                    <th rowSpan={2}>Sub Survey No</th>
                                                                    <th rowSpan={2}>Plat No</th>
                                                                    <th rowSpan={2}>Extent</th>
                                                                    <th rowSpan={2}>Unit</th>
                                                                    <th colSpan={2}>Prohibited</th>
                                                                    <th colSpan={2}>Notified Gazette</th>
                                                                    <th rowSpan={2}>Other Reference</th>
                                                                    <th rowSpan={2}>Entry Date</th>
                                                                    <th rowSpan={2}>Holder Name</th>
                                                                </tr>
                                                                <tr>
                                                                    <th>Code</th>
                                                                    <th>Description</th>
                                                                    <th>No</th>
                                                                    <th>Date</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td>1</td>
                                                                    <td></td>
                                                                    <td>1</td>
                                                                    <td>1.02</td>
                                                                    <td>A</td>
                                                                    <td>1</td>
                                                                    <td>Govt Land</td>
                                                                    <td>Revese r16</td>
                                                                    <td>14/05/2018</td>
                                                                    <td>Collector Krishna Machillipatnam</td>
                                                                    <td>16-Sep-2018</td>
                                                                    <td>Section 22(A)(1)(B)</td>
                                                                </tr></tbody>
                                                        </Table>
                                                    </div>
                                                </td>
                                                <td className="text-center">
                                                    <div>
                                                        {isButtonDisabled === index ? (
                                                            <span>Permission Granted</span>
                                                        ) : (
                                                            <Button onClick={() => handleClick(index)} disabled={disabledRows.includes(index)} className="bluebuttonclass float-none">Allow</Button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </Table>
                            <Modal show={isModalOpen} onHide={() => setIsModalOpen(false)}>
                                <Modal.Header closeButton>
                                    <Modal.Title>PP Grant Permission Reasons</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <Row>
                                        <select className="form-select form-select form-data mb-3">
                                            <option selected>Select Reason</option>
                                            <option value="1">Name expansion</option>
                                            <option value="2">Surname is not matching</option>
                                            <option value="3">Documents are not proper</option>
                                            <option value="3">Residence proofs wrong</option>
                                            <option value="3">Witness</option>
                                        </select>
                                    </Row>
                                    <Row>
                                        <div className="d-flex justify-content-center mt-3">
                                            <button
                                                type="button"
                                                className="bluebuttonclass" onClick={() => handleSubmit(disabledRows[disabledRows.length - 1])}>
                                                Submit
                                            </button>
                                        </div>
                                    </Row>
                                </Modal.Body>
                            </Modal>
                        </div>
                        <div className="paginationMain">
                            <ul className="pagination d-flex align-items-center justify-content-end">
                                <li className="PageItems">
                                    Items per page:
                                    <select className="text-center"
                                        value={5}
                                        onChange={(e) => {
                                            setPageSize(Number(e.target.value));
                                        }}
                                    >
                                        {[5, 10, 15, 20].map((pageSize) => (
                                            <option key={pageSize} value={pageSize}>
                                                {pageSize}
                                            </option>
                                        ))}
                                    </select>
                                </li>
                                <li className="pagesList">
                                    <a className="page-link"></a>
                                </li>
                                <li
                                    className="paginationPrev pageNav"
                                    onClick={() => previousPage()}
                                >
                                    <a className="page-link">
                                        <Image  alt="Image" width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                    </a>
                                </li>
                                <li
                                    className="paginationNext pageNav"
                                    onClick={() => nextPage()}
                                >
                                    <a className="page-link">
                                        <Image  alt="Image" width={15} height={18} src="/card/images/pagination-next.jpg" />
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};
export default GrantPermission;
