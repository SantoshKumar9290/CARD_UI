import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Container, Row, Col, Form, Nav } from 'react-bootstrap';
import { CallingAxios } from '../../GenericFunctions';
import { getDigAuditSchudleview } from '../../axios';

const Digauditview = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [auditdata, setAuditdata] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showPopup, setShowPopup] = useState(false);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [drcode, setDrcode] = useState([]);


    // useEffect(() => {
    //     const drcode = localStorage.getItem("loginDetails");
    //     console.log(drcode,"uatdgdytduadua")
    //     setDrcode(JSON.parse(drcode));
    //     const data = JSON.parse(drcode)
    //     console.log(data.DIG_CD,"dytuagduatduad");

    //     callgetsrlist(data.DIG_CD);
    //     getAuditDetailsdata(data.DIG_CD);


    // }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await CallingAxios(getDigAuditSchudleview());
                if (response.status) {
                    setAuditdata(response.data);
                    setSubmitted(true);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
            setLoading(false);
        };

        fetchData();
    }, []);

    const totalPages = Math.ceil(auditdata.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = auditdata.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const changeItemsPerPage = (event) => {
        setItemsPerPage(Number(event.target.value));
        setCurrentPage(1); // Reset to the first page with new limit
    };

    const renderPageNumbers = () => {
        const pageNumbers = [];
        const maxPageToShow = 3; // Maximum number of pages to show in pagination

        for (let i = 1; i <= totalPages; i++) {
            if (i >= currentPage - 1 && i <= currentPage + maxPageToShow - 2) {
                pageNumbers.push(
                    <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`} style={{ marginLeft: '5px' }}>
                        <Button className="page-link" onClick={() => paginate(i)}>
                            {i}
                        </Button>
                    </li>
                );
            }
        }
        return pageNumbers;
    };

    return (
        <div>
            <div className="card p-4 mx-auto mt-5 rounded-3 mb-lg-0 mb-md-3 fw-semibold border-0 shadow shadow-1" style={{ maxWidth: "85rem", background: "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))", fontWeight: 600 }}>
                {submitted && (
                    <div>
                        <div className="row text-dark mt-4 border border-1 border-dark pb-3">
                            <h6 className=" w-50 text-white text-center" style={{ backgroundColor: "#274c77", color: "white" }}>
                                Show Audit Schedule Date
                            </h6>
                            <Table bordered>
                                <thead style={{ backgroundColor: "#274c77", color: "white", }}>
                                    <tr>
                                        <th>SRO</th>
                                        <th>PERIOD OF AUDIT</th>
                                        <th>DATE OF AUDIT</th>
                                        <th>NAME OF AUDIT DR/SR</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentItems.length === 0 ? (
                                        <tr>
                                            <td colSpan="6">No data found</td>
                                        </tr>
                                    ) : (
                                        currentItems.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.SR_NAME}</td>
                                                <td>{new Date(item.TO_AUDIT_PERIOD).toLocaleDateString('en-GB')} - {new Date(item.FROM_AUDIT_PERIOD).toLocaleDateString('en-GB')}</td>
                                                <td>{new Date(item.TO_DT_AUDIT).toLocaleDateString('en-GB')} - {new Date(item.FROM_DT_AUDIT).toLocaleDateString('en-GB')}</td>
                                                <td>{item.DR_EMPL_NAME}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </Table>
                        </div>
                        <Container className="mt-2">
                            <Row className="justify-content-end">
                                <Col md={5} className="d-flex justify-content-between align-items-end">
                                    <div>
                                        <Form.Select className='mx-5'
                                            aria-label="Select number of items per page"
                                            onChange={changeItemsPerPage}
                                            style={{ width: 'auto' }}
                                            value={itemsPerPage}
                                        >
                                            {[5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((value, index) => (
                                                <option key={index} value={value}>{value} PER PAGE</option>
                                            ))}
                                        </Form.Select>
                                    </div>
                                    <Nav>
                                        <ul className="pagination mb-0">
                                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                                <Button className="page-link" onClick={() => paginate(currentPage - 1)}>Previous</Button>
                                            </li>
                                            {renderPageNumbers()}
                                            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`} style={{ marginLeft: '5px' }}>
                                                <Button className="page-link" onClick={() => paginate(currentPage + 1)}>Next</Button>
                                            </li>
                                        </ul>
                                    </Nav>
                                </Col>
                            </Row>
                        </Container>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Digauditview;