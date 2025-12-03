import React, { useEffect, useState } from 'react'
import Head from "next/head";
import Image from "next/image";
import { redirect } from 'next/dist/server/api-utils';
import { useRouter } from 'next/router';
import { CallingAxios, CheckStorageData, ShowAlert, ImageComponent, RedirectAction } from '../GenericFunctions';
import { Col, Container, Row } from 'react-bootstrap';
import { UseGetEmpAccess } from '../axios';
import { useAppDispatch } from '../redux/hooks';
import { LoginAction } from '../redux/commonSlice';
import CardEmp from './CardEmp';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { initialAccessFieldsDR, initialAccessFieldsFalse, initialAccessFieldsSRO } from '../MasterData';
// import { CheckStorageData, ImageComponent,ShowAlert } from '../GenericFunctions';
// import { Col, Row } from 'react-bootstrap';


const Dashboard = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [LoginDetails, setLoginDetails] = useState<any>({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "" })
    const [AccessFields, setAccessFields] = useState(initialAccessFieldsFalse);

    useEffect(() => {
        const ReadMemory = async () => {
            let Memory = CheckStorageData(["loginDetails"])
            let login = Memory[0];
            if (!login) {
                ShowAlert(false, "Invalid Login", "/", "4000");
            } 
            else {
                let NewField;
                if (login.role == "SRO") { NewField = initialAccessFieldsSRO }
                else if (login.role == "DR") { NewField = initialAccessFieldsDR; }
                else { NewField = await CallGetEmpAccess(Memory[0].EMPL_ID); }
                setAccessFields(NewField);
                login = { ...login, access: NewField }
                localStorage.setItem("loginDetails", JSON.stringify(login));
                setLoginDetails(login);
                dispatch(LoginAction(login));
            }
        }
        ReadMemory();
    }, [])



    const CallGetEmpAccess = async (id) => {
        let result = await CallingAxios(UseGetEmpAccess(id));
        if (result.status) {
            let AccessList = result.data;
            let tempDetails = { ...AccessFields }
            AccessList.map(x => {
                tempDetails[x.PRIVELEGE] = true;
            })
            return tempDetails;
        }
    }

    return (
        <div className='pageMainWrap innerpage'>
            <Head>
                <title>Dashboard - CARD</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>
            <div className="mainWrapper dashboardWidth">
                <Row className='mt-5 pt-3'>
                    <Col lg={8} md={12} xs={12} className='text-center'>
                        <div className='d-flex justify-content-center align-items-center flex-column'>
                            <div className='dash'>
                                <h3 className='mb-1'>Welcome {LoginDetails.EMPL_NAME} </h3>
                                <p>DASHBOARD COMING SOON...</p>
                            </div>
                            <Image alt='Image' width={500} height={450} src='/card/images/dashboard.svg' />
                        </div>
                    </Col>

                    <Col lg={4} md={12} xs={12}>
                        {/* <CardEmp LoginDetails = {LoginDetails}/>  */}
                        <Card className='userCard text-start'>
                            {/* <Card.Img variant="top" src="holder.js/100px180?text=Image cap" /> */}
                            <div className='d-flex empData m-2'>
                                <label>Role: {LoginDetails.role}</label>
                                <ImageComponent base64Data={LoginDetails.photo} radius={"0%"} width={120} height={120} />
                            </div>
                            <Card.Body>
                                <Card.Title style={{ fontWeight: "bold", color: "#274c77", }}>{LoginDetails.EMPL_NAME}</Card.Title>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                            {LoginDetails.role !== "IG" ?
                            <div>
                                <ListGroup.Item> <div className='d-flex empData'><label>Employee Id:</label><span>{LoginDetails.EMPL_ID}</span></div></ListGroup.Item>
                                <ListGroup.Item> <div className='d-flex empData'><label>SRO Name:</label><span>{LoginDetails.SR_NAME}</span></div></ListGroup.Item>
                                <ListGroup.Item> <div className='d-flex empData'><label>SRO Code:</label><span>{LoginDetails.SR_CODE}</span></div></ListGroup.Item>
                                </div>:null}
                                
                                {LoginDetails.role == "VSWS" ? <ListGroup.Item> <div className='d-flex empData'><label>Village Name    :</label><span style={{ fontWeight: "bold", marginLeft: "1rem", color: "#274c77" }}>{LoginDetails.VILLAGE_NAME}</span></div></ListGroup.Item> : null}
                                <ListGroup.Item style={{ height: "200px", overflowX: "hidden", overflowY: "auto" }}>
                                    <div className='d-flex empData'> <label>Access List</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}></span></div>
                                    <div className='d-flex empData'> <label>Anywhere Authorization:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.ANY_AUTH ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData'> <label>Assigning:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.ASSIGNING ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Cash Receipt:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.CASH_RECEIPT ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>CC:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.CC ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Employee:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.EMPLOYEE ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>e-KYC:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.EKYC ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Digital Sign:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.DIGITAL_SIGN ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>PAI-Digital Sign:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.PAI_DIGITAL_SIGN ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Duty Fee:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.DUTY_FEE ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Document Handover:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.DOC_HANDOVER ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>eSign:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.E_SIGN ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Endorsement & Bundling:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.ENDORSEMENT_BUNDLING ? "Yes" : "No"}</span></div>
                                    {/* <div className='d-flex empData' ><label>EKYC :</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.EC ? "Yes" : "No"}</span></div> */}
                                    <div className='d-flex empData' ><label>Manual Entry:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.MANUAL_ENTRY ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Market Value:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.MARKET_VALUE ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Post Manual Entry:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.POST_MANUAL_ENTRY ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Pending Document:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.PENDING_DOCUMENT ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Refuse Document:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.REFUSE_DOCUMENT ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Scan:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.SCAN ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Scrutiny:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.SCRUTINY ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Notify:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.NOTIFY ? "Yes" : "No"}</span></div>
                                    <div className='d-flex empData' ><label>Denotify:</label><span style={{ fontWeight: "bold", marginLeft: "1.5rem", color: "#274c77" }}>{LoginDetails?.access?.DENOTIFY ? "Yes" : "No"}</span></div>

                                </ListGroup.Item>

                                {/* <ListGroup.Item>{LoginDetails.EMPL_ID}</ListGroup.Item> */}
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
            </div>
            {/* <pre>{JSON.stringify(LoginDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(AccessFields, null, 2)}</pre> */}
        </div>
    )
}
export default Dashboard;
