import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Form from 'react-bootstrap/Form';
import Image from "next/image";
import { Row, Col, Tabs, Tab, Button, Dropdown } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Stepper from "../../components/Stepper";
import Link from "next/link";
import { DatePicker } from 'antd';
import Modal from 'react-bootstrap/Modal';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
const { RangePicker } = DatePicker;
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
        <div className="tableWithPagination table-responsive">
            <table
                className="tableData listData tableheadBg table text-center"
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
                    <tr className="text-center">
                        <th >Ack No.</th>
                        <th >Ack.No/ Year </th>
                        <th >Presentant</th>
                        <th >Nominee</th>
                        <th >Presenter Date (dd-mm-yyyy)</th>
                        <th >Stamp Duty Borne by Documents</th>
                        <th >No. of Sheets</th>
                        <th >Nature of Document</th>
                        <th >Verified by SRO</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody {...getTableBodyProps()}>
                    {page.map((row, i) => {
                        prepareRow(row);
                        return (
                            <tr key={i} {...row.getRowProps()}>
                                {row.cells.map((cell, i) => {
                                    return (
                                        <td key={i} {...cell.getCellProps()}>{cell.render("Cell")}</td>
                                    );
                                })}
                                <td className="text-center">
                                    <button
                                        data-bs-toggle="modal"
                                        data-bs-target="#view"
                                        className="basicDetails"
                                    >
                                        <Image width={18} height={18} src="/card/images/print.svg" alt="image"/>
                                    </button>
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
                        // disabled={!canPreviousPage}
                    >
                        <a className="page-link">
                            <Image width={15} height={18} src="/card/images/pagination-prev.jpg" alt="image"/>
                        </a>
                    </li>
                    <li
                        className="paginationNext pageNav"
                        onClick={() => nextPage()}
                        // disabled={!canNextPage}
                    >
                        <a className="page-link">
                            <Image width={15} height={18} src="/card/images/pagination-next.jpg" alt="image"/>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
function AcknowledgementGeneration() {
    const [showModal1, setShowModal1] = useState(false);
    const [showModal2, setShowModal2] = useState(false);
    const [inputs, setinputs] = useState({
        Idproof: "", regtype: "", Idno: "", nomineeName: "", presentantname: "", name: "",
        Age: "", relationname: "", address: "", stampduty: "", noofsheets: "", major: "", minor: "",
        noofshedules: "", Idproof1: "", regtype1: "", Idno1: "", nomineeName1: "", presentantname1: "", name1: "",
        Age1: "", relationname1: "", address1: "", stampduty1: "", noofsheets1: "", major1: "", minor1: "",
        noofshedules1: "",
    })
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name
        // setinputs({ ...inputs, [addname]: addValue })
        let addValue = e.target.value
        // if (
        //     addname == "Age" || addname == "stampduty" || addname == "noofsheets" || addname == "noofshedules"
        //     || addname == "Age1" || addname == "stampduty1" || addname == "noofsheets1" || addname == "noofshedules1") {
        //     addValue = addValue.replace(/[a-z]/gi, "");
        //     addValue = addValue.replace(/[^\w\s]|_/gi, "");
        //     addValue = addValue.replace(/[^\w\S]/g, '');

        // }
        // if (addname == "Idno1" || addname == "Idno") {
        //     if (inputs.Idproof1 == "Aadhar" || inputs.Idproof == "Aadhar") {
        //         addValue = addValue.replace(/[a-z]/gi, "");
        //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
        //         addValue = addValue.replace(/[^\w\S]/g, '');
        //         if (addValue.length > 12) addValue = addValue.substring(12, 12);
        //         setinputs({ ...inputs, [addname]: addValue })
        //     }
        //     else {
        //         addValue = addValue.replace(/[^a-zA-Z0-9\/\-]/g, "").toUpperCase();
        //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
        //         addValue = addValue.replace(/[^\w\S]/g, '');
        //         if (addValue.length > 6) addValue = addValue.substring(0, 8);
        //         setinputs({ ...inputs, [addname]: addValue })
        //     }
        // }
        // else if (addname == "presentantname" || addname == "nomineeName" || addname == "name" || addname == "relationname" ||
        //     addname == "presentantname1" || addname == "nomineeName1" || addname == "name1" || addname == "relationname1") {
        //     addValue = addValue.replace(/[0-9]/gi, "");
        //     addValue = addValue.replace(/[^\w\s]|_/gi, "");
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // else if (addname == "address" || addname == "address1") {
        //     addValue = addValue.replace(/[^a-zA-Z0-9\/\-]/g, "");
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
        // else if (addname == "Idproof" || addname == "Idproof1" || addname == "regtype" || addname == "major" || addname == "minor" ||
        //     addname == "Idproof1" || addname == "regtype1" || addname == "major1" || addname == "minor1") {
        //     setinputs({ ...inputs, [addname]: addValue })
        // }
    }
    const [Idno, setIdno] = useState("");
    const [nomineeName, setnomineeName] = useState("");
    const [Idproof, setidproof] = useState("");
    const [regtype, setregtype] = useState("");
    const [presentantname, setPresentantname] = useState('');
    const [name, setname] = useState('');
    const [Age, setAge] = useState('');
    const [relationname, setRelationname] = useState('');
    const [address, setAddress] = useState('');
    const [stampduty, setstampduty] = useState('');
    const [noofsheets, setnoofsheets] = useState('');
    const [noofshedules, setnoofshedules] = useState('');
    const [minor, setminor] = useState("");
    const [major, setmajor] = useState("");
    const [Idno1, setIdno1] = useState("");
    const [nomineeName1, setnomineeName1] = useState("");
    const [Idproof1, setidproof1] = useState("");
    const [regtype1, setregtype1] = useState("");
    const [presentantname1, setPresentantname1] = useState('');
    const [name1, setname1] = useState('');
    const [Age1, setAge1] = useState('');
    const [relationname1, setRelationname1] = useState('');
    const [address1, setAddress1] = useState('');
    const [stampduty1, setstampduty1] = useState('');
    const [noofsheets1, setnoofsheets1] = useState('');
    const [noofshedules1, setnoofshedules1] = useState('');
    const [minor1, setminor1] = useState("");
    const [major1, setmajor1] = useState("");
    const [selectedOption1, setSelectedOption1] = useState("S/o");
    const handleOptionClick = (event) => { setSelectedOption1(event.target.textContent); };
    const onClickHandler2 = () => {
        // if (inputs.Idno === "") {
        //     setIdno("Id No is required");
        // } else {
        //     setIdno("");
        // }
        // if (inputs.nomineeName === "") {
        //     setnomineeName("Please select an ammend reason");
        // } else {
        //     setnomineeName("");
        // }
        // if (inputs.Idproof === "") {
        //     setidproof("Please select an Id Type");
        // } else {
        //     setidproof("");
        // }
        // if (inputs.regtype === "") {
        //     setregtype("Please select an Reg Type");
        // } else {
        //     setregtype("");
        // }
        // if (inputs.presentantname === "") {
        //     setPresentantname("Presentant Name is Required.");
        // } else {
        //     setPresentantname("");
        // }
        // if (inputs.name === "") {
        //     setname("Name is Required.");
        // } else {
        //     setname("");
        // }
        // if (inputs.Age === "") {
        //     setAge("Age is Required.");
        // } else {
        //     setAge("");
        // }
        // if (inputs.relationname === "") {
        //     setRelationname("Relation Name is Required.");
        // } else {
        //     setRelationname("");
        // }
        // if (inputs.address === "") {
        //     setAddress("Address is Required.");
        // } else {
        //     setAddress("");
        // }
        // if (inputs.stampduty === "") {
        //     setstampduty("Stamp Duty is Required.");
        // } else {
        //     setstampduty("");
        // }
        // if (inputs.noofsheets === "") {
        //     setnoofsheets("No of sheets is Required.");
        // } else {
        //     setnoofsheets("");
        // }
        // if (inputs.noofshedules === "") {
        //     setnoofshedules("No of shedules is Required.");
        // } else {
        //     setnoofshedules("");
        // }
        // if (inputs.major === "") {
        //     setmajor("Please select an Id Type");
        // } else {
        //     setmajor("");
        // }
        // if (inputs.minor === "") {
        //     setminor("Please select an Id Type");
        // } else {
        //     setminor("");
        // }
        if (inputs.Idproof !== "" && inputs.Idno !== "" && inputs.regtype !== "" && inputs.nomineeName !== "" && inputs.presentantname !== "" && inputs.Age !== "" && inputs.name !== "" && inputs.relationname !== "" && inputs.stampduty !== ""
            && inputs.noofsheets !== "" && inputs.major !== "" && inputs.minor !== "" && inputs.noofshedules !== ""
        ) {
            setShowModal1(false);
            setShowModal2(true);
        }
    };
    const onClickHandler1 = () => {
        if (inputs.Idno1 === "") {
            setIdno1("Id No is required");
        } else {
            setIdno1("");
        }
        if (inputs.nomineeName1 === "") {
            setnomineeName1("Nominee Name is Required.");
        } else {
            setnomineeName1("");
        }
        if (inputs.Idproof1 === "") {
            setidproof1("Please select an Id Type");
        } else {
            setidproof1("");
        }
        if (inputs.regtype1 === "") {
            setregtype1("Please select an Reg Type");
        } else {
            setregtype1("");
        }
        if (inputs.presentantname1 === "") {
            setPresentantname1("Presentant Name is Required.");
        } else {
            setPresentantname1("");
        }
        if (inputs.name1 === "") {
            setname1("Name is Required.");
        } else {
            setname1("");
        }
        if (inputs.Age1 === "") {
            setAge1("Age is Required.");
        } else {
            setAge1("");
        }
        if (inputs.relationname1 === "") {
            setRelationname1("Relation Name is Required.");
        } else {
            setRelationname1("");
        }
        if (inputs.address1 === "") {
            setAddress1("Address is Required.");
        } else {
            setAddress1("");
        }
        if (inputs.stampduty1 === "") {
            setstampduty1("Stamp Duty is Required.");
        } else {
            setstampduty1("");
        }
        if (inputs.noofsheets1 === "") {
            setnoofsheets1("No of sheets is Required.");
        } else {
            setnoofsheets1("");
        }
        if (inputs.noofshedules1 === "") {
            setnoofshedules1("No of shedules is Required.");
        } else {
            setnoofshedules1("");
        }
        if (inputs.major1 === "") {
            setmajor1("Please select an Id Type");
        } else {
            setmajor1("");
        }
        if (inputs.minor1 === "") {
            setminor1("Please select an Id Type");
        } else {
            setminor1("");
        }
    };
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const columns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Ack No.",
                        accessor: "appNo",
                    },
                    {
                        Header: "Ack. No./Year",
                        accessor: "ackNo",
                    },
                    {
                        Header: "Presentant",
                        accessor: "presentant",
                    },
                    {
                        Header: "Nominee",
                        accessor: "nominee",
                    },
                    {
                        Header: "Presentant Date (dd-mm-yyyy)",
                        accessor: "presentantdate",
                    },
                    {
                        Header: "Stamp Duty Born by Documents ",
                        accessor: "stampduty",
                    },
                    {
                        Header: "No.of Sheets",
                        accessor: "noofsheets",
                    },
                    {
                        Header: "Nature of Document",
                        accessor: "natureofdocument",
                    },
                    {
                        Header: "Verified by SRO",
                        accessor: "verifiedbysro",
                    },
                ],
            },
        ],
        []
    );
    const data = [
        {
            appNo: "456787654",
            ackNo: "345/2022",
            presentant: "Sharma Rao",
            nominee: "Venkatesh",
            presentantdate: "01/09/2021",
            stampduty: "100",
            noofsheets: "5",
            natureofdocument: "Sale Deed",
            verifiedbysro: "Pending",
        },
        {
            appNo: "546797564",
            ackNo: "543/2022",
            presentant: "Pasupaleti",
            nominee: "Narayan Murthy",
            presentantdate: "23/05/2023",
            stampduty: "50",
            noofsheets: "5",
            natureofdocument: "Mortgage with Possession",
            verifiedbysro: "Verified",
        },
        {
            appNo: "134789342",
            ackNo: "678/2022",
            presentant: "Ramesh",
            nominee: "KrishnaKanth Reddy",
            presentantdate: "07/03/2023",
            stampduty: "100",
            noofsheets: "8",
            natureofdocument: "Gift",
            verifiedbysro: "Pending",
        },
        {
            appNo: "987432179",
            ackNo: "976/2020",
            presentant: "Biplob",
            nominee: "Ganesh Kumar",
            presentantdate: "23/05/2023",
            stampduty: "10",
            noofsheets: "4",
            natureofdocument: "Sale agreement with Possession",
            verifiedbysro: "Verified",
        },
        {
            appNo: "765431984",
            ackNo: "365/2022",
            presentant: "Sreekar Naidu",
            nominee: "Pradeep Chowdary",
            presentantdate: "08/2/2023",
            stampduty: "50",
            noofsheets: "9",
            natureofdocument: "Partition",
            verifiedbysro: "Pending",
        },
        {
            appNo: "432431984",
            ackNo: "665/2022",
            presentant: "Srikanth Naidu",
            nominee: "Harish Kumar",
            presentantdate: "24/2/2023",
            stampduty: "100",
            noofsheets: "6",
            natureofdocument: "Sale Deed",
            verifiedbysro: "Pending",
        },
        {
            appNo: "765431654",
            ackNo: "555/2022",
            presentant: "Suhas",
            nominee: "Srikar",
            presentantdate: "14/8/2022",
            stampduty: "50",
            noofsheets: "8",
            natureofdocument: "Gift",
            verifiedbysro: "Verified",
        },
        {
            appNo: "589431984",
            ackNo: "476/2022",
            presentant: "Ramesh",
            nominee: "Rajesh",
            presentantdate: "18/12/2021",
            stampduty: "50",
            noofsheets: "4",
            natureofdocument: "Partition",
            verifiedbysro: "Pending",
        },
        {
            appNo: "765431665",
            ackNo: "655/2020",
            presentant: "Amulya",
            nominee: "Sangetha",
            presentantdate: "26/7/2022",
            stampduty: "100",
            noofsheets: "8",
            natureofdocument: "Sale Deed",
            verifiedbysro: "Pending",
        },
    ];
    return (
        <><div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Acknowledgement Generation - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Acknowledgement Generation</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row>
                                <Col xxl={0} xl={0} lg={0} md={0} sm={0}></Col>
                                <Col xxl={4} xl={3} lg={12} md={12} sm={12} className="float-end my-1">
                                    <input
                                        type="text"
                                        className="justify-content-end float-end search-click"
                                        name=""
                                        placeholder=" Please search with - CS No / Ack No / App No / Presentant Name"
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
                                <div
                                    className="modal fade modal-md"
                                    id="view"
                                    aria-labelledby="view"
                                    aria-hidden="true"
                                >
                                    <div className="modal-dialog">
                                        <div className="modal-content model">
                                            <div className="modal-header">
                                                <h1 className="modal-title" id="exampleModalLabel">Acknowledgement Print</h1>
                                                <button
                                                    type="button"
                                                    className="btn-close"
                                                    data-bs-dismiss="modal"
                                                    aria-label="Close"
                                                >
                                                    <Image
                                                        width={20}
                                                        height={20}
                                                        src="/images/popup-close.svg" alt="close" />
                                                </button>
                                            </div>
                                            <div className="text-center">
                                                <div>
                                                    <Image
                                                        width={500}
                                                        height={800}
                                                        src="/images/ackprint.svg" alt="ackprint" />
                                                </div>
                                            </div>
                                            <div className="d-flex justify-content-center mb-4">
                                                <button
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#print"
                                                    type="button"
                                                    className="bluebuttonclass">
                                                    Print
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <Col xxl={2} xl={2} lg={3} md={4} sm={12} className="my-0">
                                    <button className="digital-sign-btn-enable" onClick={() => setShowModal1(true)}>New Acknowledegment</button>
                                </Col> */}
                                <Col xxl={2} xl={2} lg={3} md={4} sm={12} className="my-0">
                                    <button className="digital-sign-btn-enable" onClick={() => setShowModal1(true)}>New Acknowledegment</button>
                                </Col>
                            </Row>
                            <Modal
                                show={showModal1} onHide={() => setShowModal1(false)}
                                dialogClassName="modal-90w"
                                aria-labelledby="example-custom-modal-styling-title"
                            >
                                <Modal.Header closeButton >
                                    <Modal.Title id="example-custom-modal-styling-title">
                                        Acknowledgement Generation
                                    </Modal.Title>
                                </Modal.Header>
                                <Modal.Body className="ack-modal">
                                    <Row className="generation shedule">
                                        <Col className="text-center py-2 text-bg-success mb-3">
                                            You are in 2nd Schedule
                                        </Col>
                                    </Row>
                                    <Row >
                                        <Col lg={1} md={2} xs={12}>
                                            <h5>Book Type</h5>
                                        </Col>
                                        <Col lg={1} md={2} xs={12} className="mt-2">
                                            <Form.Check
                                                defaultChecked
                                                value="Book 1"
                                                type="radio"
                                                label="Book 1"
                                                aria-label="Book 1"
                                                name="inlineRadioOptions"
                                            />
                                        </Col>
                                        <Col lg={1} md={2} xs={12} className="mt-2">
                                            <Form.Check
                                                value="Book 3"
                                                type="radio"
                                                label="Book 3"
                                                aria-label="Book 1"
                                                name="inlineRadioOptions"
                                            />
                                        </Col>
                                        <Col lg={1} md={2} xs={12} className="mt-2">
                                            <Form.Check
                                                value="Book 4"
                                                type="radio"
                                                label="Book 4"
                                                aria-label="Book 1"
                                                name="inlineRadioOptions"
                                            />
                                        </Col>
                                    </Row>
                                    <Row className="mt-3">
                                        <Col lg={2} md={2} xs={12}>
                                            <h5>Total Schedules</h5>
                                        </Col>
                                        <Col lg={1} md={1} xs={12} className="d-flex float-left mb-3">
                                            <TableInputText type="text" label={"CS Number"} required={true} value={""} onChange={undefined} name={""} errorMessage={""} />
                                            {/* <Form.Floating>
                        <Form.Control
                          id="floatingInputCustom"
                          type="text"
                          value="2" />
                      </Form.Floating> */}
                                        </Col>
                                        <Col lg={7} md={7} xs={12}></Col>
                                        <Col lg={2} md={7} xs={12}>
                                            <Dropdown>
                                                <Dropdown.Toggle id="" variant="secondary" className="bluebuttonclass1">
                                                    Previous Schedule
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item>Schedule 1</Dropdown.Item>
                                                    <Dropdown.Item>Schedule 2</Dropdown.Item>
                                                    <Dropdown.Item>Schedule 3</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </Col>
                                    </Row>
                                    <hr className="generation" />
                                    <Tabs
                                        defaultActiveKey="Rural"
                                        id="justify-tab-example"
                                        className="mb-5 TabsSize"
                                        justify
                                    >
                                        <Tab eventKey="Rural" title="Rural" >
                                            <Row className="mb-5">
                                                <Col lg={2} md={2} sm={12} className="mb-3">
                                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                    options={[
                                                        { value: 0, label: "554" },
                                                        { value: 10, label: "555" },
                                                        { value: 20, label: "556" },
                                                        { value: 30, label: "557" },
                                                        { value: 40, label: "558" }
                                                    ]}
                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"SRO Code"} errorMessage={"SRO Code is Required."} disabled={false} value={""} />


                                                    {/* <Form.Floating>
                                                        <Form.Select aria-label="Sub Registrar Name" id="floatingInputCustom" placeholder="SRO Code" >
                                                            <option disabled selected value="default" >Please Select</option>
                                                            <option value="1">554</option>
                                                            <option value="2">555</option>
                                                            <option value="2">556</option>
                                                        </Form.Select>
                                                        <Form.Label htmlFor="floatingInputCustom">SRO Code</Form.Label>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={4} md={2} sm={12} className="mb-3">
                                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                    options={[
                                                        { value: 0, label: "Kankipadu" },
                                                        { value: 10, label: "Vuyyuru" },
                                                        { value: 20, label: "Kamayyathopu" },
                                                    ]}
                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Village Name"} errorMessage={"Village Name is Required."} disabled={false} value={""} />

                                                    {/* <Form.Floating>
                                                        <Form.Select aria-label="Sub Registrar Name" id="floatingInputCustom" placeholder="Village Name" >
                                                            <option disabled selected value="default" >Please Select</option>
                                                            <option value="1">Kankipadu</option>
                                                            <option value="2">Vuyyuru</option>
                                                            <option value="2">Kamayyathopu</option>
                                                        </Form.Select>
                                                        <Form.Label htmlFor="floatingInputCustom">Village Name</Form.Label>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={2} sm={12} className="mb-3">
                                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                    options={[
                                                        { value: 0, label: "1-3-57" },
                                                        { value: 10, label: "1-6-87" },
                                                        { value: 20, label: "1-7-66" },
                                                    ]}
                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Survey Number"} errorMessage={"Survey Number is Required."} disabled={false} value={""} />

                                                    {/* <Form.Floating>
                                                        <Form.Select aria-label="Sub Registrar Name" id="floatingInputCustom" placeholder="Survey Number">
                                                            <option disabled selected value="default" >Please Select</option>
                                                            <option value="1">1-3-57</option>
                                                            <option value="2">1-6-87</option>
                                                        </Form.Select>
                                                        <Form.Label htmlFor="floatingInputCustom">Survey Number</Form.Label>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={2} sm={12}>
                                                </Col>
                                                <Col lg={2} md={2} sm={12} className="mb-3">
                                                    <Button className="bluebuttonclass">Check</Button>
                                                </Col>
                                            </Row>
                                            <Row className="generation">
                                                <Col style={{ background: "#E7ECEF" }}>
                                                    <h5 className="p-1 mt-2"> Prohibited Property </h5>
                                                </Col>
                                            </Row>
                                            <Row className="mt-2">
                                                <Col xxl={6} xl={5} lg={6} md={10} sm={12}></Col>
                                                <Col xxl={6} xl={5} lg={6} md={10} sm={12} className="float-end my-1">
                                                    <input
                                                        type="text"
                                                        className="justify-content-end float-end search-click"
                                                        name=""
                                                        placeholder=" Please search with - CS No / Ack No / App No / Presentant Name"
                                                    />
                                                </Col>
                                            </Row>
                                            <div className="table-responsive pageTableMain container1">
                                                <table
                                                    className="tableData listData tableheadBg table text-center"
                                                >
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center" rowSpan={2}>Survey No</th>
                                                            <th className="text-center" rowSpan={2}>Sub Survey No</th>
                                                            <th className="text-center" rowSpan={2}>Plot No</th>
                                                            <th className="text-center" rowSpan={2}>Extent</th>
                                                            <th className="text-center" rowSpan={2}> Unit </th>
                                                            <th className="text-center" colSpan={2}>
                                                                Prohibited
                                                            </th>
                                                            <th className="text-center" colSpan={2}>
                                                                Notified Gazette
                                                            </th>
                                                            <th className="extraFont text-center" rowSpan={2}>Other Reference</th>
                                                            <th className="text-center" rowSpan={2}>Entry Date</th>
                                                            <th className="text-center" rowSpan={2}>Holder Name</th>
                                                        </tr>
                                                        <tr>
                                                            <th>Code</th>
                                                            <th>Description</th>
                                                            <th>No</th>
                                                            <th>Date</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody >
                                                        <tr>
                                                            <td>1</td>
                                                            <td>1-54</td>
                                                            <td>1</td>
                                                            <td>1.02</td>
                                                            <td>A</td>
                                                            <td>1</td>
                                                            <td>Govt Land</td>
                                                            <td>Revesecolas r/6/16</td>
                                                            <td>14/05/2018</td>
                                                            <td>Collector Krishna Machilipatnam</td>
                                                            <td>16- Sept- 2018</td>
                                                            <td>Section 22 (A) (1) (B)
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td>2</td>
                                                            <td>3-21</td>
                                                            <td>2</td>
                                                            <td>2.02</td>
                                                            <td>B</td>
                                                            <td>7</td>
                                                            <td>Govt Land</td>
                                                            <td>Revesecolas r/6/16</td>
                                                            <td>14/05/2018</td>
                                                            <td>Collector Krishna Machilipatnam</td>
                                                            <td>20- Oct- 2018</td>
                                                            <td>Section 22 (A) (1) (B)</td>
                                                        </tr>
                                                        <tr>
                                                            <td>3</td>
                                                            <td>7-68</td>
                                                            <td>3</td>
                                                            <td>4.8</td>
                                                            <td>C</td>
                                                            <td>1</td>
                                                            <td>Govt Land</td>
                                                            <td>Revesecolas r/6/16</td>
                                                            <td>14/05/2018</td>
                                                            <td>Collector Krishna Machilipatnam</td>
                                                            <td>10- June- 2018</td>
                                                            <td>Section 22 (A) (1) (B)</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                                <div className="overlay pageNextBtn">
                                                    <Button className="next1 text1">
                                                        Grant Permission
                                                    </Button>
                                                </div>
                                            </div>
                                            <Row>
                                                <Col className="text-end mb-3 mt-3">
                                                    <Button className="bluebuttonclass">Continue</Button>
                                                </Col>
                                            </Row>
                                            <Row className="generation">
                                                <Col style={{ background: "#E7ECEF" }}>
                                                    <h5 className="p-1 mt-2">Web Land Check </h5>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col className="pageTableMain table-responsive">
                                                    <table
                                                        className="tableData listData tableheadBg table"
                                                    >
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center">Sur No/వరుస సంఖ్య</th>
                                                                <th className="text-center">Total Extent/పూర్తి విస్తీర్ణం </th>
                                                                <th className="text-center">Land Nature/భూమి స్వభావం </th>
                                                                <th className="text-center">Tax/పన్ను</th>
                                                                <th className="text-center">Land Class/భూమి వివరణ</th>
                                                                <th className="text-center">kata No/ఖాతా నంబరు</th>
                                                                <th className="text-center">Pattadhar Name/పట్టాదారు పేరు
                                                                    (తండ్రి/భర్త)</th>
                                                                <th className="text-center">Occupent Name/అనుభవదారు పేరు
                                                                    (తండ్రి/భర్త)</th>
                                                                <th className="extraFont text-center">Occupation Ext/అనుభవదారు పేరు
                                                                    (తండ్రి/భర్త)</th>
                                                                <th className="text-center">Enjoyment Nature/అనుభవ
                                                                    స్వభావం</th>
                                                                <th className="text-center">Occupation Father/అనుభవదారు పేరు
                                                                    (తండ్రి/భర్త)</th>
                                                                <th className="text-center">Pattadhar Father/పట్టాదారు పేరు
                                                                    (తండ్రి/భర్త)</th>
                                                                <th className="text-center">Village Name/గ్రామం పేరు</th>
                                                                <th className="text-center">Mut Date/మ్యుటేషన్ తేదీ</th>
                                                                <th className="text-center">Adhaar No/ఆధార్ నెం</th>
                                                            </tr>
                                                            <tr style={{ color: "red" }}>
                                                                <td>13/1</td>
                                                                <td>2000</td>
                                                                <td>Agriculture Land</td>
                                                                <td>0.2000</td>
                                                                <td>Patta</td>
                                                                <td>40.00</td>
                                                                <td>Srinivas</td>
                                                                <td>Ravinder Reddy</td>
                                                                <td>0.2000</td>
                                                                <td>1008</td>
                                                                <td>Shiva Prasad Reddy</td>
                                                                <td>Swamy reddy</td>
                                                                <td>Raavupalem</td>
                                                                <td>23/11/2022</td>
                                                                <td>123456789945</td>
                                                            </tr>
                                                            <tr>
                                                                <td>15/1</td>
                                                                <td>5000</td>
                                                                <td>Barren Land</td>
                                                                <td>0.6000</td>
                                                                <td>Pahani</td>
                                                                <td>80.00</td>
                                                                <td>Raju Reddy</td>
                                                                <td>Venkaiah Naidu</td>
                                                                <td>0.9000</td>
                                                                <td>2109</td>
                                                                <td>Venkatesh Naidu</td>
                                                                <td>Osman Ali Khan</td>
                                                                <td>Penamaluru</td>
                                                                <td>09/01/2019</td>
                                                                <td>987456745689</td>
                                                            </tr>
                                                            <tr>
                                                                <td>10/6</td>
                                                                <td>3000</td>
                                                                <td>Forest land</td>
                                                                <td>0.2000</td>
                                                                <td>Patta</td>
                                                                <td>40.00</td>
                                                                <td>Srinivas</td>
                                                                <td>Jagan Mohan Reddy</td>
                                                                <td>0.2000</td>
                                                                <td>1008</td>
                                                                <td>Shiva Prasad Reddy</td>
                                                                <td>krishna Chowdary</td>
                                                                <td>Tadigadapa</td>
                                                                <td>11/09/2020</td>
                                                                <td>987543123478</td>
                                                            </tr>
                                                        </thead>
                                                    </table>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col className="text-end mb-3 mt-3">
                                                    <Button className="bluebuttonclass">Continue</Button>
                                                </Col>
                                            </Row>
                                            <Row className="generation">
                                                <Col style={{ background: "#E7ECEF" }}>
                                                    <h5 className="p-1 mt-2">Market Value </h5>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col className="pageTableMain table-responsive">
                                                    <table
                                                        className="tableData listData tableheadBg table text-center"
                                                    >
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center" >S No</th>
                                                                <th className="text-center">Survey No</th>
                                                                <th className="text-center">Sub No</th>
                                                                <th className="text-center" >Land RateRs per Acre</th>
                                                                <th className="text-center" > Land RateRs per Acre </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody >
                                                            <tr>
                                                                <td>1</td>
                                                                <td>2</td>
                                                                <td>1</td>
                                                                <td>0</td>
                                                                <td>14/05/2018</td>
                                                            </tr>
                                                            <tr>
                                                                <td>2</td>
                                                                <td>2</td>
                                                                <td>2</td>
                                                                <td>0</td>
                                                                <td>14/05/2018</td>
                                                            </tr>
                                                            <tr>
                                                                <td>3</td>
                                                                <td>2</td>
                                                                <td>3A</td>
                                                                <td>0</td>
                                                                <td>14/05/2018</td>
                                                            </tr>
                                                            <tr>
                                                                <td>4</td>
                                                                <td>2</td>
                                                                <td>3B</td>
                                                                <td>0</td>
                                                                <td>14/05/2018</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </Col>
                                            </Row>
                                            <Row >
                                                <Col lg={12} md={12} sm={12}>
                                                    <div className="pageNextBtn float-end d-flex">
                                                        <Button className="btn btn-light clear">Cancel</Button>
                                                        <Button className="btn btn-light next">Continue</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div style={{ background: "#E7ECEF" }} className="generation">
                                                <h5 className="p-2 mt-4">Basic Details</h5>
                                            </div>
                                            <Row>
                                                <Col lg={9} md={8} xs={12}>
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12} className="my-3">
                                                            <TableInputText type="text" name="presentantname1" value={inputs.presentantname1} label={" Presentant Name"}
                                                                errorMessage={"Presentant Name is Required"} splChar={false}
                                                                required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Presentant Name"
                                  name="presentantname1"
                                  value={inputs.presentantname1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Presentant Name
                                </Form.Label>
                              </Form.Floating> */}
                                                            {/* {presentantname1 && <Form.Text className="text-danger">{presentantname1}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="my-3">
                                                            <TableInputText type="text" name="nomineeName1" value={inputs.nomineeName1}  label={"Nominee Name"} errorMessage={"Nominee Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Nominee Name"
                                  name="nomineeName1"
                                  value={inputs.nomineeName1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Nominee Name
                                </Form.Label>
                              </Form.Floating>
                              {nomineeName1 && <Form.Text className="text-danger">{nomineeName1}</Form.Text>} */}
                                                        </Col>
                                                    </Row>
                                                    <h5 className="mt-4 mb-3">Consider Presentant As</h5>
                                                    <Row className="mb-3">
                                                        <Col lg={2} md={2} xs={12} className="mt-2">
                                                            <Form.Check
                                                                defaultChecked
                                                                value="Executant"
                                                                type="radio"
                                                                label="Executant"
                                                                aria-label="Executant"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                        <Col lg={2} md={2} xs={12} className="mt-2">
                                                            <Form.Check
                                                                value="Claimant"
                                                                type="radio"
                                                                label="Claimant"
                                                                aria-label="Claimant"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                        <Col lg={2} md={2} xs={12} className="mt-2">
                                                            <Form.Check
                                                                value="Representative"
                                                                type="radio"
                                                                label="Representative"
                                                                aria-label="Representative"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                { value: 0, label: "Please Select" },
                                                                { value: 10, label: "Aadhaar" },
                                                                { value: 20, label: "Passport" },
                                                                { value: 30, label: "Pancard" }
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} label={"Type of ID Proof"} errorMessage={"Type of ID Proof is Required."} disabled={false} value={inputs.Idproof1} keyValue={""} />
                                                            {/* <Form.Floating>
                                                                <Form.Select aria-label="Jurisdiction" placeholder="Type of ID Proof"
                                                                    id="my-dropdown" name="Idproof1" value={inputs.Idproof1} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option selected value="">Please Select</option>
                                                                    <option value="Aadhar">Aadhar</option>
                                                                    <option value="Passport">Passport</option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">Type of ID Proof</Form.Label>
                                                            </Form.Floating>
                                                            {Idproof1 && <p className="text-danger">{Idproof1}</p>} */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={3} md={6} xs={6} className="mb-3">
                                                            <TableInputText type="text" name="Idno1" value={inputs.Idno1} label={"ID Number"} errorMessage={"ID Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text" maxLength={12}
                                  placeholder="ID Number"
                                  name="Idno1"
                                  value={inputs.Idno1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  ID Number
                                </Form.Label>
                              </Form.Floating>
                              {Idno1 && <p className="text-danger">{Idno1}</p>} */}
                                                        </Col>
                                                        <Col lg={5} md={6} xs={6} className="mb-3">
                                                            <TableInputText type="text" name="name1" value={inputs.name1}  label={"Name"} errorMessage={"Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Name"
                                  name="name1"
                                  value={inputs.name1}
                                  onChange={onChangeHandlerInputs} />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Name
                                </Form.Label>
                              </Form.Floating>
                              {name1 && <p className="text-danger">{name1}</p>} */}
                                                        </Col>
                                                        <Col lg={1} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="Age1" value={inputs.Age1}  label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Age" maxLength={3}
                                  name="Age1"
                                  value={inputs.Age1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Age
                                </Form.Label>
                              </Form.Floating>
                              {Age1 && <p className="text-danger">{Age1}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={6} xs={12} className="mb-3">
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
                                                                    <li><a className="dropdown-item" onClick={handleOptionClick}>S/o</a></li>
                                                                    <li><a className="dropdown-item" onClick={handleOptionClick}>D/o</a></li>
                                                                    <li><a className="dropdown-item" onClick={handleOptionClick}>W/o</a></li>
                                                                </ul>
                                                                <TableInputText type="text" name="relationname1" value={inputs.relationname1} label={" Relation Name"}
                                                                    errorMessage={"Relation Name is Required"}
                                                                    required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                                {/* <Form.Floating>
                                  <Form.Control
                                    id="floatingInputCustom"
                                    type="text"
                                    placeholder="Relation Name"
                                    className="form-control"
                                    name="relationname1"
                                    value={inputs.relationname1}
                                    onChange={onChangeHandlerInputs}
                                  />
                                  <Form.Label htmlFor="floatingInputCustom">
                                    Relation Name
                                  </Form.Label>
                                </Form.Floating> */}
                                                            </div>
                                                            {/* {relationname1 && <p className="text-danger">{relationname1}</p>} */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={6} md={5} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="address1" value={inputs.address1} label={"Address"} errorMessage={"Address is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Address"
                                  name="address1"
                                  value={inputs.address1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Address
                                </Form.Label>
                              </Form.Floating>
                              {address1 && <p className="text-danger">{address1}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                                            <TableInputText type="date" name="presentantdate1" label={"Presentant Date"} errorMessage={"Date is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} value={""} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="date"
                                  placeholder="Presentant Date"
                                  name="presentantdate1"
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Presentant Date
                                </Form.Label>
                              </Form.Floating> */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="stampduty1" value={inputs.stampduty1} label={"Stamp Duty Borne by Document"} errorMessage={"Stamp Duty Borne by Document is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Stamp Duty Borne by Document"
                                  name="stampduty1" maxLength={3}
                                  value={inputs.stampduty1}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Stamp Duty Borne by Document
                                </Form.Label>
                              </Form.Floating>
                              {stampduty1 && <p className="text-danger">{stampduty1}</p>} */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={3} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="stampduty1" value={inputs.stampduty1} label={"Stamp Duty Borne by Document"} errorMessage={"Stamp Duty Borne by Document is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="No of Sheets"
                                  name="noofsheets1"
                                  value={inputs.noofsheets1}
                                  onChange={onChangeHandlerInputs} maxLength={2}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  No of Sheets
                                </Form.Label>
                              </Form.Floating>
                              {noofsheets1 && <p className="text-danger">{noofsheets1}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                // { value: 0, label: "Please Select" },
                                                                { value: 0, label: "Original" },
                                                                { value: 10, label: "Anywhere" },
                                                                // { value: 30, label: "Pancard" }
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} label={"Registration Type"} errorMessage={"Registration Type is Required."} disabled={false} value={inputs.regtype1} keyValue={""} />
                                                            {/* <Form.Floating>
                                                                <Form.Select aria-label="Jurisdiction" placeholder="Registration Type"
                                                                    id="my-dropdown" name="regtype1" value={inputs.regtype1} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Registration Type</option>
                                                                    <option value="1">Sale</option>
                                                                    <option value="2">Mortgage</option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">Registration Type</Form.Label>
                                                            </Form.Floating>
                                                            {regtype1 && <p className="text-danger">{regtype1}</p>} */}
                                                        </Col>
                                                    </Row>
                                                    <h5 className="mt-4 mb-3">Nature of Document</h5>
                                                    <Row>
                                                        <Col lg={3} md={4} xs={6} className="mb-3">
                                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                // { value: 0, label: "Please Select" },
                                                                { value: 0, label: "Sales Deed" },
                                                                { value: 10, label: "Mortgage with possession" },
                                                                // { value: 30, label: "Pancard" }
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} label={"Minor Type"} errorMessage={"Minor Type is Required."} disabled={false} value={inputs.minor1} keyValue={""} />

                                                            {/* <Form.Floating>
                                                                <Form.Select className="minor-text" aria-label="Jurisdiction" placeholder="Registration Type"
                                                                    id="my-dropdown" name="minor1" value={inputs.minor1} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Please Select</option>
                                                                    <option value="1">Sales Deed</option>
                                                                    <option value="2">Mortgage with possession</option>
                                                                </Form.Select>
                                                                <Form.Label>Minor</Form.Label>
                                                            </Form.Floating>
                                                            {minor1 && <p className="text-danger">{minor1}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={6} className="mb-3 ml-4 ">
                                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                                options={[
                                                                    // { value: 0, label: "Please Select" },
                                                                    { value: 0, label: "Sale" },
                                                                    { value: 10, label: "Mortgage" },
                                                                    // { value: 30, label: "Pancard" }
                                                                ]}
                                                                name={"dropdownValue"} keyName={"label"} label={"Major Type"} errorMessage={"Majorr Type is Required."} disabled={false} value={inputs.major1} keyValue={''} />

                                                            {/* <Form.Floating >
                                                                <Form.Select className="major-text" aria-label="Jurisdiction" placeholder="Registration Type"
                                                                    id="my-dropdown" name="major1" value={inputs.major1} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Please Select</option>
                                                                    <option value="1">Sale</option>
                                                                    <option value="2">Mortgage</option>
                                                                </Form.Select>
                                                                <Form.Label>Major</Form.Label>
                                                            </Form.Floating>
                                                            {major1 && <p className="text-danger">{major1}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={12}>
                                                            <TableInputText type="text" name="noofshedules1" value={inputs.noofshedules1} label={"No of Schedules"} errorMessage={"No of Schedules is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="No of Schedules"
                                  name="noofshedules1"
                                  value={inputs.noofshedules1} maxLength={3}
                                  onChange={onChangeHandlerInputs} />
                                <Form.Label htmlFor="floatingInputCustom">
                                  No of Schedules
                                </Form.Label>
                              </Form.Floating>
                              {noofshedules1 && <p className="text-danger">{noofshedules1}</p>} */}
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col lg={3} md={4} xs={12}>
                                                </Col>
                                            </Row>
                                            <Row >
                                                <Col lg={12} md={12} sm={12}>
                                                    <div className="pageNextBtn float-end d-flex">
                                                        <Button className="btn btn-light clear">Cancel</Button>
                                                        <Button className="btn btn-light next" type="submit"
                                                            onClick={onClickHandler1} >Create</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </Tab>
                                        <Tab eventKey="Urban" title="Urban" >
                                            <Row className="mt-5">
                                                <Col lg={2} md={4} xs={12} className="mb-3">
                                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                    options={[
                                                        { value: 0, label: "Krishna" },
                                                        { value: 10, label: "Guntur" },
                                                        { value: 20, label: "Ongole" },
                                                        { value: 30, label: "Chittor" },
                                                        { value: 40, label: "Ananthapur" }
                                                    ]}
                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Jurisdiction"} errorMessage={"Jurisdiction is Required."} disabled={false} value={""} />
                                                    {/* <Form.Floating>
                                                        <Form.Select aria-label="Jurisdiction" id="floatingInputCustom" placeholder="Jurisdiction">
                                                            <option disabled selected value="default">Jurisdiction</option>
                                                            <option value="1">Krishna</option>
                                                            <option value="2">Guntur</option>
                                                        </Form.Select>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={4} xs={12} className="mb-3">
                                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                    options={[
                                                        { value: 0, label: "Kankipadu" },
                                                        { value: 10, label: "Ganguru" },
                                                        { value: 20, label: "Poranki" },
                                                        { value: 30, label: "Patamata" }
                                                    ]}
                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Village Name"} errorMessage={"Village Name is Required."} disabled={false} value={""} />

                                                    {/* <Form.Floating>
                                                        <Form.Select aria-label="Jurisdiction" id="floatingInputCustom" placeholder="Village Name">
                                                            <option disabled selected value="default">Village Name</option>
                                                            <option value="1">Kankipadu</option>
                                                            <option value="2">Ganguru</option>
                                                        </Form.Select>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={4} xs={12} className="mb-3">
                                                    <TableInputText type="text" label={"Ward"} required={true} value={""} onChange={undefined} name={""} errorMessage={""} />
                                                    {/* <Form.Floating>
                            <Form.Control
                              id="floatingInputCustom"
                              type="text"
                              placeholder="Ward" />
                            <Form.Label htmlFor="floatingInputCustom">
                              Ward
                            </Form.Label>
                          </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={4} xs={12} className="mb-3">
                                                    <TableInputText type="text" label={"Block"} required={true} value={""} onChange={undefined} name={""} errorMessage={""} />
                                                    {/* <Form.Floating>
                            <Form.Control
                              id="floatingInputCustom"
                              type="text"
                              placeholder="Block" />
                            <Form.Label htmlFor="floatingInputCustom">
                              Block
                            </Form.Label>
                          </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={4} xs={12} className="mb-3">
                                                    <TableInputText type="text" label={"Door No"} required={true} value={""} onChange={undefined} name={""} errorMessage={""} />
                                                    {/* <Form.Floating>
                            <Form.Control
                              id="floatingInputCustom"
                              type="text"
                              placeholder="Door No" />
                            <Form.Label htmlFor="floatingInputCustom">
                              Door No
                            </Form.Label>
                          </Form.Floating> */}
                                                </Col>
                                                <Col lg={2} md={4} xs={12} >
                                                    <Button className="bluebuttonclass">Check</Button>
                                                </Col>
                                            </Row>
                                            <div style={{ background: "#E7ECEF" }} className="generation">
                                                <h5 className="p-2 mt-4">Prohibited Property</h5>
                                            </div>
                                            <Row>
                                                <Col xxl={6} xl={6} lg={6} md={12} sm={12} ></Col>
                                                <Col xxl={6} xl={6} lg={6} md={12} sm={12} className="float-end mt-1">
                                                    <input
                                                        type="text"
                                                        className="justify-content-end float-end search-click"
                                                        name=""
                                                        placeholder="Please search here"
                                                    />
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col className="pageTableMain table-responsive">
                                                    <table className="tableData listData tableheadBg table">
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center" rowSpan={2}>Survey No</th>
                                                                <th className="text-center" rowSpan={2}>Sub Survey No</th>
                                                                <th className="text-center" rowSpan={2}>Plot No</th>
                                                                <th className="text-center" rowSpan={2}>Extent</th>
                                                                <th className="text-center" rowSpan={2}> Unit </th>
                                                                <th className="text-center" colSpan={2}>
                                                                    Prohibited
                                                                </th>
                                                                <th className="text-center" colSpan={2}>
                                                                    Notified Gazette
                                                                </th>
                                                                <th className="extraFont text-center" rowSpan={2}>Other Reference</th>
                                                                <th className="text-center" rowSpan={2}>Entry Date</th>
                                                                <th className="text-center" rowSpan={2}>Holder Name</th>
                                                            </tr>
                                                            <tr>
                                                                <th>Code</th>
                                                                <th>Description</th>
                                                                <th>No</th>
                                                                <th>Date</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody >
                                                            <tr>
                                                                <td>1</td>
                                                                <td></td>
                                                                <td>1</td>
                                                                <td>1.02</td>
                                                                <td>A</td>
                                                                <td>1</td>
                                                                <td>Govt Land</td>
                                                                <td>Revesecolas r/6/16</td>
                                                                <td>14/05/2018</td>
                                                                <td>Collector Krishna Machilipatnam</td>
                                                                <td>16- Sept- 2018</td>
                                                                <td>Section 22 (A) (1) (B)</td>
                                                            </tr>
                                                            <tr>
                                                                <td>1</td>
                                                                <td></td>
                                                                <td>1</td>
                                                                <td>1.02</td>
                                                                <td>A</td>
                                                                <td>1</td>
                                                                <td>Govt Land</td>
                                                                <td>Revesecolas r/6/16</td>
                                                                <td>14/05/2018</td>
                                                                <td>Collector Krishna Machilipatnam</td>
                                                                <td>16- Sept- 2018</td>
                                                                <td>Section 22 (A) (1) (B)</td>
                                                            </tr>
                                                            <tr>
                                                                <td>1</td>
                                                                <td></td>
                                                                <td>1</td>
                                                                <td>1.02</td>
                                                                <td>A</td>
                                                                <td>1</td>
                                                                <td>Govt Land</td>
                                                                <td>Revesecolas r/6/16</td>
                                                                <td>14/05/2018</td>
                                                                <td>Collector Krishna Machilipatnam</td>
                                                                <td>16- Sept- 2018</td>
                                                                <td>Section 22 (A) (1) (B)</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </Col>
                                            </Row>
                                            <div style={{ background: "#E7ECEF" }} className="generation">
                                                <h5 className="p-2 mt-4">CDMA Check</h5>
                                            </div>
                                            <Row className="mt-4">
                                                <Col lg={11} md={10} sm={12} className="mb-3">
                                                    <TableInputText type="text" label={"PTN Number"} required={true} value={""} onChange={undefined} name={""} errorMessage={""} />
                                                    {/* <Form.Floating>
                                                        <Form.Control
                                                            id="floatingInputCustom"
                                                            type="value"
                                                            placeholder="PIN Number" />
                                                        <Form.Label htmlFor="floatingInputCustom">
                                                            PTN Number
                                                        </Form.Label>
                                                    </Form.Floating> */}
                                                </Col>
                                                <Col lg={1} md={2} sm={12}>
                                                    <Button className="bluebuttonclass">Check</Button>
                                                </Col>
                                            </Row>
                                            <Row >
                                                <Col className="pageTableMain table-responsive ">
                                                    <table className="tableData listData tableheadBg table text-center " >
                                                        <thead >
                                                            <tr >
                                                                <th className="text-center" rowSpan={2}>Assessment/ <br></br>PTIN No.</th>
                                                                <th className="text-center" rowSpan={2}>Door No.</th>
                                                                <th className="text-center" rowSpan={2}>Property Address</th>
                                                                <th className="text-center" rowSpan={2}>Locality Name</th>
                                                                <th className="text-center" rowSpan={2}>Revenue Ward</th>
                                                                <th className="text-center" rowSpan={2}>Revenue No.</th>
                                                                <th className="text-center" rowSpan={2}>Owner Name</th>
                                                                <th className="text-center" colSpan={3}>Prohibited</th>
                                                                <th className="extraFont text-center" rowSpan={2}>Market Value</th>
                                                                <th className="text-center" rowSpan={2}>Application No.</th>
                                                            </tr>
                                                            <tr>
                                                                <th>Plinth Area</th>
                                                                <th>Total PropertyTax Due</th>
                                                                <th>Reg Value</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody >
                                                            <tr>
                                                                <td>1321</td>
                                                                <td>2321</td>
                                                                <td>Krishna Dist</td>
                                                                <td>Krishna</td>
                                                                <td>Town U. P. S.</td>
                                                                <td>343245</td>
                                                                <td>Naidu</td>
                                                                <td>1233</td>
                                                                <td>15000</td>
                                                                <td>322345</td>
                                                                <td>312345</td>
                                                                <td>234</td>
                                                            </tr>
                                                            <tr>
                                                                <td>2156</td>
                                                                <td>4567</td>
                                                                <td>Krishna Dist</td>
                                                                <td>Kankipadu</td>
                                                                <td>Arakkal</td>
                                                                <td>324522</td>
                                                                <td>rama</td>
                                                                <td>2313</td>
                                                                <td>18000</td>
                                                                <td>426783</td>
                                                                <td>427869</td>
                                                                <td>334</td>
                                                            </tr>
                                                            <tr>
                                                                <td>9089</td>
                                                                <td>3542</td>
                                                                <td>Krishna Dist</td>
                                                                <td>Gannavaram</td>
                                                                <td>Market.</td>
                                                                <td>983245</td>
                                                                <td>krishna</td>
                                                                <td>3315</td>
                                                                <td>19000</td>
                                                                <td>234532</td>
                                                                <td>289987</td>
                                                                <td>290</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={12} md={12} xs={12}>
                                                    <div className='pageNextBtn d-flex float-end'>
                                                        <Button className="btn btn-light clear ">Cancel</Button>
                                                        <Button className='next btn btn-light '>Next</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div style={{ background: "#E7ECEF" }} className="generation">
                                                <h5 className="p-2 mt-4">Market Value</h5>
                                            </div>
                                            <Row>
                                                <Col lg={5} md={12} xs={12} className="d-flex justify-content-between">
                                                    <Row>
                                                        <Col lg={4} md={4} xs={12}>
                                                            <div className="mb-3">
                                                                <h5>District Name </h5>
                                                                <span>Krishna</span>
                                                            </div>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12}>
                                                            <div className="mb-3">
                                                                <h5>City/Town/Villge </h5>
                                                                <span>Kankipadu</span>
                                                            </div>
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12}>
                                                            <div className="mb-3">
                                                                <h5>Mandal Name </h5>
                                                                <span>Kankipadu</span>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col className="pageTableMain table-responsive ">
                                                    <table className="tableData listData tableheadBg table text-center">
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center" rowSpan={2}>S. No</th>
                                                                <th className="text-center" rowSpan={2}>Ward-Block</th>
                                                                <th className="text-center" rowSpan={2}>Locality</th>
                                                                <th className="text-center" rowSpan={2}>Land Rate Rs per SQ YD</th>
                                                                <th className="text-center" colSpan={3}>
                                                                    Composite Rate Rs SQ FT
                                                                </th>
                                                                <th className="extraFont text-center" rowSpan={2}>Classification</th>
                                                                <th className="text-center" rowSpan={2}>Effective Date (DD/MM/YY)</th>
                                                                <th className="text-center" rowSpan={2}>Door No. Wise Details Rates</th>
                                                            </tr>
                                                            <tr>
                                                                <th>Ground Floor</th>
                                                                <th>First Floor</th>
                                                                <th>Other Floors</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody >
                                                            <tr>
                                                                <td>1</td>
                                                                <td>1-10</td>
                                                                <td>Abutting to N H</td>
                                                                <td>14,000</td>
                                                                <td>2,150</td>
                                                                <td>2,050</td>
                                                                <td>1,950</td>
                                                                <td>01( Residential)</td>
                                                                <td>14/05/2018</td>
                                                                <td>
                                                                    <Button className="whitebtnclass1">Get</Button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>1</td>
                                                                <td>1-10</td>
                                                                <td>Abutting to N H</td>
                                                                <td>14,000</td>
                                                                <td>2,150</td>
                                                                <td>2,050</td>
                                                                <td>1,950</td>
                                                                <td>01( Residential)</td>
                                                                <td>14/05/2018</td>
                                                                <td>
                                                                    <Button className="whitebtnclass1">Get</Button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>1</td>
                                                                <td>1-10</td>
                                                                <td>Abutting to N H</td>
                                                                <td>14,000</td>
                                                                <td>2,150</td>
                                                                <td>2,050</td>
                                                                <td>1,950</td>
                                                                <td>01( Residential)</td>
                                                                <td>14/05/2018</td>
                                                                <td>
                                                                    <Button className="whitebtnclass1">Get</Button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={12} md={12} xs={12}>
                                                    <div className='pageNextBtn d-flex float-end'>
                                                        <Button className='next btn btn-light '>Continue</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div style={{ background: "#E7ECEF" }} className="generation">
                                                <h5 className="p-2 mt-4">Basic Details</h5>
                                            </div>
                                            <Row>
                                                <Col lg={9} md={8} xs={12}>
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12} className="my-3">
                                                            <TableInputText type="text" name="presentantname" value={inputs.presentantname}  label={"Presentant Name"} errorMessage={"Presentant Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Presentant Name"
                                  name="presentantname"
                                  onChange={onChangeHandlerInputs}
                                  value={inputs.presentantname}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Presentant Name
                                </Form.Label>
                              </Form.Floating>
                              {presentantname && <Form.Text className="text-danger">{presentantname}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="my-3">
                                                            <TableInputText type="text" name="nomineeName" value={inputs.nomineeName} label={"Nominee Name"} errorMessage={"Nominee Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Nominee Name"
                                  name="nomineeName"
                                  onChange={onChangeHandlerInputs}
                                  value={inputs.nomineeName}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Nominee Name
                                </Form.Label>
                              </Form.Floating>
                              {nomineeName && <Form.Text className="text-danger">{nomineeName}</Form.Text>} */}
                                                        </Col>
                                                    </Row>
                                                    <h5 className="mt-4 mb-3">Consider Presentant As</h5>
                                                    <Row>
                                                        <Col xxl={2} lg={3} md={6} xs={12} className=" mt-3">
                                                            <Form.Check
                                                                value="Executant"
                                                                type="radio"
                                                                label="Executant"
                                                                aria-label="Executant"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                        <Col xxl={2} lg={3} md={6} xs={12} className="mt-3 ">
                                                            <Form.Check
                                                                value="Claimant"
                                                                type="radio"
                                                                label="Claimant"
                                                                aria-label="Claimant"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                        <Col xxl={2} lg={3} md={6} xs={12} className="mt-3 mb-3">
                                                            <Form.Check
                                                                value="Representative"
                                                                type="radio"
                                                                label="Representative"
                                                                aria-label="Representative"
                                                                name="inlineRadioOptions"
                                                            />
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                            <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                { value: 0, label: "Aadhaar" },
                                                                { value: 10, label: "Passport" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Type of ID Proof"} errorMessage={"Type of ID Proof is Required."} disabled={false} value={""} />


                                                            {/* <Form.Floating>
                                                                <Form.Select aria-label="Jurisdiction" placeholder="Type of ID Proof"
                                                                    id="my-dropdown" name="Idproof" value={inputs.Idproof} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option selected value="">Please select Id type</option>
                                                                    <option value="Aadhar">Aadhar</option>
                                                                    <option value="Passport">Passport</option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">Type of ID Proof</Form.Label>
                                                                {Idproof && <p className="text-danger">{Idproof}</p>}
                                                            </Form.Floating> */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={3} md={6} xs={6} className="mb-3">
                                                            <TableInputText type="text" name="Idno" value={inputs.Idno}  label={"ID Number"} errorMessage={"ID Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="ID Number"
                                  name="Idno"
                                  onChange={onChangeHandlerInputs}
                                  value={inputs.Idno}
                                  maxLength={12}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  ID Number
                                </Form.Label>
                              </Form.Floating>
                              {Idno && <Form.Text className="text-danger">{Idno}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={5} md={6} xs={6} className="mb-3">
                                                            <TableInputText type="text" name="name" value={inputs.name} label={"Name"} errorMessage={"Name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Name"
                                  name="name"
                                  onChange={onChangeHandlerInputs}
                                  value={inputs.name}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Name
                                </Form.Label>
                              </Form.Floating>
                              {name && <Form.Text className="text-danger">{name}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={1} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="Age" value={inputs.Age}  label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Age" maxLength={3}
                                  name="Age"
                                  value={inputs.Age}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Age
                                </Form.Label>
                              </Form.Floating>
                              {Age && <Form.Text className="text-danger">{Age}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={3} md={6} xs={12} className="mb-3">
                                                            <div className="input-group">
                                                                <button
                                                                    className="btn btn-outline-secondary dropdown-toggle "
                                                                    type="button"
                                                                    data-bs-toggle="dropdown"
                                                                    aria-expanded="false"
                                                                    style={{ color: "#4D4D4D", borderRadius: "8px 0px 0px 8px", borderColor: "#6096BA", backgroundColor: "#F6F9FB" }}
                                                                >
                                                                    S/o
                                                                </button>
                                                                <ul className="dropdown-menu">
                                                                    <li><a className="dropdown-item" href="#">Option 1</a></li>
                                                                    <li><a className="dropdown-item" href="#">Option 2</a></li>
                                                                    <li><a className="dropdown-item" href="#">Option 3</a></li>
                                                                </ul>
                                                                <TableInputText type="text" name="relationname" value={inputs.relationname}  label={"Relation name"} errorMessage={"Relation name is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                                {/* <Form.Floating>
                                  <Form.Control
                                    id="floatingInputCustom"
                                    type="text"
                                    placeholder="Relation name"
                                    name="relationname"
                                    value={inputs.relationname}
                                    onChange={onChangeHandlerInputs}
                                    className="form-control"
                                  />
                                  <Form.Label htmlFor="floatingInputCustom">
                                    Relation Name
                                  </Form.Label>
                                </Form.Floating> */}
                                                            </div>
                                                            {/* {relationname && <Form.Text className="text-danger">{relationname}</Form.Text>} */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={6} md={5} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="address" value={inputs.address}  label={"Address"} errorMessage={"Address is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Address"
                                  name="address"
                                  value={inputs.address}
                                  onChange={onChangeHandlerInputs} />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Address
                                </Form.Label>
                              </Form.Floating>
                              {address && <Form.Text className="text-danger">{address}</Form.Text>} */}
                                                        </Col>
                                                        <Col lg={3} md={3} xs={12} className="mb-3">
                                                            <TableInputText type="date" label={"Presentant Date"} errorMessage={"Presentant Date is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} value={""} name={""} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="date"
                                  placeholder="Presentant Date" />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Presentant Date
                                </Form.Label>
                              </Form.Floating> */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="stampduty" value={inputs.stampduty} label={"Stamp Duty Borne by Document"} errorMessage={"Stamp Duty Borne by Document is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="Stamp Duty Borne by Document"
                                  name="stampduty" maxLength={3}
                                  value={inputs.stampduty}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  Stamp Duty Borne by Document
                                </Form.Label>
                              </Form.Floating>
                              {stampduty && <Form.Text className="text-danger">{stampduty}</Form.Text>} */}
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={3} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="noofsheets" value={inputs.noofsheets}  label={"No of Sheets"} errorMessage={"No of Sheets is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="No of Sheets" maxLength={2}
                                  name="noofsheets"
                                  value={inputs.noofsheets}
                                  onChange={onChangeHandlerInputs} />
                                <Form.Label htmlFor="floatingInputCustom">
                                  No of Sheets
                                </Form.Label>
                              </Form.Floating>
                              {noofsheets && <p className="text-danger">{noofsheets}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={6} className="mb-3">
                                                        <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                { value: 0, label: "Original" },
                                                                { value: 10, label: "Anywhere" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Registration Type"} errorMessage={"Registration Type is Required."} disabled={false} value={""} />

                                                            {/* <Form.Floating>
                                                                <Form.Select aria-label="Jurisdiction" placeholder="Registration Type"
                                                                    id="my-dropdown" name="regtype" value={inputs.regtype} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Please select type</option>
                                                                    <option value="1">SALE</option>
                                                                    <option value="2">MORTAGAGE</option>
                                                                </Form.Select>
                                                                {regtype && <p className="text-danger">{regtype}</p>}
                                                                <Form.Label htmlFor="floatingInputCustom">Registration Type</Form.Label>
                                                            </Form.Floating> */}
                                                        </Col>
                                                    </Row>
                                                    <h5 className="mt-4 mb-3">Nature of Document</h5>
                                                    <Row>
                                                        <Col lg={3} md={4} xs={6} className="mb-3">
                                                        <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                { value: 0, label: "Sale Deed" },
                                                                { value: 10, label: "Mortgage with possession" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Minor"} errorMessage={"Minor Type is Required."} disabled={false} value={""} />
                                                            {/* <Form.Floating>
                                                                <Form.Select className="minor-text" aria-label="Jurisdiction" id="floatingInputCustom" placeholder="Registration Type"
                                                                    name="minor" value={inputs.minor} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Please select minor type</option>
                                                                    <option value="1">Sales Deed </option>
                                                                    <option value="2">Mortgage with position </option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">Minor</Form.Label>
                                                            </Form.Floating>
                                                            {minor && <p className="text-danger">{minor}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={6} className="mb-3 ml-4 ">
                                                        <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                                            options={[
                                                                { value: 0, label: "Sale" },
                                                                { value: 10, label: "Mortgage" },
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Major"} errorMessage={"Major Type is Required."} disabled={false} value={""} />


                                                            {/* <Form.Floating >
                                                                <Form.Select className="major-text" aria-label="Jurisdiction" id="floatingInputCustom" placeholder="Registration Type"
                                                                    name="major" value={inputs.major} onChange={onChangeHandlerInputs}
                                                                >
                                                                    <option disabled selected value="">Please select major type</option>
                                                                    <option value="1">Sale</option>
                                                                    <option value="2">Mortgage</option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">Major</Form.Label>
                                                            </Form.Floating>
                                                            {major && <p className="text-danger">{major}</p>} */}
                                                        </Col>
                                                        <Col lg={3} md={4} xs={12}>
                                                            <TableInputText type="text" name="noofshedules" value={inputs.noofshedules}  label={"No of Schedules"} errorMessage={"No of Schedules is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} />
                                                            {/* <Form.Floating>
                                <Form.Control
                                  id="floatingInputCustom"
                                  type="text"
                                  placeholder="No of Schedules"
                                  name="noofshedules"
                                  value={inputs.noofshedules} maxLength={3}
                                  onChange={onChangeHandlerInputs}
                                />
                                <Form.Label htmlFor="floatingInputCustom">
                                  No of Schedules
                                </Form.Label>
                              </Form.Floating>
                              {noofshedules && <p className="text-danger">{noofshedules}</p>} */}
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col lg={3} md={4} xs={12}>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={12} md={12} xs={12}>
                                                    <div className='pageNextBtn d-flex float-end'>
                                                        <Button className="btn btn-light clear" >Cancel</Button>
                                                        <Button className='next btn btn-light '
                                                            type="submit"
                                                            onClick={onClickHandler2}
                                                        >Create</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </Tab>
                                    </Tabs>
                                </Modal.Body>
                            </Modal>
                            <Modal
                                show={showModal2} onHide={() => setShowModal2(false)}
                                className="modal-path-assigning">
                                <Modal.Header closeButton>
                                    <Modal.Title>Success Message</Modal.Title>
                                </Modal.Header>
                                <Modal.Body className="justify-content-center text-center mb-4 ">
                                    <div className="pt-4 mb-2"> <Image src="/card/images/accept1.svg" alt="image"/></div>
                                    Acknowledgement number 1234 has been
                                    generated & sent for verification successfully
                                </Modal.Body>
                            </Modal>
                            <div className="table-responsive">
                                <Table columns={columns} data={data} />
                            </div>
                        </div>
                    </div>
                </div >
            </div >
        </>
    );
}
export default AcknowledgementGeneration;





function setIdno1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setnomineeName1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setidproof1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setregtype1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setname1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setPresentantname1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setAge1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setRelationname1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setAddress1(arg0: string) {
    throw new Error("Function not implemented.");
}

function setstampduty1(arg0: string) {
    throw new Error("Function not implemented.");
}

