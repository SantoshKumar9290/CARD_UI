import React, { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Container, Row, Col, Form, Dropdown, Button } from "react-bootstrap";
import { useTable, usePagination } from "react-table";
import Link from "next/link";
import TableDropDown from "../../components/TableDropDown";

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
    // Render the UI for your table
    return (
        <Row className="justify-content-md-center text-center">
        <Col lg={6} md={6} xs={12}>
      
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
                                <th rowSpan={2} className="text-center">
                                    Assigned SROs
                                </th>
                                <th rowSpan={2} className="text-center">
                                    From Date
                                </th>
                                <th rowSpan={2} className="text-center">
                                    To Date
                                </th>
                                <th rowSpan={2} className="text-center">
                                    eSignature
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td> Chandraja (Sr. Assistant) </td>
                                <td>18-01-2023</td>
                                <td>11-02-2023</td>
                                <td className="text-center">
                                    <Image className="mr-4"
                                        alt="Image"
                                        width={80}
                                        height={30}
                                        src="/card/images/sign1.png" />&nbsp;
                                    <Image
                                    alt="Image"
                                        width={12}
                                        height={16}
                                        src="/card/images/delete.png" />
                                </td>
                            </tr>
                            <tr>
                                <td> Rahul Sharma (Jr. Assistant) </td>
                                <td>18-01-2023</td>
                                <td>11-02-2023</td>
                                <td className="text-center">
                                    <Image className="mr-4"
                                    alt="Image"
                                        width={80}
                                        height={30}
                                        src="/card/images/sign2.png" />&nbsp;
                                    <Image 
                                    alt="Image"
                                        width={12}
                                        height={16}
                                        src="/images/delete.png" />
                                </td>
                            </tr>
                            <tr>
                                <td> Raghu Kamlekar (Sr. Assistant) </td>
                                <td>18-01-2023</td>
                                <td>11-02-2023</td>
                                <td className="text-center">
                                    <Image className="mr-4" alt="Image"
                                        width={80}
                                        height={30}
                                        src="/images/sign3.png" />&nbsp;
                                    <Image alt="Image"
                                        width={12}
                                        height={16}
                                        src="/images/delete.png" />
                                </td>
                            </tr>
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
            //   disabled={!canPreviousPage}
            >
              <a className="page-link">
                <Image  alt="Image" width={15} height={18} src="/images/pagination-prev.jpg" />
              </a>
            </li>
            <li
              className="paginationNext pageNav"
              onClick={() => nextPage()}
            //   disabled={!canNextPage}
            >
              <a className="page-link">
                <Image alt="Image" width={15} height={18} src="/images/pagination-next.jpg" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      </Col>
      </Row>
    );
  }



