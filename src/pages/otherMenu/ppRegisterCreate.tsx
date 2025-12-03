import React, { useState } from 'react'
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'
import TableInputText from '../../components/TableInputText'
import Image from 'next/image'
import { useTable } from "react-table";
import TableInputRadio from '../../components/TableInputRadio';
function Table({ columns, data }) {
    const {
        getTableProps,
        headerGroups,
    } = useTable(
        {
            columns,
            data,
            initialState: { pageIndex: 0, pageSize: 7 },
        },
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
                                <th key={i}  {...column.getHeaderProps()}>{column.render("Header")}</th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <thead>
                    <tr >
                        <th rowSpan={2} className="text-center p-2"><Form.Check type="checkbox" /></th>
                        <th rowSpan={2} className="text-center p-2">Survey No</th>
                        <th rowSpan={2} className="text-center p-2">Sub Sy No</th>
                        <th rowSpan={2} className="text-center p-2">Plot No</th>
                        <th rowSpan={2} className="text-center p-2">Extent</th>
                        <th rowSpan={2} className="text-center p-2">Unit</th>
                        <th colSpan={2} className="text-center">Prohibited Under</th>
                        <th rowSpan={2} className="text-center p-2">Holder Name</th>
                        <th colSpan={2} className=" text-center p-2">Notified Gazette</th>
                        <th rowSpan={2} className="text-center p-2">Reference</th>
                        <th rowSpan={2} className="text-center p-2 px-5">Actions</th>
                    </tr>
                    <tr>
                        <th className="text-center smallFont p-2">Code</th>
                        <th className="text-center smallFont p-2">Name</th>
                        <th className="text-center smallFont">Number</th>
                        <th className="text-center smallFont p-2">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index: number) => {
                        return (
                            <tr key={index} className="text-center">
                                <td><Form.Check type="checkbox" /></td>
                                <td>{item.surveyno}</td>
                                <td>{item.subSyNo}</td>
                                <td>{item.plotNo}</td>
                                <td>{item.Extent}</td>
                                <td>{item.Unit}</td>
                                <td>{item.Code}</td>
                                <td>{item.Name}</td>
                                <td>{item.holderName}</td>
                                <td>{item.Number}</td>
                                <td>{item.Date}</td>
                                <td>{item.Reference}</td>
                                <td>{item.Actions}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
function TableRural({ columns, data }) {
    const {
        getTableProps,
        headerGroups,
    } = useTable(
        {
            columns,
            data,
            initialState: { pageIndex: 0, pageSize: 7 },
        },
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
                    <tr >
                        <th rowSpan={2} className="text-center p-2"><Form.Check type="checkbox" /></th>
                        <th rowSpan={2} className="text-center p-2">Ward</th>
                        <th rowSpan={2} className="text-center p-2">Block</th>
                        <th rowSpan={2} className="text-center p-2">Door No</th>
                        <th rowSpan={2} className="text-center p-2">Revenue <br></br>Sy.No</th>
                        <th rowSpan={2} className="text-center p-2">Revenue <br></br>Sub No</th>
                        <th rowSpan={2} className="text-center">Extent</th>
                        <th rowSpan={2} className="text-center p-2">Bi-No</th>
                        <th rowSpan={2} className="text-center p-2">House No</th>
                        <th colSpan={2} className=" text-center p-2">Prohibited Under</th>
                        <th colSpan={2} className="text-center p-2">Notified Gazette</th>
                        <th rowSpan={2} className="text-center px-5">Actions</th>
                    </tr>
                    <tr>
                        <th className="text-center smallFont p-2">Code</th>
                        <th className="text-center smallFont p-2">Name</th>
                        <th className="text-center smallFont p-2">Number</th>
                        <th className="text-center smallFont p-2">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index: number) => {
                        return (
                            <tr key={index} className="text-center">
                                <td><Form.Check type="checkbox" /></td>
                                <td>{item.Ward}</td>
                                <td>{item.Block}</td>
                                <td>{item.DoorNo}</td>
                                <td>{item.RevenueNo}</td>
                                <td>{item.RevenueSubNo}</td>
                                <td>{item.Extent}</td>
                                <td>{item.BiNo}</td>
                                <td>{item.HouseNo}</td>
                                <td>{item.Code}</td>
                                <td>{item.Name}</td>
                                <td>{item.Number}</td>
                                <td>{item.Date}</td>
                                <td>{item.Actions}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
const PPRegister = () => {
    const columns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    { Header: "survey No", accessor: "surveyno", },
                    { Header: "Sub Sy No", accessor: "subSyNo", },
                    { Header: "Plot No", accessor: "plotNo", },
                    { Header: "Extent", accessor: "Extent", },
                    { Header: "Unit", accessor: "Unit", },
                    { Header: "Code", accessor: "Code", },
                    { Header: "Name", accessor: "Name", },
                    { Header: "Holder Name", accessor: "holderName", },
                    { Header: "Number", accessor: "Number", },
                    { Header: "Date", accessor: "Date", },
                    { Header: "Reference", accessor: "Reference", },
                    { Header: "Actions", accessor: "Actions", },
                ],
            },
        ],
        []
    );
    let initialRows = [
        {
            surveyno: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            subSyNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            plotNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Extent: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Unit: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Code: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Name: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            holderName: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Number: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Date: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Reference: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Actions: (
                <Row className="justify-content-center mx-1">
                    <Col lg={3}>
                        <div className="d-flex flex-column align-items-center">
                            <Image  alt="Image" width={13} height={13} src="/images/checkcircle.svg" />
                            <span className='icontext'>
                                <small className="text-sm icontext">Notify</small>
                            </span>
                        </div>
                    </Col>
                    <Col lg={3}>
                        <div className="d-flex flex-column align-items-center">
                            <Image alt="Image" width={13} height={13} src="/images/edit1.svg" />
                            <span className='icontext'>
                                <small className="text-sm icontext">Edit</small>
                            </span>
                        </div>
                    </Col>
                    <Col lg={3}>
                        <div className="d-flex flex-column align-items-center">
                            <Image alt="Image" width={13} height={13} src="/images/Delete.svg" />
                            <span className='icontext'>
                                <small className="text-sm icontext">Delete</small>
                            </span>
                        </div>
                    </Col>
                    <Col lg={3}>
                        <div className="d-flex flex-column align-items-center">
                            <Image alt="Image" width={13} height={13} src="/images/Duplicate.svg" />
                            <span className='icontext'>
                                <small className="text-sm icontext ">Duplicate</small>
                            </span>
                        </div>
                    </Col>
                </Row>
            ),
        },
    ];
    const addedRow = {
        surveyno: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        subSyNo: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        plotNo: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Extent: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Unit: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Code: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Name: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        holderName: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Number: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Date: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Reference: <Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>,
        Actions:

            <Row className="justify-content-center mx-1">

                <Col lg={3}>

                    <div className="d-flex flex-column align-items-center">

                        <Image alt="Image" width={13} height={13} src="/images/checkcircle.svg" />

                        <span className='icontext'>

                            <small className="text-sm icontext">Notify</small>

                        </span>

                    </div>

                </Col>

                <Col lg={3}>

                    <div className="d-flex flex-column align-items-center">

                        <Image  alt="Image" width={13} height={13} src="/images/edit1.svg" />

                        <span className='icontext'>

                            <small className="text-sm icontext">Edit</small>

                        </span>

                    </div>

                </Col>

                <Col lg={3}>

                    <div className="d-flex flex-column align-items-center">

                        <Image alt="Image" width={13} height={13} src="/images/Delete.svg" />

                        <span className='icontext'>

                            <small className="text-sm icontext">Delete</small>

                        </span>

                    </div>

                </Col>

                <Col lg={3}>

                    <div className="d-flex flex-column align-items-center">

                        <Image  alt="Image" width={13} height={13} src="/images/Duplicate.svg" />

                        <span className='icontext'>

                            <small className="text-sm icontext ">Duplicate</small>

                        </span>

                    </div>

                </Col>

            </Row>
        ,
    }
    const [data, setTableData] = useState(initialRows);
    const addRow = () => {
        setTableData([...data, addedRow]);
    };
    const columnsRural = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    { Header: "Ward", accessor: "Ward", },
                    { Header: "Block", accessor: "Block", },
                    { Header: "Door No", accessor: "DoorNo", },
                    { Header: "RevenueNo", accessor: "RevenueNo", },
                    { Header: "RevenueSubNo", accessor: "RevenueSubNo", },
                    { Header: "Extent", accessor: "Extent", },
                    { Header: "BiNo", accessor: "BiNo", },
                    { Header: "HouseNo", accessor: "HouseNo", },
                    { Header: "Code", accessor: "Code", },
                    { Header: "Name", accessor: "Name", },
                    { Header: "Number", accessor: "Number", },
                    { Header: "Date", accessor: "Date", },
                    { Header: "Actions", accessor: "Actions", },
                ],
            },
        ],
        []
    );
    let initialRowsRural = [
        {
            Ward: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Block: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            DoorNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            RevenueNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            RevenueSubNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Extent: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            BiNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            HouseNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Code: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Name: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Number: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Date: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
            Actions: (
                <Row className="justify-content-center mx-1">

                    <Col lg={3}>

                        <div className="d-flex flex-column align-items-center">

                            <Image alt="Image" width={13} height={13} src="/images/checkcircle.svg" />

                            <span className='icontext'>

                                <small className="text-sm icontext">Notify</small>

                            </span>

                        </div>

                    </Col>

                    <Col lg={3}>

                        <div className="d-flex flex-column align-items-center">

                            <Image alt="Image" width={13} height={13} src="/images/edit1.svg" />

                            <span className='icontext'>

                                <small className="text-sm icontext">Edit</small>

                            </span>

                        </div>

                    </Col>

                    <Col lg={3}>

                        <div className="d-flex flex-column align-items-center">

                            <Image alt="Image" width={13} height={13} src="/images/Delete.svg" />

                            <span className='icontext'>

                                <small className="text-sm icontext">Delete</small>

                            </span>

                        </div>

                    </Col>

                    <Col lg={3}>

                        <div className="d-flex flex-column align-items-center">

                            <Image alt="Image" width={13} height={13} src="/images/Duplicate.svg" />

                            <span className='icontext'>

                                <small className="text-sm icontext ">Duplicate</small>

                            </span>

                        </div>

                    </Col>

                </Row>
            ),
        },
    ];
    const addrows = {
        Ward: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Block: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        DoorNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        RevenueNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        RevenueSubNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Extent: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        BiNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        HouseNo: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Code: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Name: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Number: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Date: (<Form.Floating><Form.Control id="floatingInputCustom" type="text" /> </Form.Floating>),
        Actions: (

            <Row className="justify-content-center mx-1">
                <Col lg={3}>
                    <div className="d-flex flex-column align-items-center">
                        <Image alt="Image" width={13} height={13} src="/images/checkcircle.svg" />
                        <span className='icontext'>
                            <small className="text-sm icontext">Notify</small>
                        </span>
                    </div>
                </Col>
                <Col lg={3}>
                    <div className="d-flex flex-column align-items-center">
                        <Image alt="Image" width={13} height={13} src="/images/edit1.svg" />
                        <span className='icontext'>
                            <small className="text-sm icontext">Edit</small>
                        </span>
                    </div>
                </Col>
                <Col lg={3}>
                    <div className="d-flex flex-column align-items-center">
                        <Image  alt="Image" width={13} height={13} src="/images/Delete.svg" />
                        <span className='icontext'>
                            <small className="text-sm icontext">Delete</small>
                        </span>
                    </div>
                </Col>
                <Col lg={3}>
                    <div className="d-flex flex-column align-items-center">
                        <Image  alt="Image" width={13} height={13} src="/images/Duplicate.svg" />
                        <span className='icontext'>
                            <small className="text-sm icontext ">Duplicate</small>
                        </span>
                    </div>
                </Col>
            </Row>
        ),
    }
    const [dataRural, setTableDataRural] = useState(initialRowsRural);
    const addRowRural = () => {
        setTableDataRural([...dataRural, addrows]);
    };
    const [tabs, settabs] = useState("urban")
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <div>
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <button onClick={() => { settabs("urban") }} className={`${tabs === "urban" ? "active imaging px-2" : "imaging"}`}>Urban</button>
                            <button onClick={() => { settabs("rural") }} className={`${tabs !== "urban" ? "active imaging px-2" : "imaging"}`}>Rural</button>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer table-responsive-xl">

                            {tabs == "urban" ?

                                <div>
                                    {/* <Row>
                                        <Col lg={4} md={4} sm={12} >
                                            <TableInputText type="text" name="villagename" label={"Village Name"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                                        </Col>
                                    
                                    <Col lg={2} md={2} sm={2}></Col>
                                    <Col lg={6} md={6} sm={6}>
                                   <div className="pageNextBtn mb-4 ">
                                  <Button className="clear" >{" "} <Image
                                    width={16}
                                    height={16}
                                    src="/images/upload.svg" onClick={handleShow}
                                  />{" "}Upload
                                  </Button>
                                  <Button className="next ms-2">
                                    Notify
                                  </Button>
                                 
                                </div>
                                </Col>
                                </Row> */}
                                    <div className='text-end'>
                                        <h6 className="notetext mt-2 me-3">SRO Name:617-KANKIPADU</h6>
                                    </div>
                                    <Row className='ms-1' >

                                        <Col lg={3} md={12} xs={12} className="mt-3">
                                            <TableInputText type="text" name="Village name" label={"Village Name"} errorMessage={" "} required={true} disabled={false} onChange={() => { }} value={""} />
                                        </Col>
                                    </Row>
                                    {/* <Row className="mb-5">
                                        <Col lg={3} md={12} xs={12} > </Col>
                                        <Col lg={3} md={0} xs={12} ></Col>
                                        <Col lg={6} md={12} xs={12} >
                                            <div className="pageNextBtn me-3 ">
                                                <Button className="clear ms-2 " >{" "} <Image
                                                    width={16}
                                                    height={16}
                                                    src="/images/upload.svg" onClick={handleShow}
                                                />{" "}Upload
                                                </Button>
                                                <Button className="next ms-4 " >
                                                    Notify
                                                </Button>
                                            </div>
                                        </Col>
                                    </Row> */}
                                     <div className="pageNextBtn me-3 mb-2">
                                        <Button onClick={handleShow} className="clear ">{" "}
                                        <Image alt="Image"
                                    width={16}
                                    height={16}
                                    src="/images/upload.svg"
                                  />{" "}
                                            Upload
                                        </Button>
                                        <Button className="next ms-0">Notify</Button>
                                    </div>
                                    <Modal show={show} onHide={handleClose}>
                                        <Modal.Header closeButton>
                                            <Modal.Title>Upload Document</Modal.Title>
                                        </Modal.Header>
                                        <Modal.Body className="justify-content-center p-5 text-center">
                                            <div>
                                                <Image alt="Image" width={500} height={90} src="/images/uploadicon.svg" /> </div>
                                            <div className='my-2'>Drop Files to Upload or <span style={{ color: "#5396FC" }}>Browse</span></div>
                                            <div className='my-2'>*Only  Excel format with max file size of 2 MB</div>
                                            <div className='my-2'>*Please re-check the data before you upload the file</div>
                                        </Modal.Body>
                                    </Modal>
                                    <div className="mx-3">
                                        <Table columns={columns} data={data} />
                                    </div>

                                    <div className="pageNextBtn me-3 mb-2">
                                        <Button onClick={addRow} className="next ">
                                            ADD
                                        </Button>
                                        <Button className="next ms-2">Save</Button>
                                    </div>

                                </div>
                                :
                                <div>
                                    <div className='text-end'>
                                        <h6 className="notetext mt-2 ">SRO Name:617-KANKIPADU</h6>
                                    </div>
                                    <Row >
                                        <Col lg={3} md={6} sm={12} className='my-1' >
                                            <TableInputText type="text" name="localBodyName" label={"Local Body Name"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                                        </Col>
                                        <Col lg={3} md={6} sm={12} className='my-1'>
                                            <TableInputText type="text" name="Village" label={"Village"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                                        </Col>
                                    </Row>
                                    <Row className="my-4">
                                        {/* <div key="inline-radio" className="mb-3 text-dutyfee ">
                                            <TableInputRadio options={[{ Municipality: 'Municipality' }]} name={'Municipality'} onChange={() => { }} keyName='Municipality' keyValue='Municipality' required={true} />
                                            <TableInputRadio options={[{ Municipality: 'Town' }]} name={'Municipality'} onChange={() => { }} keyName='Municipality' keyValue='Town' required={true} />
                                        </div> */}

                                        <Col lg={1} md={1} sm={1}>
                                            <Form.Check
                                                inline
                                                name="group1"
                                                type="radio"
                                                id="inline-radio-1"
                                                className="text-dutyfee" /><Form.Label>
                                                <span className="text-dutyfee">Municipality</span>
                                            </Form.Label></Col>
                                        <Col lg={1} md={1} sm={1} className='me-4'>
                                            <Form.Check
                                                inline
                                                name="group1"
                                                type="radio"
                                                id="inline-radio-1"
                                                className="text-dutyfee" /><Form.Label>
                                                <span className="text-dutyfee">Town</span>
                                            </Form.Label></Col>
                                    </Row>
                                    {/* <div className="pageNextBtn mb-4 ">
                                        <Button className="whitebuttonclass mx-3"><Image width={16} height={16} src="/images/upload.svg" />{' '}Upload</Button>
                                        <Button className="next float-end">Notify</Button>
                                    </div> */}
                                    <div className="pageNextBtn ms-0 mb-2">
                                        <Button  className="clear ">{" "}
                                        <Image
                                        alt="Image"
                                    width={16}
                                    height={16}
                                    src="/images/upload.svg"
                                  />{" "}
                                            Upload
                                        </Button>
                                        <Button className="next ms-0">Notify</Button>
                                    </div>
                  
                                    <div className='table-responsive mt-2'>
                                        <TableRural columns={columnsRural} data={dataRural} />
                                    </div>
                                    {/* <div className="pageNextBtn mb-4">
                                        <Button onClick={addRowRural} className="next ">
                                            ADD
                                        </Button>
                                        <Button className="next ms-1">Save</Button>
                                    </div> */}
                                    <div className="pageNextBtn ms-0 mb-2">
                                        <Button onClick={addRowRural} className="next ">
                                            ADD
                                        </Button>
                                        <Button className="next ms-2">Save</Button>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default PPRegister
