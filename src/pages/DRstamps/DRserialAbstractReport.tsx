import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseGetSROListbyDR, UsegetSrSALEUnderDrReport,UsegetSrSALEUnderDrReportPdf, UsegetNodalDistriReport, useGetDRList } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';

function DRserialAbstractReport() {
    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '' });
    const [showTable, setShowTable] = useState(false);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [nodalcode, setnodalcode] = useState<any>();
    const [drcode, setDrcode] = useState<any>();
    const [OfficeList, setOfficeList] = useState([]);

    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        const data = JSON.parse(loginData);
        setDrcode(data.DR_CD);
        CallSRList(data.DR_CD);
    }, []);

    const CallSRList = async (drcode) => {
        let result = await CallingAxios(UseGetSROListbyDR(drcode));
        if (result && result.status) {
            let officeData = [{ OFFICE_NAME: 'All', CODE: 'All' }, ...result.data.map(x => ({
                OFFICE_NAME: x.SR_NAME,
                CODE: x.SR_CD
            }))];
            setOfficeList(officeData);
        } else {
            ShowAlert(false, result.message, "");
        }
    };

    // Function to clear table data when date or SRO is changed
    const clearTableData = () => {
        setShowTable(false); // Hide the table
        setShowData({ data: [] }); // Clear the table data
    };

    const handleFromDateChange = (e) => {
        setFromDate(e.target.value);
        clearTableData();  // Clear the table data on date change
    };

    const handleToDateChange = (e) => {
        setToDate(e.target.value);
        clearTableData();  // Clear the table data on date change
    };

    const handleSROChange = (e) => {
        onChange(e); // Update form data
        clearTableData();  // Clear the table data on SRO change
    };

    const onChange = async (e) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };

    const [showData, setShowData] = useState({ data: [] });
    
    const ShowDistrictdetails = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };

            if (!fromDate || !toDate) {
                ShowAlert(false, "please fill the required field", "");
            } else {
                let data = {
                    fromDate: formatDate(fromDate),
                    toDate: formatDate(toDate),
                    FROM_OFFICE: drcode,
                    TO_OFFICE: formData.District === "All" ? "all" : formData.District,
                };

                let result = await CallingAxios(UsegetSrSALEUnderDrReport(data));
                if (result.status) {
                    setShowTable(true);
                    setShowData(result);
                } else {
                    ShowAlert(false, result.message, "");
                }
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };



    const generatePDF = async () => {
        try {
            let result;
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            let data = {
                fromDate: formatDate(fromDate),
                toDate: formatDate(toDate),
                FROM_OFFICE: drcode,
                TO_OFFICE: formData.District === "All" ? "all" : formData.District,
            };
                    result = await CallingAxios(UsegetSrSALEUnderDrReportPdf(data));
            if (result && result.status && result.data.pdf) {
                const binaryPdf = atob(result.data.pdf);
                // Convert binary to ArrayBuffer
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
    
                // Create a Blob from ArrayBuffer
                const blob = new Blob([uint8Array], { type: "application/pdf" });
    
                // Create a URL for the Blob
                const url = URL.createObjectURL(blob);
    
                // Open the PDF in a new tab
                window.open(url);
            } else {
                ShowAlert(false, "No Data Found", '');
            }
        } catch (error) {
            console.error("Error in handleGetDetailsPDF:", error);
            ShowAlert(false, error.message, "");
        }
    };

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>Stamp</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Stamps Abstract Report</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className="accounttableInfo w-100">
                                <Row className='mb-2'>
                                <Col lg={3} md={2} xs={2}>
                                        <TableDropDown
                                            required={false}
                                            onChange={handleSROChange}  // Clear table on SRO change
                                            options={OfficeList}
                                            name={'District'}
                                            value={formData.District}
                                            keyName={'OFFICE_NAME'}
                                            label={'SRO'}
                                            keyValue={'CODE'} errorMessage={""}                                        />
                                    </Col>
                                    <Col lg={3} md={2} xs={2} className="text-end">
                                        <TableSelectDate
                                            name={"fromDate"}
                                            max={moment().format("YYYY-MM-DD")}
                                            value={fromDate}
                                            onChange={handleFromDateChange}  // Clear table on date change
                                            label={"From Date"}
                                            required={true} placeholder={""} errorMessage={""}                                        />
                                    </Col>
                                    <Col lg={3} md={2} xs={2}>
                                        <TableSelectDate
                                            name={"toDate"}
                                            min={fromDate}
                                            max={moment().format("YYYY-MM-DD")}
                                            value={toDate}
                                            onChange={handleToDateChange}  // Clear table on date change
                                            label={"To Date"}
                                            required={true} placeholder={""} errorMessage={""}                                        />
                                    </Col>
                                    <Col lg={3} md={2} xs={10} className="d-flex">
                                        {showTable && (
                                            <div className="me-2">
                                                <Button btnName={"Print PDF"} onClick={generatePDF} type={"submit"} />
                                            </div>
                                        )}
                                        <Button btnName={"Show Data"} onClick={ShowDistrictdetails} type={"submit"} />
                                    </Col>
                                </Row>
                                <Row>
                                {showTable && (
                                    <Col lg={12} md={12} xs={2}  className="mx-auto">
                                        <div className="table-responsive   mb-3">
                                            <h5 className="text-center mt-2">Stamps Abstract Report</h5>
                                            <p className="text-center">From Date: {fromDate} | To Date: {toDate}</p>
                                            <div className="accountTableInfo stamptableMain mb-5 pb-3">
                                            <table className="table-striped table-bordered mb-3 mx-auto TableviewData header accountTable stamptableInfo">
    <thead>
        <tr>
            <th className="text-center p-2">Sl.No.</th>
            <th className="text-center p-2">Office Name</th>
            <th className="text-center p-2">Office Code</th>
            <th className="text-center p-2">Stamp Name</th>
            <th className="text-center p-2">Denomination</th>
            <th className="text-center p-2">No Of Stamps</th>
            <th className="text-center p-2">Total (RS)</th>
        </tr>
    </thead>
    <tbody>
        {showData.data.length > 0 ? (
            showData.data.map((items, index) => (
                <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{items.SR_NAME}</td>
                    <td>{items.FROM_OFFICE}</td>
                    <td>{items.NAME}</td>
                    <td>{items.DENOMINATION}</td>
                    <td>{items.TOTAL_COUNT}</td>
                    <td>{items.DENOMINATION * items.TOTAL_COUNT}</td>
                </tr>
            ))
        ) : (
            <tr>
                <td colSpan={7} className="text-center">No Data found</td>
            </tr>
        )}
    </tbody>
    {showData.data.length > 0 && (
        <tfoot>
            <tr>
                <td colSpan={5} className="text-end p-2 fw-bold">Grand Total:</td>
                <td className=" text-center p-2 fw-bold">
                    {showData.data.reduce((acc, items) => acc + items.TOTAL_COUNT, 0)}
                </td>
                <td className=" text-center p-2 fw-bold">
                    {showData.data.reduce((acc, items) => acc + (items.DENOMINATION * items.TOTAL_COUNT), 0)}
                </td>
            </tr>
        </tfoot>
    )}
</table>

                                            </div>
                                        </div>
                                    </Col>
                                )}
                                </Row>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DRserialAbstractReport;
