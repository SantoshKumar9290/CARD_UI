import React, { useEffect, useState } from 'react'
import { CallingAxios, CheckStorageData, ShowAlert, Sort } from '../GenericFunctions';
import moment from 'moment';
import Head from "next/head";
import { Container, Row, Col } from 'react-bootstrap';
import TableDropDown from '../components/TableDropDown';
import TableSelectDate from '../components/TableSelectDate';
import Button from '../components/Button';
import { UseGetAvailableSRO, UseGetSROListbyDR, UseSignSRO, UsegetAssignedSro, UsesaveSR } from '../axios';
import { useAppSelector } from '../redux/hooks';
import { useRouter } from "next/router";

const AssignSRO = () => {
    let router = useRouter();
    let InitialLoginDetails = useAppSelector(state => state.common.loginDetails);
    const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);
    const [SRDetails, setSRDetails] = useState({ fromDate: "", toDate: "", availableSR: "", assignedSR: "", SR_CD: "" });
    const [availableSRO, setAvailableSRO] = useState([]);
    const [assignedSRO, setAssignedSRO] = useState([]);
    const [SROList, setSROList] = useState([]);
    const [showTable, setShowTable] = useState(false);
    const Loading = useAppSelector((state) => state.common.Loading);

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            if(Memory[0].Status != 'ITINER') {
            let login = Memory[0];
            setLoginDetails(login);
            if (login.role == "DR") {
                CallGetSRList(login.DR_CD)
            }
        }
        else {
            router.push("/pdeScrutinyList");
        }
        }
        setLoginDetails(Memory[0]);
    }, []);

    useEffect(() => {
        if (SRDetails.fromDate && SRDetails.toDate) {
            CallGetAvailableSRO();
            CallGetAssignedSRO();
            setShowTable(true);
        }
        else {
            setShowTable(false);
        }
    }, [SRDetails.fromDate, SRDetails.toDate]);

    const OnChange = (event) => {
        const { name, value } = event.target;

        if (name === 'fromDate') {
            setSRDetails({ ...SRDetails, [name]: value, toDate: '', availableSR: '', assignedSR: '' });
            setAssignedSRO([]);
            setAvailableSRO([]);
        } else if (name === 'toDate' && !SRDetails.fromDate) {
            ShowAlert(false, "Please select 'From Date' first", "");
        } else if (name === 'SR_CD') {
            setSRDetails({ ...SRDetails, fromDate: '', toDate: '', availableSR: '', assignedSR: '', SR_CD: value });
            setAssignedSRO([]);
            setAvailableSRO([]);
        } else {
            setSRDetails({ ...SRDetails, [name]: value });
        }
    };

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(Sort(result.data, "SR_NAME"))
        }
        else {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
    }

    const CallGetAvailableSRO = async () => {
        let data = {
            srCode: LoginDetails.role === "DR" ? SRDetails.SR_CD : LoginDetails.SR_CODE,
            fromDate: moment(SRDetails.fromDate).format("DD-MM-YYYY"),
            toDate: moment(SRDetails.toDate).format("DD-MM-YYYY"),
        }
        let result = await CallingAxios(UseGetAvailableSRO(data));
        if (result.status) {
            setAvailableSRO(result.data);
        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetAssignedSRO = async () => {
        let data = {
            srCode: LoginDetails.role === "DR" ? SRDetails.SR_CD : LoginDetails.SR_CODE,
            fromDate: moment(SRDetails.fromDate).format("DD-MM-YYYY"),
            toDate: moment(SRDetails.toDate).format("DD-MM-YYYY"),
        }
        let result = await CallingAxios(UsegetAssignedSro(data));
        if (result.status) {
            setAssignedSRO(result.data);
        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const handleAssignSro = async () => {
        if (SRDetails.availableSR) {
            const selectedSRO = availableSRO.find(sro => sro.EMPL_NAME === SRDetails.availableSR);

            if (selectedSRO) {
                const data = {
                    srCode: selectedSRO.SR_CODE,
                    empId: selectedSRO.EMPL_ID,
                    entryBy: LoginDetails.EMPL_NAME,
                    srName: LoginDetails.SR_NAME,
                    designation: selectedSRO.DESIGNATION,
                    subregistrarName: selectedSRO.EMPL_NAME,
                    fromDate: moment(SRDetails.fromDate).format("DD-MM-YYYY"),
                    toDate: moment(SRDetails.toDate).format("DD-MM-YYYY"),
                };

                try {
                    const signResult = await UseSignSRO(data);
                    if (signResult.status === false){
                        ShowAlert(false,signResult.message, "");
                    }
                    const result = await CallingAxios(UsesaveSR(data));
                    if (result.status && result.data) {
                            ShowAlert(true, result.message, "");
                            setAssignedSRO(e => [...e, data.subregistrarName]);
                            setAssignedSRO(e => e.filter(sro => sro.EMPL_NAME !== SRDetails.availableSR));
                            setSRDetails({ fromDate: "", toDate: "", availableSR: "", assignedSR: "", SR_CD: "" });
                        
                    } else {
                        ShowAlert(false, result.message, "");
                    }
                } catch (error) {
                    ShowAlert(false, error.message, "");
                }
            } else {
                ShowAlert(false, "Selected SRO not found in availableSROList", "");
            }
        } else {
            ShowAlert(false, "No Available SRO is Selected", "");
        }
    };

    const SROptions = SROList.map(option => ({
        ...option,
        SRNames: `${option.SR_CD} - ${option.SR_NAME}`
    })).sort((a, b) => a.SRNames.localeCompare(b.SRNames));

    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>SRO Of The Day</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div>
                    <div className="mainWrapper mt-2 mx-3">
                        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
                            <div className="pageTableContainer">
                                <div className="acknowledgement">
                                    <button className="active imaging px-2">SRO Of The Day</button>
                                </div>
                                <Container>
                                    <Row>
                                        <Col lg={4}></Col>
                                        <Col lg={4}>
                                            {LoginDetails?.role == "DR" ? <div className="my-3">
                                                <TableDropDown required={true} onChange={OnChange} options={SROptions} name={'SR_CD'} value={SRDetails.SR_CD} keyName={'SRNames'} label={'Select SRO'} errorMessage={''} keyValue={'SR_CD'} />
                                            </div> : null}
                                            <div className="mb-3">
                                                <TableSelectDate min={(moment(moment().toDate())).format("YYYY-MM-DD")} placeholder={''} required={true} onChange={OnChange} name={'fromDate'} errorMessage={''} label={'From Date'} value={SRDetails.fromDate} />
                                            </div>
                                            <div className="my-3">
                                                <TableSelectDate min={(moment(SRDetails.fromDate).format("YYYY-MM-DD"))} max={(moment(SRDetails.fromDate).add(30, 'days').format("YYYY-MM-DD"))} placeholder={''} required={true} onChange={OnChange} name={'toDate'} errorMessage={''} label={'To Date'} value={SRDetails.toDate} />
                                            </div>
                                            <div className="my-3">
                                                <TableDropDown required={true} onChange={OnChange} options={availableSRO} name={'availableSR'} value={SRDetails.availableSR} keyName={'EMPL_NAME'} label={'Available SRO'} errorMessage={''} keyValue={'EMPL_NAME'} />
                                            </div>
                                            {/* <div className="my-3">
                                                <TableDropDown required={false} onChange={OnChange} options={assignedSRO} name={'assignedSR'} value={SRDetails.assignedSR} keyName={'SUBREGISTRAR_NAME'} label={'Assigned SRO'} errorMessage={''} keyValue={'SUBREGISTRAR_NAME'} />
                                            </div> */}
                                            <div className="d-flex justify-content-center my-4">
                                                <Button btnName={"Assign"} type={"submit"} onClick={handleAssignSro} />
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row>
                                        {showTable && Loading.enable == false && (
                                            <div className='pageTableMain'>
                                                <div className="tableWithPagination table-responsive">
                                                    <table className="tableData listData tableheadBg table text-center">
                                                        <thead>
                                                            <tr>
                                                                <th>Employee ID</th>
                                                                <th>Assigned SRO</th>
                                                                <th>From Date</th>
                                                                <th>To Date</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {assignedSRO.length > 0 ? (
                                                                assignedSRO.map(item => (
                                                                    <tr key={item.SR_CODE}>
                                                                        <td>{item.EMPL_ID}</td>
                                                                        <td>{item.SUBREGISTRAR_NAME}</td>
                                                                        <td>{moment(item.FROM_DATE).format('DD-MM-YYYY')}</td>
                                                                        <td>{moment(item.TO_DATE).format('DD-MM-YYYY')}</td>
                                                                    </tr>
                                                                ))
                                                            ) : (
                                                                <tr>
                                                                    <td colSpan={7} className="text-center noDataText">
                                                                        <strong>No Data Found</strong>
                                                                    </td>
                                                                </tr>
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}
                                    </Row>
                                </Container>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <pre>{JSON.stringify(SRDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(LoginDetails, null, 2)}</pre> */}
        </>
    )
}

export default AssignSRO;