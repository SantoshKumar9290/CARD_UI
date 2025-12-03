import React, { useEffect } from "react";
import Head from "next/head";
import { Form } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import { Key } from 'react-bootstrap-icons';
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
function Table({ columns, data }) {
    const {
        getTableProps,
        headerGroups,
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
                className="tableData listData tableheadBg table headColSpacing"
                {...getTableProps()}
            >
                <thead className="hiddenHead">
                    {headerGroups.map((headerGroup, i) => (
                        <tr key={i} {...headerGroup.getHeaderGroupProps()}>
                            {headerGroup.headers.map((column, i) => (
                                <th key={i}{...column.getHeaderProps()}>{column.render("Header")}</th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <thead>
                    <tr className="">
                        <th className="text-center">
                            Sur. No.
                            <span>వరుస సంఖ్య</span>
                        </th>
                        <th className="text-center">
                            Total Extent
                            <span>పూర్తి విస్తీర్ణం</span>
                        </th>
                        <th className="text-center">
                            Land Nature
                            <span>భూమి స్వభావం</span>
                        </th>
                        <th className="text-center">
                            Tax<span>       </span><br></br>
                        </th>
                        <th className="text-center">
                            Land Class
                            <span>భూమి వివరణ</span>
                        </th>
                        <th className="text-center">
                            Khata No.
                            <span>ఖాతా నంబరు</span>
                        </th>
                        <th className="text-center">
                            Pattadhar Name
                            <span>పట్టాదారు పేరు(తండ్రి/భర్త)</span>
                        </th>
                        <th className="text-center">
                            Occupent Name
                            <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                        </th>
                        <th className=" text-center">
                            Occ Ext
                            <span>అనుభవ విస్తీర్ణం</span>
                        </th>
                        <th className=" text-center">
                            Enjoyment Nature
                            <span>అనుభవ స్వభావం</span>
                        </th>
                        <th className=" text-center">
                            Occupent Father
                            <span>అనుభవదారు పేరు (తండ్రి/భర్త)</span>
                        </th>
                        <th className=" text-center">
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
                <tbody>
                    {data.map((val, i) => {
                        return (
                            <tr key={i} className="text-center">
                                <td>{val.surNo}</td>
                                <td>{val.totalExtent}</td>
                                <td>{val.landNature}</td>
                                <td>{val.tax}</td>
                                <td>{val.landClass}</td>
                                <td>{val.khataNo}</td>
                                <td>{val.pattadharName}</td>
                                <td>{val.occupentName}</td>
                                <td>{val.occExt}</td>
                                <td>{val.EnjoymentNature}</td>
                                <td>{val.occupentFather}</td>
                                <td>{val.pattadharFather}</td>
                                <td>{val.villageName}</td>
                                <td>{val.mutDate}</td>
                                <td>{val.aadharno}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    );
}
function ViewPahan() {
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const [inputs, setinputs] = useState({ district: "", village: "", surveynumber: "", selectedOption: "", Units: "", SurveyNo: "" })
    const onChangeHandlerInputs = (e) => {
        let addname = e.target.name
        let addValue = e.target.value
        setinputs({ ...inputs, [addname]: addValue })
    }
    const [selectedOption, setSelectedOption] = useState("");
    const columns = React.useMemo(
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
    const [show, setShow] = useState(false); const handleClose = () => setShow(false); const handleShow = () => setShow(true);
    const data = [
        {
            surNo: "1",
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
            surNo: "2",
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
        }, {
            surNo: "3",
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
    ];
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>View Pahani - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>View Pahani</h4>
                        </div>
                        <div className="pageTableContainer pageTableMain">
                            <div className="row ">
                                <div className="col-md mt-4">
                                    <TableInputText type="text" name="district" value={inputs.district}  label={"District"} errorMessage={"District is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                </div>
                                <div className="col-md mt-4">
                                    <TableInputText type="text" name="village" value={inputs.village}  label={"Village"} errorMessage={"Village is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                </div>
                                <div className="col-md mt-4">
                                    <Form.Floating>
                                        <Form.Control
                                            id="floatingInputCustom"
                                            type="text"
                                            placeholder="Survey No."
                                            autoComplete="off"
                                            onClick={handleShow} />
                                        <Form.Label htmlFor="floatingInputCustom">
                                            Survey No.
                                        </Form.Label>
                                    </Form.Floating>
                                </div>
                                <Modal show={show} onHide={handleClose}>
                                    <Modal.Header closeButton>
                                        <Modal.Title>Telugu Survey No.</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body className="justify-content-center text-center ">
                                        <TableDropDown required={true} onChange={(e) => setSelectedOption(e.target.value)}
                                        options={[
                                            { value: 0, label: "Please Select" },
                                            { value: 10, label: "500 sq yd" },
                                            { value: 20, label: "500 sq yd" },
                                            { value: 30, label: "500 sq yd" },
                                            { value: 40, label: "500 sq yd" }
                                        ]}
                                        name={"Units"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required."} disabled={false} value={""} />
                                        <Form.Floating >
                                            <Form.Control
                                                id="floatingInputCustom"
                                                type="text"
                                                placeholder="250-2"
                                                value="250-2" readOnly />
                                            <Form.Label htmlFor="floatingInputCustom">
                                                250-2
                                            </Form.Label>
                                        </Form.Floating>
                                    </Modal.Body>
                                </Modal>
                                <div className="col-md mt-4">
                                    <TableInputText type="text" name="surveynumber" value={inputs.surveynumber}  label={"Survey Number"} errorMessage={"Survey Number is Required"} required={true} disabled={false} onChange={onChangeHandlerInputs} dot={false} />
                                </div>
                                <div className="col"></div>
                                <div className="col-auto d-flex align-items-center pageNextBtn mx-2 mt-2">
                                    <Button className="next mb-4 ">Verify</Button>
                                </div>
                                <div className="col-auto d-flex align-items-center pageNextBtn pageNextBtn1 mt-2">
                                    <Button className="clear mb-4 ">Clear</Button>
                                </div>
                            </div>
                            <hr></hr>
                            <div className="row mt-5 ">
                                <div className="col ">
                                    <h4 className="crop-image-text">Pattadhar Details</h4>
                                </div>
                                <div className="col" >
                                </div>
                                <div className="col">
                                    <input type="text" className="justify-content-end float-end search-click" style={{ borderRadius: "5px", borderColor: "#5692B4", height: "40px" }} name="" placeholder="search here..." />
                                </div>
                            </div>
                            <Table columns={columns} data={data} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default ViewPahan;
