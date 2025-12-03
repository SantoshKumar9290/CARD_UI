// import Head from 'next/head';
// import React, { useState } from 'react';
// import { Col, Row, Table, Form,  Container } from 'react-bootstrap';
// import TableDropDown from '../../components/TableDropDown';
// import TableInputText from "../../components/TableInputText";
// import TableInputRadio from '../../components/TableInputRadio';
// import Button from '../../components/Button';
// import TableText from "../../components/TableText";
// import TableSelectDate from "../../components/TableSelectDate";
// import moment from 'moment';



// const GSOReportTransaction = () => {
//     const [formData, setFormData] = useState({ District:''});
//     const [fromDate, setFromDate] = useState('');
//     const [toDate, setToDate] = useState('');

//     const onChange = (e: any) => {       
//         let addName = e.target.name;
//         let addValue = e.target.value;       
//             setFormData({
//                 ...formData,
//                 [addName]: addValue
//             });
//     };
//     const [checkbox, setcheckbox] = useState({ nature: "Stamp Name" });

//     const RadioOnchange = async (e) => {
//         let addValue = e.target.value;
//         let addName = e.target.name;
//         let tempDetails = { ...checkbox }
//         setcheckbox({ ...tempDetails, [addName]: addValue });
//     }

//     return (
//         <>
//             <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
//                 <Head>
//                     <title>GSO Transaction Register</title>
//                     <meta name="description" content="login" />
//                     <link rel="icon" href="/igrsfavicon.ico" />
//                 </Head>
//                 <Container className='mainWrapper mt-5'>
//                     <div className='wrapperInner'>
//                         <div className="acknowledgement">
//                             <h4>GSO Transaction Register</h4>
//                         </div>
//                         <div className="documentsTable pageTableMain pageTableContainer">                        
//                                 <Row className='mb-5'>
//                                 <Col lg={3} md={3} sm={3}></Col>
//                                    <Col lg={6} md={6} sm={6} className='mb-2'><TableInputText type="text" name="District" value={formData.District}  label={"District"} disabled={false} onChange={onChange} errorMessage={""} required={false} /></Col>
//                                    <Col lg={3} md={3} sm={3}></Col>
//                                    <Col lg={3} md={3} sm={3}></Col>
//                                     <Col lg={3} md={3} sm={3}>
//                                         <TableSelectDate name={"fromDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={fromDate} onChange={(e) => { setFromDate(e.target.value); } } placeholder={''} required={false} label={"From Date"} errorMessage={''}/>
//                                     </Col>
//                                     <Col lg={3} md={3} sm={3}>
//                                         <TableSelectDate name={"toDate"} min={fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={toDate} onChange={(e) => { setToDate(e.target.value); } } placeholder={''} required={false} label={"To Date"} errorMessage={''}/>
//                                     </Col>
//                                 </Row>                       
//                                 <Row className='mb-5'>
//                                     <Col lg={3} md={3} sm={3}></Col>
//                                     <Col lg={6} md={6} sm={6}>                                          
//                                         <div className='wrapperInner'>
//                                             <div className="acknowledgement">
//                                                 <h4>Filter</h4>
//                                             </div>
//                                             <Row className='mt-4 ms-4'>
//                                             <Col lg={3} md={3} sm={3}><TableInputRadio disabled={false} required={true} options={[{ 'label': "Stamp Name" }, { 'label': "Category" },{ 'label': "Type" },{ 'label': "Denomination" }]} name={"nature"} onChange={RadioOnchange} keyName={"label"} keyValue={"label"} defaultValue={checkbox.nature}  ></TableInputRadio></Col>
//                                             </Row>    

//                                         </div>
//                                     </Col>
//                                     <div className="d-flex justify-content-center mb-3 mt-3">
//                                                 <div  className="ms-2">
//                                                     <Button btnName={"Print"} type={"submit"} onClick={undefined} />
//                                                 </div>
//                                                 <div className="ms-2">
//                                                     <Button btnName={"Exit"} type={"submit"}  onClick={undefined} />
//                                                 </div>       
//                                     </div>
//                                 </Row>  
//                         </div>            
//                     </div>
//                 </Container>
//             </div>
//         </>
//     );
// };

// export default GSOReportTransaction;


// import Head from 'next/head';
// import React, { useState } from 'react';
// import { Col, Row, Table, Form,  Container } from 'react-bootstrap';
// import TableDropDown from '../../components/TableDropDown';
// import TableInputText from "../../components/TableInputText";
// import TableInputRadio from '../../components/TableInputRadio';
// import Button from '../../components/Button';
// import TableText from "../../components/TableText";
// import TableSelectDate from "../../components/TableSelectDate";
// import moment from 'moment';



