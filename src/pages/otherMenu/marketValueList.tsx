import React, { useMemo, useState } from 'react'
import TableInputText from '../../components/TableInputText';
import { Button, Col, Row, Tab, Tabs } from 'react-bootstrap';
import Image from 'next/image';
function Form1(props: any) {
    const formData = props.formdata
    const [currentPage1, setCurrentPage1] = useState(1);
    const [PageSize1, setPageSize1] = useState(5);
    const totalPages1 = Math.ceil(formData.length / PageSize1);
    const paginatedData = useMemo(() => {
        const firstPageIndex = (currentPage1 - 1) * PageSize1;
        const lastPageIndex = firstPageIndex + PageSize1;
        return formData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage1, PageSize1, formData]);
    const [showForm, setShowForm] = useState(false);
    const [selectedItem, setSelectedItem] = useState('');
    const handleItemClick = (item) => {
        setSelectedItem(item);
        setShowForm(false);
    };
    const handleSearchBarClick = () => {
        setShowForm(true);
    };
    return (
        <div>
            <Row className="my-2">
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <TableInputText type="number" name="sroName" label={"SRO Name"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <div className="justify-content-md-center" style={{ position: 'relative' }}>
                        <Col className="pageTableSearch">
                            <form className="md-form">
                                <div className="input-group md-form form-sm form-1 pl-0" onClick={handleSearchBarClick}>
                                    <input
                                        className="form-control form-control-sm ml-3 w-50"
                                        type="text"
                                        placeholder=""
                                        aria-label="Search"
                                    />
                                    <div className="input-group-prepend">
                                        <button className="btn btn-outline-success" type="submit">
                                            <Image  alt="Image"
                                                width={23}
                                                height={23}
                                                src="/card/images/Search-icon.svg"
                                            />
                                        </button>
                                    </div>
                                </div>
                            </form>
                            {showForm && (
                                <div className="form-floating" style={{ position: 'absolute', width: "100%", top: '100%', left: 0 }}>
                                    <table className="tableData listData tableheadBg table mb-0" onClick={(e) => e.stopPropagation()}>
                                        <thead>
                                            <tr>
                                                <th className="text-center">Hab_Name</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td onClick={() => handleItemClick('Amadalavalasa')}>00000-Amadalavalasa</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick('Hiramandalam')}>4567-Hiramandalam</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick('Ichapuram')}>876-Ichapuram</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick('Ichapuram')}>876-Ichapuram</td>
                                            </tr>

                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </Col>
                    </div>
                </Col>
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <TableInputText type="number" name="Ward " label={"Ward No."} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <TableInputText type="text" name="Block" label={"Block No."} errorMessage={" "} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={1} md={1} xs={12} className="mb-3">
                    <button style={{maxWidth:"160px"}} className='digital-sign-btn-enable'>Verify</button>
                </Col>
                <Col lg={1} md={1} xs={12} className="mb-3">
                    <button className='whitebuttonclass'>Clear</button>
                </Col>
                <Col lg={2} md={2} xs={12}>
                    <input
                        type="text"
                        className="justify-content-end float-end search-click"
                        name=""
                        placeholder=""
                    />
                </Col>
            </Row>
            <Row className=' ppregistertextbox my-3 mx-1 py-2'>
                <Col>SRO Name : <span className='fw-bolder'> 617 kankipadu </span> </Col>
                <Col> Dist Name :<span className='fw-bolder'> Krishna </span> </Col>
            </Row>
            <table className='tableData listData tableheadBg table'>
                <thead>
                    <tr>
                        <th rowSpan={2} className='text-center'>Habitation</th>
                        <th rowSpan={2} className='text-center'>W-B</th>
                        <th rowSpan={2} className='text-center'>BI W-B</th>
                        <th rowSpan={2} className='text-center'>Locality\
                            <br></br>
                            Street</th>
                        <th colSpan={2} className='text-center'>United Value Sq Yd</th>
                        <th colSpan={2} className='text-center'>Ground</th>
                        <th colSpan={2} className='text-center'>Composite Value/Sq Ft</th>
                        <th colSpan={2} className='text-center'>Others</th>
                        <th rowSpan={2} className='text-center'>Classification</th>
                    </tr>
                    <tr>
                        <th className='text-center'>Present</th>
                        <th className='text-center'>Proposed</th>
                        <th className='text-center'>Present</th>
                        <th className='text-center'>Proposed</th>
                        <th className='text-center'>Present</th>
                        <th className='text-center'>Proposed</th>
                        <th className='text-center'>Present</th>
                        <th className='text-center'>Proposed</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        paginatedData.map((item: any, index: any) => {
                            return (
                                <tr key={index}>
                                    <td>{item.Habitation}</td>
                                    <td>{item.wb}</td>
                                    <td>{item.BIwb}</td>
                                    <td>{item.locality}</td>
                                    <td>{item.unitedValuePresent}</td>
                                    <td>{item.unitedValueProposed}</td>
                                    <td>{item.groundPresent}</td>
                                    <td>{item.groundProposed}</td>
                                    <td>{item.compositeValuePresent}</td>
                                    <td>{item.compositeValueProposed}</td>
                                    <td>{item.othersPresent}</td>
                                    <td>{item.othersProposed}</td>
                                    <td>{item.classification}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
            <Row className='justify-content-end mx-1'>
                <button className='bluebuttonclass my-3'>Print</button>
            </Row>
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
                                Page {currentPage1} of {Math.ceil(formData.length / PageSize1)}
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
                                <Image  alt="Image" width={23} height={23} src="/card/images/pagination-prev.jpg"  />
                            </a>
                        </li>
                        <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)}
                        //  disabled={currentPage1 === totalPages1}
                         >
                            <a className="page-link mb-5">
                                <Image  alt="Image" width={23} height={23} src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
function Form2(props: any) {
    const formData = props.formdata
    const [currentPage1, setCurrentPage1] = useState(1);
    const [PageSize1, setPageSize1] = useState(5);
    const totalPages1 = Math.ceil(formData.length / PageSize1);
    const paginatedData = useMemo(() => {
        const firstPageIndex = (currentPage1 - 1) * PageSize1;
        const lastPageIndex = firstPageIndex + PageSize1;
        return formData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage1, PageSize1, formData]);
    const [showForm1, setShowForm1] = useState(false);
    const [selectedItem1, setSelectedItem1] = useState('');
    const handleItemClick1 = (item) => {
        setSelectedItem1(item);
        setShowForm1(false);
    };
    const handleSearchBarClick1 = () => {
        setShowForm1(true);
    };
    return (
        <div>
            <Row className="mb-4">
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <TableInputText type="number" name="sroName" label={"SRO Name"} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <div className="justify-content-md-center" style={{ position: 'relative' }}>
                        <Col className="pageTableSearch">
                            <form className="md-form">
                                <div className="input-group md-form form-sm form-1 pl-0" onClick={handleSearchBarClick1}>
                                    <input
                                        className="form-control form-control-sm ml-3 w-50"
                                        type="text"
                                        placeholder=""
                                        aria-label="Search"
                                    />
                                    <div className="input-group-prepend">
                                        <button className="btn btn-outline-success" type="submit">
                                            <Image alt='Image'
                                                width={23}
                                                height={23}
                                                src="/card/images/Search-icon.svg"
                                            />
                                        </button>
                                    </div>
                                </div>
                            </form>
                            {showForm1 && (
                                <div className="form-floating" style={{ position: 'absolute', width: "100%", top: '100%', left: 0 }}>
                                    <table className="tableData listData tableheadBg table mb-0" onClick={(e) => e.stopPropagation()}>
                                        <thead>
                                            <tr>
                                                <th className="text-center">Hab_Name</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td onClick={() => handleItemClick1('Amadalavalasa')}>00000-Amadalavalasa</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick1('Hiramandalam')}>4567-Hiramandalam</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick1('Ichapuram')}>876-Ichapuram</td>
                                            </tr>
                                            <tr>
                                                <td onClick={() => handleItemClick1('Ichapuram')}>876-Ichapuram</td>
                                            </tr>

                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </Col>
                    </div>
                </Col>
                <Col lg={2} md={1} xs={12} className="mb-3">
                    <TableInputText type="number" name="Ward" label={"Ward No."} errorMessage={""} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={2} md={2} xs={12} className="mb-3">
                    <TableInputText type="text" name="Block" label={"Block No."} errorMessage={" "} required={true} disabled={false} onChange={() => { }} value={""} />
                </Col>
                <Col lg={1} md={1} xs={12} className="mb-3">
                    <button  style={{maxWidth:"160px"}} className='digital-sign-btn-enable'>Verify</button>
                </Col>
                <Col lg={1} md={1} xs={12} className="mb-3">
                    <button className='whitebuttonclass'>Clear</button>
                </Col>
                <Col lg={2} md={2} xs={12}>
                    <input
                        type="text"
                        className="justify-content-end float-end search-click"
                        name=""
                        placeholder=""
                    />
                </Col>
            </Row>
            <Row className=' ppregistertextbox my-3 mx-1 py-2'>
                <Col>SRO Name : <span className='fw-bolder'> 617 kankipadu </span></Col>
                <Col> Dist Name : <span className='fw-bolder'> Krishna </span></Col>
            </Row>
            <table className='tableData listData tableheadBg table'>
                <thead>
                    <tr>
                        <th rowSpan={2} className='text-center'>Habitation</th>
                        <th rowSpan={2} className='text-center'>W-B</th>
                        <th rowSpan={2} className='text-center'>Door No</th>
                        <th rowSpan={2} className='text-center'>BI No</th>
                        <th rowSpan={2} className='text-center'>United Rate</th>
                        <th colSpan={3} className='text-center'>Composite Value/Sq Ft</th>
                        <th rowSpan={2} className='text-center'>Effective Date</th>
                    </tr>
                    <tr>
                        <th className='text-center'>Ground</th>
                        <th className='text-center'>First</th>
                        <th className='text-center'>Others</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        paginatedData.map((item: any, index: any) => {
                            return (
                                <tr key={index}>
                                    <td>{item.Habitation}</td>
                                    <td>{item.wb}</td>
                                    <td>{item.doorNo}</td>
                                    <td>{item.biNo}</td>
                                    <td>{item.unitedRate}</td>
                                    <td>{item.compositeValueGround}</td>
                                    <td>{item.compositeValueFirst}</td>
                                    <td>{item.compositeValueOthers}</td>
                                    <td>{item.effectiveDate}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
            <Row className='justify-content-end mx-1'>
                <button className='bluebuttonclass my-3'>Print</button>
            </Row>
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
                                Page {currentPage1} of {Math.ceil(formData.length / PageSize1)}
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
                                <Image  alt="Image" width={23} height={23} src="/card/images/pagination-prev.jpg" />
                            </a>
                        </li>
                        <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)} 
                        // disabled={currentPage1 === totalPages1}
                        >
                            <a className="page-link mb-5">
                                <Image  width={23} height={23}  alt="Image" src="/card/images/pagination-next.jpg" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

function MarketvalueRural() {
    const [inputs, setinputs] = useState({ OfficeName: "", VillageName: "", });
    const tableData = [
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', name: 'DAVULURU', grade: 2, survey: '23', subSurvey: '1A1', classification: '46(05)', unitValue: '16840000' },
    ]
    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const currentTableData = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return tableData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, tableData]);
    const totalPages = Math.ceil(tableData.length / PageSize);
    const tableData1 = [
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
        { villageName: 'DAVULURU', habitation: 'GANGURU', name: 'DAVULURU', grade: '2', classification: '46(05)', unitValue: '16840000' },
    ]
    const [currentPage1, setCurrentPage1] = useState(1);
    const [PageSize1, setPageSize1] = useState(5);
    const totalPages1 = Math.ceil(tableData1.length / PageSize1);
    const VerifiedTableData = useMemo(() => {
        const firstPageIndex = (currentPage1 - 1) * PageSize1;
        const lastPageIndex = firstPageIndex + PageSize1;
        return tableData1.slice(firstPageIndex, lastPageIndex);
    }, [currentPage1, PageSize1, tableData1]);
    return (
        <>
            <div className="modal-body modalCheckSlip">
                <div className="documentsTable pageTableMain pageTableContainer">
                    <Tabs style={{ width: "15%" }}
                        defaultActiveKey="first"
                        id="justify-tab-example"
                        className="mb-3"
                        justify
                    >
                        <Tab eventKey="first" title="Form 3" className="text-center  ">
                            <Row className=' align-items-center mx-1' >
                                <Col lg={2} md={2} sm={12} className='mt-4 my-3'>
                                    <TableInputText type="text" name="OfficeName" value={inputs.OfficeName} label={"Office Name"} required={true} disabled={false} dot={false} onChange={undefined} errorMessage={''} />
                                </Col>
                                <Col lg={2} md={2} sm={12} className='mt-4 my-3'>
                                    <TableInputText type="text" name="VillageName" value={inputs.VillageName} label={"Village Name"} required={true} disabled={false} dot={false} onChange={undefined} errorMessage={''} />
                                </Col>
                                <Col lg={2} md={2} sm={12} className="justify-content-end pageNextBtn mb-2 d-flex " >
                                    <Button className="next ms-3">Verify</Button>
                                </Col>
                                <Col lg={2} md={2} sm={12} className=" pageNextBtn pageNextBtn1 mb-2 d-flex ">
                                    <Button className="clear ms-3">Clear</Button>
                                </Col >
                                <Col lg={4} md={4} sm={12} className='float-end '>
                                    <input
                                        type="text"
                                        className="justify-content-end float-end search-click"
                                        name=""
                                        placeholder=" "
                                    />
                                </Col>
                            </Row>
                            <Row className="ppregistertextbox mb-4 mx-1 py-2 mt-2">
                                <Col>SRO Name :<span className='fw-bolder'> 617 kankipadu </span>  </Col>
                                <Col> Dist Name : <span className='fw-bolder'>Krishna</span> </Col>
                            </Row>
                            <div className="table-responsive">
                                <table className='tableData listData tableheadBg table mt-2'>
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} className="extraFont text-center">Village Name </th>
                                            <th colSpan={2} className=" text-center"> Local Body </th>
                                            <th colSpan={2} className=" text-center"> Numbers </th>
                                            <th rowSpan={2} className="extraFont text-center">Classification</th>
                                            <th rowSpan={2} className="extraFont text-center">Unit Value </th>
                                        </tr>
                                        <tr>
                                            <th className="text-center smallFont">Name</th>
                                            <th className="text-center smallFont">Grade</th>
                                            <th className="text-center smallFont">Survey</th>
                                            <th className="text-center smallFont">Sub Survey</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentTableData.map((item, i) => {
                                            return (
                                                <tr key={i}>
                                                    <td className='text-center p-3'>{item.villageName}</td>
                                                    <td className='text-center p-3'>{item.name}</td>
                                                    <td className='text-center p-3'>{item.grade}</td>
                                                    <td className='text-center p-3'>{item.survey}</td>
                                                    <td className='text-center p-3'>{item.subSurvey}</td>
                                                    <td className='text-center p-3'>{item.classification}</td>
                                                    <td className='text-center p-3'>{item.unitValue}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <Row className="justify-content-end mx-1">
                                    <Button className="bluebuttonclass mb-4 mt-2">Print</Button>
                                </Row>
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
                                            // disabled={currentPage === 1}
                                            >
                                                <a className="page-link mb-5"  >
                                                    <Image  alt="Image" width={23} height={23} src="/card/images/pagination-prev.jpg" />
                                                </a>
                                            </li>
                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)} 
                                            // disabled={currentPage === totalPages}
                                            >
                                                <a className="page-link mb-5">
                                                    <Image  alt="Image"  width={23} height={23} src="/card/images/pagination-next.jpg" />
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="second" title="Form 4" className="text-center ">
                            <Row className=' align-items-center mx-1' >
                                <Col lg={2} md={2} sm={12} className='mt-4 my-3'>
                                    <TableInputText type="text" name="OfficeName" value={inputs.OfficeName} label={"Office Name"} required={true} disabled={false} dot={false} onChange={undefined} errorMessage={''} />
                                </Col>
                                <Col lg={2} md={2} sm={12} className='mt-4 my-3'>
                                    <TableInputText type="text" name="VillageName" value={inputs.VillageName} label={"Village Name"} required={true} disabled={false} dot={false} onChange={undefined} errorMessage={''} />
                                </Col>
                                <Col lg={2} md={2} sm={12} className="justify-content-end pageNextBtn mb-2 d-flex " >
                                    <Button className="next ms-3">Verify</Button>
                                </Col>
                                <Col lg={2} md={2} sm={12} className=" pageNextBtn pageNextBtn1 mb-2 d-flex ">
                                    <Button className="clear ms-3">Clear</Button>
                                </Col >
                                <Col lg={4} md={4} sm={12} className='float-end '>
                                    <input
                                        type="text"
                                        className="justify-content-end float-end search-click"
                                        name=""
                                        placeholder=" "
                                    />
                                </Col>
                            </Row>
                            <Row className="ppregistertextbox mb-4 mx-1 py-2 mt-2">
                                <Col>SRO Name :<span className='fw-bolder'> 617 kankipadu </span>  </Col>
                                <Col> Dist Name : <span className='fw-bolder'>Krishna</span> </Col>
                            </Row>
                            <div className="table-responsive">
                                <table className='tableData listData tableheadBg table mt-2'>
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} className="extraFont text-center">Village Name </th>
                                            <th rowSpan={2} className="extraFont text-center">Habitation </th>
                                            <th colSpan={2} className=" text-center"> Local Body </th>
                                            <th rowSpan={2} className="extraFont text-center">Classification</th>
                                            <th rowSpan={2} className="extraFont text-center">Unit Value </th>
                                        </tr>
                                        <tr>
                                            <th className="text-center smallFont">Name</th>
                                            <th className="text-center smallFont">Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {VerifiedTableData.map((item, i) => {
                                            return (
                                                <tr key={i} >
                                                    <td className='text-center p-3'>{item.villageName}</td>
                                                    <td className='text-center p-3'>{item.habitation}</td>
                                                    <td className='text-center p-3'>{item.name}</td>
                                                    <td className='text-center p-3'>{item.grade}</td>
                                                    <td className='text-center p-3 pageNextBtn'>{item.classification}</td>
                                                    <td className='text-center p-3 pageNextBtn'>{item.unitValue}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                <Row className="justify-content-end mx-1">
                                    <Button className="bluebuttonclass mb-4 mt-2 ">Print</Button>
                                </Row>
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
                                                    <Image width={15} height={18} src="/card/images/pagination-prev.jpg" alt="image"/>
                                                </a>
                                            </li>
                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)}
                                            //  disabled={currentPage1 === totalPages1}
                                             >
                                                <a className="page-link mb-5">
                                                    <Image width={15} height={18}  alt="Image"  src="/card/images/pagination-next.jpg" />
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                        </Tab>
                    </Tabs>
                </div>
            </div>
        </>
    )
}


const MarketValueListUrban = () => {
    const form1data = [
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
        { Habitation: "PORANKI", wb: "1-0", BIwb: "ABUTTING TO NH", locality: "24300", unitedValuePresent: "14000", unitedValueProposed: "24300", groundPresent: "12000", groundProposed: "26003", compositeValuePresent: "24768", compositeValueProposed: "25764", othersPresent: "23000", othersProposed: "24000", classification: "01" },
    ]
    const form2data = [
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
        { Habitation: "KANKIPADU(U)", wb: "1-0", doorNo: "2", biNo: "1", unitedRate: "14000", compositeValueGround: "24768", compositeValueFirst: "25764", compositeValueOthers: "2476", effectiveDate: "10/08/2022" },
    ]
    const [tabs, settabs] = useState("new")
    return (
        <div>
            <div className="pageMainWrap innerpage">
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <button onClick={() => { settabs("new") }} className={`${tabs === "new" ? "active imaging px-2" : "imaging"}`}>Urban</button>
                            <button onClick={() => { settabs("revised") }} className={`${tabs !== "new" ? "active imaging px-2" : "imaging"}`}>Rural</button>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            {
                                tabs == "new" ?
                                    <Tabs style={{ width: "250px" }}
                                        defaultActiveKey="form1"
                                        id="justify-tab-example"
                                        className="mb-3"
                                        justify
                                    >
                                        <Tab eventKey="form1" title="Form 1" className="text-center">
                                        <div className="table-responsive">
                                            <Form1 formdata={form1data} />
                                            </div>
                                        </Tab>

                                        <Tab eventKey="form2" title="Form 2" className="text-center ">
                                        <div className="table-responsive">
                                            <Form2 formdata={form2data} />
                                            </div>
                                        </Tab>

                                    </Tabs> :
                                    <MarketvalueRural />
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default MarketValueListUrban