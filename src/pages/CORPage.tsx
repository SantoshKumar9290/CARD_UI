import { useRouter } from "next/router"
import { useEffect, useMemo, useState } from "react";
import styles from '../styles/common.module.scss';
import styles2 from '../styles/pages/ekyc.module.scss';
import Button from "../components/Button";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { getEkycListByAadhaarNumbers, getSROsList, resetEKYCListData, resetSroList, setGetUsersReqParams } from "../redux/docUsersSlice";
import Image from "next/image";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, Loading, ShowAlert, decryptId } from "../GenericFunctions";
import { getCORCert, getESignBase64, onClickOfEsignWithoutBundle } from "../axios";
import { Col, Modal, Row } from "react-bootstrap";
import { DOC_STATUS } from "../util/Constants";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import TableInputRadio from "../components/TableInputRadio";
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown";
import MutationCertificateModal from "../components/MutationCertificateModal";

const CORPage = () => {

    const router = useRouter();
    // const [activeTab, setActiveTab] = useState(0);
    const [xmlValue, setXMLValue] = useState('');
    const [show, setShow] = useState(false);

    // const tabHeaders = ['SRO'];
    const getUsersReqParams = useAppSelector(state => state.docUsers.getUsersReqParams);
    const loading = useAppSelector((state) => state.common.Loading);
    const sroList = useAppSelector(state => state.docUsers.sroList);
    const sroListLoading = useAppSelector(state => state.docUsers.sroListLoading);
    const getEkycDataList = useAppSelector(state => state.docUsers.getEkycDataList);
    const getEkycDataLoading = useAppSelector(state => state.docUsers.getEkycDataLoading);
    const [isIRIS, setIsIRIS] = useState("FINGER");
    const [showModal, setShowModal] = useState<any>(false);
    const [corFile, setCORFile] = useState(false);
    const [selectedSRO, setSelectedSRO] = useState<any>({
        'SUBREGISTRAR_NAME': ''
    });
    const [esignUrl, setEsignUrl] = useState("");
    const [FieldName, setFieldName] = useState("esignRequest");
    const igrsEsign = true;

    const handleClose2 = () => setShowModal(false);
    const handleShow2 = (ob) => setShowModal(ob);

    const dispatch = useAppDispatch();

    const redirect = (path) => {
        setTimeout(() => {
            router.push(`/${path}`);
        }, 0);
    }

    useEffect(() => {
        if (Object.keys(getUsersReqParams).length) {
            dispatch(getSROsList(getUsersReqParams.SR_CODE));
            dispatch(getEkycListByAadhaarNumbers(getUsersReqParams));
        } else { redirect('CORList') }

        return () => {
            dispatch(setGetUsersReqParams({}));
            dispatch(resetSroList());
            dispatch(resetEKYCListData());
        }
    }, []);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(() => {
        if (sroListLoading || getEkycDataLoading) {
            if (!loading.enable) {
                Loading(true);
            }
        } else {
            if (loading.enable) {
                Loading(false);
            }
        }
    }, [sroListLoading, getEkycDataLoading]);

    useEffect(() => {
        if (xmlValue) {
            if (igrsEsign) {
                let ID: any = document.getElementById('igrs_input');
                ID.click();
            } else {
                let ID = document.getElementById('xmlInput');
                ID.click();
            }
        }
    }, [xmlValue])

    const generateFile = async () => {
        let data = {
            'sroCode': getUsersReqParams.SR_CODE,
            'bookNo': getUsersReqParams.BOOK_NO,
            'documentNo': getUsersReqParams.DOCT_NO,
            'registedYear': getUsersReqParams.REG_YEAR,
            'registrarType': selectedSRO.DESIGNATION,
            'registrarName': selectedSRO.SUBREGISTRAR_NAME

        }
        let result = await CallingAxios(getCORCert(data));
        if (result.status) {
            setCORFile(true);

        } else {
            ShowAlert(false, result.message, "");
        }
    }

    const getESignData = async (userData: any) => {
        Loading(true);
        handleClose2();
        let data: any = {
            'sroCode': getUsersReqParams.SR_CODE,
            'bookNo': getUsersReqParams.BOOK_NO,
            'documentNo': getUsersReqParams.DOCT_NO,
            'registedYear': getUsersReqParams.REG_YEAR,
            'code': 'OF',
            'authmode': isIRIS === 'FINGER' ? 2 : 3,
            'name': userData.SUBREGISTRAR_NAME,
            'location': CheckStorageData(['loginDetails'])[0].SR_NAME,
            'igrsEsign': igrsEsign,
            'isCertficateOfRegistrationEsign': true,
            'applicationId': JSON.parse(localStorage.getItem('SelectedPendingEsign')).APP_ID,
            'emplId': userData.EMPL_ID
        };
        if (data.code === 'OF') {
            data['emplId'] = userData.EMPL_ID;
        }
        let ar = CheckStorageData(["SelectedPendingEsign"]);
        const result: any = ar[0].DOC_BUNDLE === 'Y' ? await getESignBase64(data) : await onClickOfEsignWithoutBundle(data);
        //     if (result.message) {
        //         ShowAlert(false, result.message, '');
        //     } else {
        //         if(igrsEsign){
        //             let a:any  = decryptId(result.data.data);
        //             a = JSON.parse(a);
        //             data.txnid = a.rrn;
        //             setXMLValue(result.data.data);
        //         } else {
        //             console.log(result)
        //             data.rrn = result.data.data.rrn;
        //             data.txnid = result.data.data.txnid;
        //             setXMLValue(atob(result.data.data.esignrequest));
        //         }
        //         localStorage.setItem('esignData', JSON.stringify(data));

        //     }

        //     Loading(false);
        // }
        if (result.message) {
            ShowAlert(false, result.message, '');
        } else {
            console.log("API RESP =", result);
            let r2 = {...result.data};
            r2.esignRequestData="some data";
            // window.alert(JSON.stringify(r2));
            // window.alert(JSON.stringify(result.data,null,2));
            if (ar[0].DOC_BUNDLE === 'Y') {
                if (igrsEsign) {
                    let a: any = decryptId(result.data.data.esignRequestData);
                    a = JSON.parse(a);
                    data.txnid = a.rrn;
                    console.log("url = ", result.data.data.esignPostUrl);

                    setEsignUrl(result.data.data.esignPostUrl);
                    setXMLValue(result.data.data.eSignRequest);
                    // setTimeout(() => {
                    //     let ID:any = document.getElementById('igrs_input');
                    //     alert(result.data.data);
                    //     alert(`${xmlValue}`);
                    //     ID.click();
                    // }, 0);
                } else {
                    // console.log(result)
                    data.rrn = result.data.data.rrn;
                    data.txnid = result.data.data.txnid;
                    setXMLValue(atob(result.data.data.esignrequest));
                    // setTimeout(() => {
                    //     let ID = document.getElementById('xmlInput');
                    //     ID.click();
                    // }, 0)
                }
            } else {
                if (igrsEsign) {
                    setEsignUrl(result?.data?.data?.esignPostUrl);
                    setXMLValue(result?.data?.data?.eSignRequest);
                    data.txnid = result?.data?.data?.txnid;
                    setFieldName(result?.data?.data?.fieldName);
                } else {
                    data.txnid = result?.data?.txnid;
                    setXMLValue(atob(result?.data?.eSignRequest));
                    setFieldName(result?.data?.data?.fieldName);
                }
            }
            localStorage.setItem('esignData', JSON.stringify(data));

        }
        Loading(false);
    }

    const logicToShowSave = (EList) => {
        const officerCheck = !!EList.filter(e => e.COR_ESIGN === 'Y').length;

        return officerCheck;
    }

    const showSave = useMemo(() => logicToShowSave(getEkycDataList), [getEkycDataList]);

    useEffect(() => {
        if (show) {
            window.open(`${process.env.FILES_URL}/files/${getUsersReqParams.SR_CODE}/${getUsersReqParams.BOOK_NO}/${getUsersReqParams.DOCT_NO}/${getUsersReqParams.REG_YEAR}/${showSave ? 'signedCertificateOfRegistration' : 'certificateOfRegistration'}.pdf`, '_blank');
            setTimeout(() => {
                handleClose();
            }, 0)
        }
    }, [show, showSave])
    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <MyVTab />
            <Modal show={!!showModal} onHide={handleClose2} centered={true} className={`${styles2.modalDiv}`}>
                <Modal.Header closeButton>
                    <Modal.Title>Device Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    {
                        !!showModal && <div className={styles2.formstyle}>
                            <TableInputRadio options={[
                                { 'label': 'IRIS', 'value': "IRIS" },
                                { 'label': 'Finger Print', 'value': "FINGER" }]} name='isIRIS' onChange={(e) => setIsIRIS(e.target.value)} keyName="label" keyValue="value" required={false} defaultValue={isIRIS} />
                            <div className={styles2.buttonDiv}>
                                <Button btnName="Capture" onClick={() => {
                                    getESignData({ ...showModal });

                                }} type="button" />
                                <Button btnName="Cancel" onClick={handleClose2} type="button" />
                            </div>
                        </div>
                    }
                    <div>

                    </div>
                </Modal.Body>
            </Modal>
            <div style={{ width: '100%' }}>
                <MyTab />
                <div className={`pageMainWrap innerpage ${loading.enable ? styles.disableContainer : ''}`} style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <h4>eSign</h4>
                            </div>
                            <Row className="m-3">
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputText type="number" name="csnumber" value={getUsersReqParams.DOCT_NO} label={"CS Number"} required={true} disabled={true} onChange={() => { }} errorMessage={""} />
                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputText type="number" name="DocumentYear" value={getUsersReqParams.REG_YEAR} label={"Document Year"} required={true} disabled={true} onChange={() => { }} errorMessage={""} />
                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputText type="number" name="BookNo" value={getUsersReqParams.BOOK_NO} label={"Book No."} required={true} disabled={true} onChange={() => { }} errorMessage={""} />
                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputText type="number" name="RegYear" value={getUsersReqParams.REG_YEAR} label={"Reg Year"} required={true} disabled={true} onChange={() => { }} errorMessage={""} />
                                </Col>
                            </Row>
                            <Row className="m-3">
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableDropDown options={sroList} name={"SUBREGISTRAR_NAME"} keyName={"SUBREGISTRAR_NAME"} keyValue={"SUBREGISTRAR_NAME"} label={"Sub Registrar Name"} errorMessage={""} disabled={corFile} value={selectedSRO.SUBREGISTRAR_NAME} required={true} onChange={(e) => {
                                        setSelectedSRO(e.target.value ? sroList.filter(s => s.SUBREGISTRAR_NAME === e.target.value)[0] : { 'SUBREGISTRAR_NAME': '' });
                                    }} />
                                </Col>
                            </Row>
                            <div className={styles2.buttonDiv}>
                                <Button btnName="Back" onClick={() => { redirect('/CORList') }} type='button' color="#4D4D4D" />
                                {
                                    (corFile || showSave) ? <>
                                        <Button btnName="Preview" onClick={handleShow} type='button' />
                                        {showSave ? <Button btnName="Save" onClick={() => {
                                            CallUpdateCashApplicationStatus(getUsersReqParams, 'Status Update Failed', DOC_STATUS.DOC_COR, 'Status Update Successfull', '/CORList')
                                        }} type="button" color="#28a745" /> : <Button btnName="eSign" onClick={() => {
                                            handleShow2({ ...selectedSRO })
                                        }} type="button" color="#8B0000" />}
                                    </> :
                                        selectedSRO.SUBREGISTRAR_NAME ? <Button btnName="Generate" onClick={generateFile} type='button' color="#28a745" /> : ''
                                }

                            </div>
                        </div>
                    </div>
                    <MutationCertificateModal getEkycDataList={getEkycDataList} verifyStatus={'COR_ESIGN'} />
                    {/* <pre>esignUrl={esignUrl}</pre> */}
                    {/* <pre>xmlValue={xmlValue}</pre> */}
                </div>
                <form id="URL" name="URL" method="POST" encType="multipart/formdata"
                    action={`${process.env.ESIGN_PAGE}`}>
                    <input type="Submit" value="Submit" id={"xmlInput"} style={{ visibility: 'hidden' }} />
                    <input type="hidden" name="msg"
                        value={xmlValue} />
                </form>
                <form action={esignUrl ? esignUrl : `${process.env.OWN_ESIGN_URL}`} method="POST" encType="multipart/form-data" >
                    <input type="hidden" id="esignRequest" name={FieldName} value={xmlValue} />
                    <input type="submit" value="Submit" style={{ visibility: 'hidden' }} id='igrs_input' />
                </form>
            </div>
        </div>
    )
}

export default CORPage;