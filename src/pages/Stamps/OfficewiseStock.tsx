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



const OfficewiseStock = () => {
    const [formData, setFormData] = useState({ stock:''});
    
    const onChange = (e: any) => {       
        let addName = e.target.name;
        let addValue = e.target.value;       
            setFormData({
                ...formData,
                [addName]: addValue
            });
    };

    return (
        <>
            <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
                <Head>
                    <title>CCA Stock</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <Container className='mainWrapper mt-5'>
                    <div className='wrapperInner'>
                        <div className="acknowledgement">
                            <h4>CCA Stock</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">                        
                                <Row className='mb-3'>
                                <Col lg={3} md={3} sm={3}></Col>
                                   <Col lg={6} md={6} sm={6} className='mb-2'>
                                   <TableInputText type="text" name="Audit" value={undefined}  label={"DIG/Audit"} disabled={false} onChange={onChange} errorMessage={""} required={false} /></Col>       
                                </Row>                       
                                <Row className='mb-5'>
                                   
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
                    </div>
                </Container>
            </div>
        </>
    );
};

export default OfficewiseStock;
