
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseSerialdistributionbakanceReport, UsewithoutSerialdistributionbakanceReport, useGetDRList, usegetVenderlist } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';
import TableInputRadio from "../../components/TableInputRadio";

function SROwithoutserialstockReport() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '', office: '' });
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
    const [mainList, setMainList] = useState([]);
    const [nodalname, setnodalname] = useState<any>();
    const [VenList, setVenList] = useState([]);
    const [emplist, setemplist] = useState([]);
    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        const dataa1 = JSON.parse(loginData);
        setnodalcode(dataa1.SR_CODE);
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            const data = JSON.parse(loginData);
            setnodalname(data.OFFICE_NAME)
        };
        fetchData();
        CallVenderList(dataa1.SR_CODE)
    }, []);

    const CallVenderList = async (nodalcode) => {
        let result = await CallingAxios(usegetVenderlist(nodalcode));
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            setVenList(result.data);
            setemplist(result.data)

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
    const [logintypedata, setlogintypedata] = useState({ logintype: "SR" });
    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...logintypedata }
        setlogintypedata({ ...tempDetails, [addName]: addValue });
        setShowTable(false);
    }

    const [showData, setShowData] = useState({ data: [] });
    const ShowDistrictdetails = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            if (logintypedata.logintype === 'SR' && !nodalcode) {
                ShowAlert(false, 'Please select the SRO List', '');
                return;
            }
            if (logintypedata.logintype === 'VENDOR' && !formData.office) {
                ShowAlert(false, 'Please select the VENDOR List', '');
                return;
            }
            else {

                let data: any = {
                    // FROM_OFFICE: nodalcode.SR_CODE,
                    DENOMINATION: formData.Denomination,
                };
                if (logintypedata.logintype === 'SR') {
                    data.FROM_OFFICE = nodalcode;
                }
                else if (logintypedata.logintype === 'VENDOR') {
                    data.FROM_OFFICE = formData.office;
                }
                let result = await CallingAxios(UsewithoutSerialdistributionbakanceReport(data));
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
                            <h4>Non Serial Balance Stock</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div className="ms-3 me-3">
                                    <Row>
                                        <Col lg={12} md={2} xs={2} className="mb-3">
                                            <TableInputRadio required={true} options={[{ 'label': "SR" }, { 'label': "VENDOR" }]} name={"logintype"} onChange={RadioTypeOnchange} keyName={"label"} keyValue={"label"} defaultValue={logintypedata.logintype} ></TableInputRadio>
                                        </Col>
                                        {logintypedata.logintype === 'VENDOR' &&
                                            <Col lg={2} md={2} xs={2}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    options={VenList}
                                                    name={'office'}
                                                    value={formData.office}
                                                    keyName={'VEN_NAME'}
                                                    label={''}
                                                    errorMessage={''}
                                                    keyValue={'LICENSE_NO'} />
                                            </Col>
                                        }
                                        {logintypedata.logintype === 'SR' &&
                                            <Col lg={2} md={2} xs={2}>
                                                <TableInputText type="text" name="nodalname" value={nodalname ?? ''} label={"Office Code"} disabled={true} onChange={onChange} errorMessage={""} required={true} />
                                            </Col>
                                        }
                                        <Col lg={2} md={2} xs={2}>
                                            <TableInputText type="text" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} maxLength={1000} />
                                        </Col>
                                        <Col lg={2} md={2} xs={2} >
                                            <Button btnName={"Show Data"} type={"submit"} onClick={ShowDistrictdetails} />
                                        </Col>
                                    </Row>
                                    {showTable && (
                                        <>
                                            <Row>
                                                <Col lg={2} md={2} xs={2} className="mt-3">
                                                    <div>
                                                        <Button btnName={"Print"} type={"submit"} onClick={generatePDF} />
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div className="table-responsive accounttableInfo" ref={PDF}>
                                                <h5 className="text-center">Without Serial Number Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>

                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2" rowSpan={2}>Office</th>
                                                            <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-2" rowSpan={2}>Category</th>
                                                            <th className="text-center p-2" rowSpan={2}>Type</th>
                                                            <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                            <th className="text-center p-2" rowSpan={2}>Balance</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index}>
                                                                        <td>{items.SR_NAME} ({items.SR_CODE})</td>
                                                                        <td>{items.NAME}</td>
                                                                        <td>{items.CATEGORY == 1 ? "JUDICIAL STAMPS" : "NON_JUDICIAL STAMPS"}</td>
                                                                        <td>{items.TYPE == 1 ? "ADHESSIVE" : "IMPRESSIVE"}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        <td>{items.BALANCE}</td>
                                                                    </tr>
                                                                );
                                                            })) : (
                                                            <tr>
                                                                <td colSpan={15} className="text-center">No Data found</td>
                                                            </tr>
                                                        )
                                                        }
                                                        <tr>
                                                            <td colSpan={6} className="text-end"><strong>Total Balance :                             {showData.data.reduce((total, item) => total + parseFloat(item.BALANCE || 0), 0)}
                                                            </strong></td>
                                                        </tr>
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

export default SROwithoutserialstockReport;


