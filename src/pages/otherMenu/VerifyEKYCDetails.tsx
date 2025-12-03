import React, { useState, useEffect } from "react";
import { CaptureFingerPrint, CheckStorageData, encryptId, Loading, ShowAlert } from "../../GenericFunctions";
import Head from "next/head";
import { Col, Row } from "react-bootstrap";
import Button from "../../components/Button";
import TableInputText from "../../components/TableInputText";
import TableInputRadio from "../../components/TableInputRadio";
import { useAppSelector } from "../../redux/hooks";
import { IRISHIELDScan, IRISScan, startekPIDService } from "../../KycAxios";
import { get } from 'lodash';
import { AadharKycWithPID } from "../../axios";

const VerifyEKYCDetails = () => {
    const [loginDetails, setLoginDetails] = useState({
        SR_NAME: "",
        SR_CODE: "",
        DR_CD: "",
        role : "",
    });
    const [aadhar, setAadhar] = useState("");
    const [isIRIS, setIsIRIS] = useState("FINGER");
    const [showDetails, setShowDetails] = useState(false);
    const [aadharDetails, setAadharDetails] = useState(null)
    const Irisstatus = useAppSelector(state => state.KYC.IrisStatus);
    const startekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const startekDetails = useAppSelector(state => state.KYC.Startek_Details);
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);

    useEffect(() => {
        const checkLoginDetails = async () => {
            let memory = CheckStorageData(["loginDetails"]);
            if (!memory[0]) {
                ShowAlert(false, "Invalid Login", "/", "4000");
            } else {
                setLoginDetails(memory[0]);
            }
        };

        checkLoginDetails();
    }, []);

    const handleChange = (e) => {
        let value = e.target.value;
        if (!/^\d*$/.test(value) || value.length > 12) return;
        setAadhar(value);
    };

    const getPIDfromIRIS = async (aadhaar) => {
        Loading(true);
        if (Irisstatus.port) {
            const pidData = Irisstatus.msg === 'Iris (S) Connected' ? await IRISHIELDScan(Irisstatus.port) : await IRISScan(Irisstatus.port);
            if (pidData.status === false) {
                ShowAlert(false, pidData.message, '');
                Loading(false);
            } else if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                ShowAlert(false, 'IRIS capture failed', '');
                Loading(false);
            } else {
                CallAdharKYCVerification(pidData, aadhaar);
            }
        } else {
            ShowAlert(false, 'Please check IRIS device status', '');
            Loading(false);
        }
    }
    
    const getFingerPrintData = async (aadhaar) => {
        Loading(true);
        if (startekStatus === 'Startek Connected') {
            let result: any = await startekPIDService(startekDetails);
            if (result.status) {
                CallAdharKYCVerification(result.data, aadhaar);
            } else {
                ShowAlert(false, result.message, "");
                Loading(false);
            }
        } else {
            const pidData = await CaptureFingerPrint(MachineDetails);
            if (!pidData || !`${pidData}`.includes('errCode="0"')) {
                Loading(false);
                ShowAlert(false, 'Fingerprint Scanning Failed', '');
            }
            else {
                CallAdharKYCVerification(pidData, aadhaar)
            }
        }
    }
    
         const CallAdharKYCVerification = async (PidRes: any, aadhaar) => {
                let data: any = {
                    "aadharNumber": encryptId(`${aadhaar}`),
                    "pidData": btoa(PidRes)
                }
                const result = await AadharKycWithPID(data, isIRIS !== 'FINGER');
                if (result && !result.status) {
                    ShowAlert(false, result.message, "");
                    Loading(false);
                }
                else if (!result || result.status === 'Failure') {
                    ShowAlert(false, get(result ? result : {}, 'message', 'Aadhaar KYC data retrival failed'), '');
                    Loading(false);
                } else {
                    const info = result.userInfo;
                    let aadharData: any = {
                        "A_NAME": get(info, 'name', ''),
                        "CARE_OF": get(info, 'co', ''),
                        "GENDER": get(info, 'gender', ''),
                        "DOB": get(info, 'dob', ''),
                        "ADDRESS": `${info.house ? info.house : ''}, ${info.loc ? info.loc : ''}, ${info.street ? info.street : ''}, ${info.dist ? info.dist : ''}, ${info.state ? info.state : ''} - ${info.pc ? info.pc : ''}`,
                        "PHOTO": info.encodedPhoto
                    };
                    setAadharDetails(aadharData)
                    setShowDetails(true)
                    Loading(false);
                }
            }

    const handleSubmit = async () => {
        try {
            if (isIRIS === 'IRIS') 
                getPIDfromIRIS(aadhar);
            else 
                getFingerPrintData(aadhar);
        } catch (error) {
            ShowAlert(false, `Error fetching Aadhar details: ${error}`, '', 4000)
            console.error("Error fetching Aadhar details:", error);
        }
    };

    const handleBack = () => {
        setAadhar("");
        setIsIRIS("FINGER")
        setShowDetails(false)
    };

    return (
        <>
            <Head>
                <title>VERIFY E-KYC DETAILS - CARD</title>
                <meta name="description" content="Anywhere Document status" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>

            <div className={`pageMainWrap innerpage`}>
                <div className="mainWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Verify e-kyc Details</h4>
                        </div>
                        {
                            !showDetails 
                                ? 
                                    <div className="container mt-5" style={{ width: '30%' }}>
                                        <div className="justify-content-center my-2">
                                            <TableInputText
                                                name="aadharNo"
                                                value={aadhar}
                                                required={true}
                                                onChange={handleChange}
                                                errorMessage=""
                                                type="text"
                                                label="Aadhar Number"
                                                maxLength={12}
                                                autoComplete={false}
                                            />
                                        </div>
                                        <div className="d-flex justify-content-center my-2">
                                            <TableInputRadio 
                                                options={[
                                                    { 'label': 'IRIS', 'value': "IRIS" },
                                                    { 'label': 'Finger Print', 'value': "FINGER" },
                                                ]} 
                                                name='isIRIS' 
                                                onChange={(e) => setIsIRIS(e.target.value)} 
                                                keyName="label" 
                                                keyValue="value" 
                                                required={true} 
                                                defaultValue={isIRIS} 
                                            />
                                        </div>
                                         <div className="d-flex justify-content-center my-2">
                                            <Button
                                                type="button"
                                                btnName={"e-KYC"}
                                                onClick={handleSubmit}
                                                disabled={!(aadhar.length == 12)}
                                            />
                                        </div>
                                    </div>
                                :  
                                    <div className="mt-2">
                                        {aadharDetails && 
                                            <div className="container" style={{width: '60%'}}>
                                                <h4 className="my-2 py-2 text-center">Aadhar Details - <span style={{color: 'rgb(39, 76, 119)'}}>XXXX XXXX {aadhar.slice(-4)}</span></h4>
                                                <Row>
                                                    <Col lg={4} className="text-center pt-3">
                                                        {
                                                            aadharDetails.PHOTO 
                                                            ? 
                                                                <img
                                                                    src={`data:image/jpeg;base64,${aadharDetails.PHOTO || ''}`}
                                                                    alt="Photo"
                                                                    style={{ height: '120px', width: '120px', border: '1px solid rgb(39, 76, 119)'}}
                                                                />
                                                            :
                                                                <p>No Photo Available</p>                                                      
                                                        }
                                                    </Col>
                                                    <Col lg={8}>
                                                        <Row className="my-2">
                                                            <Col lg={3} className="fw-bold">Name</Col> 
                                                            <Col lg={9}>{aadharDetails.A_NAME}</Col>
                                                        </Row>
                                                        <Row className="my-2">
                                                            <Col lg={3} className="fw-bold">C/O</Col>
                                                            <Col lg={9}>{aadharDetails.CARE_OF}</Col>
                                                        </Row>
                                                        <Row className="my-2">
                                                            <Col lg={3} className="fw-bold">DOB</Col>
                                                            <Col lg={9}>{aadharDetails.DOB}</Col>
                                                        </Row>
                                                        <Row className="my-2">
                                                            <Col lg={3} className="fw-bold">Gender</Col>
                                                            <Col lg={9}>{aadharDetails.GENDER}</Col>
                                                        </Row>
                                                        <Row className="my-2">
                                                            <Col lg={3} className="fw-bold">Address</Col>
                                                            <Col lg={9}>{aadharDetails.ADDRESS}</Col>
                                                        </Row>
                                                    </Col>
                                                </Row>
                                            </div>
                                        }
                                        <div className="d-flex justify-content-center my-3">
                                            <Button type="button" btnName={"BACK"} onClick={handleBack} />
                                        </div>
                                    </div>
                        }
                    </div>
                </div>
            </div>
        </>
    );
};

export default VerifyEKYCDetails;