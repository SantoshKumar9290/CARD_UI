import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseGetSROListbyDR, UseSerialdistributionbakanceReport, UseSerialdistributionbakanceReportVen, UseVendorbalanceMainserialnoReport, UsebalanceDenominationReport, UsebalanceMainserialnoReport, UsebalanceVendorDenominationReport, getBalanceSNOMAIN, useGetDRList, useGetSroList, usegetVenderlist } from "../../axios";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import { useReactToPrint } from 'react-to-print';
import TableInputRadio from "../../components/TableInputRadio";
function SROserialstockReport() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '', officeData: '', SRList: '', deno: '', office: '' });
    const [showTable, setShowTable] = useState(false);
    const [showTable1, setShowTable1] = useState(false);
    const [showTable2, setShowTable2] = useState(false);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');


    const onChange = async (event: any) => {
        let addName = event.target.name;
        let addValue = event.target.value;

        setFormData({
            ...formData,
            [addName]: addValue
        });
    };
    const [nodalcode, setnodalcode] = useState<any>();
    const [nodalname, setnodalname] = useState<any>();
    const [mainList, setMainList] = useState([]);
    const CallDRList = async () => {
        let result = await CallingAxios(useGetDRList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DR_NAME;
                x.CODE = x.DR_CD;
            })
            setOfficeList(Sort(result.data, "DR_CD"));
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const CallSRList = async () => {
        let result = await CallingAxios(useGetSroList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.SR_NAME;
                x.CODE = x.SR_CD;
            })
            setSRList(result.data);
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    useEffect(() => {
        CallDRList()
        CallSRList()
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");

            const data = JSON.parse(loginData);

            if (loginData) {
                const dataa = JSON.parse(loginData);

                setnodalcode(dataa.SR_CODE);
                setnodalname(dataa.OFFICE_NAME)
                CallVenderList(dataa.SR_CODE);


                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        SmainList(dataa.SR_CODE);
                    }
                }, 2000);
            }
        };


        fetchData();
    }, []);
    const SmainList = async (SR_CODE) => {
        try {
            let data = {
                FROM_OFFICE: SR_CODE,
            };
            let result = await CallingAxios(getBalanceSNOMAIN(data));
            setMainList(result.data);
        } catch (error) {
            console.error("Error in Datedropdowndata:", error);
            ShowAlert(false, "Error fetching data", "");
        }
    };

    const [OfficeList, setOfficeList] = useState([]);
    const [VenList, setVenList] = useState([]);


    const [SRList, setSRList] = useState([]);


    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
    };
    const [showData, setShowData] = useState({ data: [] });
    const [showdrilldata, setshowdrilldata] = useState<any>([]);
    const [showdrilldata1, setshowdrilldata1] = useState<any>([]);
    const ShowDistrictdetails = async () => {
        try {
                   
            if (logintypedata.logintype === 'VENDOR' && !formData.office) {
                ShowAlert(false, 'Please select the VENDOR List', '');
                return;
            }            
            if (logintypedata.logintype === 'SR' && !nodalcode) {
                ShowAlert(false, 'Please select the SRO List', '');
                return; 
            }
            else{
            let data: any = {
                SNO_MAIN: formData.MainNo
            };

            if (logintypedata.logintype === 'SR') {
                data.FROM_OFFICE = nodalcode;
            }
            else if (logintypedata.logintype === 'VENDOR') {
                data.FROM_OFFICE = formData.office;
            }
            let result;
            if (logintypedata.logintype === 'SR') {
                result = await CallingAxios(UseSerialdistributionbakanceReport(data));
            } else if (logintypedata.logintype === 'VENDOR') {
                result = await CallingAxios(UseSerialdistributionbakanceReportVen(data));
            }            if (result.status === true && Array.isArray(result.data) && result.data.length > 0) {
                const srCode = result.data[0].SR_CODE;
                localStorage.setItem("nodalofficecode", srCode);
            } else {
                console.error("Unexpected result format or empty data array");
            }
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
    const ShowDrilldata = async (items: any) => {
        try {
            let data: any = {
                DENOMINATION: items.DENOMINATION,
                FROM_OFFICE: items.SR_CODE,
            };
            let result;
            if (logintypedata.logintype === 'SR') {
                 result = await CallingAxios(UsebalanceDenominationReport(data));
            } else if (logintypedata.logintype === 'VENDOR') {
                result = await CallingAxios(UsebalanceVendorDenominationReport(data));
            }
            if (result.status) {
                setShowTable1(true)
                setshowdrilldata(result.data);
                setShowTable(false)
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const ShowDrilldata1 = async (items: any) => {

        try {
            const Nodalcode = localStorage.getItem("nodalofficecode")
            let data: any = {
                DENOMINATION: items.DENOMINATION,
                FROM_OFFICE: Nodalcode,
                BUNDLE_NO: items.BUNDLE_NO,
                SNO_MAIN: items.SNO_MAIN

            };
            let result1;
            if (logintypedata.logintype === 'SR') {
                 result1 = await CallingAxios(UsebalanceMainserialnoReport(data));
            } else if (logintypedata.logintype === 'VENDOR') {
                result1 = await CallingAxios(UseVendorbalanceMainserialnoReport(data));
            }
            if (result1.status) {
                setShowTable2(true)
                setshowdrilldata1(result1.data);
                setShowTable(false)
                setShowTable1(false)
            }
            else {
                ShowAlert(false, result1.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };
    const [emplist, setemplist] = useState([]);

    const CallVenderList = async (srcode: any) => {
        let result = await CallingAxios(usegetVenderlist(srcode));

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

    const PDF = useRef();
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "office Balance Stock Report"
    });
    const PDF1 = useRef();
    const generatePDF1 = useReactToPrint({
        content: () => PDF1.current,
        documentTitle: "Denomination Stock Report"
    });
    const PDF2 = useRef();
    const generatePDF2 = useReactToPrint({
        content: () => PDF2.current,
        documentTitle: "Bundle wise Stock Report"
    });
    const [logintypedata, setlogintypedata] = useState({ logintype: "SR" });

    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...logintypedata }
        setlogintypedata({ ...tempDetails, [addName]: addValue });
        setShowTable(false);
        setShowTable1(false);
        setShowTable2(false)
    }
    const handleBack = () => {
        setShowTable(true);
        setShowTable1(false);
        setShowTable2(false)  
      };
      const handleBack1 = () => {
        setShowTable(false);
        setShowTable1(true);
        setShowTable2(false)  
      };
    const [hoveredRow, setHoveredRow] = useState(null);
    const handleMouseEnter = (index) => {
        setHoveredRow(index);
    };

    const handleMouseLeave = () => {
        setHoveredRow(null);
    };
    const [hoveredRow1, setHoveredRow1] = useState(null);
    const handleMouseEnter1 = (index) => {
        setHoveredRow1(index);
    };

    const handleMouseLeave1 = () => {
        setHoveredRow1(null);
    };

    const hoverStyle = {
        textDecoration: 'underline',
        color: 'blue',
        cursor: 'pointer',
    };

    const totalCount = showdrilldata.reduce((acc, item) => acc + (item.COUNT || 0), 0);
    const totalBalance = showData.data.reduce((acc, item) => acc + (item.BALANCE || 0), 0);
    const totalCount1 = showdrilldata1.reduce((acc, item) => acc + (item.COUNT || 0), 0);

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title> Balance Stock Report </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">

                        <div className="AccountDetalis">
                            <h4> Balance Stock Report</h4>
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
                                                <TableInputText type="text" name="nodalname" value={nodalname ?? ''} label={"Office Name"} disabled={true} onChange={onChange} errorMessage={""} required={true} />
                                            </Col>
                                        }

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
                                                <h5 className="text-center">Serial Number Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>
                                                <table className="TT1 TableviewData table-responsive table-striped table-bordered" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                        {logintypedata.logintype === 'SR' ? (
                                                         <th className="text-center p-2" rowSpan={1}>Office Name</th>
                                                         ) : (
                                                           <th className="text-center p-2" rowSpan={1}>Vendor Name</th>
                                                           )}
                                                         {logintypedata.logintype === 'SR' ? (
                                                         <th className="text-center p-2" rowSpan={1}>Office Code</th>
                                                         ) : (
                                                           <th className="text-center p-2" rowSpan={1}>License No</th>
                                                           )}<th className="text-center p-2" rowSpan={1}>Denomination</th>
                                                            <th className="text-center p-2" rowSpan={1}>Balance</th>

                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index} className={hoveredRow === index ? 'hovered' : ''} onClick={() => ShowDrilldata(items)} onMouseEnter={() => handleMouseEnter(index)} onMouseLeave={handleMouseLeave}>
                                                                        <td><a href="#" style={{ textDecoration: 'underline', color: 'blue' }}>{items.SR_NAME}</a></td>
                                                                        <td>{items.SR_CODE}</td>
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
                                                            <td colSpan={7} className="text-end"><strong>Total stamps Balance : {totalBalance}</strong></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </>
                                    )}
                                    {showTable1 &&
                                        <Col lg={12} md={12} xs={12}>
                                            <>
                                            <Row>
                                                <Col lg={2} md={2} xs={2} className=" d-flex mt-3">
                                                        <div className="me-2">
                                                            <Button btnName={"Back"} type={"submit"} onClick={handleBack} />
                                                        </div>  
                                                        <div>
                                                            <Button btnName={"Print"} type={"submit"} onClick={generatePDF1} />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <div className="table-responsive accounttableInfo" ref={PDF1}>
                                                    <h5 className="text-center">Serial Number Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>
                                                    <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                            {logintypedata.logintype === 'SR' ? (
                                                         <th className="text-center p-2" rowSpan={1}>Office Name</th>
                                                         ) : (
                                                           <th className="text-center p-2" rowSpan={1}>Vendor Name</th>
                                                           )}
                                                                <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                <th className="text-center p-2" rowSpan={2}>Bundle No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Main Serial No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Count</th>

                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {showdrilldata.length > 0 ? (
                                                                showdrilldata?.map((items, index) => {
                                                                    // const Nodalcode = localStorage.getItem("nodalofficecode")
                                                                    return (
                                                                        // <tr key={index}>
                                                                        <tr key={index} className={hoveredRow1 === index ? 'hovered1' : ''} onClick={() => ShowDrilldata1(items)} onMouseEnter={() => handleMouseEnter1(index)} onMouseLeave={handleMouseLeave1}>
                                                                            <td><a href="#" style={{ textDecoration: 'underline', color: 'blue' }}>{items.SR_NAME} ({items.SR_CODE})</a></td>
                                                                            <td>{items.DENOMINATION}</td>
                                                                            <td>{items.BUNDLE_NO}</td>
                                                                            <td>{items.SNO_MAIN}</td>
                                                                            <td>{items.COUNT}</td>
                                                                        </tr>
                                                                    );
                                                                })) : (
                                                                <tr>
                                                                    <td colSpan={15} className="text-center">No Data found</td>
                                                                </tr>
                                                            )
                                                            }
                                                             <tr className="text-end">
                                                                <td colSpan={5} className="text-end"><strong>Total stamps Balance : {totalCount}</strong></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </>
                                        </Col>
                                    }
                                    {showTable2 &&
                                        <Col lg={12} md={12} xs={12}>
                                            <>
                                            <Row>
                                                <Col lg={2} md={2} xs={2} className=" d-flex mt-3">
                                                        <div className="me-2">
                                                            <Button btnName={"Back"} type={"submit"} onClick={handleBack1} />
                                                        </div>  
                                                        <div>
                                                            <Button btnName={"Print"} type={"submit"} onClick={generatePDF2} />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <div className="table-responsive accounttableInfo" ref={PDF2}>
                                                    <h5 className="text-center">Serial Number Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>

                                                    <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                            {logintypedata.logintype === 'SR' ? (
                                                         <th className="text-center p-2" rowSpan={1}>Office Name</th>
                                                         ) : (
                                                           <th className="text-center p-2" rowSpan={1}>Vendor Name</th>
                                                           )}
                                                                <th className="text-center p-2" rowSpan={2}>Bundle No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                <th className="text-center p-2" rowSpan={2}>Main Serial No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>From Serial No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>To Serial No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Count</th>

                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {showdrilldata1.length > 0 ? (
                                                                showdrilldata1?.map((items, index) => {
                                                                    const Nodalcode = localStorage.getItem("nodalofficecode")

                                                                    return (
                                                                        <tr key={index}>
                                                                            <td>{items.SR_NAME} ({items.SR_CODE})</td>
                                                                            <td>{items.BUNDLE_NO}</td>
                                                                            <td>{items.DENOMINATION}</td>
                                                                            <td>{items.SNO_MAIN}</td>
                                                                            <td>{items.SERIAL_NO_FROM}</td>
                                                                            <td>{items.SERIAL_NO_TO}</td>

                                                                            <td>{items.COUNT}</td>
                                                                        </tr>
                                                                    );
                                                                })) : (
                                                                <tr>
                                                                    <td colSpan={15} className="text-center">No Data found</td>
                                                                </tr>
                                                            )
                                                            }
                                                             <tr>
                                                                <td colSpan={7} className="text-end"><strong>Total stamps Balance : {totalCount1}</strong></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </>
                                        </Col>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}

export default SROserialstockReport;