// function Table({ columns, data }) {
//     const {
//         getTableProps,
//         getTableBodyProps,
//         headerGroups,
//         prepareRow,
//         page,
//     }
//         = useTable(
//             {
//                 columns,
//                 data,
//                 initialState: { pageIndex: 0, pageSize: 5 },
//             },
//             usePagination
//         );
//     // Render the UI for your table
//     return (
//         <Row className="justify-content-md-center text-center">
//             <Col lg={6} md={6} xs={12}>
//                 <div className="tableWithPagination table-responsive ">
//                     <table
//                         className="tableData listData tableheadBg table"
//                         {...getTableProps()} >
//                         <thead className="hiddenHead">
//                             {headerGroups.map((headerGroup) => (
//                                 <tr {...headerGroup.getHeaderGroupProps()}>
//                                     {headerGroup.headers.map((column) => (
//                                         <th {...column.getHeaderProps()}>{column.render("Header")}</th>
//                                     ))}
//                                 </tr>
//                             ))}
//                         </thead>
//                         <thead>
//                             <tr>
//                                 <th rowSpan={2} className="text-center">
//                                     Assigned SROs
//                                 </th>
//                                 <th rowSpan={2} className="text-center">
//                                     From Date
//                                 </th>
//                                 <th rowSpan={2} className="text-center">
//                                     To Date
//                                 </th>
//                                 <th rowSpan={2} className="text-center">
//                                     eSignature
//                                 </th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             <tr>
//                                 <td> Chandraja (Sr. Assistant) </td>
//                                 <td>18-01-2023</td>
//                                 <td>11-02-2023</td>
//                                 <td className="text-center">
//                                     <Image className="mr-4"
//                                         width={80}
//                                         height={30}
//                                         src="/images/sign1.png" />&nbsp;
//                                     <Image
//                                         width={12}
//                                         height={16}
//                                         src="/images/delete.png" />
//                                 </td>
//                             </tr>
//                             <tr>
//                                 <td> Rahul Sharma (Jr. Assistant) </td>
//                                 <td>18-01-2023</td>
//                                 <td>11-02-2023</td>
//                                 <td className="text-center">
//                                     <Image className="mr-4"
//                                         width={80}
//                                         height={30}
//                                         src="/images/sign2.png" />&nbsp;
//                                     <Image
//                                         width={12}
//                                         height={16}
//                                         src="/images/delete.png" />
//                                 </td>
//                             </tr>
//                             <tr>
//                                 <td> Raghu Kamlekar (Sr. Assistant) </td>
//                                 <td>18-01-2023</td>
//                                 <td>11-02-2023</td>
//                                 <td className="text-center">
//                                     <Image className="mr-4"
//                                         width={80}
//                                         height={30}
//                                         src="/images/sign3.png" />&nbsp;
//                                     <Image
//                                         width={12}
//                                         height={16}
//                                         src="/images/delete.png" />
//                                 </td>
//                             </tr>
//                         </tbody>
//                     </table>
                    