// const GSOReportEmployeestock = () => {
//     const [formData, setFormData] = useState({ Employee:''});
//     const [fromDate, setFromDate] = useState('');
//     const [toDate, setToDate] = useState('');

//     const onChange = (e: any) => {       
//         let addName = e.target.name;
//         let addValue = e.target.value;       
//             setFormData({
//                 ...formData,
//                 [addName]: addValue
//             });
//     };
//     const [checkbox, setcheckbox] = useState({ nature: "Stamp Name" });

//     const RadioOnchange = async (e) => {
//         let addValue = e.target.value;
//         let addName = e.target.name;
//         let tempDetails = { ...checkbox }
//         setcheckbox({ ...tempDetails, [addName]: addValue });
//     }

//     return (
//         <>
//             <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
//                 <Head>
//                     <title>GSO Transaction Register</title>
//                     <meta name="description" content="login" />
//                     <link rel="icon" href="/igrsfavicon.ico" />
//                 </Head>
//                 <Container className='mainWrapper mt-5'>
//                     <div className='wrapperInner'>
//                         <div className="acknowledgement">
//                             <h4>GSO Transaction Register</h4>
//                         </div>
//                         <div className="documentsTable pageTableMain pageTableContainer">                        
//                                 <Row className='mb-5'>
//                                 <Col lg={3} md={3} sm={3}></Col>
//                                    <Col lg={6} md={6} sm={6} className='mb-2'><TableInputText type="text" name="Employee" value={formData.Employee}  label={"Employee"} disabled={false} onChange={onChange} errorMessage={""} required={false} /></Col>
//                                    <Col lg={3} md={3} sm={3}></Col>
//                                    <Col lg={3} md={3} sm={3}></Col>
//                                     <Col lg={3} md={3} sm={3}>
//                                         <TableSelectDate name={"fromDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={fromDate} onChange={(e) => { setFromDate(e.target.value); } } placeholder={''} required={false} label={"From Date"} errorMessage={''}/>
//                                     </Col>
//                                     <Col lg={3} md={3} sm={3}>
//                                         <TableSelectDate name={"toDate"} min={fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={toDate} onChange={(e) => { setToDate(e.target.value); } } placeholder={''} required={false} label={"To Date"} errorMessage={''}/>
//                                     </Col>
//                                 </Row>                       
//                                 <Row className='mb-5'>
//                                     <Col lg={3} md={3} sm={3}></Col>
//                                     <Col lg={6} md={6} sm={6}>                                          
//                                         <div className='wrapperInner'>
//                                             <div className="acknowledgement">
//                                                 <h4>Filter</h4>
//                                             </div>
//                                             <Row className='mt-4 ms-4'>
//                                             <Col lg={3} md={3} sm={3}><TableInputRadio disabled={false} required={true} options={[{ 'label': "Stamp Name" }, { 'label': "Category" },{ 'label': "Type" },{ 'label': "Denomination" }]} name={"nature"} onChange={RadioOnchange} keyName={"label"} keyValue={"label"} defaultValue={checkbox.nature}  ></TableInputRadio></Col>
//                                             </Row>    

//                                         </div>
//                                     </Col>
//                                     <div className="d-flex justify-content-center mb-3 mt-3">
//                                                 <div  className="ms-2">
//                                                     <Button btnName={"Print"} type={"submit"} onClick={undefined} />
//                                                 </div>
//                                                 <div className="ms-2">
//                                                     <Button btnName={"Exit"} type={"submit"}  onClick={undefined} />
//                                                 </div>       
//                                     </div>
//                                 </Row>  
//                         </div>            
//                     </div>
//                 </Container>
//             </div>
//         </>
//     );
// };

// export default GSOReportEmployeestock;
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { UsegetNodalDistriReport, UsegetNodalDistriWithoutSerialReport, useGetDRList } from "../../axios";
import Image from 'next/image';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { CallingAxios, Sort } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";
import { useReactToPrint } from 'react-to-print';


