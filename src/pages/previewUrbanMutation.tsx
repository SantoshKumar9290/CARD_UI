import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { useRouter } from 'next/router';
import Button from '../components/Button';
import { CallingAxios, ShowAlert } from '../GenericFunctions';
import { urbanMutationRequest } from '../axios';
import { resetUrbanPreview } from '../redux/docUsersSlice';
import Head from 'next/head';
import { Col, Row, Table } from 'react-bootstrap';
import TableInputText from '../components/TableInputText';
import styles from '../styles/components/PDFViewer.module.scss';
import { CLAMAINT_CODES } from '../util/Constants';
import {get} from 'lodash';
import { toBase64 } from '../util/CommonFunctions';
import { colors } from 'react-select/dist/declarations/src/theme';

const PreviewUrbanMutation = (props) => {
    const router = useRouter();
    const urban_preview_data = useAppSelector(state => state.docUsers.urban_preview_data);
    const dispatch = useAppDispatch();
    const [pageData, setPageData] = useState<any>({});
    const [resultObj, setResultObj] = useState<any>([]);

    const redirect = () => {
        setTimeout(() => {
            router.push('/Mutation');
        }, 0);
    }

    useEffect(() => {
        if (Object.keys(urban_preview_data).length) {
            let d = JSON.parse(JSON.stringify(urban_preview_data));
            let ar = [];
            d.result.forEach((r, index) => {
                if(!ar.includes(r.SCHEDULE_NO)){
                    d.result[0].owner_names = d.result.filter(h => h.SCHEDULE_NO === r.SCHEDULE_NO).map(h => h.OWNER_NAME).join(',');
                } else {
                    ar.push(r.SCHEDULE_NO);
                }
            });
            setPageData(d);
        } else {
            redirect();
        }
        return () => {
            dispatch(resetUrbanPreview());
        }
    }, []);

    const onMutate = async () => {
        let result = await CallingAxios(urbanMutationRequest(urban_preview_data));
        if (!result.status) {
            if(!result.resObj){
                ShowAlert(false, result.message, "");
            }
            else{
            ShowAlert(false, result.resObj[0].message, "");
            }
        } else {
            if(result.resObj.filter(r => !r.status).length){
                ShowAlert(false, 'Mutation Failed', "");
            } else {
                ShowAlert(true, 'Mutation Successfull', "");
                // redirect();
            }
            setResultObj(JSON.parse(JSON.stringify(result.resObj)));
        }
    }
    
    const getLink = (r) => {
        let link;
        if(r.result.CERTIFICATE_LINK?.length>=13) {
            link=true
        }
        else{
            link=false 
        }
        return link;
    }

    return <>
        {
            
            !!Object.keys(pageData).length &&
            <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                <Head>
                    <title>Urban Mutation - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper TabWrapper">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>Urban Mutation</h4>
                        </div>
                        <div className="pageTableContainer pageTableMain mt-2">
                        {/* <h1 style={{color:"red",fontSize:'14px'}}>* Present urban mutation happening only for full extent schedules</h1> */}
                            <Row className="mb-2">
                                <Col lg={3} md={3} xs={4}>
                                    <h4 className="mb-1">Basic Details</h4>
                                </Col>
                            </Row>
                            <Row className="mb-4">
                                <Col lg={2} md={4} xs={12} className="mb-3">
                                    <TableInputText type="number" name="DOCT_NO" label={"CS Number"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={pageData.reqbody.docNo} />
                                </Col>
                                <Col lg={1} md={1} xs={12} className="mb-3">
                                    <TableInputText type="number" name="REG_YEAR" label={"Year"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={pageData.reqbody.regYear} />
                                </Col>
                                <Col lg={1} md={1} xs={12} className="mb-3">
                                    <TableInputText type="number" name="BOOK_NO" label={"Book No"} errorMessage={""} required={true} disabled={true} onChange={() => { }} value={pageData.reqbody.bookNo} />
                                </Col>
                                <Col lg={4} md={4} xs={12} className="mb-3">
                                    <TableInputText type="text" name="TRANDESC" label={"Nature of Document"} errorMessage={" "} required={true} disabled={true} onChange={() => { }} value={pageData.csData.docDetails[0].OTHERS_DESC} />
                                </Col>
                            </Row>
                        </div>
                        <div className="m-3" style={{width:'98%',overflowX:'auto'}}>
                            <h4 className="mb-1">Schedules</h4>
                            <Table striped bordered hover className={styles.clTable}>
                            <thead>
                                <tr>
                                    <th>Schedule No</th>
                                    <th>PTIN</th>
                                    <th>Owner Names</th>
                                    <th>ADDRESS</th>
                                    <th>MUTATION FEE</th>
                                    <th>SELLING EXTENT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    pageData.result.filter(r=>r).map((o, i) => {
                                        console.log(pageData)
                                        return (
                                            <tr key={i}>
                                                <td>{o.SCHEDULE_NO}</td>
                                                <td>{o.PTIN}</td>
                                                <td style={{textWrap:'wrap'}}>{o.OWNER_NAME}</td>
                                                <td style={{textWrap:'wrap'}}>{o.PROPERTY_ADDRESS}</td>
                                                <td>{o.MUTATION_FEE}</td>
                                                <td>{o.URBAN_SELLING_EXTENT}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                            </Table>
                        </div>
                        <Row className="m-2" style={{width:'98%',overflowX:'auto'}}>
                        <Col lg={12} sm={12} md={12}>
                        <h4 className="mb-1">Claimants</h4>
                        <Table striped bordered hover className={styles.clTable}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Relation Name</th>
                                    <th>Mobile Number</th>
                                    <th>Aadhaar</th>
                                    <th>Photo</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    
                                    pageData.csData.partyDetails.filter(p => CLAMAINT_CODES.includes(p.CODE)).map((r, index) => {
                                        return (
                                            <tr key={index}>
                                                <td>{r.NAME}</td>
                                                <td>{r.R_NAME}</td>
                                                <td>{r.PHONE_NO}</td>
                                                <td>{r.AADHAR_1}</td>
                                                <td>
                                                    <img src={`data:image/jpeg;base64,${toBase64(r.PHOTO.data)}`} />
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </Table>
                        </Col>
                        </Row>
                        {
                            !!resultObj.length && <Row className="m-2">
                                <Col lg={12} sm={12} md={12}>
                                    <h4 className="mb-1">Mutation Result</h4>
                                    <Table striped bordered hover className={styles.clTable}>
                            <thead>
                                <tr>
                                    <th>Schedule No</th>
                                    <th>PTIN Number</th>
                                    <th>Certificate Link</th>
                                    <th>Message</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    resultObj.map((r,index) => {
                                        return (
                                            <tr key={index}>
                                                <td>{r.schedule_no}</td>
                                                <td>{r.result.PTIN !== 0 || r.result.PTIN !=='0' ? r.result.PTIN :r.result.PROVISIONAL_PTIN}</td>
                                                {
                                                    getLink(r)==true? <td style={{color:'blue',textDecoration:'underline'}}><a href = {r.result.CERTIFICATE_LINK} target = '_blank' className={styles.aLink} rel="noreferrer">Proceedings</a></td> :<td>{r.result.CERTIFICATE_LINK}</td>
                                                }
                                                <td className={r.status ? styles['greenM'] : styles['redM']}>{r.status ? 'Success' : r.message}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                            </Table>
                                </Col>
                            </Row>
                        }
                        <div className={styles.btnBox} style={{display:'flex',flexDirection:'row-reverse',padding:'20px',justifyContent:'space-between'}}>
                            {
                                (!resultObj.length || !!resultObj.filter(r => r.message).length) && 
                         <Button btnName='Mutate' onClick={onMutate} type='button' /> }
                         <Button btnName='Cancel' onClick={redirect} type='button' outlined={true} />
                        </div>
                    </div>
                </div>
            </div>
        }
    </>

}

export default PreviewUrbanMutation;