//                 </div>
//             </Col>
//         </Row>
//     );
// }
function SRO() {
const [inputs, setinputs] = useState({date:"",sroName:"",sign:""})
const [dateError, setdateError] = useState("")
const [nameError, setnameError] = useState("")
const [signError, setsignError] = useState("")
const onChangeHandlerInputs=(e:any)=>{
let addname=e.target.name
let addValue=e.target.value


setinputs({...inputs,[addname]:addValue})

if (addname="date"){
    
    const d = new Date(addValue)
   let year=d.getFullYear().toString()
    if (year.length>4){
setdateError("Please enter valid date")
    }

// console.log("date",d)
// setinputs({...inputs,[addname]:addValue})
}
}
const onClickHandler=()=>{
if (inputs.date===""){
    let errorLabel="Date is required"
    setdateError(errorLabel)
}
else{
    setdateError("")
}
if (inputs.sroName==="" || inputs.sroName=='Please Select'){
    let errorLabel="SRO Name is required"
    setnameError(errorLabel)
}
else{
    setnameError("")
}
if (inputs.sign===""){
    let errorLabel="Please Choose Signature"
    setsignError(errorLabel)
}
else{
    setsignError("")
}
}


    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    const columns = React.useMemo(
        () => [
            {
                Header: "1",
                columns: [
                    {
                        Header: "Assigned SROs",
                        accessor: "AssignedSROs",
                    },
                    {
                        Header: "Edit",
                        accessor: "Edit",
                    },
                ],
            },
        ],
        []
    );
    const data = [
        {
            AssignedSROs: "Chandraja (Sr. Assistant)",
            Edit: "18-01-2023",
        },
        {
            AssignedSROs: "Rahul Sharma (Jr. Assistant)",
            Edit: "18-01-2023",
        },
        {
            AssignedSROs: "Raghu Kamlekar (Sr. Assistant)",
            Edit: "18-01-2023",
        },
    ];
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>SRO E-Pad Signature - CARD</title>
                    <meta name="description" content="login"/>
                    <link rel="icon" href="/card/images/APGovtLogo.png"/>
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>SRO E-Pad Signature</h4>
                        </div>
                        <Container className="align-items-center">

                            <Container>
                                <br></br>
                                
                                <Row className="justify-content-center">
                                    <Col lg={3} md={4} xs={12} className="mb-3">
                                        <Form.Floating>
                                            <Form.Control
                                            onChange={onChangeHandlerInputs}
                                            value={inputs.date}
                                            name="date"
                                                id="floatingInputCustom"
                                                type="date"
                                                placeholder="Stamp Purchase Date" />
                                            <Form.Label htmlFor="floatingInputCustom">
                                                Signature Date
                                            </Form.Label>
                                        </Form.Floating>
                                        <Form.Text className="text-danger">{dateError}</Form.Text>
                                    </Col>
                                    <Col lg={3} md={4} xs={12} className="mb-3">

                                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                                        options={[
                                            { value: 0, label: "Trinath Rao" },
                                            { value: 1, label: "Mahesh" },
                                            { value: 2, label: "Suresh" },
                                        ]}
                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"SRO"} errorMessage={"Please select SRO Name"} disabled={false} value={""}/>

                                    </Col>
                                </Row>
                                <Row className="justify-content-center mt-1">
                                    <Col lg={3} md={4} xs={12} className="mb-3">
                                        <div className="pageNextBtn1">
                                            <Dropdown>
                                                <Dropdown.Toggle variant="success" className="btn-color active" name="sign" onChange={onChangeHandlerInputs} value={inputs.sign} id="dropdown-basic">
                                                    Choose Signature
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"> <Image className="mr-4" alt="Image"
                                                        width={100}
                                                        height={50}
                                                        src="/images/sign1.png" /></Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"> <Image className="mr-4" alt="Image"
                                                        width={100}
                                                        height={50}
                                                        src="/images/sign2.png" /></Dropdown.Item>
                                                 
                                                </Dropdown.Menu>
                                            </Dropdown>
                                            <Form.Text className="text-danger">{signError}</Form.Text>
                                        </div>
                                    </Col>
                                    <Col lg={3} md={4} xs={12}>
                                        <div className="pageNextBtn1">
                                            <button className="next p-1">Capture New Signature</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                            <br />
                            <div className='d-flex align-items-center flex-column mt-4'>
                                <div className="d-flex crop-image-text pb-3">
                                    <div>
                                    <Image className="mx-1"
                                            width={23}
                                            height={23}
                                            src="/images/Crop.svg"
                                            alt='picture'
                                        />  &nbsp;
                                    </div>
                                    <div>
                                    <u><strong>YOUR E-SIGNATURE</strong></u>
                                    </div>
                                </div>
                          {/* <Row className="justify-content-md-left">
                               <Col>
                                    <div className='my-5 crop-image-text mx-auto'>
                                        <Image className="mx-1 my-1"
                                            width={23}
                                            height={23}
                                            src="/images/Crop.svg"
                                            alt='picture'
                                        /> &nbsp;
                                        <u><strong >YOUR E-SIGNATURE</strong></u></div>
                                </Col>
                            </Row> */}
                            <Row>
                                <Col>
                                    <div className='sign'>
                                        <div className="my-3 py-2 px-1 mx-5">
                                            <Image
                                                src={"/images/sign.svg"}
                                                alt="Picture of the person"
                                                width={350}
                                                height={59}
                                            />
                                            </div>
                                    </div>
                                </Col>
                            </Row>
                            <Row>
                                <Col>
                                    <div className='pageNextBtn mt-4'>
                                        {/* <Button className="btn btn-light clear m-2">Retake</Button> */}
                                        <Button className='next' onClick={onClickHandler}>Save</Button>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                            <Container >
                                <Row className="justify-content-center  ">
                                    <Col lg={6} md={6} xs={12}  >
                                        <h5 className="pl-3"> History</h5>
                                    </Col>
                                </Row>
                            </Container>
                            <Row className="pb-1">
                                <Col>
                                    <div className="documentsTable pageTableMain pageTableContainer">
                                        <div className="pageTableTabs">
                                        </div>
                                       
                                        <Table columns={columns} data={data} />
                                    </div>
                                </Col>
                            </Row>
                        </Container>
                    </div>
                </div>
            </div>
        </>
    );
}
export default SRO;
