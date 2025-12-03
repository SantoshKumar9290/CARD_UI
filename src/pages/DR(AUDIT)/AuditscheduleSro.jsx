import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Container, Row, Col } from 'react-bootstrap';
import { CallingAxios, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, getAuditDeatils, getAuditRemarkDeatls } from '../../axios';

const AuditscheduleSro = () => {
    const [auditdata, setAuditdata] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [auditdetails, setAuditdetails] = useState([]);
    const [srocode, setSrocode] = useState('');
    const [loading, setLoading] = useState(true);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const drcode = localStorage.getItem("loginDetails");
        const data = JSON.parse(drcode);
        setSrocode(data.SR_CODE);
        getAuditDetailsdata(data.DR_CD, data.SR_CODE);
    }, []);

    const getAuditDetailsdata = async (drCode, srcd) => {
        try {
            const response = await CallingAxios(getAuditDeatils('', srcd, ''));
            if (response.status) {
                setAuditdata(response.data);
                setSubmitted(true);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const fetchAuditParaRemarks = async (IAR_NUMBER) => {
        setLoading(true);
        try {
            const posteddata = { SR_CODE: srocode, IAR_NUMBER };
            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));
            if (response.status) {
                setAuditdetails(response.data);
            } else {
                console.error('Error fetching data:', response.error);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
        setLoading(false);
        setShowPopup(true);
    };

    const handleClosePopup = () => {
        setShowPopup(false);
    };

    return (
        <div>
            <div className="card p-4 mx-auto mt-5 rounded-3 mb-lg-0 mb-md-3 fw-semibold border-0 shadow shadow-1" style={{ maxWidth: "85rem", background: "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))", fontWeight: 600 }}>
                {submitted ? (
                    <div className="row text-dark mt-4 border border-1 border-dark pb-3">
                        <h6 className=" w-50 text-white text-center" style={{ backgroundColor: "#274c77", color: "white" }}>
                            Show Audit Schedule Date
                        </h6>
                        <Table bordered>
                            <thead style={{ backgroundColor: "#274c77", color: "white", }}>
                                <tr>

                                    <th>SRO</th>
                                    <th>DATE OF AUDIT</th>
                                    <th>PERIOD OF AUDIT</th>

                                    <th>NAME OF THE AUDITER </th>

                                </tr>
                            </thead>
                            <tbody>
                                {auditdata.length === 0 ? (
                                    <tr>
                                        <td colSpan="6">No data found</td>
                                    </tr>
                                ) : (
                                    auditdata.map((item, index) => (
                                        <tr key={index}>

                                            <td>{item.SR_NAME}</td>
                                            <td> {new Date(item.FROM_DT_AUDIT).toLocaleDateString('en-GB')}-{new Date(item.TO_DT_AUDIT).toLocaleDateString('en-GB')}</td>
                                            <td>{new Date(item.FROM_AUDIT_PERIOD).toLocaleDateString('en-GB')}-{new Date(item.TO_AUDIT_PERIOD).toLocaleDateString('en-GB')}</td>
                                            <td>{item.DR_EMPL_NAME}</td>

                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </Table>
                    </div>
                ): <p>Audit Schedule is not yet  Created for your SRO</p>}
            </div>

        </div>
    );
};

export default AuditscheduleSro;