// import { useEffect, useState } from 'react';
// import { CallingAxios, ShowAlert, CheckStorageData, DateFormator, GetCurrentDate } from '../GenericFunctions';
// import { getDeficitDetailsData, deleteDeficitDetailsData, getDocsDetailsData, insertDeficitDetailsData } from '../axios';
// import TableDropDown from '../components/TableDropDown';
// import TableInputText from '../components/TableInputText';
// import TableSelectDate from '../components/TableSelectDate';
import Button from '../components/Button';
import { Row, Col, Nav, Tab, Modal } from "react-bootstrap";
// import styles from '../styles/pages/GetPahaniDetails.module.scss';
import styles from '../styles/Mixins.module.scss';
// import { Table } from 'react-bootstrap';
// import moment from 'moment';
// import MyVTab from '../components/MvTab';
import React, { useState, useEffect } from 'react';
import Tab1 from './mvEnableRequestSRO';
import Tab2 from './mvCreate';
import Tab3 from './mvMakeEffectiveRequestSRO';
import Tab4 from './MVRevisionEnableStatusSRO'
import Tab5 from './mvMakeEffectiveStatusSRO';
import Tab6 from './mvRevisionReport';
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, Sort } from "../GenericFunctions";
import { useRouter } from "next/router";

const Marketvalue = () => {
    let router = useRouter();
    const [activeTab, setActiveTab] = useState<number>(1);
    const [LoginData, setLoginData] = useState<any>({})

    const renderTab = () => {
        switch (activeTab) {
            case 1:
                return <Tab1 />;
            case 2:
                return <Tab2 />;
            case 3:
                return <Tab3 />;
            case 4:
                return <Tab4 />;
            case 5:
                return <Tab5 />;
            case 6:
                return <Tab6 />;
            default:
                return null;
        }
    };

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            if(Memory[0].Status != 'ITINER') {
                let login = Memory[0];
                setLoginData(login);
            }
            else {
                router.push("/pdeScrutinyList");
            }
        }
    }, [])

    return (
        <div>
            <div className='mt-4 ms-5 ps-5'>
            <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
            <div className="documentsTable pageTableMain pageTableContainer">
            <Tab.Container defaultActiveKey="pending">
                                <div className="pageTabsMain">
                                    <div className="pageTableTabs">
                <Row>
                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                    <Nav variant="pills">
                                                    <Nav.Item className="pageTableTabs p-0  pb-1 mb-3">
                                                        <Nav.Link eventKey="pending"><button className="button mt-3" onClick={() => setActiveTab(1)}>MV ENABLE</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="approved"><button className="button mt-3" onClick={() => setActiveTab(2)}>MV REVISION</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="rejected"><button className="button mt-3" onClick={() => setActiveTab(3)}>MV MAKE EFFECTIVE</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="statusofenable"><button className="button mt-3" onClick={() => setActiveTab(4)}>STATUS OF MV ENABLE REQUEST</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="statusofeffective"><button className="button mt-3" onClick={() => setActiveTab(5)}>STATUS OF MV MAKE EFFECTIVE REQUEST</button></Nav.Link>
                                                    </Nav.Item>
                                                    <Nav.Item className="pageTableTabs p-0">
                                                        <Nav.Link eventKey="statusofmvRevisionReport"><button className="button mt-3" onClick={() => setActiveTab(6)}>MV REVISION REPORTS</button></Nav.Link>
                                                    </Nav.Item>
                                                </Nav>
                                                </Col></Row>
                                                </div>
                                                </div>
                                                </Tab.Container>
                                                </div>
                                                </div></div>
                {/* <div className='px-3'><Button type="button"  btnName={'MV Enable'} onClick={() => setActiveTab(1)} /></div>
                <div className='px-3' onClick={() => setActiveTab(2)}>MV Create</div>
                <div className='px-3' onClick={() => setActiveTab(3)}>MV Make Effective</div> */}
            </div>
            <div className='m-0'>
            {renderTab()}
            </div>
        </div>
    );
};

export default Marketvalue;