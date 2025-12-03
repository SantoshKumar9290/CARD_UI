import { Col, Row, Form, Button } from "react-bootstrap"
import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import React from "react";
import Stepper from "../components/Stepper";
import TableInputText from "../components/TableInputText";
import { AadharKycWithPID, UseGetDocHandoverNomineeDetails,UseGetParties, UseUpdateDocHandoverSaveButton, checkDocRuralStatus, getFinalDocBase64, getPreRequisiteData } from "../axios";
import { CalculateAge, CallUpdateCashApplicationStatus, CallingAxios, CaptureFingerPrint, ShowAlert,CheckStorageData, encryptId, openPdfInNewTab,decryptData,encryptData } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import { toBase64 } from "../util/CommonFunctions";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import Btn from '../components/Button';
import { useRouter } from "next/router";
import { startekPIDService, IRISScan } from "../KycAxios";
import { Modal } from "react-bootstrap";
import { QRCode } from "antd";
import styles2 from '../styles/pages/ekyc.module.scss';
import TableInputRadio from "../components/TableInputRadio";
import ButtonNew from "../components/Button";
import { CLAMAINT_CODES } from "../util/Constants";
import TableDropDown from "../components/TableDropDown";
import { User } from "@nextui-org/react";

const DocumentHandover = () => {
    const [selectDocumenthandoverDetails, setselectDocumenthandoverDetails] = useState({ SR_CODE: "", BOOK_NO: "", REG_YEAR: "", DOCT_NO: "", ACK_NO: "", ACK_YEAR: "", NOMINE_AADHAR: "", NOMINE_NAME: "", userInfo: {}, P_NAME: "", APP_ID: '' })
    const [selectedOption, setSelectedOption] = useState("S/o");
    const [LoginData, setLoginData] = useState({});
    const [NomineeList, setNomineeList] = useState([])
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const Loading = useAppSelector((state) => state.common.Loading);
    const [UserDetails, setUserDetails] = useState({ name: "", relationType: "", relation: "", age: "", address: "", photo: "" })
    const handleOptionClick = (event) => { setSelectedOption(event.target.textContent); };
    const startekStatus = useAppSelector(state => state.KYC.Startek_Status);
    const startekDetails = useAppSelector(state => state.KYC.Startek_Details);
    const [showButton, setShowButton] = useState<any>(false);
    const Irisstatus = useAppSelector(state => state.KYC.IrisStatus);
    const [deviceType, setDeviceType] = useState('FINGER');
    const [facialQRData, setFacialQRData] = useState(null);
    const [showEKYCModal, setShowEKYCModal] = useState(false);
    const [userList, setUserList] = useState([]);


    const router = useRouter();

    useEffect(() => {
        loadEKYCDetails();
    }, []);


    const loadEKYCDetails = async () => {
        let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"]);
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginData(Memory[0]);
            if (!Memory[1]) {
                ShowAlert(false, "Please Select Application", "/documentHandoverLanding");
            } else {
                let data: any = Memory[1];
                if (data) {
                    setselectDocumenthandoverDetails(data);
                }
                let result = await checkDocRuralStatus({
                    srCode: data.SR_CODE,
                    bookNo: data.BOOK_NO,
                    regYear: data.REG_YEAR,
                    docNo: data.DOCT_NO
                });
                if (result.status) {
                    setShowButton(result);
                }
                CallNomineeDetails(data);
            }
        }
    };

    const handleCloseEKYCModal = () => {
        setShowEKYCModal(false);
        setDeviceType('FINGER');
        setFacialQRData(null);
        if (deviceType === 'FACIAL') {
            loadEKYCDetails();
        }
    };
    const [show1, setshow1] = useState(false)
    const [display, setdisplay] = useState(false);
    const [inputs, setinputs] = useState({
        idtype: "",
        idnumber: "",
        name: "",
        age: "",
        relationName: "",
        phoneNumber: "",
        address: "",
        csYear: "",
        csNumber: "",
        ackYear: "",
        ackNumber: "",
        docNumber: "",
        year: "",
        bookNo: "",
    })

    const redirectToPage = (location: string) => {
        setTimeout(() => {
            router.push({
                pathname: location,
            })
        }, 0)
    }

    const callPrerequisite = async () => {
        let d: any = CheckStorageData(["SelectedPendingAssign"]);
        let result = await CallingAxios(getPreRequisiteData({ srCode: d[0].SR_CODE, bookNo: d[0].BOOK_NO, regYear: d[0].REG_YEAR, docNo: d[0].DOCT_NO, lpmSchedules: showButton.lpmSchedules, AdangalSchedules: showButton.AdangalSchedules }));
        if (result.status) {
            localStorage.setItem('preData', JSON.stringify(result));
            redirectToPage('/otherMenu/MutationCertificate');
        } else {
            ShowAlert(false, result.message, "");
        }
    }
    const CallNomineeDetails = async (data) => {
         let response :any = await CallingAxios(UseGetParties({
            sr_code: data.SR_CODE,
            book_no: data.BOOK_NO,
            reg_year: data.REG_YEAR,
            doct_no: data.DOCT_NO}))
        const filteredData = response.data.filter(item => CLAMAINT_CODES.includes(item.CODE.split('-')[0]));
        setUserList(filteredData);
        let result: any = await CallingAxios(UseGetDocHandoverNomineeDetails(data));
        if (result.status) {
            let length = result.data.length - 1
            if (result.data.length > 0 && result.data[0].NOMINE_AADHAR) {
            setNomineeList(result.data);
            } else {
            setNomineeList([]);
            }            
            if(result.data.length > 0 && result.data[0].NOMINE_AADHAR) {
            setselectDocumenthandoverDetails({ ...data, NOMINE_AADHAR: result.data[0].NOMINE_AADHAR, NOMINE_NAME: result.data[0].NOMINE_NAME })
            }
            const eligible = result.data.find((item) => item.DOC_HANDOVER === 'Y' && item.DOC_HANDOVER_TIME);
            if (eligible) {
                CallUpdateCashApplicationStatus(
                    data,
                    "Status Update Failed",
                    "H",
                    "Document Handover Process Completed Successfully",
                    "/documentHandoverLanding"
                );
            }
        }
        else { ShowAlert(false, result.message, ""); }
    }

    // const LoginProcess = async (aadharNo) => {
    //     setshow1(true);
    // if(Irisstatus.port){
    //     const pidData = Irisstatus.msg === 'Iris (S) Connected' ? await "": await IRISScan(Irisstatus.port);
    // if(pidData.status === false){
    //     ShowAlert(false, pidData.message, '');
    //     Loading(false);
    // } else if(!pidData || !`${pidData}`.includes('errCode="0"')){
    //     ShowAlert(false, 'IRIS capture failed', '');
    //     // Loading(false);
    // } else {
    //     CallAdharKYCVerification(pidData, aadharNo );
    // }
    // } else {
    //     ShowAlert(false, 'Please check IRIS device status', '');
    //     Loading(false);
    // }

    // }

    const LoginProcess = async (aadharNo, deviceType) => {
        try {
            if (deviceType === 'FACIAL') {
                return;
            }
            // Fingerprint
            if (deviceType === 'FINGER') {
                if (startekStatus === 'Startek Connected' && Irisstatus.port === 0) {
                    const result = await CallingAxios(startekPIDService(startekDetails));
                    if (result) {
                        await CallAdharKYCVerification(result.data, aadharNo, false);
                    } else {
                        ShowAlert(false, result.message || 'Startek capture failed', "");
                        setshow1(false);
                    }
                    return;
                }
                const result = await CallingAxios(CaptureFingerPrint(MachineDetails));
                if (result && `${result}`.includes('errCode="0"')) {
                    await CallAdharKYCVerification(result, aadharNo, false);
                } else {
                    ShowAlert(false, 'Fingerprint Scanning Failed', '');
                    setshow1(false);
                }
            }
            // IRIS
            if (deviceType === 'IRIS') {
                if (Irisstatus.port !== 0) {
                    const pidData = Irisstatus.msg === 'Iris (S) Connected' ? "" : await IRISScan(Irisstatus.port);
                    if (!pidData || pidData.status === false || !`${pidData}`.includes('errCode="0"')) {
                        ShowAlert(false, pidData?.message || 'IRIS capture failed', '');
                        setshow1(false);
                    } else {
                        await CallAdharKYCVerification(pidData, aadharNo, true);
                    }
                } else {
                    ShowAlert(false, 'IRIS device not connected or invalid port', '');
                    setshow1(false);
                }
            }
        } catch (err) {
            console.error("LoginProcess Error:", err);
            ShowAlert(false, 'Unexpected error during biometric verification', '');
            setshow1(false);
        }
    };

    const CallAdharKYCVerification = async (PidRes: any, aadharNo, ISiris) => {
        let data: any = {
            "aadharNumber": encryptId(`${aadharNo}`),
            "pidData": btoa(PidRes)
        }
        let Result = await CallingAxios(AadharKycWithPID(data, ISiris));
        if (Result && !Result.status) {
            ShowAlert(false, Result.message, "");
            setshow1(false);
        }
        else if (Result.status == "Failure") {
            ShowAlert(false, "Biometric Data Did Not Matched ", "");
            setshow1(false);
        }
        else {
            let data = Result.userInfo
        const selectedUser = NomineeList.length === 0 ? userList.find(user => user.NAME?.replace(/\s+/g, ' ').trim().toLowerCase() === selectDocumenthandoverDetails.NOMINE_NAME) : '';
        setselectDocumenthandoverDetails({ ...selectDocumenthandoverDetails, userInfo: Result.userInfo, NOMINE_AADHAR:aadharNo, NOMINE_NAME:selectedUser.NAME  || NomineeList[0].NOMINE_NAME });
        setUserDetails({ ...UserDetails, name: data.name, age: data.dob, relation: data.co, address: data.house + "," + (data.po ? data.po : "") + (data.lm ? data.lm : "") + "," + (data.loc ? data.loc : "") + (data.subdist ? data.subdist : "") + "," + data.state + "," + data.pc, photo: data.encodedPhoto })
            setshow1(true)
            setdisplay(true)
        }
    }

    const FinalSubmit = async () => {
        let data = {
            sr_code: selectDocumenthandoverDetails.SR_CODE,
            book_no: selectDocumenthandoverDetails.BOOK_NO,
            doct_no: selectDocumenthandoverDetails.DOCT_NO,
            reg_year: selectDocumenthandoverDetails.REG_YEAR,
            ...(NomineeList.length === 0 && {
            AADHAR: selectDocumenthandoverDetails.NOMINE_AADHAR,
            NAME: selectDocumenthandoverDetails.NOMINE_NAME || "",
      })
        }
        let result = await UseUpdateDocHandoverSaveButton(data);
        if (result.status) { CallUpdateCashApplicationStatus(selectDocumenthandoverDetails, "Status Update Failed", "H", "Document Handover Process Completed Successfully", "/documentHandoverLanding") }
        else { ShowAlert(false, result.message, ""); }
    }
    const ImageComponent = ({ base64Data }) => {
        const imageUrl = `data:image/png;base64,${base64Data}`;

        return <Image src={imageUrl} alt="Base64 Image" width={150} height={150} />;
    };

    const getB64Doc = async () => {
        let data = {
            sroCode: selectDocumenthandoverDetails.SR_CODE,
            bookNo: selectDocumenthandoverDetails.BOOK_NO,
            documentNo: selectDocumenthandoverDetails.DOCT_NO,
            registedYear: selectDocumenthandoverDetails.REG_YEAR,
            applicationId: selectDocumenthandoverDetails.APP_ID
        };
        let result = await CallingAxios(getFinalDocBase64(data));
        if(result.status){
            let base64Data = result.data.dataBase64;
            openPdfInNewTab(base64Data);
        } else {
            ShowAlert(false, result.message, "");
        }
    }
    const dropdownOptions = [
        ...userList.map(user => ({
          NOMINE_NAME: user.NAME?.replace(/\s+/g, ' ').trim().toLowerCase(),
          label: `${user.NAME?.replace(/\s+/g, ' ').trim().toLowerCase()}`,
        })),
      ];
      const onChange = (e) => {
        const selectedName = e.target.value?.replace(/\s+/g, ' ').trim().toLowerCase();
        const selectedUser = userList.find(user => user.NAME?.replace(/\s+/g, ' ').trim().toLowerCase() === selectedName);
        setselectDocumenthandoverDetails({...selectDocumenthandoverDetails, NOMINE_AADHAR:  selectedUser ?  selectedUser.AADHAR :'', NOMINE_NAME: selectedName,});
      }; 

    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <Head>
                        <title>Document Handover - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div style={{ width: "100%" }}>
                        <div className="mainWrapper TabWrapper">
                            <div className="wrapperInner pageTableMain">
                                <div>
                                    <div className="acknowledgement">
                                        <button className="active partyDetails">Document Handover</button>
                                    </div>
                                    <div>
                                        {
                                            showButton && <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '8px', marginTop: '-16px' }}><Btn btnName="Mutation Report" onClick={callPrerequisite} type="button" outlined={true} /></div>
                                        }
                                        <Row >
                                            <Col lg={2} md={2} xs={1} className="mb-3"></Col>

                                            <Col lg={3} md={2} xs={12} className="mb-3 ">
                                                <TableInputText type="text" name="dropdownValue" value={selectDocumenthandoverDetails.P_NAME} label={"Presenter Name"} required={true} disabled={true} onChange={undefined} dot={false} errorMessage={""} />
                                            </Col>
                                            <Col lg={3} md={2} xs={12} className="mb-3 ">
                                                <TableInputText type="number" name="dropdownValue" value={selectDocumenthandoverDetails.BOOK_NO} label={"Book No"} required={true} disabled={true} onChange={undefined} dot={false} errorMessage={""} />
                                            </Col>
                                            <Col lg={2} md={2} xs={12} className="mb-3">
                                                <TableInputText type="number" name="csyear" value={selectDocumenthandoverDetails.REG_YEAR} label={"CS Year"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                            </Col>
                                            {/* <Col lg={2} md={2} xs={12} className="mb-3 ">
                                            <TableInputText type="number" name="dropdownValue" value={selectDocumenthandoverDetails.REG_YEAR} label={"year"} required={true} disabled={true} onChange={undefined} dot={false} errorMessage={""} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3 ">
                                            <TableInputText type="number" name="Doc number" value={selectDocumenthandoverDetails.DOCT_NO} label={"Doc No"} required={false} disabled={true} onChange={undefined} errorMessage={""} />
                                        </Col> */}
                                            {/* <Col lg={1} md={2} xs={4} className="mb-3">
                                        </Col>
                                        <Col lg={1} md={2} xs={4}>
                                        </Col> */}
                                        </Row>
                                        <hr />
                                        <Row >
                                            <Col lg={2} md={2} xs={2}></Col>
                                            <Col lg={6} md={6} xs={12} className="justify-content-start">
                                                <p className="text-color">
                                                    Basic Details
                                                </p>
                                            </Col>
                                        </Row>
                                        <Row className="justify-content-center">
                                            <Col lg={2} md={2} xs={1} className="mb-3"></Col>

                                            <Col lg={3} md={2} xs={12} className="mb-3">
                                                <TableInputText type="number" name="Ack number" value={selectDocumenthandoverDetails.ACK_NO} label={"Ack No"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                            </Col>
                                            <Col lg={3} md={2} xs={12} className="mb-3">
                                                <TableInputText type="number" name="csnumber" value={selectDocumenthandoverDetails.DOCT_NO} label={"CS Number"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                            </Col>
                                            <Col lg={2} md={2} xs={12} className="mb-3">
                                                <TableInputText type="number" name="Ack Year" value={selectDocumenthandoverDetails.ACK_YEAR} label={"Ack Year"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                            </Col>
                                            <Col lg={1} md={2} xs={4} className="mb-3">
                                            </Col>
                                            <Col lg={1} md={2} xs={4}>
                                            </Col>
                                        </Row>
                                        <hr />
                                        <Row>
                                            <Col lg={2} md={2} xs={12}></Col>
                                            <Col lg={3} md={4} xs={12} className="justify-content-center">
                                                <p className="text-color">
                                                    Nominee Details
                                                </p>
                                            </Col>
                                        </Row>
                                        <Row >
                                            <Col lg={2} md={2} xs={1} className="mb-3"></Col>
                                            {/* <Col lg={6} md={6} xs={12} className="mb-3"> */}
                                            {/* <Row> */}
                                            <Col lg={3} md={4} xs={12} className="mb-3">
                                                      {(NomineeList.length === 0 )? (  <TableDropDown required={true} onChange={onChange} options={dropdownOptions} name={"NOMINE_NAME"} value={selectDocumenthandoverDetails.NOMINE_NAME} keyName='label' label={"Nominee Name"} errorMessage={''} disabled={UserDetails.name.length > 0} keyValue={''} />
                                                ) : (<TableInputText type="number" name="NOMINE_AADHAR" value={selectDocumenthandoverDetails.NOMINE_AADHAR} label={"Nominee Aadhar"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                                )}
                                            </Col>
                                            <Col lg={3} md={4} xs={12} className="mb-3">
                                                       {(NomineeList.length === 0 )? ( <TableInputText type="number" name="NOMINE_AADHAR" value={selectDocumenthandoverDetails.NOMINE_AADHAR } label={"Nominee Aadhar"} errorMessage={""} required={false} disabled={true} onChange={onChange} />
                                                 ) : (<TableInputText type="text" name="NOMINE_NAME" value={selectDocumenthandoverDetails.NOMINE_NAME} label={"Nominee Name"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                          )}
                                                    </Col>
                                            <Col lg={2} md={4} xs={12} className="mb-3">
                                                <button className={show1 ? "redbuttonclass-disable" : "redbuttonclass"} hidden={!selectDocumenthandoverDetails.NOMINE_AADHAR} onClick={() => setShowEKYCModal(true)}>e-KYC</button>
                                                {/* <button className={"Result && !Result.status" ? "greenbuttonclass" : show1 ? "redbuttonclass-disable" : "redbuttonclass"} onClick={clickFunction1}>e-KYC</button> */}
                                            </Col>
                                            {/* </Row> */}
                                            {/* </Col> */}
                                        </Row>
                                        {display && <div>
                                            <hr />
                                            <Row>
                                                <Col lg={2} md={2} xs={12}></Col>
                                                <Col lg={3} md={4} xs={12} className="justify-content-center">
                                                    <p className="text-color">
                                                        Nominee Aadhar Details
                                                    </p>
                                                </Col>
                                            </Row>
                                            <Row >
                                                <Col lg={2} md={2} xs={1} className="mb-3"></Col>
                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                    <Row>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="name" value={UserDetails.name} label={"Name"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            {/* <div className="input-group">
                                                            <button
                                                                className="btn btn-outline-secondary dropdown-toggle "
                                                                type="button"
                                                                data-bs-toggle="dropdown"
                                                                aria-expanded="false"
                                                                style={{ color: "#4D4D4D", borderRadius: "12px 0px 0px 12px", borderColor: "#6096BA", backgroundColor: "#F6F9FB" }}
                                                            >
                                                                {selectedOption}
                                                            </button>
                                                            <ul className="dropdown-menu">
                                                                <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>S/o</a></li>
                                                                <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>D/o</a></li>
                                                                <li><a className="dropdown-item" href="#" onClick={handleOptionClick}>W/o</a></li>
                                                            </ul>
                                                            <Form.Floating>
                                                                <Form.Control
                                                                    id="floatingInputCustom"
                                                                    type="text"
                                                                    placeholder="Relation Name"
                                                                    className="form-control"
                                                                    value={UserDetails.relation }
                                                                />
                                                                <label htmlFor="floatingInputCustom">
                                                                    Relation Name
                                                                </label>
                                                            </Form.Floating>
                                                        </div> */}
                                                            <TableInputText type="text" name="relation" value={UserDetails.relation} label={"Relation Name"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="age" value={CalculateAge(UserDetails.age)} label={"Age"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={8} md={8} xs={12}>
                                                            <TableInputText type="text" name="address" value={UserDetails.address} label={"Address"} errorMessage={""} required={false} disabled={true} onChange={undefined} />
                                                        </Col>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            {/* <TableInputText type="number" name="phonenumber" value={inputs.phoneNumber} label={"Phone Number"} errorMessage={""} required={false} disabled={false} onChange={undefined} /> */}
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col lg={3} md={2} xs={4} className="float-end">
                                                    {/* <div className="partydetails-image-box"> */}
                                                    {/* {show1 ? <Image src={`data:image/jpeg;base64,${btoa(UserDetails.photo)}`} />: null} */}
                                                    <ImageComponent base64Data ={UserDetails.photo}/>
                                                {/* </div> */}
                                            </Col>
                                        </Row>
                                        <Row className="py-2">
                                            <Col lg={4} md={4} xs={2}>
                                                <button className="bluebuttonclass" onClick={getB64Doc}>Final Document</button>
                                            </Col>
                                            <Col lg={2} md={2} xs={4}>
                                                <button className="bluebuttonclass" onClick={() => { FinalSubmit() }}>Save</button>
                                            </Col>
                                        </Row>
                                    </div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div></div>
                <Modal
                    show={showEKYCModal}
                    onHide={() => { handleCloseEKYCModal(); }}
                    centered
                    className={`${styles2.modalDiv}`}
                >
                    <Modal.Header closeButton>
                        <Modal.Title>Select Device Type</Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        <div className="form-group">
                            <TableInputRadio
                                options={[
                                    { label: 'IRIS', value: 'IRIS' },
                                    { label: 'Finger Print', value: 'FINGER' },
                                    //{ label: 'Facial', value: 'FACIAL' }
                                ]}
                                name="deviceType"
                                onChange={(e) => {
                                    const selected = e.target.value;
                                    setDeviceType(selected);

                                    if (selected === 'FACIAL') {
                                        const loginDetails = JSON.parse(localStorage.getItem('loginDetails'));
                                        const qrPayload = {
                                            SR_CODE: selectDocumenthandoverDetails.SR_CODE,
                                            BOOK_NO: selectDocumenthandoverDetails.BOOK_NO,
                                            REG_YEAR: selectDocumenthandoverDetails.REG_YEAR,
                                            DOCT_NO: selectDocumenthandoverDetails.DOCT_NO,
                                            AADHAR: selectDocumenthandoverDetails.NOMINE_AADHAR,
                                            EMPL_NAME: loginDetails?.EMPL_NAME || ''
                                        };
                                        setFacialQRData(qrPayload);
                                    } else {
                                        setFacialQRData(null);
                                    }
                                }}
                                keyName="label"
                                keyValue="value"
                                required={false}
                                defaultValue={deviceType}
                            />
                        </div>
                        {deviceType === 'FACIAL' && facialQRData && (
                            <div className="justify-content-center mt-3">
                                <QRCode value={JSON.stringify(facialQRData)} size={250} />
                                {/* <p className="mt-2">Scan this QR code on the facial device</p> */}
                            </div>
                        )}
                    </Modal.Body>
                    <Modal.Footer className="justify-content-center">
                        {deviceType !== 'FACIAL' && <ButtonNew
                            btnName="Capture"
                            onClick={() => {
                                LoginProcess(selectDocumenthandoverDetails.NOMINE_AADHAR, deviceType);
                                setShowEKYCModal(false);
                            }}
                            type="button" />}
                        <ButtonNew
                            btnName="Cancel"
                            onClick={() => { handleCloseEKYCModal(); }}
                            type="button"
                        />

                    </Modal.Footer>
                </Modal>
                {/* <pre>{JSON.stringify(selectDocumenthandoverDetails, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(UserDetails, null, 2)}</pre> */}
                {/* <pre>{JSON.stringify(NomineeList, null, 2)}</pre> */}
            </div>
        </div>
    );
};
export default DocumentHandover;