// WithoutSeialnoCitizendistri

import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseGetSROListbyDR, getSroToVenderDistriReport, UsegetNodalDistriReport, useGetDRList, usegetVenderlist, UsegetSroToCitizenDistriNReport } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';


function WithoutSeialnoCitizendistri() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '' });
    const [showTable, setShowTable] = useState(false);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const onChange = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const [nodalcode, setnodalcode] = useState<any>();
    const [drcode, setDrcode] = useState<any>();



    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        const data = JSON.parse(loginData);
        setDrcode(data.SR_CODE);
        CallSRList(data.SR_CODE)
    }, []);

    const CallSRList = async (drcode) => {
        let result = await CallingAxios(usegetVenderlist(drcode));
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            setOfficeList(result.data);
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }
    const [OfficeList, setOfficeList] = useState([]);

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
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
                ShowAlert(false, "please fill the required field", "")
            }
            else {
                let data: any = {
                    fromDate: formatDate(fromDate),
                    toDate: formatDate(toDate),
                    FROM_OFFICE: drcode,
                    TO_OFFICE: 'CCCC',
                    DENOMINATION: formData.Denomination,
                    BUNDLE_NO: formData.BoxNo,
                    SNO_MAIN: formData.MainNo,
                };
                console.log(data,"data");
                

                let result = await CallingAxios(UsegetSroToCitizenDistriNReport(data));
                console.log(result, 'resultt')
                if (result.status) {
                    setShowTable(true)
                    setShowData(result);
                }

                else {
                    ShowAlert(false, result.message, "");
                }
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };


    const PDF = useRef();
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });
    let [maxD, setMaxD] = useState<any>(Date)

    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        const data = JSON.parse(loginData);
        // CallDRList()
        let cDate: any = new Date();

        let dd = String(new Date(cDate).getDate()).padStart(2, "0")

        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!

        let yyyy = new Date(cDate).getFullYear();

        setMaxD(yyyy + '-' + mm + '-' + dd)
    }, []);

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>  Stamp </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">

                        <div className="AccountDetalis">
                            <h4>  Stock Distribution</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div>

                                    <Row className='mb-2'>
                                        <Col lg={2} md={2} xs={2} className="text-end">
                                        <TableSelectDate
                                                name="fromDate"
                                                label="FROM DATE"
                                                max={maxD}
                                                errorMessage=""
                                                value={fromDate}
                                                disabled={false}
                                                onChange={(e) => { setFromDate(e.target.value); setToDate(''); }}
                                                placeholder=""
                                                required={true}
                                            />
                                            {/* <TableSelectDate name={"fromDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={fromDate} onChange={(e) => { setFromDate(e.target.value); }} placeholder={''} required={true} errorMessage={""} label={"From Date"} /> */}
                                        </Col>

                                        <Col lg={2} md={2} xs={2}>
                                        <TableSelectDate
                                                name="toDate"
                                                label="TO DATE"
                                                min={fromDate}
                                                max={maxD}
                                                errorMessage=""
                                                value={toDate}
                                                disabled={false}
                                                onChange={(e) => { setToDate(e.target.value); }}
                                                placeholder=""
                                                required={true}
                                            />
                                            {/* <TableSelectDate name={"toDate"} min={fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={toDate} onChange={(e) => { setToDate(e.target.value); }}
                                                placeholder={''} required={true} errorMessage={""} label={"To Date"} /> */}
                                        </Col>
                                        {/* <Col lg={2} md={2} xs={2}>
                                            <TableDropDown
                                                required={false}
                                                onChange={onChange}
                                                options={OfficeList}
                                                name={'District'}
                                                value={formData.District}
                                                keyName={'VEN_NAME'}
                                                label={'Vendor list'}
                                                errorMessage={''}
                                                keyValue={'LICENSE_NO'} />

                                        </Col> */}
                                        {/* <Col lg={2} md={2} xs={2}>
                                            <TableInputText type="text" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} maxLength={1000}/>
                                        </Col>
                                        <Col lg={2} md={2} xs={2}>
                                            <TableInputText type="text" name="BoxNo" value={formData.BoxNo} label={"Box No."} disabled={false} onChange={onChange} errorMessage={""} required={false} maxLength={1000}/>
                                        </Col>
                                        <Col lg={2} md={2} xs={2} >
                                            <TableInputText type="text" name="MainNo" value={formData.MainNo} label={"Main No."} disabled={false} onChange={onChange} errorMessage={""} required={false} maxLength={1000} />
                                        </Col>                                      */}
                                        <Col lg={4} md={4} xs={10} className="d-flex">

                                            <Button btnName={"Show Data"} type={"submit"} onClick={ShowDistrictdetails} />
                                        </Col>
                                    </Row>
                                    <Row >
                                        {/* <Col lg={5}></Col>
                                        <Col lg={4} md={4} xs={10} className="d-flex">
                                            <div className="me-2">
                                                <Button btnName={"Print PDF"} type={"submit"} onClick={generatePDF} />
                                            </div>
                                            <Button btnName={"Show Data"} type={"submit"} onClick={ShowDistrictdetails} />
                                        </Col> */}

                                    </Row>
                                    {showTable && (
                                        <>
                                            <div className="me-2">
                                                <Button btnName={"Print PDF"} type={"submit"} onClick={generatePDF} />
                                            </div>
                                            <div className="table-responsive accounttableInfo" ref={PDF}>
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2" colSpan={2}> Received</th>
                                                            <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-2" rowSpan={2}>Category</th>
                                                            <th className="text-center p-2" rowSpan={2}>Type</th>
                                                            <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                            {/* <th className="text-center p-2" rowSpan={2}>Box No.</th> */}
                                                            {/* <th className="text-center p-2" colSpan={3}>Series</th> */}
                                                            <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center p-2" rowSpan={1}>Person</th>
                                                            {/* <th className="text-center p-2" rowSpan={1}>Office</th> */}
                                                            <th className="text-center p-2" rowSpan={1}>Date</th>
                                                            {/* <th className="text-center p-2" rowSpan={1}>Main</th>
                                                            <th className="text-center p-2" rowSpan={1}>From</th>
                                                            <th className="text-center p-2" rowSpan={1}>To</th> */}
                                                            <th className="text-center p-2" rowSpan={1}>Number</th>
                                                            <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index}>
                                                                        <td>{items.TO_OFFICE}</td>
                                                                        {/* <td>{items.EMPL_NAME}</td> */}
                                                                        <td>{new Date(items.RECEIVED_DATE).toLocaleDateString('en-GB')}</td>
                                                                        <td>{items.NAME}</td>
                                                                        <td>{items.CATEGORY === 2 ? "NON JUDICIAL STAMPS" : items.CATEGORY === 1 ? "JUDICIAL STAMPS" : items.CATEGORY}</td>
                                                                        <td>{items.TYPE === 2 ? "IMPRESSIVE" : items.TYPE === 1 ? "ADASIVE" : items.TYPE}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        {/* <td>{items.BUNDLE_NO}</td>
                                                                        <td>{items.SNO_MAIN}</td>
                                                                        <td>{items.SERIAL_NO_FROM}</td> */}
                                                                        {/* <td>{items.SERIAL_NO_TO}</td> */}
                                                                        <td>{items.SERIAL_NO_TO}</td>
                                                                        <td>{items.DENOMINATION * (items.SERIAL_NO_TO)}</td>
                                                                    </tr>
                                                                );
                                                            })) : (
                                                            <tr>
                                                                <td colSpan={15} className="text-center">No Data found</td>
                                                            </tr>
                                                        )
                                                        }
                                                    </tbody>
                                                </table>
                                            </div>

                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}

export default WithoutSeialnoCitizendistri;

