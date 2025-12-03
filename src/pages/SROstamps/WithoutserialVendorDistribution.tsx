
import React, { useState, useMemo, useRef, useEffect } from "react";
import Head from "next/head";
import { Row, Col, Form, Tooltip, OverlayTrigger, Modal } from "react-bootstrap";
import { getYears } from "../../util/CommonFunctions";
import { UseGetSROEmployeeId, UseGetSROListbyDR, getStampDetails, getbalancestampsforwithOutserail, getbalancestampsforwithserail, getcategoryDetails, getdenominationDetails, sendStampData, sendStampDistributionwithSerialno } from "../../axios";
import { useReactToPrint } from 'react-to-print';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import { useAppSelector } from "../../redux/hooks";
import { Router, useRouter } from "next/router";
import { CallingAxios } from "../../GenericFunctions";
import TableSelectDate from "../../components/TableSelectDate";
import Button from '../../components/Button';
import Image from 'next/image';
// import moment from "moment";s
import { ShowAlert, CheckStorageData } from "../../GenericFunctions";
import moment from "moment";


function WithoutserialVendorDistribution() {
    const router = useRouter();
    const yearsArr = useMemo(() => getYears(), []);
    const [selectedOption, setSelectedOption] = useState("TRUNCATED_DATE");
    const [scannedReports, setScannedReports] = useState<any>()
    const PDF = useRef();
    // const maxDate = moment().add(0, 'days').format("YYYY-MM-DD");
    const today = new Date().toISOString().split('T')[0];
    const Loading = useAppSelector((state) => state.common.Loading);

    const initialRowState = {
        sNo: 1,
        person: '',
        office: '',
        date: '',

        stampName: "",
        category: '',
        type: '',
        deno: '',
        boxNo: '',
        mainFrom: '',
        mainTo: '',
        totalStampsno: '',
        value: '',
        deliveredBy: '',
        main: '',
        cats: [],
        types: [],
        demos: [],
        employees: [],
        empl: [],
        emplid: []
    };
    const [empid, setempid] = useState()
    // const initialRowState = { person: '', office: '', date: '', N: "", category: '', type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '', value: '', deliveredBy: '', main: '' };
    const [rows, setRows] = useState([initialRowState]);
    // const addRow = () => {
    //     // let rInputs: any={sNo:rows, person: '', office: '', date: '', stampName: "", category: '',
    //     //  type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '', value: '', 
    //     //  deliveredBy: '', main: '' }
    //     // setRows([...rows, initialRowState]);
    //     let rInputs: any = {
    //         sNo: rows.length + 1, person: '', office: '', date: '', stampName: "", category: '',
    //         type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
    //         rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: [], employees: []
    //     }
    //     setRows([...rows, rInputs]);
    // };


    const addRow = () => {
        const newRow = {
            ...initialRowState,
            sNo: rows.length + 1
        };
        setRows([...rows, newRow]);
    };
    const [categoryDetails, setcategoryDetails] = useState([]);
    const [TypeDetails, setTypeDetails] = useState([]);
    const [Denomination, setDenomination] = useState([]);
    const [bundle, setBundle] = useState([]);



    const catsByApi: any = async (value: any) => {
        let resp: any = await getcategoryDetails(value);
        return resp.data;
    }

    const handleInputChange = async (index, event) => {
        // const { name, value } = event.target;


        let newRows: any = [...rows];
        let currentRow: any = newRows.filter((x: any) => { return x.sNo == index + 1 })

        newRows.map((x: any) => {
            if (x.sNo == currentRow[0].sNo) {
                x[name] = value;
            }
        })
        const { name, value } = event.target;
        newRows[index][name] = value;
        if (name === 'mainFrom' || name === 'mainTo' || name === 'deno') {
            const mainFromNum = Number(newRows[index].mainFrom) || 0;
            const mainToNum = Number(newRows[index].mainTo) || 0;
            const totalStamps = (mainToNum - mainFromNum) + 1;
            newRows[index].totalStampsno = totalStamps.toString();

            const denomination = Number(newRows[index].deno) || 0;
            const totalValue = totalStamps * denomination;
            newRows[index].value = totalValue.toString();
        }
        // const newRows = [...rows];
        newRows[index][name] = value;




        if (name === "office") {
            let resp1: any = await CallEmplist(value);
            let resp2 = await getdenominationDetails(value);
            currentRow.cats = [];
            currentRow.types = [];
            currentRow.demos = [];


            resp1.map((x: any) => {
                let Obj: any = {};
                Obj.EMPL_NAME = x.OFFICE_NAME;
                Obj.EMPL_ID = x.CODE;
                //     Obj.DENOMINATION = x.DENOMINATION;
                currentRow[0].empl.push(Obj);
                currentRow[0].emplid.push(Obj)
                //     currentRow[0].demos.push(Obj)
            })
            resp2.map((x: any) => {
                let Obj: any = {};
                Obj.DENOMINATION = x.DENOMINATION;
                currentRow[0].demos.push(Obj)
            })
            newRows.map((y: any) => {
                if (y.sNo === currentRow[0].sNo) {
                    y = currentRow[0];
                }
            })

            // currentRow.employees = employees;
            // currentRow.person = ''; 
            // resp1.data.map((x: any) => {
            //     let Obj: any = {};
            //     Obj.person = x.person;

            //     currentRow[0].employees.push(Obj);

            // })
            // newRows.map((y: any) => {
            //     if (y.sNo === currentRow[0].sNo) {
            //         y = currentRow[0];
            //     }
            // })



        }
        else if (name === 'person') {
            setempid(event.target.value);
        }
        else if (name === "stampName") {
            let resp: any = await getcategoryDetails(value);
            let resp2 = await getdenominationDetails(value);


            resp.data.map((x: any) => {
                let Obj: any = {};
                Obj.CATEGORY = x.CATEGORY;
                Obj.TYPE = x.TYPE;
                currentRow[0].cats.push(Obj);
                currentRow[0].types.push(Obj)
            })
            resp2.data.map((x: any) => {
                let Obj: any = {};
                Obj.DENOMINATION = x.DENOMINATION;
                currentRow[0].demos.push(Obj)
            })


            newRows.map((y: any) => {
                if (y.sNo === currentRow[0].sNo) {
                    y = currentRow[0];
                }
            })
            // let response = getcategoryDetails(value)
            //     .then((response) => {
            //         newRows.cats
            //         setcategoryDetails(response.data);
            //         setTypeDetails(response.data);
            //         setDenomination(response.data);
            //     })
        }
        else if (name === "deno") {
            const posteddata = {

                FROM_OFFICE: drcode,
                DENOMINATION: rows[index].deno,
                CATEGORY: rows[index].category === "JUDICIAL STAMPS" ? "1" : " 2",
                TYPE: rows[index].type === "ADHESIVE" ? "2" : "2",
                SNO_MAIN: event.target.value

            }
            let resp: any = await getbalancestampsforwithOutserail(posteddata);
            setBundle(resp.data)


        }
        // window.alert
        setRows(newRows);
    };



    const clearRecord = (index) => {
        setRows(prevRows =>
            prevRows.map((row, i) =>
                i === index ? {
                    ...row,
                    person: '', office: '', date: '', stampName: "", category: '',
                    type: '', deno: '', boxNo: '', mainFrom: '', mainTo: '', totalStampsno: '',
                    rValue: '', deliveredBy: '', main: '', cats: [], types: [], demos: []
                } : row
            )
        );
    };

    const deleteRow = (index) => {
        const newRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(newRows);
    };

    const exit = () => {
        alert('Exit function is not implemented yet.');
    };
    const tooltip = (
        <Tooltip>
            <Form.Floating>
                Clear
            </Form.Floating>
        </Tooltip>
    );
    const tooltip1 = (
        <Tooltip>
            <Form.Floating>
                <>Delete</>
            </Form.Floating>
        </Tooltip>
    );

    const [StampDetails, setStampDetails] = useState([]);
    const [emplist, setemplist] = useState([]);

    const [drcode, setdrcode] = useState();
    const [drname, setdrname] = useState();



    useEffect(() => {
        getStampDetails()
            .then((response) => {
                setStampDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching Stamp Names:", error);
            });
        const loginDetails = localStorage.getItem("loginDetails");

        const data = JSON.parse(loginDetails);

        setdrname(data.CFMS_ID)
        setdrcode(data.SR_CODE)
        CallDRList(data.DR_CD)




    }, []);
    const [officeList, setOfficeList] = useState([]);
    const CallDRList = async (drcode) => {
        let result = await CallingAxios(UseGetSROListbyDR(drcode));
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.SR_NAME;
                x.CODE = x.SR_CD;
            })
            setOfficeList(result.data);
        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    const CallEmplist = async (srcode) => {
        let result = await CallingAxios(UseGetSROEmployeeId(srcode));


        if (result && result.status) {


            const filteredData = result.data.filter(x => x.DESIGNATION === 'Sub-Registrar');
            const modifiedData = filteredData.map(x => {
                return {
                    ...x,
                    OFFICE_NAME: x.EMPL_NAME,
                    CODE: x.EMPL_ID
                };
            });
            setemplist(modifiedData);
            return modifiedData
        }

    };
    const CallSendStampsData = async () => {
        try {
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const [year, month, day] = dateStr.split('-');
                return `${day}-${month}-${year}`;
            };
            let data = {

                stamps: rows.map((row) => ({
                    RECEIVED_DATE: formatDate(row.date),
                    RECEIVED_BY: empid,
                    CATEGORY: row.category === "JUDICIAL STAMPS" ? "1" : " 2",
                    TYPE: row.type === "ADHESIVE" ? "1" : "2",
                    DENOMINATION: row.deno,
                    BUNDLE_NO: row.boxNo,
                    SNO_MAIN: row.main,
                    SERIAL_NO_FROM: row.mainFrom,
                    SERIAL_NO_TO: row.mainTo,
                    STAMP_CODE: row.stampName,
                    FROM_OFFICE: drcode,
                    TO_OFFICE: row.office,
                    DELIVERED_BY: drname


                    // SNO_MAIN: row.mainFrom,
                    // SERIAL_NO_FROM: row.mainTo,
                    // SERIAL_NO_TO: row.main,
                    // STAMP_CODE: row.stampName
                }))
            };


            let result = await CallingAxios(sendStampDistributionwithSerialno(data));
            if (result.status) {
                ShowAlert(true, "Data Added Successfully", "");
                setRows([]);
            }
            else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error in CallSendStampsData:", error);
            ShowAlert(false, error.message, "");
        }
    };

    const [showAll, setShowAll] = useState(false);

    const toggleShowAll = () => {
        setShowAll(!showAll);
    };
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const popupMessage = () => {
        ShowAlert(false, "Please add a row to distribute the data", "");
    }

    const handleSave = () => {
        if (rows.length === 0) {
            popupMessage();
        } else {
            let isValidRows = true;
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                // if (!row.date || !nodalcode.EMPL_ID ||
                //  !row.category || !row.type || 
                //  !row.deno ||!row.totalStampsno|| !row.stampName)
                if (!row.office || !row.person || !row.category
                    || !row.types || !row.deno || !row.boxNo || !row.main || !row.mainFrom || !row.mainTo || !row.stampName) {
                    ShowAlert(false, "Please fill all the fields in Row " + (i + 1), "");
                    isValidRows = false;
                    return;
                }
             
            }
            if (isValidRows)
                handleShow();
        }
    };

    return (
        <div>
            <div className="pageMainWrap innerpage" style={{ marginTop: '3%' }}>
                <Head>
                    <title>sale Non Serialnodistribution</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper mt-5 mx-3">

                    <div className="wrapperInner">
                        <div className="AccountDetalis">
                            <h4> Sale No Serial No. Distribution</h4>
                        </div>
                        <Row className='mb-3'>
                            <Col lg={9} md={8} xs={12}>
                                <h5 className="text-center "><b>Stamps Without Serial Number Distribution of IGRS AP Office </b></h5>
                            </Col>
                            <Col lg={3} md={6} xs={12}>

                                <div>
                                    <h4>Balance Stamps</h4>
                                    <div className="table-responsive">
                                        <table className="table table-bordered scrollable-table">
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-2">Box No.</th>
                                                    <th className="text-center p-2">St To</th>
                                                    <th className="text-center p-2"> Main Serial No.</th>
                                                    <th className="text-center p-2"> Main Serial From</th>
                                                    <th className="text-center p-2"> Main Serial To</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {bundle.length > 0 ? (
                                                    bundle.map((item, index) => (
                                                        <tr key={index}>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Fromdate"
                                                                    value={item.BUNDLE_NO}
                                                                    label={"Bundle No."}
                                                                    disabled={false}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Todate"
                                                                    value={item.SNO_MAIN}
                                                                    label={"Sno Main"}
                                                                    disabled={false}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                            <td>
                                                                <TableInputText
                                                                    type="text"
                                                                    name="Todate"
                                                                    value={item.SERIAL_NO}
                                                                    label={"Serial No."}
                                                                    disabled={false}
                                                                    onChange={''}
                                                                    errorMessage={""}
                                                                    required={false}
                                                                />
                                                            </td>
                                                        </tr>
                                                    ))) : (
                                                    <tr>
                                                        <td className="text-center" colSpan={2}>no data found.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <div className=" accounttableInfo w-100">
                                <div>

                                    <div className="table-responsive mt-4 ">
                                        <table className="TT1 table-striped table-bordered my-3 accountTable" style={{ fontSize: "14px" }}>
                                            <thead>
                                                <tr>
                                                    <th className="text-center p-1" colSpan={2}> Received</th>
                                                    <th className="text-center p-1" rowSpan={2}>Date</th>
                                                    <th className="text-center p-1" rowSpan={2}>Stamp Name</th>

                                                    <th className="text-center p-1" rowSpan={2}>Category</th>
                                                    <th className="text-center p-1" rowSpan={2}>Type</th>
                                                    <th className="text-center p-1" rowSpan={2}>Denomination</th>
                                                    {/* <th className="text-center p-1" rowSpan={2}>Box No.</th> */}
                                                    {/* <th className="text-center p-1" colSpan={3}>Series</th> */}
                                                    <th className="text-center p-1" colSpan={2}>Total Stamps</th>
                                                    <th className="text-center p-1" rowSpan={2}>Action</th>
                                                </tr>
                                                <tr>


                                                    <th className="text-center p-1" rowSpan={1}>Office</th>
                                                    <th className="text-center p-1" rowSpan={1}>Person</th>
                                                    {/* <th className="text-center p-1" rowSpan={1}>Main</th>
                                                    <th className="text-center p-1" rowSpan={1}>From</th>
                                                    <th className="text-center p-1" rowSpan={1}>To</th> */}
                                                    <th className="text-center p-1" rowSpan={1}>Number</th>
                                                    <th className="text-center p-1" rowSpan={1}>Value(Rs)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {rows.map((row, index) => (
                                                    <tr key={index}>
                                                        <td>



                                                            <TableDropDown
                                                                required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={officeList}
                                                                name={'office'}
                                                                value={row.office}
                                                                keyName={'SR_NAME'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'SR_CD'} />
                                                        </td>
                                                        <td>
                                                            <TableDropDown required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={row.empl}
                                                                name={'person'}
                                                                value={empid}
                                                                keyName={'EMPL_NAME'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'EMPL_CD'} />
                                                        </td>
                                                        <td>
                                                            <TableSelectDate name={"date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={row.date} onChange={(e) => handleInputChange(index, e)}
                                                                placeholder={''} required={true} errorMessage={""} label={""} />
                                                        </td>
                                                        <td>
                                                            {/* <TableDropDown required={false} onChange={(e) => handleInputChange(index, e)} options={StampDetails} name={'N'} value={row.N} keyName={'NAME'} label={""} errorMessage={""} keyValue={'CODE'} ></TableDropDown> */}

                                                            <TableDropDown
                                                                required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={StampDetails}
                                                                name={'stampName'}
                                                                value={row.stampName}
                                                                keyName={'NAME'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'CODE'}
                                                            />
                                                        </td>
                                                        <td>
                                                            <TableDropDown required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={row.cats}
                                                                name={'category'}
                                                                value={row.category}
                                                                keyName={'CATEGORY'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'CATEGORY'} />
                                                        </td>
                                                        <td>
                                                            <TableDropDown
                                                                required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={row.types}
                                                                name={'type'}
                                                                value={row.type}
                                                                keyName={'TYPE'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'CODE'} />
                                                        </td>
                                                        <td>
                                                            <TableDropDown required={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                options={row.demos}
                                                                name={'deno'}
                                                                value={row.deno}
                                                                keyName={'DENOMINATION'}
                                                                label={''}
                                                                errorMessage={''}
                                                                keyValue={'DENOMINATION'} />
                                                        </td>
                                                        {/* <td>
                                                            <TableInputText
                                                                type="text"
                                                                name="boxNo"
                                                                value={row.boxNo}
                                                                label={"BoxNo"}
                                                                disabled={false}
                                                                onChange={(e) => handleInputChange(index, e)}
                                                                errorMessage={""}
                                                                required={false} /></td> */}
                                                        {/* <td><TableInputText
                                                            type="text"
                                                            name="main"
                                                            value={row.main}
                                                            label={"main"}
                                                            disabled={false}
                                                            onChange={(e) => handleInputChange(index, e)}
                                                            errorMessage={""}
                                                            required={false} />
                                                        </td>
                                                        <td><TableInputText type="text"
                                                            name="mainFrom"
                                                            value={row.mainFrom}
                                                            label={"From"}
                                                            disabled={false}
                                                            onChange={(e) => handleInputChange(index, e)}
                                                            errorMessage={""}
                                                            required={false} />
                                                        </td>
                                                        <td><TableInputText
                                                            type="text"
                                                            name="mainTo"
                                                            value={row.mainTo}
                                                            label={"To"}
                                                            disabled={false}
                                                            onChange={(e) => handleInputChange(index, e)}
                                                            errorMessage={""}
                                                            required={false} />
                                                        </td> */}
                                                        <td><TableInputText
                                                            type="text"
                                                            name="totalStampsno"
                                                            value={row.totalStampsno}
                                                            label={"Number"}
                                                            disabled={false}
                                                            onChange={(e) => handleInputChange(index, e)}
                                                            errorMessage={""}
                                                            required={false} />
                                                        </td>
                                                        <td><TableInputText
                                                            type="text"
                                                            name="value"
                                                            value={row.value}
                                                            label={"value"}
                                                            disabled={false}
                                                            onChange={(e) => handleInputChange(index, e)}
                                                            errorMessage={""}
                                                            required={false} />
                                                        </td>
                                                        <td className="text-center d-flex p-1 ">
                                                            <OverlayTrigger overlay={tooltip} placement="bottom" >
                                                                <h1 className='me-1 '>
                                                                    <Image onClick={() => clearRecord(index)} width={25} height={28} alt="Image" src="/card/images/clear-icon.svg" />
                                                                </h1>
                                                            </OverlayTrigger>
                                                            <OverlayTrigger overlay={tooltip1} placement="bottom">
                                                                <h1>
                                                                    <Image onClick={() => deleteRow(index)} width={25} height={28} alt="Image" src="/card/images/delete-red.svg" />
                                                                </h1>
                                                            </OverlayTrigger>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {/* <tr>
                                                    <td colSpan={30} className="noDataTextStamps ">No Data Available</td>
                                                    </tr> */}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className='mb-5'>
                                        <div className="d-flex justify-content-center">
                                            <div className="ms-2">
                                                <Button btnName={"Add Row"} type={"submit"} onClick={addRow} />
                                            </div>
                                            <div className="ms-2">
                                                <Button btnName={"Save"} type={"submit"} onClick={handleSave} />
                                            </div>
                                            {/* <div className="ms-2" >
                                                <Button btnName={"Exit"} type={"submit"} onClick={exit} />
                                            </div> */}
                                        </div>
                                    </div>
                                    <Modal show={show} onHide={handleClose} className="modal-path-assigning">
                                        <Modal.Header closeButton>
                                            <Modal.Title className="text-center">Confirmation Message</Modal.Title>
                                        </Modal.Header>
                                        <Modal.Body className="justify-content-center text-center">Are you sure, you want to save the data,
                                            Once saved cannot be Edited</Modal.Body>
                                        <Modal.Footer className="justify-content-center ">
                                            <Button onClick={CallSendStampsData} btnName={"Yes"} type={"submit"}></Button>
                                            <Button onClick={handleClose} btnName={"No"} type={"submit"}></Button>
                                        </Modal.Footer>
                                    </Modal>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div >

        </div >

    );
}

export default WithoutserialVendorDistribution;