function GSOReportEmployeestock() {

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
    let [maxD, setMaxD] = useState<any>(Date)

    useEffect(() => {
        const loginData = localStorage.getItem("loginDetails");
        setnodalcode(JSON.parse(loginData));
        const data = JSON.parse(loginData);
        CallDRList()
        let cDate: any = new Date();

        let dd = String(new Date(cDate).getDate()).padStart(2, "0")

        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!

        let yyyy = new Date(cDate).getFullYear();

        setMaxD(yyyy + '-' + mm + '-' + dd)
    }, []);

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
                return `${day}-${month}-${year}`;
            };
            if (!fromDate || !toDate) {
                ShowAlert(false, "please fill the required field", "")
            }
            else {
                let data: any = {
                    fromDate: formatDate(fromDate),
                    toDate: formatDate(toDate),
                    FROM_OFFICE: nodalcode.SR_CODE,
                    TO_OFFICE: formData.District,
                    DENOMINATION: formData.Denomination,

                };

                let result = await CallingAxios(UsegetNodalDistriWithoutSerialReport(data));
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

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>  No Serial Transaction Report </title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">

                        <div className="AccountDetalis">
                            <h4>No Serial Transaction Report</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100" >
                                <div>

                                    <Row className='mb-2'>
                                        <Col lg={2} md={2} xs={2} className="text-end">
                                            {/* <TableSelectDate name={"fromDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={fromDate} onChange={(e) => { setFromDate(e.target.value); setToDate(''); }} placeholder={''} required={true} errorMessage={""} label={"From Date"} /> */}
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
                                        </Col>

                                        <Col lg={2} md={2} xs={2}>
                                            {/* <TableSelectDate name={"toDate"} min={fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={toDate} onChange={(e) => { setToDate(e.target.value); }}
                                                placeholder={''} required={true} errorMessage={""} label={"To Date"} /> */}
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
                                        </Col>
                                        <Col lg={2} md={2} xs={2}>
                                            <TableDropDown
                                                required={false}
                                                onChange={onChange}
                                                options={OfficeList}
                                                name={'District'}
                                                value={formData.District}
                                                keyName={'OFFICE_NAME'}
                                                label={'District'}
                                                errorMessage={''}
                                                keyValue={'CODE'} />

                                        </Col>
                                        <Col lg={2} md={2} xs={2}>
                                            <TableInputText type="text" name="Denomination" value={formData.Denomination} label={"Denomination"} disabled={false} onChange={onChange} errorMessage={""} required={false} maxLength={1000} />
                                        </Col>
                                        <Col lg={2} md={2} xs={2}>
                                            <Button btnName={"Show Data"} type={"submit"} onClick={ShowDistrictdetails} />
                                        </Col>
                                    </Row>

                                    {showTable && (
                                        <>
                                            <Row >
                                                <Col lg={2} md={2} xs={10} className="d-flex">
                                                    <Button btnName={"Print PDF"} type={"submit"} onClick={generatePDF} />
                                                </Col>
                                            </Row>
                                            <div className="table-responsive accounttableInfo" ref={PDF}>
                                                <h5 className="text-center">No Serial Transaction Report</h5>
                                                <table className="TT1 table-responsive table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                                    <thead>
                                                        <tr>
                                                            <th className="text-center p-2" colSpan={2}> Received</th>
                                                            <th className="text-center p-2" rowSpan={2}>Stamp Name</th>
                                                            <th className="text-center p-2" rowSpan={2}>Category</th>
                                                            <th className="text-center p-2" rowSpan={2}>Type</th>
                                                            <th className="text-center p-2" rowSpan={2}>Denomination</th>

                                                            <th className="text-center p-2" colSpan={2}>Total Stamps</th>
                                                        </tr>
                                                        <tr>
                                                            {/* <th className="text-center p-2" rowSpan={1}>Person</th> */}
                                                            <th className="text-center p-2" rowSpan={1}>Office</th>
                                                            <th className="text-center p-2" rowSpan={1}>Date</th>

                                                            <th className="text-center p-2" rowSpan={1}>Number</th>
                                                            <th className="text-center p-2" rowSpan={1}>Value(Rs)</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {showData.data.length > 0 ? (
                                                            showData?.data?.map((items, index) => {
                                                                return (
                                                                    <tr key={index}>
                                                                        {/* <td>{items.EMPL_NAME}</td> */}
                                                                        <td>{items.DR_NAME}</td>
                                                                        <td>{new Date(items.RECEIVED_DATE).toLocaleDateString('en-GB')}</td>
                                                                        <td>{items.NAME}</td>
                                                                        <td>{items.CATEGORY == 1 ? "JUDICIAL STAMPS" : "NON_JUDICIAL STAMPS"}</td>
                                                                        <td>{items.TYPE == 1 ? "ADHESSIVE" : "IMPRESSIVE"}</td>
                                                                        <td>{items.DENOMINATION}</td>
                                                                        <td>{items.SERIAL_NO_TO}</td>
                                                                        <td>{items.DENOMINATION * items.SERIAL_NO_TO}</td>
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

export default GSOReportEmployeestock;

