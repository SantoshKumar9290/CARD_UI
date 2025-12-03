import React, { useState, useMemo, useRef } from "react";
import Head from "next/head";
import TableInputText from "../components/TableInputText";
import { Row, Col, Button } from "react-bootstrap";
import { getYears } from "../util/CommonFunctions";
import TableDropDown from "../components/TableDropDown";
import { GetAccountDetails } from "../axios";
import { useReactToPrint } from 'react-to-print'
import { MonthList } from "../MasterData";
import { MonthFinder } from "../GenericFunctions";
import { useGetSroList } from "../axios";
import { CallingAxios } from '../GenericFunctions'

function AccountReportsG() {
    const [PageMemory, setPageMemory] = useState({ year: String(new Date().getFullYear()), month: "" });

    const yearsArr = useMemo(() => getYears(), []);
    const [formData, setFormData] = useState({ reg_year: "", month: "", sr_code: "" });
    const [accountsList, setAccountList] = useState<any[]>([]);
    const [showTable, setShowTable] = useState(false);
    // const [selectedOption, setSelectedOption] = useState("TRUNCATED_DATE");
    // const [acDetails, setAcDetails] = useState<any>(false)
    const [scannedReports, setScannedReports] = useState<any>()
    // const [searchTerm, setSearchTerm] = useState("");
    const PDF = useRef();
    const [subRegistrarOffice, setSubRegistrarOffice] = useState("");
    const [month, setMonth] = useState("");
    const [AcDetails, setAcDetails] = useState<any>()

    const onChange = (e) => {
        const { name, value } = e.target;
        if (/^\d{0,4}$/.test(value)) {
            setFormData({ ...formData, [name]: value });
        }
    };
    console.log("scannedReports", scannedReports);

    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "Account_Report"
    });

    const handleSubmit = async () => {
        setAcDetails(true);

        const data = {
            SR_CODE: formData.sr_code,
            REG_YEAR: formData.reg_year,
            MONTH: formData.month
        }
        const result = await GetAccountDetails(data);
        if (result.status) {
            console.log("result", result);
            setScannedReports(result);
            setShowTable(true);
            setSubRegistrarOffice(formData.sr_code);
            setMonth(formData.month);
            setFormData({ reg_year: "", month: "", sr_code: "" });
        } else {
            console.error("API error:", result.error);
        }
    };
    // const filterData = () => {
    //     if (!Array.isArray(accountsList)) return [];

    //     return accountsList.filter((item) => {
    //         const itemValue = item[selectedOption] || "";
    //         const lowerCaseItemValue = String(itemValue).toLowerCase();
    //         const lowerCaseSearchTerm = searchTerm.toLowerCase();
    //         return selectedOption ?
    //             lowerCaseItemValue.includes(lowerCaseSearchTerm) || itemValue.includes(searchTerm) :
    //             true;
    //     });
    // };
    // const filteredData = filterData();
    const OnChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails: any = { ...PageMemory }
        if (addName == "year") {
            //   CallPendingEsign(addValue, LoginDetails.SR_CODE)
            TempDetails = { ...TempDetails, month: 13 }
        }
        // else if (addName == "month") {
        //   if (PendingEsignListForMonth?.length) {
        //     if (addValue == 13) {
        //       setPendingEsignList(PendingEsignListForMonth);
        //     }
        //     else {
        //       let NewList = [];
        //       PendingEsignListForMonth.map((singleRow) => {
        //         let RowMonth = MonthFinder(singleRow.TIME_STAMP);
        //         if (RowMonth == addValue) {
        //           NewList.push(singleRow);
        //         }
        //       })
        //       setPendingEsignList(NewList);
        //     }
        //   }
        // }
        setPageMemory({ ...TempDetails, [addName]: addValue })
    }
    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];
    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title> Account Details</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Account Details</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className="pageTabsMain">
                                <Row>
                                    <Col xxl={6} xl={6} lg={6} md={12}></Col>
                                    <Col xxl={4} xl={5} lg={12} md={12} className="d-flex">
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={2} md={2} xs={12} className="mt-4">
                                        <TableDropDown options={yearsArr} name='reg_year' onChange={onChange} value={formData.reg_year} label="Reg Year" required={true} errorMessage="" keyName="" keyValue="" />
                                    </Col>
                                    <Col lg={2} md={2} xs={12} className="mt-4">
                                        <TableInputText type="text" name="sr_code" value={formData.sr_code} label={"SRO Code"} errorMessage={""} required={true} disabled={false} onChange={onChange} dot={false} maxLength={4} />
                                    </Col>
                                    <Col lg={2} md={2} xs={12} className="mt-4">
                                        <TableDropDown options={monthNames.map((month, index) => ({ label: month, value: index + 1 }))} name='month' onChange={onChange} required={true} value={formData.month} keyName="label" keyValue="value" errorMessage="" label='Month' />
                                    </Col>
                                    <Col lg={2} md={2} sm={12} className="pageNextBtn mb-2 ">
                                        <Button className='next' disabled={formData.reg_year === "" || formData.month === "" || formData.sr_code === ""} onClick={handleSubmit}>Proceed</Button>
                                    </Col>
                                </Row>
                                {showTable && (
                                    <div className="table-responsive accounttableInfo w-100" ref={PDF} style={{ overflowX: 'auto' }}>
                                        <table className=" table table-responsive table-striped table-bordered my-3  " style={{ fontSize: "14px", tableLayout: 'auto' }}>
                                            <thead>
                                                <tr>
                                                    <th colSpan={5} >Sub-Registrar Office: {subRegistrarOffice} </th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th colSpan={1} style={{ width: '160px' }} >Month: {monthNames[parseInt(month) - 1]}</th>
                                                    <th></th>
                                                    {/* <th colSpan={1} style={{ width: '160px' }} >Month: {monthNames[parseInt(month) - 1]}</th> */}
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    <th></th>
                                                    {/* <th colSpan={2}>Page:</th> */}
                                                </tr>
                                                <tr>
                                                    <th rowSpan={2} className="text-center vertical-heading">Date</th>
                                                    <th rowSpan={2} className="text-center vertical-heading">Admitted to Registration</th>
                                                    <th colSpan={2} className="text-center">Scanned and made redy for return</th>
                                                    <th rowSpan={2} className="text-center vertical-heading">Un Scanned</th>
                                                    <th rowSpan={2} className="text-center vertical-heading">Returned</th>
                                                    <th rowSpan={2} className="text-center vertical-heading">Un Claimed</th>
                                                    <th rowSpan={2} className="text-center vertical-heading">Pending</th>
                                                    <th rowSpan={2} style={{ width: '100px', verticalAlign: 'middle' }} className="vertical-heading text-center">Power of Attorney attested <br />
                                                        remaining unclaimed
                                                    </th>
                                                    <th colSpan={3} style={{ width: '190px' }} className="text-center">Certified Copies</th>
                                                    <th colSpan={3} className="text-center">Encumbrance Certificates</th>
                                                    <th rowSpan={4} className="text-center vertical-heading">Record Holding</th>
                                                    <th rowSpan={4} className="text-center vertical-heading">Non Record Holding</th>
                                                    <th rowSpan={4} className="text-center vertical-heading">Initial of Registering Officer</th>
                                                    <th rowSpan={4} className="text-center vertical-heading">Remarks</th>
                                                </tr>
                                                <tr>
                                                    <th className='vertical-heading'>Total</th>
                                                    <th className='vertical-heading'>Scanned</th>
                                                    <th className='vertical-heading'>To be Prepared</th>
                                                    <th className='vertical-heading'>Prepared</th>
                                                    <th className='vertical-heading'>Unclaimed</th>
                                                    <th className='vertical-heading'>To be Prepared</th>
                                                    <th className='vertical-heading'>Prepared</th>
                                                    <th className='vertical-heading'>Unclaimed</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {scannedReports?.data?.map((items: any) => {
                                                    return (<tr key={items.TIME_STAMP}>
                                                        <td style={{ width: '100px' }}>{items.TIME_STAMP}</td>
                                                        <td style={{ width: '100px' }}>{items.ADMITTED_DATE}</td>
                                                        <td>{items.TOTAL}</td>
                                                        <td>{items.SCANNED}</td>
                                                        <td>{items.UNSCANNED}</td>
                                                        <td>{items.RETURNED}</td>
                                                        <td></td>
                                                        <td>{items.PENDING}</td>
                                                        <td></td>
                                                        <td>{items.TO_BE_PREPARED_CC}</td>
                                                        <td>{items.PREPARED_CC}</td>
                                                        <td>{items.UNCLAIMED}</td>
                                                        <td>{items.TO_BE_PREPARED_EC}</td>
                                                        <td>{items.PREPARED_EC}</td>
                                                        <td></td>
                                                        {/* <td>
                                                            {45 === 45 ? (
                                                                <input
                                                                    type="text"
                                                                    style={{ width: "50px" }}
                                                                    maxLength={4}
                                                                    pattern="[0-9]*"
                                                                    onInput={(e) => {
                                                                        const target = e.target as HTMLInputElement;
                                                                        target.value = target.value.slice(0, 4).replace(/\D/g, '');
                                                                    }}
                                                                />
                                                            ) : (
                                                                45
                                                            )}
                                                        </td>
                                                        <td>
                                                            {45 === 45 ? (
                                                                <input
                                                                    type="text"
                                                                    style={{ width: "50px" }}
                                                                    maxLength={4}
                                                                    pattern="[0-9]*"
                                                                    onInput={(e) => {
                                                                        const target = e.target as HTMLInputElement;
                                                                        target.value = target.value.slice(0, 4).replace(/\D/g, '');
                                                                    }}
                                                                />
                                                            ) : (
                                                                45
                                                            )}
                                                        </td>
                                                        <td></td> */}
                                                        <td></td>
                                                        <td></td>
                                                        <td></td>
                                                        <td></td>
                                                    </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                        <div>
                                            <Row className="mx-5 pb-3 text-end ">
                                                <Col lg={12} md={12} xs={12}>
                                                    <button onClick={generatePDF} className="printBtn ">Print PDF</button>
                                                </Col>
                                            </Row>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    );
}
export default AccountReportsG;
