import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseGetSROListbyDR, UseSerialdistributionbakanceReport,UseNodalSerialAbstractReport, UsebalanceDenominationReport, UsebalanceMainserialnoReport, getBalanceSNOMAIN, useGetDRList, useGetSroList, UsegetSrSALEUnderNodalReportPdf } from "../../axios";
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


function NodalAbstractserial() {

    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '', officeData: '', SRList: '', deno: '', subregisterlist: '', districtlist: '',fromDate1:'',toDate1:"" });
    const [showTable, setShowTable] = useState(false);
    const [showTable1, setShowTable1] = useState(false);
    const [showTable2, setShowTable2] = useState(false);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [SRListfromDR, setSRListfromDR] = useState([]);
    const onChange = async (event: any) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        setShowData({ data: [] });
        setShowTable(false);
        if (addValue === "DR") {
            addValue = 'A';
        }
        if (addValue === "SR") {
            addValue = "Alll";
        }
        if (addValue === "SR wise report under DR") {
            addValue = "A";
        }
        if (addName === "districtlist") {
            console.log(event.target.value, 'formData.districtlist');

            let result = await CallingAxios(UseGetSROListbyDR(event.target.value));
            if (result && result.status) {
                result.data.map(x => {
                    x.OFFICE_NAME = x.SR_NAME;
                    x.CODE = x.SR_CD;
                })
                setSRListfromDR(result.data);
            }


        }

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



    // const CallSRList = async () => {
    //     let result = await CallingAxios(useGetSroList());
    //     if (result && result.status) {
    //         result.data.map(x => {
    //             x.OFFICE_NAME = x.SR_NAME;
    //             x.CODE = x.SR_CD;
    //         })
    //         setSRList(result.data);
    //     }
    //     else {
    //         ShowAlert(false, result.message, "")
    //     }
    // }
    const CallSRList = async () => {
        let result = await CallingAxios(useGetSroList());
        if (result && result.status) {
            // Filter out entries with sr_cd equal to '9999' or SR_NAME equal to 'IGRS AP'
            const filteredData = result.data.filter(x => x.SR_CD !== '9999' && x.SR_NAME !== 'IGRS AP');
            
            // Map the filtered data to set OFFICE_NAME and CODE
            filteredData.map(x => {
                x.OFFICE_NAME = x.SR_NAME;
                x.CODE = x.SR_CD;
            });
            
            // Update the state with the filtered data
            setSRList(filteredData);
        } else {
            ShowAlert(false, result.message, "");
        }
    }
    
    let [maxD, setMaxD] = useState<any>(Date)

    useEffect(() => {
        CallDRList()
        CallSRList()
        const fetchData = async () => {
            const loginData = localStorage.getItem("loginDetails");
            setnodalcode(JSON.parse(loginData));
            const data = JSON.parse(loginData);
            setnodalname(data.SR_NAME)
            if (loginData) {
                const dataa = JSON.parse(loginData);
                setnodalcode(dataa);
                setTimeout(() => {
                    if (dataa && dataa.SR_CODE) {
                        SmainList(dataa.SR_CODE);
                    }
                }, 2000);
            }
        };

        fetchData();
        let cDate: any = new Date();

        let dd = String(new Date(cDate).getDate()).padStart(2, "0")

        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!

        let yyyy = new Date(cDate).getFullYear();

        setMaxD(yyyy + '-' + mm + '-' + dd)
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
            if (logintypedata.logintype === 'Nodal' && !nodalcode.SR_CODE) {
                ShowAlert(false, 'Please fill the  office Name field', '');
                return;
            }
            if (logintypedata.logintype === 'DR' && !formData.officeData) {
                ShowAlert(false, 'Please select the District List', '');
                return;
            }
            if (logintypedata.logintype === 'SR' && !formData.SRList) {
                ShowAlert(false, 'Please select the SRO List', '');
                return;
            }
            if (logintypedata.logintype === 'SR wise report under DR' && !formData.districtlist) {
                ShowAlert(false, 'Please select the DR List', '');
                return;
            }
            else if (logintypedata.logintype === 'SR wise report under DR' && !formData.subregisterlist) {
                ShowAlert(false, 'Please select the SRO List', '');
                return;
            }
            else {

                let data: any = {
                    SNO_MAIN: formData.MainNo
                };

                if (logintypedata.logintype === 'Nodal') {
                    data.FROM_OFFICE = nodalcode.SR_CODE;
                } else if (logintypedata.logintype === 'DR') {
                    data.FROM_OFFICE = formData.officeData;
                    data.fromDate = formData.fromDate1;
                    data.toDate = formData.toDate1;
                } else if (logintypedata.logintype === 'SR') {
                    data.FROM_OFFICE = formData.SRList;
                    data.fromDate = formData.fromDate1;
                    data.toDate = formData.toDate1;
                }
                else if (logintypedata.logintype === 'SR wise report under DR') {
                    data.FROM_OFFICE = formData.districtlist;
                    data.SR_CODE = formData.subregisterlist
                }
                let result = await CallingAxios(UseNodalSerialAbstractReport(data));
                if (result.status === true && Array.isArray(result.data) && result.data.length > 0) {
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
            let result = await CallingAxios(UsebalanceDenominationReport(data));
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
            let result = await CallingAxios(UsebalanceMainserialnoReport(data));
            if (result.status) {
                setShowTable2(true)
                setshowdrilldata1(result.data);
                setShowTable(false)
                setShowTable1(false)
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };

    const PDF = useRef();
   
    const generatePDF = async () => {
        try {
            let result;
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}/${month}/${year}`;
            };
            let data1: any = {
                SNO_MAIN: formData.MainNo
            };
            if (logintypedata.logintype === 'DR') {
                data1.FROM_OFFICE = formData.officeData;
                data1.fromDate = formData.fromDate1;
                data1.toDate = formData.toDate1;
            } else if (logintypedata.logintype === 'SR') {
                data1.FROM_OFFICE = formData.SRList;
                data1.fromDate = formData.fromDate1;
                data1.toDate = formData.toDate1;
            }
            let data = {
                fromDate: formatDate(data1.fromDate),
                toDate: formatDate(data1.toDate),
                FROM_OFFICE: data1.FROM_OFFICE,
            };
                    result = await CallingAxios(UsegetSrSALEUnderNodalReportPdf(data));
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
    const [logintypedata, setlogintypedata] = useState({ logintype: "DR" });

    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...logintypedata }
        setlogintypedata({ ...tempDetails, [addName]: addValue });
        setShowTable(false);
        setShowTable1(false);
        setShowTable2(false);
        setShowData({data: [] });
        setFormData({
            ReceivedDate: '', 
            BoxNo: '', 
            Denomination: '', 
            MainNo: '', 
            District: '', 
            fromDate: '', 
            officeData: '', 
            SRList: '', 
            deno: '', 
            subregisterlist: '', 
            districtlist: '',
            fromDate1:'',
            toDate1:''
        });
        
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
                    <title>Stamps Abstract Report </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>Stamps Abstract Report</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div className="ms-3 me-3">
                                    <Row>
                                        <Col lg={12} md={2} xs={2} className="mb-3">
                                            <TableInputRadio required={true} options={[{ 'label': "DR" }, { 'label': "SR" }]} name={"logintype"} onChange={RadioTypeOnchange} keyName={"label"} keyValue={"label"} defaultValue={logintypedata.logintype} ></TableInputRadio>
                                        </Col>
                                        {/* {logintypedata.logintype === 'Nodal' &&
                                            <Col lg={2} md={2} xs={2}>
                                                <TableInputText type="text" name="nodalname" value={nodalname ?? ''} label={"Office Name"} disabled={true} onChange={onChange} errorMessage={""} required={true} />
                                            </Col>
                                        } */}
                                        {logintypedata.logintype === 'DR' &&
                                            <Col lg={3} md={2} xs={2}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    // options={OfficeList}
                                                    options={[{ OFFICE_NAME: 'All', CODE: 'DR' }, ...OfficeList]}
                                                    name={'officeData'}
                                                    value={formData.officeData}
                                                    keyName={"OFFICE_NAME"}
                                                    label={"DISTRICT"}
                                                    errorMessage={""}
                                                    keyValue={"CODE"} />
                                            </Col>
                                        }
                                        {logintypedata.logintype === 'SR' &&
                                            <Col lg={3} md={2} sm={2}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    options={[{ SR_NAME: 'All', SR_CD: 'SR' }, ...SRList]}
                                                    // options={SRList}
                                                    name={'SRList'}
                                                    value={formData.SRList}
                                                    keyName={'SR_NAME'}
                                                    label={'SRO'}
                                                    errorMessage={''}
                                                    keyValue={'SR_CD'} />
                                            </Col>
                                        }
                                        {(logintypedata.logintype === 'DR' || logintypedata.logintype === 'SR') && (
                                              <>
                                             <Col lg={3} md={2} xs={2} className="text-end">
                                               <TableSelectDate
                                                name="fromDate1"
                                                label="FROM DATE"
                                                max={maxD}
                                                errorMessage=""
                                                value={formData.fromDate1}
                                                disabled={false}
                                                onChange={onChange}
                                                placeholder=""
                                                required
                                                  />
                                            </Col>

                                            <Col lg={3} md={2} xs={2}>
                                               <TableSelectDate
                                                name="toDate1"
                                                label="TO DATE"
                                                min={fromDate}
                                                max={maxD}
                                                errorMessage=""
                                                value={formData.toDate1}
                                                disabled={false}
                                                onChange={onChange}
                                                placeholder=""
                                                 required
                                                />
                                               </Col>
                                               </>
                                        )}
                                        
                                        {logintypedata.logintype === 'SR wise report under DR' &&
                                            <>
                                                <Col lg={2} md={2} xs={2}>
                                                    <TableDropDown
                                                        required={true}
                                                        onChange={onChange}
                                                        // options={OfficeList}
                                                        options={OfficeList}
                                                        name={'districtlist'}
                                                        value={formData.districtlist}
                                                        keyName={"OFFICE_NAME"}
                                                        label={"District"}
                                                        errorMessage={""}
                                                        keyValue={"CODE"} />
                                                </Col>
                                                <Col lg={2} md={2} sm={2}>
                                                    <TableDropDown
                                                        required={true}
                                                        onChange={onChange}
                                                        options={[{ SR_NAME: 'All', SR_CD: 'SR wise report under DR' }, ...SRListfromDR]}
                                                        // options={SRList}
                                                        name={'subregisterlist'}
                                                        value={formData.subregisterlist}
                                                        keyName={'SR_NAME'}
                                                        label={'SRO'}
                                                        errorMessage={''}
                                                        keyValue={'SR_CD'} />
                                                </Col>
                                            </>
                                        }
                                        <Col lg={1} md={2} xs={2} >
                                         {formData.fromDate1 && formData.toDate1 && (
                                                <Button btnName={"Get "} type={"submit"} onClick={ShowDistrictdetails} />
                                                    )}                              
                                      </Col>
                                      <Col lg={1} md={2} xs={2} >
                                      <div> {showData.data.length>0 &&(
                                                        <Button btnName={"Print"} type={"submit"} onClick={generatePDF} />)}
                                                    </div>
                                                    </Col>  
                                    </Row>

                                    {showTable && (
                                        <>
                                            <Row>
                                                <Col lg={2} md={2} xs={2} className="mt-3">
                                                    {/* <div>
                                                        <Button btnName={"Print"} type={"submit"} onClick={generatePDF} />
                                                    </div> */}
                                                </Col>
                                            </Row>
                                            <h5 className="text-center">Stamps Abstract Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>
                                            <div className="table-responsive accountTableInfo stamptableMain" ref={PDF}>
                                                <table className=" table-responsive table-striped table-bordered accountTable  header stamptableInfo" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr> <th className="text-center p-2" rowSpan={2}>Sl.No</th>
                                                            <th className="text-center p-2" rowSpan={2}>Office Name</th>
                                                            <th className="text-center p-2" rowSpan={2}>Office Code</th>
                                                            <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                            {/* <th className="text-center p-2" rowSpan={2}>Category</th>
                                                            <th className="text-center p-2" rowSpan={2}>Type</th> */}
                                                            <th className="text-center p-2">Denomination</th>
                                                          <th className="text-center p-2">No Of Stamps</th>
                                                          <th className="text-center p-2">Total (RS)</th>

                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index}>
                                                                    <td>{index+1}</td>
                                                                        <td>{items.DR_NAME}</td>
                                                                        <td>{items.DR_CD}</td>
                                                                        <td>{items.NAME}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        <td>{items.TOTAL_COUNT}</td>
                                                                        <td>{items.DENOMINATION * items.TOTAL_COUNT}</td>
                                                                    </tr>
                                                                );
                                                            })) : (
                                                            <tr>
                                                                <td colSpan={15} className="text-center">No Data found</td>
                                                            </tr>
                                                        )
                                                        }
                                                        {/* <tr>
                                                            <td colSpan={7} className="text-end"><strong>Total stamps Balance : {totalBalance}</strong></td>
                                                        </tr> */}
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
                                                    <h5 className="text-center">Serial Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>
                                                    <table className="TT1 table-responsive table-striped table-bordered my-2 accountTable " style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center p-2" rowSpan={2}>Office</th>
                                                                <th className="text-center p-2" rowSpan={2}>Denomination</th>
                                                                <th className="text-center p-2" rowSpan={2}>Bundle No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Main Serial No.</th>
                                                                <th className="text-center p-2" rowSpan={2}>Count</th>

                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {showdrilldata.length > 0 ? (
                                                                showdrilldata?.map((items, index) => {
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

                                                                }))
                                                                : (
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
                                                    <h5 className="text-center">Serial Stamps Balance Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>

                                                    <table className="TT1 table-responsive table-striped table-bordered my-2 accountTable" style={{ fontSize: "14px" }}>
                                                        <thead>
                                                            <tr>
                                                                <th className="text-center p-2" rowSpan={2}>Office</th>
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

export default NodalAbstractserial;
