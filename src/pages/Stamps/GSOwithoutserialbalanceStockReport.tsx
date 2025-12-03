


import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UseGetSROListbyDR, UseSerialdistributionbakanceReport, UsewithoutSerialdistributionbakanceReport, useGetDRList, useGetSroList } from "../../axios";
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

function GSOwithoutserialbalanceStockReport() {
    const [formData, setFormData] = useState({ ReceivedDate: '', BoxNo: '', Denomination: '', MainNo: '', District: '', fromDate: '', officeData: '', SRList: '', districtlist: '', subregisterlist: '' });
    const [showTable, setShowTable] = useState(false);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [SRListfromDR, setSRListfromDR] = useState([]);

    const onChange = async (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        if (addValue === "DR") {
            addValue = 'A';
        }
        if (addValue === "SR") {
            addValue = "All";
        }
        if (addValue === "SR wise report under DR") {
            addValue = "A";
        }
        if (addValue === "All" && addName === "subregisterlist") {
            addValue = "A";
        }
        if (addName === "districtlist") {
            let result = await CallingAxios(UseGetSROListbyDR(e.target.value));
            if (result && result.status) {
                result.data.map(x => {
                    x.OFFICE_NAME = x.SR_NAME;
                    x.CODE = x.SR_CD;
                })
                setSRListfromDR(result.data);
                setFormData(prevFormData => ({
                    ...prevFormData,
                    subregisterlist: '', 
                }));
                
            }
        }
        // setFormData({
        //     ...formData,
        //     [addName]: addValue
        // });
        setFormData(prevFormData => {
            const updatedFormData = {
                ...prevFormData,
                [addName]: addValue
            };
            console.log(updatedFormData); 
            return updatedFormData;
        });
    };
    const [nodalcode, setnodalcode] = useState<any>();
    const [nodalname, setnodalname] = useState<any>();
    const [SRList, setSRList] = useState([]);
    const [mainList, setMainList] = useState([]);
    const CallDRList = async () => {
        let result = await CallingAxios(useGetDRList());
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.DR_NAME;
                x.CODE = x.DR_CD;
            })
            setOfficeList(Sort(result.data, "DR_CD"));
            setFormData(prevState => ({
                ...prevState,
                subregisterlist: ''
              }));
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
            setnodalcode(JSON.parse(loginData));
            const data = JSON.parse(loginData);
            setnodalname(data.SR_NAME)
        };

        fetchData();
    }, []);
    const [OfficeList, setOfficeList] = useState([]);
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
    };
    const [logintypedata, setlogintypedata] = useState({ logintype: "Nodal" });
    const RadioTypeOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...logintypedata }
        setlogintypedata({ ...tempDetails, [addName]: addValue });
        setShowTable(false)
        setFormData({
            ReceivedDate: '',
            BoxNo: '',
            Denomination: '',
            MainNo: '',
            District: '',
            fromDate: '',
            officeData: '',
            SRList: '',
            districtlist: '',
            subregisterlist: ''
        });
    }

    const [showData, setShowData] = useState({ data: [] });
    const ShowDistrictdetails = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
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
            if (logintypedata.logintype === 'SR wise report under DR' && !formData.subregisterlist) {
                ShowAlert(false, 'Please select the SRO List', '');
                return;
            }
            else {
                let data: any = {
                    DENOMINATION: formData.Denomination
                };
                if (logintypedata.logintype === 'Nodal') {
                    data.FROM_OFFICE = nodalcode.SR_CODE;
                } else if (logintypedata.logintype === 'DR') {
                    data.FROM_OFFICE = formData.officeData;
                } else if (logintypedata.logintype === 'SR') {
                    data.FROM_OFFICE = formData.SRList;
                }
                else if (logintypedata.logintype === 'SR wise report under DR') {
                    data.FROM_OFFICE = formData.districtlist;
                    data.SR_CODE = formData.subregisterlist
                }
                let result = await CallingAxios(UsewithoutSerialdistributionbakanceReport(data));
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
    const totalBalance = showData?.data?.reduce((acc, item) => acc + parseFloat(item.BALANCE || 0), 0);
    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>No serial Balance Stock Report </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4>No serial Balance Stock Report</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div className="ms-3 me-3">
                                    <Row>
                                        <Col lg={12} md={2} xs={2} className="mb-3">
                                            <TableInputRadio required={true} options={[{ 'label': "Nodal" }, { 'label': "DR" }, { 'label': "SR" }, { 'label': "SR wise report under DR" }]} name={"logintype"} onChange={RadioTypeOnchange} keyName={"label"} keyValue={"label"} defaultValue={logintypedata.logintype} ></TableInputRadio>
                                        </Col>
                                        {logintypedata.logintype === 'Nodal' &&
                                            <Col lg={2} md={2} xs={2}>
                                                <TableInputText type="text" name="nodalname" value={nodalname ?? ''} label={"Office Name"} disabled={true} onChange={onChange} errorMessage={""} required={true} />
                                            </Col>
                                        }
                                        {logintypedata.logintype === 'DR' &&
                                            <Col lg={2} md={2} xs={2}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    // options={OfficeList}
                                                    options={[{ OFFICE_NAME: 'All', CODE: 'DR' }, ...OfficeList]}
                                                    name={'officeData'}
                                                    value={formData.officeData}
                                                    keyName={"OFFICE_NAME"}
                                                    label={"District"}
                                                    errorMessage={""}
                                                    keyValue={"CODE"} />
                                            </Col>
                                        }
                                        {logintypedata.logintype === 'SR' &&
                                            <Col lg={2} md={2} sm={2}>
                                                <TableDropDown
                                                    required={true}
                                                    onChange={onChange}
                                                    // options={SRList}
                                                    options={[{ SR_NAME: 'All', SR_CD: 'SR' }, ...SRList]}
                                                    name={'SRList'}
                                                    value={formData.SRList}
                                                    keyName={'SR_NAME'}
                                                    label={'SRO'}
                                                    errorMessage={''}
                                                    keyValue={'SR_CD'} />
                                            </Col>
                                        }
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
                                                        // options={SRList}
                                                        options={[{ SR_NAME: 'All', SR_CD: 'SR' }, ...SRListfromDR]}
                                                        name={'subregisterlist'}
                                                        value={formData.subregisterlist}
                                                        keyName={'SR_NAME'}
                                                        label={'SRO'}
                                                        errorMessage={''}
                                                        keyValue={'SR_CD'} />
                                                </Col>
                                            </>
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
                                                <h5 className="text-center">No Serial Balance Stock Report as on {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} hours</h5>
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable " style={{ fontSize: "14px" }}>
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
                                                        {showData?.data?.length > 0 && (
                                                            <tr>
                                                                <td colSpan={6} className="text-end"><strong>Total stamps Balance : {totalBalance}</strong></td>
                                                            </tr>
                                                        )}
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

export default GSOwithoutserialbalanceStockReport;
