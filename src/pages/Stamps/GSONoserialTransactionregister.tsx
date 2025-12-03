
import Head from 'next/head';
import React, { useState } from 'react';
import { Col, Row, Table, Form,  Container } from 'react-bootstrap';
import TableDropDown from '../../components/TableDropDown';
import TableInputText from "../../components/TableInputText";
import TableInputRadio from '../../components/TableInputRadio';
import Button from '../../components/Button';
import TableText from "../../components/TableText";
import TableSelectDate from "../../components/TableSelectDate";
import moment from 'moment';



const GSONoserialTransactionregister = () => {
    const [formData, setFormData] = useState({ District:''});
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
  
    const onChange = (e: any) => {       
        let addName = e.target.name;
        let addValue = e.target.value;       
            setFormData({
                ...formData,
                [addName]: addValue
            });
    };
    const [checkbox, setcheckbox] = useState({ nature: "Stamp Name" });

    const RadioOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...checkbox }
        setcheckbox({ ...tempDetails, [addName]: addValue });
    }

    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
                <Head>
                    <title>GSO Transaction Register</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <Container className='mainWrapper mt-5'>
                    <div className='wrapperInner'>
                        <div className="acknowledgement">
                            <h4>GSO Transaction Register</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">                        
                                <Row className='mb-5'>
                                   <Col lg={3} md={3} sm={3}></Col>                                   
                                    <Col lg={3} md={3} sm={3}>
                                        <TableSelectDate name={"fromDate"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={fromDate} onChange={(e) => { setFromDate(e.target.value); } } placeholder={''} required={false} label={"From Date"} errorMessage={''}/>
                                    </Col>
                                    <Col lg={3} md={3} sm={3}>
                                        <TableSelectDate name={"toDate"} min={fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} value={toDate} onChange={(e) => { setToDate(e.target.value); } } placeholder={''} required={false} label={"To Date"} errorMessage={''}/>
                                    </Col>
                                </Row>
                        </div>
                        <Row className='mb-5'>
                            <Col lg={3} md={3} sm={3}></Col>
                            <Col lg={6} md={6} sm={6}>                                          
                                <div className='wrapperInner'>
                                    <div className="acknowledgement">
                                        <h4>Filter</h4>
                                    </div>
                                    <Row>
                                    <Col className='ms-4' lg={3} md={3} sm={3}><TableInputRadio disabled={false} required={true} options={[{ 'label': "Stamp Name" }, { 'label': "Category" },{ 'label': "Type" },{ 'label': "Denomination" }]} name={"nature"} onChange={RadioOnchange} keyName={"label"} keyValue={"label"} defaultValue={checkbox.nature}  ></TableInputRadio></Col>
                                    </Row>    
                                  
                                </div>
                            </Col>
                            <div className="d-flex justify-content-center mb-3 mt-3">
                                        <div  className="ms-2">
                                            <Button btnName={"Print"} type={"submit"} onClick={undefined} />
                                        </div>
                                        <div className="ms-2">
                                            <Button btnName={"Exit"} type={"submit"}  onClick={undefined} />
                                        </div>       
                            </div>
                        </Row>
                        
                      
                    </div>
                </Container>
            </div>
        </>
    );
};

export default GSONoserialTransactionregister;
