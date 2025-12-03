import Head from "next/head";
import Accordion from 'react-bootstrap/Accordion';
import { Row, Col, Table, Form, FormFloating, Nav, Tab } from "react-bootstrap";
import Stepper from '../../components/Stepper'
import Dropdown from 'react-bootstrap/Dropdown';
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import * as React from "react";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Image from "next/image";

const PropertyDetails = () => {

    const [bookno, setBookno] = useState('');
    const [year, setYear] = useState('');
    const [csno, setCsno] = useState('');
    const [outof2, setOutof2] = useState('');
    const [wardno, setWardno] = useState('');
    const [blockno, setBlockno] = useState('');
    const [surveyno, setSurveyno] = useState('');
    const [subsurveyno, setSubsurveyno] = useState('');
    const [surveyextent, setSurveyextent] = useState('');
    const [layoutname, setLayoutname] = useState('');
    const [layoutnumber, setLayoutnumber] = useState('');
    const [ptinnumber, setPtinnumber] = useState('');
    const [plotnumber, setPlotnumber] = useState('');
    const [plintharea, setPlintharea] = useState('');
    const [east, setEast] = useState('');
    const [west, setWest] = useState('');
    const [north, setNorth] = useState('');
    const [south, setSouth] = useState('');
    const [ppddesc, setPpddesc] = useState('');
    const [totalextent, setTotalextent] = useState('');
    const [east1, setEast1] = useState('');
    const [west1, setWest1] = useState('');
    const [north1, setNorth1] = useState('');
    const [south1, setSouth1] = useState('');

    const [age1, setAge1] = useState('');
    const [plintharea1, setPlintharea1] = useState('');
    const [age2, setAge2] = useState('');
    const [plintharea2, setPlintharea2] = useState('');
    const [age3, setAge3] = useState('');
    const [plintharea3, setPlintharea3] = useState('');
    const [totalFloors, setTotalFloors] = useState('1');
    const [floorNo, setFloorNo] = useState('1');
    const [structureType, setStructureType] = useState('1');
    const [stage, setStage] = useState('1');
    const [totalFloors1, setTotalFloors1] = useState('0');
    const [floorNo1, setFloorNo1] = useState('0');
    const [structureType1, setStructureType1] = useState('0');
    const [stage1, setStage1] = useState('0');
    const [totalFloors2, setTotalFloors2] = useState('0');
    const [floorNo2, setFloorNo2] = useState('0');
    const [structureType2, setStructureType2] = useState('0');
    const [stage2, setStage2] = useState('0');
    const [apartmentname, setApartmentname] = useState('Magnum Saphire Apartment');
    const [flatno, setFlatno] = useState('101');
    const [apartmentextent, setApartmentextent] = useState('12');
    const [apartmentname1, setApartmentname1] = useState('');
    const [flatno1, setFlatno1] = useState('');
    const [apartmentextent1, setApartmentextent1] = useState('');
    const [units1, setUnits1] = useState('1');
    const [apartmentname2, setApartmentname2] = useState('');
    const [flatno2, setFlatno2] = useState('');
    const [apartmentextent2, setApartmentextent2] = useState('');
    const [units3, setUnits3] = useState('0');
    const [units2, setUnits2] = useState('0');
    const [wef, setWef] = useState('19/02/2021');
    const [period, setPeriod] = useState('12');
    const [advance, setAdvance] = useState('20000');
    const [rentperiod, setRentperiod] = useState('12');
    const [rentamount, setRentamount] = useState('2000');
    const [wef1, setWef1] = useState('');
    const [period1, setPeriod1] = useState('');
    const [advance1, setAdvance1] = useState('');
    const [rentperiod1, setRentperiod1] = useState('');
    const [rentamount1, setRentamount1] = useState('');
    const [monthly, setMonthly] = useState('1');
    const [wef2, setWef2] = useState('');
    const [period2, setPeriod2] = useState('');
    const [advance2, setAdvance2] = useState('');
    const [rentperiod2, setRentperiod2] = useState('');
    const [rentamount2, setRentamount2] = useState('');
    const [monthly2, setMonthly2] = useState('0');
    const [monthly1, setMonthly1] = useState('0');
    const [srocode, setSrocode] = useState('2234');
    const [regdocno, setRegdocno] = useState('93');
    const [regyear, setRegyear] = useState('2022');
    const [bookno1, setBookno1] = useState('2');
    const [srocode1, setSrocode1] = useState('');
    const [regdocno1, setRegdocno1] = useState('');
    const [regyear1, setRegyear1] = useState('');
    const [bookno2, setBookno2] = useState('');
    const [srocode2, setSrocode2] = useState('');
    const [regdocno2, setRegdocno2] = useState('');
    const [regyear2, setRegyear2] = useState('');
    const [bookno3, setBookno3] = useState('');
    const [landcost, setLandcost] = useState('');
    const [structurecost, setStructurecost] = useState('');
    const [otherp, setOtherp] = useState('');
    const [value, setValue] = useState('');
    const [cvalue, setCvalue] = useState('');
    const [marketvalue, setMarketvalue] = useState('');
    const [annual, setAnnual] = useState('');
    const [loan, setLoan] = useState('');
    const [jurisdiction, setJurisdiction] = useState('0');
    const [villagename, setVillagename] = useState('0');
    const [landuse, setLanduse] = useState('0');
    const [ulcAct, setULCAct] = useState('0');
    const [locality, setLocality] = useState('0');
    const [building, setBuilding] = useState('0');
    const [units, setUnits] = useState('0');

    const handleClear = () => {
        setPlintharea('');
        setPlotnumber('');
        setPtinnumber('');
        setBuilding('0');
        setLayoutnumber('');
        setLayoutname('');
        setSurveyextent('');
        setSubsurveyno('');
        setSurveyno('');
        setBlockno('');
        setWardno('');
        setLocality('0');
        setULCAct('0');
        setLanduse('0');
    }
    const handleClear1 = () => {
        setNorth('');
        setEast('');
        setSouth('');
        setWest('');
        setTotalextent('');
        setUnits('');
        setNorth1('');
        setSouth1('');
        setEast1('');
        setWest1('');
    }
    const handleClear2 = () => {
        setLandcost('');
        setStructurecost('');
        setOtherp('');
        setValue('');
        setCvalue('')
        setMarketvalue('');
        setAnnual('');
        setLandcost('');
    }

    const handleClear3 = () => {
        setApartmentname2('');
        setFlatno2('');
        setApartmentextent2('');
        setUnits3('');
    }
    const handleClear4 = () => {
        setWef2('');
        setPeriod2('');
        setAdvance2('');
        setRentperiod2('');
        setRentamount2('');
        setMonthly2('');
    }
    const handleClear5 = () => {
        setSrocode2('');
        setRegdocno2('');
        setBookno3('');
        setRegyear2('');
    }

    const handleKeyPress1 = (event) => {
        if (!/[a-zA-Z]/.test(event.key)) {
            event.preventDefault();
        }
    };
    const handleKeyPress2 = (event) => {
        if (!/[a-zA-Z ]/.test(event.key)) {
            event.preventDefault();
        }
    };
    const specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|`~,.<>\/?]/;
    const handleKeyPress = (event) => {
        if (specialChars.test(event.key)) {
            event.preventDefault();
        }
        if (event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };
    const handleInput1 = (event) => {
        let value = event.target.value;
        if (value.length > 1) {
            value = value.slice(0, 1);
        }
        if (value > 4 || value < 1) {
            value = '';
        }
        event.target.value = value;

    }
    const handleInput2 = (event) => {
        const value = event.target.value;
        if (value.length > 3) {
            event.target.value = value.slice(0, 3);
        }
    }
    const handleInput3 = (event) => {
        let value = event.target.value;
        if (value.includes('0')) {
            value = value.replace('0', '');
        }
        event.target.value = value;
    }
    const handleInput = (event) => {
        const value = event.target.value;
        if (value.length > 4) {
            event.target.value = value.slice(0, 4);
        }
    }
    const pasteText = (event) => {
        const pastedText = event.clipboardData.getData('text');
        if (pastedText.includes('e')) {
            event.preventDefault();
        }
    };
    const [selectedItem, setSelectedItem] = useState('');
    const handleItemClick = (item) => {
        setSelectedItem(item);
    };
    const [selectedItems, setSelectedItems] = useState<any>([]);
    const handleItemClick1 = (item:any) => {
        if (selectedItems.includes(item)) {
            setSelectedItems(selectedItems.filter(i => i !== item));
        } else {
            setSelectedItems([...selectedItems, item]);
        }
    };
    const [display, setdisplay] = useState(false)
    const handleClick = () => {
        setdisplay(true)
    }
    const [display1, setdisplay1] = useState(false)
    const handleClick1 = () => {
        setdisplay1(true)
    }
    const [display2, setdisplay2] = useState(false)
    const handleClick2 = () => {
        setdisplay2(true)
    }
    const [display3, setdisplay3] = useState(false)
    const handleClick3 = () => {
        setdisplay3(true)
    }
    const [display4, setdisplay4] = useState(false)
    const handleClick4 = () => {
        setdisplay4(true)
    }
    const [display5, setdisplay5] = useState(false)
    const handleClick5 = () => {
        setdisplay5(true)
    }
    const [display6, setdisplay6] = useState(false)
    const handleClick6 = () => {
        setdisplay6(true)
    }
    const [display7, setdisplay7] = useState(false)
    const handleClick7 = () => {
        setdisplay7(true)
    }
    const [display8, setdisplay8] = useState(false)
    const handleClick8 = () => {
        setdisplay8(true)
    }
    const [cards, setCards] = useState<any>([]);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [show2, setShow2] = useState(false);
    const handleClose2 = () => setShow2(false);
    const handleShow2 = () => setShow2(true);
    const [show4, setShow4] = useState(false);
    const handleClose4 = () => setShow4(false);
    const handleShow4 = () => setShow4(true);
    const [show1, setShow1] = useState(false);
    const handleClose1 = () => setShow1(false);
    const handleShow1 = () => setShow1(true);
    const [show6, setShow6] = useState(false);
    const handleClose6 = () => setShow6(false);
    const handleShow6 = () => setShow6(true);
    const [show9, setShow9] = useState(false);
    const handleClose9 = () => setShow9(false);
    const handleShow9 = () => setShow9(true);
    const [show10, setShow10] = useState(false);
    const handleClose10 = () => setShow10(false);
    const handleShow10 = () => setShow10(true);
    const [show11, setShow11] = useState(false);
    const handleClose11 = () => setShow11(false);
    const handleShow11 = () => setShow11(true);
    const [show12, setShow12] = useState(false);
    const handleClose12 = () => setShow12(false);
    const handleShow12 = () => setShow12(true);
    const [show13, setShow13] = useState(false);
    const handleClose13 = () => setShow13(false);
    const handleShow13 = () => setShow13(true);
    const [show14, setShow14] = useState(false);
    const handleClose14 = () => setShow14(false);
    const handleShow14 = () => setShow14(true);
    const [show15, setShow15] = useState(false);
    const handleClose15 = () => setShow15(false);
    const handleShow15 = () => setShow15(true);
    const [show16, setShow16] = useState(false);
    const handleClose16 = () => setShow16(false);
    const handleShow16 = () => setShow16(true);
    const [show17, setShow17] = useState(false);
    const handleClose17 = () => setShow17(false);
    const handleShow17 = () => setShow17(true);
    const [show18, setShow18] = useState(false);
    const handleClose18 = () => setShow18(false);
    const handleShow18 = () => setShow18(true);
    const [show19, setShow19] = useState(false);
    const handleClose19 = () => setShow19(false);
    const handleShow19 = () => setShow19(true);
    const [show20, setShow20] = useState(false);
    const handleClose20 = () => setShow20(false);
    const handleShow20 = () => setShow20(true);
    const [show21, setShow21] = useState(false);
    const handleClose21 = () => setShow21(false);
    const handleShow21 = () => setShow21(true);
    const [show22, setShow22] = useState(false);
    const handleClose22 = () => setShow22(false);
    const handleShow22 = () => setShow22(true);
    const [show23, setShow23] = useState(false);
    const handleClose23 = () => setShow23(false);
    const handleShow23 = () => setShow23(true);
    const [show24, setShow24] = useState(false);
    const handleClose24 = () => setShow24(false);
    const handleShow24 = () => setShow24(true);
    const [show25, setShow25] = useState(false);
    const handleClose25 = () => setShow25(false);
    const handleShow25 = () => setShow25(true);
    const [show26, setShow26] = useState(false);
    const handleClose26 = () => setShow26(false);
    const handleShow26 = () => setShow26(true);
    const [show3, setShow3] = useState(false);
    const handleClose3 = () => setShow3(false);
    const handleShow3 = () => setShow3(true);
    const [show7, setShow7] = useState(false);
    const handleClose7 = () => setShow7(false);
    const handleShow7 = () => setShow7(true);
    const [show5, setShow5] = useState(false);
    const handleClose5 = () => setShow5(false);
    const handleShow5 = () => setShow5(true);
    const [show8, setShow8] = useState(false);
    const handleClose8 = () => setShow8(false);
    const handleShow8 = () => setShow8(true);
    const tableData = [
        {
            appNo: "456787654",
            ackNo: "345",
            csNo: "212",
            ackYear: "2022",
            presenterName: "Chandra Sekhar",
            noofSchedule: "1",
            generateddatetime: "22/11/2022 @ 10: 45 AM",
            bookNumber: "1",
            maj: "01",
            min: "01",
        },
        {
            appNo: "456787654",
            ackNo: "345",
            csNo: "212",
            ackYear: "2022",
            presenterName: "Sekhar Varma",
            noofSchedule: "2",
            generateddatetime: "22/11/2022 @ 10: 45 AM",
            bookNumber: "2",
            maj: "02",
            min: "02",
        },
        {
            appNo: "456787654",
            ackNo: "345",
            csNo: "212",
            ackYear: "2022",
            presenterName: "Chandra Sekhar",
            noofSchedule: "1",
            generateddatetime: "22/11/2022 @ 10: 45 AM",
            bookNumber: "1",
            maj: "01",
            min: "01",
        },
        {
            appNo: "456787654",
            ackNo: "345",
            csNo: "212",
            ackYear: "2022",
            presenterName: "Sekhar Varma",
            noofSchedule: "2",
            generateddatetime: "22/11/2022 @ 10: 45 AM",
            bookNumber: "2",
            maj: "02",
            min: "02",
        },
    ];
    const [buttonClicked, setButtonClicked] = useState<any>(false);
    function handleButtonClick() {
        setButtonClicked(true);
    }
    function handleButtonClick9() {
        if (cards.length === 0) {
            const newCard:any = { title: "New", description: "newcard." };
            setCards([newCard, ...cards]);
        }
        setButtonClicked(true);
    }
    const [cards1, setCards1] = useState<any>([]);
    const [buttonClicked1, setButtonClicked1] = useState(false);
    function handleButtonClick1() {
        if (cards1.length === 0) {
            const newCard1:any = { title: "New", description: "newcard." };
            setCards1([newCard1, ...cards1]);
        }
        setButtonClicked1(true);
    }
    const [cards2, setCards2] = useState<any>([]);
    const [buttonClicked2, setButtonClicked2] = useState(false);
    function handleButtonClick2() {
        if (cards2.length === 0) {
            const newCard2:any = { title: "New", description: "newcard." };
            setCards2([newCard2, ...cards2]);
        }
        setButtonClicked2(true);
    }
    const [cards4, setCards4] = useState<any> ([]);
    const [buttonClicked4, setButtonClicked4] = useState(false);
    function handleButtonClick4() {
        if (cards4.length === 0) {
            const newCard4:any = { title: "New", description: "newcard." };
            setCards4([newCard4, ...cards4]);
        }
        setButtonClicked4(true);
    }
    const [cards3, setCards3] = useState<any>([]);
    const [buttonClicked3, setButtonClicked3] = useState(false);
    function handleButtonClick3() {
        if (cards3.length === 0) {
            const newCard3:any = { title: "New", description: "newcard." };
            setCards3([newCard3, ...cards3]);
        }
        setButtonClicked3(true);
    }
    const [cards5, setCards5] = useState<any>([]);
    const [buttonClicked5, setButtonClicked5] = useState(false);
    function handleButtonClick5() {
        if (cards5.length === 0) {
            const newCard5:any = { title: "New", description: "newcard." };
            setCards5([newCard5, ...cards5]);
        }
        setButtonClicked5(true);
    }
    const [age, setAge] = React.useState('');
    const [inputFields, setInputFields] = useState([{
        fullName: '',
    }]);
    const addInputField = () => {
        setInputFields([...inputFields, {
            fullName: '',
        }])
    }
    const [inputFields1, setInputFields1] = useState([{
        fullName1: '',
    }]);
    const addInputField1 = () => {
        setInputFields1([...inputFields1, {
            fullName1: '',
        }])
    }
    const [inputFields2, setInputFields2] = useState([{
        fullName2: '',
    }]);
    const addInputField2 = () => {
        setInputFields2([...inputFields2, {
            fullName2: '',
        }])
    }
    const [activeTab, setActiveTab] = useState('first');
    const handleNextClick = () => {
        if (activeTab === 'first') {
            setActiveTab('second');
        } else if (activeTab === 'second') {
            setActiveTab('third');
        }
    };
    return (
        <><div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap pt-4 innerpage">
                <Head>
                    <title>Property Details - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="wrapperInner pt-0">
                        <div className="acknowledgement">
                            <button className="active partyDetails">Property Details</button>
                            <button className="imaging">Cash Receipt</button>
                        </div>
                        <div className="pageTableContainer pageTableMain mt-4">
                            <div className="tabsList-pd">
                                <Tab.Container activeKey={activeTab} onSelect={(key:any) => setActiveTab(key)}>
                                    <Nav variant="pills" >
                                        <Nav.Item >
                                            <Nav.Link eventKey="first" className="small  text-xs p-1  mt-4" >
                                                Schedule 1
                                            </Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="second" className="small  text-xs p-1 mt-4">
                                                Schedule 2
                                            </Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="third" className="small  text-xs p-1 mt-4">
                                                Schedule 3
                                            </Nav.Link>
                                        </Nav.Item>
                                    </Nav>
                                    &ensp;
                                    <Tab.Content>
                                        <Tab.Pane eventKey="first">
                                            <div className="scheduleDetails mb-3">
                                                <Accordion defaultActiveKey="0">
                                                    <Accordion.Item eventKey="0"  >
                                                        <Accordion.Header>Basic Details
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="bookno" value={bookno}  label={"Book No"} errorMessage={"Book No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBookno(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="year" value={year}  label={"Year"} errorMessage={"Year is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setYear(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="csno" value={csno}  label={"CS Number"} errorMessage={"CS Number is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setCsno(e.target.value)} dot={false} />

                                                                </Col>
                                                            </Row>
                                                            <Row >
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="outof2" value={outof2}  label={"1 out of 2 schedules"} errorMessage={"1 out of 2 schedules is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setOutof2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setJurisdiction(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Kankipadu" },
                                                                        { value: 20, label: "Guntur" },
                                                                        { value: 30, label: "Ongole" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Jurisdication"} errorMessage={"Jurisdication is Required"} disabled={false} value={""} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setVillagename(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Amaravathi" },
                                                                        { value: 20, label: "Tenneru" },
                                                                        { value: 30, label: "Karumanchi" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Village Name"} errorMessage={"Village Name is Required"} disabled={false} value={""} />

                                                                </Col>
                                                            </Row>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="scheduleDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Schedule Details <span className="propertydetails-topbutton float-end">Permission Granted</span>
                                                        </Accordion.Header>
                                                        <Accordion.Body className="accordionContent-sd">
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown onSelect={handleItemClick}>
                                                                                <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    {selectedItem || 'Please Select'}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Local Body</th>
                                                                                                <th className="text-center">Local Body Desc</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">01</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='Municipal Corporation'
                                                                                                    >
                                                                                                        Municipal Corporation
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">02</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='SPL/ Selection grade municipality'>
                                                                                                        SPL/ Selection grade municipality
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">03</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='other Municipality/ Notified Area'>
                                                                                                        other Municipality/ Notified Area
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Village Name  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown >
                                                                                <Dropdown.Toggle id="" className=" form-select" style={{ border: '1px solid #2279c5' }} variant="">
                                                                                    {selectedItems.length > 0 ? selectedItems.join(", ") : "Please Select"}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Select</th>
                                                                                                <th className="text-center" >Claimant Details</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("All")}>All</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Rahul")}>Rahul</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Bindu")}>Bindu</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("33")}>33</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("55")}>55</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("77")}>77</Dropdown.Item></td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Map Claimants  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setLanduse(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Farming" },
                                                                        { value: 20, label: "Rent" },
                                                                        { value: 30, label: "Own Property" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Land Use"} errorMessage={"Land Use is Required"} disabled={false} value={""} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setULCAct(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Vacant Land" },
                                                                        { value: 20, label: "Building" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"ULC Act"} errorMessage={"ULC Act is Required"} disabled={false} value={""} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setLocality(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Vuyyuru" },
                                                                        { value: 20, label: "Koduru" },
                                                                        { value: 30, label: "Gannavaram" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Locality/ Habitation"} errorMessage={"Locality/ Habitation is Required"} disabled={false} value={""} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="wardno" value={wardno}  label={"Ward No"} errorMessage={"Ward No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWardno(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="blockno" value={blockno}  label={"Block No"} errorMessage={"Block No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBlockno(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown>
                                                                                <Dropdown.Toggle id="" className=" form-select remove-icon" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    Please Select
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Door Number</th>
                                                                                                <th className="text-center">Building Number</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">
                                                                                                    <input type="" className="form-control1 " defaultValue="529" id="floatingPassword" placeholder=""></input></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <input type="" className="form-control1" defaultValue="34" id="" placeholder=""></input></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <Row >
                                                                                                        <Col lg={8} md={8} xs={12} ></Col>
                                                                                                        <Col lg={4} md={4} xs={12} >
                                                                                                            <Image alt="Image" src="/images/plus-circle.svg" className="plus-circle-img" />
                                                                                                        </Col>
                                                                                                    </Row></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}> Door No.  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="surveyno" value={surveyno}  label={"Survey No"} errorMessage={"Survey No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSurveyno(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="subsurveyno" value={subsurveyno}  label={"Sub-Survey No"} errorMessage={"Sub-Survey No. is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSubsurveyno(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="surveyextent" value={surveyextent}  label={"Survey Extent"} errorMessage={"Survey Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSurveyextent(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="layoutname" value={layoutname}  label={"Layout Name"} errorMessage={"Layout Name is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setLayoutname(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="layoutnumber" value={layoutnumber}  label={"Layout Number"} errorMessage={"Layout Number is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setLayoutnumber(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="ptinnumber" value={ptinnumber} label={"Ptin Number"} errorMessage={"Ptin Number is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPtinnumber(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="plotnumber" value={plotnumber}  label={"Plot No"} errorMessage={"Plot No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPlotnumber(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="plintharea" value={plintharea}  label={"Plinth Area"} errorMessage={"Plinth Area is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPlintharea(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setBuilding(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "Apartment" },
                                                                        { value: 20, label: "House" },
                                                                        { value: 30, label: "Hotel" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Building Type - House/Flat"} errorMessage={"Building Type - House/Flat is Required"} disabled={false} value={""} />

                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear" onClick={handleClear}>Clear</button>
                                                                <button className="next" onClick={handleShow}>Next</button>
                                                                <Modal show={show} onHide={handleClose}>
                                                                    <Modal.Header closeButton>
                                                                        <Modal.Title>Attention!</Modal.Title>
                                                                    </Modal.Header>
                                                                    <Modal.Body className="justify-content-center text-center"><h6>Given property details is in prohibited property Area</h6></Modal.Body>
                                                                    <Modal.Footer className="justify-content-center">
                                                                        <Button className="submit" onClick={handleClose}>
                                                                            Submit for request
                                                                        </Button>
                                                                    </Modal.Footer>
                                                                </Modal>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="boundaries mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Boundaries</Accordion.Header>
                                                        <Accordion.Body>
                                                            <h6 className="mb-4"><small>Property Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="east" value={east}  label={"East"} errorMessage={"East is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setEast(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="west" value={west}  label={"West"} errorMessage={"West is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWest(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="north" value={north}  label={"North"} errorMessage={"North is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setNorth(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="south" value={south} label={"South"} errorMessage={"South is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSouth(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="ppddesc" value={ppddesc}  label={"PPD Desc"} errorMessage={"PPD Desc is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPpddesc(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="totalextent" value={totalextent}  label={"Total Extent/Undivided Share"} errorMessage={"Total Extent/Undivided Share is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setTotalextent(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={12} md={12} xs={12} className="mb-3" >
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <TableDropDown required={true} onChange={(e) => setUnits(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "500 sq yd" },
                                                                            { value: 20, label: "800 sq yd" },
                                                                            { value: 30, label: "1000 sq yd" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                </Col>
                                                            </Row>
                                                            <h6 className="mb-4"><small>Flat Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="east1" value={east1}  label={"East"} errorMessage={"East is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setEast1(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="west1" value={west1}  label={"West"} errorMessage={"West is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWest1(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="north1" value={north1} label={"North"} errorMessage={"North is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setNorth1(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="south1" value={south1}  label={"South"} errorMessage={"South is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSouth1(e.target.value)} dot={false} />

                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear" onClick={handleClear1}>Clear</button>
                                                                <button className="next">Next</button>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="structureDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Structure Details </Accordion.Header>
                                                        <Accordion.Body>
                                                            {cards.map((card, index) => (
                                                                <div key={index} >
                                                                    <div>
                                                                        <div className="linkdocuments-bg">
                                                                            <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                                <Col lg={3} md={4} xs={12} className="mb-3" />
                                                                                <Col lg={6} md={4} xs={12} className="mb-3">
                                                                                    <div className="card">
                                                                                        <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                            <h5>
                                                                                                Structure Details
                                                                                            </h5>
                                                                                            <h4 className="cardBtns">
                                                                                                <button className="edit">
                                                                                                    <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow6} />
                                                                                                </button>
                                                                                                <button className="delete">
                                                                                                    <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                                </button>
                                                                                            </h4>
                                                                                        </div>
                                                                                        <div className="cardBody">
                                                                                            <Row>
                                                                                                <Col lg={12} md={12} xs={12}>
                                                                                                    <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                        <h6>
                                                                                                            <span>Total Floors</span><center>2</center>
                                                                                                        </h6>
                                                                                                        <h6>
                                                                                                            <span>Floor No.</span><center>2</center>
                                                                                                        </h6>
                                                                                                        <h6>
                                                                                                            <span>Structure Type</span><center>RCC</center>
                                                                                                        </h6>
                                                                                                    </div>
                                                                                                    <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                        <h6>
                                                                                                            <span>Plinth Area</span><center>2,200 Sq.ft</center>
                                                                                                        </h6>
                                                                                                        <h6 >
                                                                                                            <span>Stage of Construction</span><center>Under...</center>
                                                                                                        </h6>
                                                                                                        <h6 >
                                                                                                            <span>Age</span><center>5 Years</center>
                                                                                                        </h6>
                                                                                                    </div>
                                                                                                </Col>
                                                                                            </Row>
                                                                                        </div>
                                                                                    </div>
                                                                                </Col>
                                                                                <div className="pageNextBtn">
                                                                                    <button className="clear" onClick={handleShow1}>Add New</button>
                                                                                    <button className="next">Next</button>
                                                                                </div>
                                                                            </Row>
                                                                        </div>
                                                                    </div>
                                                                </div>))}
                                                            {!buttonClicked && (
                                                                <div>
                                                                    <Row className="mb-4">
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableDropDown required={true} onChange={(e) => setTotalFloors2(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "1" },
                                                                                { value: 20, label: "2" },
                                                                                { value: 30, label: "3" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Total Floors"} errorMessage={"Total Floors is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableDropDown required={true} onChange={(e) => setFloorNo2(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "1" },
                                                                                { value: 20, label: "2" },
                                                                                { value: 30, label: "3" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Floor Number"} errorMessage={"Floor Number is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableDropDown required={true} onChange={(e) => setStructureType2(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "Concrete" },
                                                                                { value: 20, label: "Wood" },
                                                                                { value: 30, label: "Steel" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Structure Type"} errorMessage={"Structure Type is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableDropDown required={true} onChange={(e) => setStage2(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "Partial" },
                                                                                { value: 20, label: "Initial" },
                                                                                { value: 30, label: "Closure" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Stage of Construction"} errorMessage={"Stage of Construction is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="age3" value={age3} label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAge3(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="plintharea3" value={plintharea3} label={"Plinth Area"} errorMessage={"Plinth Area is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPlintharea3(e.target.value)} dot={false} />

                                                                        </Col>
                                                                    </Row>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleButtonClick9}>Add new</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </Accordion.Body>
                                                        <Modal show={show6} onHide={handleClose6}>
                                                            <Modal.Header closeButton>
                                                                <Modal.Title>Edit Structure Details </Modal.Title>
                                                            </Modal.Header>
                                                            <Modal.Body>
                                                                <Row className="mb-4">
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <TableDropDown required={true} onChange={(e) => setTotalFloors(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "1" },
                                                                            { value: 20, label: "2" },
                                                                            { value: 30, label: "3" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Total Floors"} errorMessage={"Total Floors is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                        <TableDropDown required={true} onChange={(e) => setFloorNo(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "1" },
                                                                            { value: 20, label: "2" },
                                                                            { value: 30, label: "3" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Floor Number"} errorMessage={"Floor Number is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                        <TableDropDown required={true} onChange={(e) => setStructureType(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "Concrete" },
                                                                            { value: 20, label: "Wood" },
                                                                            { value: 30, label: "Steel" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Structure Type"} errorMessage={"Structure Type is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                        <TableDropDown required={true} onChange={(e) => setStage(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "Partial" },
                                                                            { value: 20, label: "Initial" },
                                                                            { value: 30, label: "Closure" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Stage of Construction"} errorMessage={"Stage of Construction is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <TableInputText type="text" name="age1" value={age1}  label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAge1(e.target.value)} dot={false} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} >
                                                                        <TableInputText type="text" name="plintharea1" value={plintharea1}  label={"Plinth Area"} errorMessage={"Plinth Area is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPlintharea1(e.target.value)} dot={false} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <div className="pageNextBtn">
                                                                            <Button
                                                                                 onClick={handleClose6}
                                                                                className="next">
                                                                                Save
                                                                            </Button>
                                                                        </div></Col></Row>
                                                            </Modal.Body>
                                                        </Modal>
                                                        <Modal show={show1} onHide={handleClose1}>
                                                            <Modal.Header closeButton>
                                                                <Modal.Title>Add Structure Details</Modal.Title>
                                                            </Modal.Header>
                                                            <Modal.Body>
                                                                <Row className="mb-4">
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <TableDropDown required={true} onChange={(e) => setTotalFloors1(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "1" },
                                                                            { value: 20, label: "2" },
                                                                            { value: 30, label: "3" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Total Floors"} errorMessage={"Total Floors is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                        <TableDropDown required={true} onChange={(e) => setFloorNo1(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "1" },
                                                                            { value: 20, label: "2" },
                                                                            { value: 30, label: "3" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Floor Number"} errorMessage={"Floor Number is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                        <TableDropDown required={true} onChange={(e) => setStructureType1(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "Concrete" },
                                                                            { value: 20, label: "Wood" },
                                                                            { value: 30, label: "Steel" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Structure Type"} errorMessage={"Structure Type is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                        <TableDropDown required={true} onChange={(e) => setStage1(e.target.value)}
                                                                        options={[
                                                                            { value: 0, label: "Please Select" },
                                                                            { value: 10, label: "Partial" },
                                                                            { value: 20, label: "Initial" },
                                                                            { value: 30, label: "Closure" },
                                                                        ]}
                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Stage of Construction"} errorMessage={"Stage of Construction is Required"} disabled={false} value={""} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <TableInputText type="text" name="age2" value={age2}  label={"Age"} errorMessage={"Age is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAge2(e.target.value)} dot={false} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} >
                                                                        <TableInputText type="text" name="plintharea2" value={plintharea2} label={"Plinth Area"} errorMessage={"Plinth Area is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPlintharea2(e.target.value)} dot={false} />

                                                                    </Col>
                                                                    <Col lg={12} md={12} xs={12} >
                                                                        <div className="pageNextBtn">
                                                                            <Button
                                                                                onClick={handleClose1}
                                                                                className="next">
                                                                                Save
                                                                            </Button>
                                                                        </div></Col>
                                                                </Row>
                                                            </Modal.Body>
                                                        </Modal>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="apartmentDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Apartment Details  </Accordion.Header>
                                                        {!display3 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="apartmentname2" value={apartmentname2}  label={"Apartment Name"} errorMessage={"Apartment Name is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentname2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="flatno2" value={flatno2}  label={"Flat No"} errorMessage={"Flat No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setFlatno2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableInputText type="text" name="apartmentextent2" value={apartmentextent2}  label={"Apartment Extent"} errorMessage={"Apartment Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentextent2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <TableDropDown required={true} onChange={(e) => setUnits3(e.target.value)}
                                                                    options={[
                                                                        { value: 0, label: "Please Select" },
                                                                        { value: 10, label: "1500 Sq Ft" },
                                                                        { value: 20, label: "3500 Sq Ft" },
                                                                        { value: 30, label: "2000 Sq Ft" },
                                                                    ]}
                                                                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required"} disabled={false} value={""} />

                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear" onClick={handleClear3}>clear</button>
                                                                <button className="next" onClick={handleClick3}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display3 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Apartment Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image  alt="Image" src="/images/edit-icon.svg" onClick={handleShow9} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Name</span>Magnum Saphire
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Flat No</span>2
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Extent</span>92
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Units</span>800 Sq Yd
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow10}>Add New</button>
                                                                        <button className="next" >Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show10} onHide={handleClose10}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Apartment Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="apartmentname1" value={apartmentname1}  label={"Apartment Name"} errorMessage={"Apartment Name is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentname1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="flatno1" value={flatno1}  label={"Flat No"} errorMessage={"Flat No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setFlatno1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="apartmentextent1" value={apartmentextent1}  label={"Apartment Extent"} errorMessage={"Apartment Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentextent1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} id="floatingInputCustom" placeholder="Units">
                                                                            <TableDropDown required={true} onChange={(e) => setUnits2(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "1500 Sq Yd" },
                                                                                { value: 20, label: "3500 Sq Yd" },
                                                                                { value: 30, label: "2000 Sq Yd" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose10}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show9} onHide={handleClose9}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Apartment Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="apartmentname" value={apartmentname}  label={"Apartment Name"} errorMessage={"Apartment Name is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentname(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="flatno" value={flatno} label={"Flat No"} errorMessage={"Flat No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setFlatno(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="text" name="apartmentextent" value={apartmentextent}  label={"Apartment Extent"} errorMessage={"Apartment Extent is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setApartmentextent(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <TableDropDown required={true} onChange={(e) => setUnits1(e.target.value)}
                                                                            options={[
                                                                                { value: 0, label: "Please Select" },
                                                                                { value: 10, label: "1500 Sq Yd" },
                                                                                { value: 20, label: "3500 Sq Yd" },
                                                                                { value: 30, label: "2000 Sq Yd" },
                                                                            ]}
                                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Units"} errorMessage={"Units is Required"} disabled={false} value={""} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose9}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>

                                            <div className="leaseDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Lease Details</Accordion.Header>
                                                        {!display6 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="date" name="wef2" value={wef2}  label={"W.E.F"} errorMessage={"W.E.F is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWef2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="period2" value={period2}  label={"Period in Months"} errorMessage={"Period in Months is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPeriod2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="advance2" value={advance2} label={"Advance in Rs"} errorMessage={"Advance in Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAdvance2(e.target.value)} dot={false} />

                                                                </Col>
                                                            </Row>
                                                            <h4>Rent Details</h4>
                                                            {
                                                                inputFields.map((data, index) => {
                                                                    const { fullName } = data;
                                                                    return (
                                                                        <Row className="mb-4" key={index}>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <TableInputText type="text" name="rentperiod2" value={rentperiod2}  label={"Rent Period"} errorMessage={"Rent Period is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentperiod2(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="rentamount2" value={rentamount2}  label={"Rent Amount"} errorMessage={"Rent Amount is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentamount2(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <TableDropDown required={true} onChange={(e) => setMonthly2(e.target.value)}
                                                                                options={[
                                                                                    { value: 0, label: "Please Select" },
                                                                                    { value: 10, label: "One" },
                                                                                    { value: 20, label: "Two" },
                                                                                    { value: 30, label: "Three" },
                                                                                ]}
                                                                                name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Monthly/ Yearly"} errorMessage={"Monthly/ Yearly is Required"} disabled={false} value={""} />

                                                                            </Col>
                                                                            <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                {
                                                                                    index === inputFields.length - 1 ?
                                                                                        (
                                                                                            <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                            </div>
                                                                                        )
                                                                                        :
                                                                                        (""
                                                                                        )
                                                                                }
                                                                            </Col></Row>
                                                                    )
                                                                })
                                                            }
                                                            <div className="pageNextBtn">
                                                                <button className="clear" onClick={handleClear4}>Clear</button>&ensp;&ensp;
                                                                <button className="next" onClick={handleClick6}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display6 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Lease Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow22} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>W.E.F</span>29/1/2022
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Period in Months</span>6
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Advance in Rs</span>2,200
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Rent Period</span>6 Months
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Rent Amount</span>6,000
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Monthly /Yearly</span>Monthly
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow21}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show21} onHide={handleClose21} className="modal-lg">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Lease Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="date" name="wef1" value={wef1}  label={"W.E.F"} errorMessage={"W.E.F is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWef1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="period1" value={period1}  label={"Period in Months"} errorMessage={"Period in Months is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPeriod1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="advance1" value={advance1}  label={"Advance in Rs"} errorMessage={"Advance in Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAdvance1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                    </Row>
                                                                    <h4>Rent Details</h4>
                                                                    {
                                                                        inputFields.map((data, index) => {
                                                                            const { fullName } = data;
                                                                            return (
                                                                                <Row className="mb-4" key={index} >
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <TableInputText type="text" name="rentperiod1" value={rentperiod1}  label={"Rent Period"} errorMessage={"Rent Period is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentperiod1(e.target.value)} dot={false} />

                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <TableInputText type="number" name="rentamount1" value={rentamount1}  label={"Rent Amount"} errorMessage={"Rent Amount is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentamount1(e.target.value)} dot={false} />

                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <TableDropDown required={true} onChange={(e) => setMonthly1(e.target.value)}
                                                                                        options={[
                                                                                            { value: 0, label: "Please Select" },
                                                                                            { value: 10, label: "One" },
                                                                                            { value: 20, label: "Two" },
                                                                                            { value: 30, label: "Three" },
                                                                                        ]}
                                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Monthly/ Yearly"} errorMessage={"Monthly/ Yearly is Required"} disabled={false} value={""} />

                                                                                    </Col>
                                                                                    <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                        {
                                                                                            index === inputFields.length - 1 ?
                                                                                                (
                                                                                                    <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                        <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                    </div>
                                                                                                )
                                                                                                :
                                                                                                (""
                                                                                                )
                                                                                        }
                                                                                    </Col>
                                                                                </Row>
                                                                            )
                                                                        })
                                                                    }
                                                                    <Row>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose21}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col></Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show22} onHide={handleClose22} className="modal-lg">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Lease Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="date" name="wef" value={wef}  label={"W.E.F"} errorMessage={"W.E.F is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setWef(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="period" value={period} label={"Period in Months"} errorMessage={"Period in Months is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setPeriod(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="advance" value={advance}  label={"Advance in Rs"} errorMessage={"Advance in Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAdvance(e.target.value)} dot={false} />

                                                                        </Col>
                                                                    </Row>
                                                                    <h4>Rent Details</h4>
                                                                    {
                                                                        inputFields.map((data, index) => {
                                                                            const { fullName } = data;
                                                                            return (
                                                                                <Row className="mb-4" key={index}>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <TableInputText type="text" name="rentperiod" value={rentperiod}  label={"Rent Period"} errorMessage={"Rent Period is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentperiod(e.target.value)} dot={false} />

                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <TableInputText type="number" name="rentamount" value={rentamount}  label={"Rent Amount"} errorMessage={"Rent Amount is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRentamount(e.target.value)} dot={false} />

                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <TableDropDown required={true} onChange={(e) => setMonthly(e.target.value)}
                                                                                        options={[
                                                                                            { value: 0, label: "Please Select" },
                                                                                            { value: 10, label: "One" },
                                                                                            { value: 20, label: "Two" },
                                                                                            { value: 30, label: "Three" },
                                                                                        ]}
                                                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Monthly/ Yearly"} errorMessage={"Monthly/ Yearly is Required"} disabled={false} value={""} />

                                                                                    </Col>
                                                                                    <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                        {
                                                                                            index === inputFields.length - 1 ?
                                                                                                (
                                                                                                    <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                        <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                    </div>
                                                                                                )
                                                                                                :
                                                                                                (""
                                                                                                )
                                                                                        }
                                                                                    </Col></Row>
                                                                            )
                                                                        })
                                                                    }
                                                                    <Row>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose22}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div></Col></Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="linkDocuments mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Link Documents</Accordion.Header>
                                                        {!display && <Accordion.Body >
                                                            <Row className="mb-4">
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="srocode2" value={srocode2}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSrocode2(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="regdocno2" value={regdocno2} label={"Regular Document No"} errorMessage={"Regular Document No is Required"} required={true} disabled={false} maxLength={1}
                                                                    // onChange={(e) => regdocno2(e.target.value)}
                                                                    dot={false} onChange={undefined} />

                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="bookno3" value={bookno3}  label={"Book No"} errorMessage={"Book No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBookno3(e.target.value)} dot={false} />

                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <TableInputText type="number" name="regyear2" value={regyear2}  label={"Registration Year"} errorMessage={"Registration Year is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRegyear2(e.target.value)} dot={false} />

                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear" onClick={handleClear5}>Clear</button>&ensp;&ensp;
                                                                <button onClick={handleClick} className="next">Done</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Link Documents
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow16} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>SRO Code</span>2234
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Reg Doc No.</span>23
                                                                                            </h6>

                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Reg Year</span>2022
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Book No.</span>1
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow15}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show15} onHide={handleClose15}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="srocode1" value={srocode1}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSrocode1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="regdocno1" value={regdocno1}  label={"Regular Document No"} errorMessage={"Regular Document No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRegdocno1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="bookno2" value={bookno2}  label={"Book No"} errorMessage={"Book No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBookno2(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="regyear1" value={regyear1}  label={"Registration Year"} errorMessage={"Registration Year is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRegyear1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose15}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show16} onHide={handleClose16}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="srocode" value={srocode}  label={"SRO Code"} errorMessage={"SRO Code is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setSrocode(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="regdocno" value={regdocno}  label={"Regular Document No"} errorMessage={"Regular Document No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRegdocno(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="bookno1" value={bookno1}  label={"Book No"} errorMessage={"Book No is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setBookno1(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <TableInputText type="number" name="regyear" value={regyear}  label={"Registration Year"} errorMessage={"Registration Year is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setRegyear(e.target.value)} dot={false} />

                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button
                                                                                    onClick={handleClose16}
                                                                                    className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="marketValue mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Market Value  <span className="propertydetails-topbutton1 float-end mt-3">
                                                        </span></Accordion.Header>
                                                        <Accordion.Body>
                                                            <Form className="float-end radioTop-pd">
                                                                <div key="inline-radio" className="mb-3">
                                                                    <Form.Check
                                                                        inline
                                                                        label="Online Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-1" checked />
                                                                    <Form.Check
                                                                        inline
                                                                        label="Post Manual Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-2" />
                                                                </div>
                                                            </Form>
                                                            <div className="mt-5">
                                                                <div>
                                                                    {cards1.map((card, index) => (
                                                                        <div key={index} >
                                                                            <div>
                                                                                <Row className="mb-4">
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <TableInputText type="number" name="loan" value={loan}  label={"Loan Amount in Rs"} errorMessage={"Loan Amount in Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setLoan(e.target.value)} dot={false} />

                                                                                    </Col></Row>
                                                                                <div className="pageNextBtn">
                                                                                    <button className="clear">Clear</button>
                                                                                    <button onClick={handleNextClick} className="next">Next</button>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                {!buttonClicked1 && (
                                                                    <div>
                                                                        <Row className="mb-4">
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="landcost" value={landcost} label={"Land Cost Rs"} errorMessage={"Land Cost Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setLandcost(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="structurecost" value={structurecost}  label={"Structured Cost Rs"} errorMessage={"Structured Cost Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setStructurecost(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={5} md={5} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="otherp" value={otherp}  label={"Other Property Cost Rs (Tree, Well, etc.,)"} errorMessage={"Other Property Cost Rs Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setOtherp(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="value" value={value}  label={"Value in Rs"} errorMessage={"Value in Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setValue(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="cvalue" value={cvalue}  label={"Consideration value"} errorMessage={"Consideration value is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setCvalue(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="marketvalue" value={marketvalue}  label={"Market value"} errorMessage={"Market value is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setMarketvalue(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <TableInputText type="number" name="annual" value={annual}  label={"Annual Rent Rs"} errorMessage={"Annual Rent Rs is Required"} required={true} disabled={false} maxLength={1} onChange={(e) => setAnnual(e.target.value)} dot={false} />

                                                                            </Col>
                                                                            <div className="pageNextBtn">
                                                                                <button className="clear" onClick={handleClear2}>Clear</button>
                                                                                <button onClick={handleButtonClick1} className="next">Next</button>
                                                                            </div>
                                                                        </Row>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                        </Tab.Pane>
                                        <Tab.Pane eventKey="second">
                                            <div className="scheduleDetails mb-3">
                                                <Accordion defaultActiveKey="0">
                                                    <Accordion.Item eventKey="0"  >
                                                        <Accordion.Header>Basic Details
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput1}
                                                                            placeholder="Book No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Book No
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput}
                                                                            placeholder="Year" />
                                                                        <Form.Label htmlFor="floatingInputCustom">Year</Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="CS Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            CS No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <Row >
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="1 out of 2 schedules." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            1 out of 2 schedules : <span style={{ fontWeight: 'bold' }}>URBAN</span>
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="Jurisdication" id="floatingInputCustom" placeholder="Jurisdication">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Kankipadu</option>
                                                                            <option value="2">Guntur</option>
                                                                            <option value="3">Ongole</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom" class="float-label1">
                                                                            Jurisdication
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="villageName" id="floatingInputCustom" placeholder="villageName">
                                                                            <option value="0" selected>Please Select</option>
                                                                            <option value="1">Amaravathi</option>
                                                                            <option value="2">Tenneru</option>
                                                                            <option value="3">Karumanchi</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Village Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="scheduleDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Schedule Details <span className="propertydetails-topbutton float-end">Permission Granted</span>
                                                        </Accordion.Header>
                                                        <Accordion.Body className="accordionContent-sd">
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown onSelect={handleItemClick}>
                                                                                <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    {selectedItem || 'Please Select'}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Local Body</th>
                                                                                                <th className="text-center">Local Body Desc</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">01</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='Municipal Corporation'
                                                                                                    >
                                                                                                        Municipal Corporation
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">02</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='SPL/ Selection grade municipality'>
                                                                                                        SPL/ Selection grade municipality
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">03</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='other Municipality/ Notified Area'>
                                                                                                        other Municipality/ Notified Area
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Village Name  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown >
                                                                                <Dropdown.Toggle id="" className=" form-select" style={{ border: '1px solid #2279c5' }} variant="">
                                                                                    {selectedItems.length > 0 ? selectedItems.join(", ") : "Please Select"}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Select</th>
                                                                                                <th className="text-center" >Claimant Details</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("All")}>All</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Rahul")}>Rahul</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Bindu")}>Bindu</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("33")}>33</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("55")}>55</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("77")}>77</Dropdown.Item></td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Map Claimants  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="landUse" id="floatingInputCustom" placeholder="Land Use">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1">Farming</option>
                                                                            <option value="2">Rent</option>
                                                                            <option value="3">Own Property</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Land Use
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="localBody" id="floatingInputCustom" placeholder="ULC Act">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Vacant Land</option>
                                                                            <option value="2">Building</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            ULC Act
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="mapClaimants" id="floatingInputCustom" placeholder="Locality/ Habitation">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Vuyyuru</option>
                                                                            <option value="2">Koduru</option>
                                                                            <option value="3">Gannavaram</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Locality/ Habitation
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Ward No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Ward No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Block No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Block No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown>
                                                                                <Dropdown.Toggle id="" className=" form-select remove-icon" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    Please Select
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Door Number</th>
                                                                                                <th className="text-center">Building Number</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">
                                                                                                    <input type="" className="form-control1 " defaultValue="529" id="floatingPassword" placeholder=""></input></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <input type="" className="form-control1" defaultValue="34" id="" placeholder=""></input></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <Row >
                                                                                                        <Col lg={8} md={8} xs={12} ></Col>
                                                                                                        <Col lg={4} md={4} xs={12} >
                                                                                                            <Image alt="Image" src="/images/plus-circle.svg" className="plus-circle-img" />
                                                                                                        </Col>
                                                                                                    </Row></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}> Door No.  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Survey No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Survey No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Sub-Survey No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Sub-Survey No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Survey Extent" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Survey Extent
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            autoComplete="off"
                                                                            placeholder="Layout Name." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Layout Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Layout Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Layout Number
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput3}
                                                                            placeholder="Ptin Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Ptin Number
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Plot No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Plot No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Plinth Area" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Plinth Area
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="localBody" id="floatingInputCustom" placeholder="Building Type - House/Flat">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Apartment</option>
                                                                            <option value="2">House</option>
                                                                            <option value="3">Hotel</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Building Type - House/Flat
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>
                                                                <button className="next" onClick={handleShow2}>Next</button>
                                                                <Modal show={show2} onHide={handleClose2}>
                                                                    <Modal.Header closeButton>
                                                                        <Modal.Title>Attention!</Modal.Title>
                                                                    </Modal.Header>
                                                                    <Modal.Body className="justify-content-center text-center"><h6>Given property details is in prohibited property Area</h6></Modal.Body>
                                                                    <Modal.Footer className="justify-content-center">
                                                                        <Button className="submit" onClick={handleClose2}>
                                                                            Submit for request
                                                                        </Button>
                                                                    </Modal.Footer>
                                                                </Modal>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="boundaries mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Boundaries</Accordion.Header>
                                                        <Accordion.Body>
                                                            <h6 className="mb-4"><small>Property Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="East" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            East
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="West" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            West
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="North" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            North
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="South" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            South
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="PPD Desc" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            PPD Desc
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Total Extent/Undivided Share" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Total Extent/Undivided Share
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={12} md={12} xs={12} className="mb-3" >
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Units">
                                                                                <option value="0">Please Select</option>
                                                                                <option value="1" >500 sq yd</option>
                                                                                <option value="2">800 sq yd</option>
                                                                                <option value="3">1000 sq yd</option>
                                                                            </Form.Select>
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Units
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                </Col>
                                                            </Row>
                                                            <h6 className="mb-4"><small>Flat Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="East" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            East
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="West" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            West
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="North" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            North
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="South" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            South
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>
                                                                <button className="next">Next</button>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="structureDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Structure Details </Accordion.Header>
                                                        <Accordion.Body>
                                                            <div>
                                                                <div>
                                                                    <div >
                                                                        {cards2.map((card, index) => (
                                                                            <div key={index} >
                                                                                <div>
                                                                                    <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                                        <Col lg={3} md={4} xs={12} className="mb-3" />
                                                                                        <Col lg={6} md={4} xs={12} className="mb-3">
                                                                                            <div className="card">
                                                                                                <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                                    <h5>
                                                                                                        Structure Details
                                                                                                    </h5>
                                                                                                    <h4 className="cardBtns">
                                                                                                        <button className="edit">
                                                                                                            <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow7} />
                                                                                                        </button>
                                                                                                        <button className="delete">
                                                                                                            <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                                        </button>
                                                                                                    </h4>
                                                                                                </div>
                                                                                                <div className="cardBody">
                                                                                                    <Row>
                                                                                                        <Col lg={12} md={12} xs={12}>
                                                                                                            <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                                <h6>
                                                                                                                    <span>Total Floors</span><center>2</center>
                                                                                                                </h6>
                                                                                                                <h6>
                                                                                                                    <span>Floor No.</span><center>2</center>
                                                                                                                </h6>
                                                                                                                <h6>
                                                                                                                    <span>Structure Type</span><center>RCC</center>
                                                                                                                </h6>
                                                                                                            </div>
                                                                                                            <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                                <h6>
                                                                                                                    <span>Plinth Area</span><center>2,200 Sq.ft</center>
                                                                                                                </h6>
                                                                                                                <h6 >
                                                                                                                    <span>Stage of Construction</span><center>Under...</center>
                                                                                                                </h6>
                                                                                                                <h6 >
                                                                                                                    <span>Age</span><center>5 Years</center>
                                                                                                                </h6>
                                                                                                            </div>
                                                                                                        </Col>
                                                                                                    </Row>
                                                                                                </div>
                                                                                            </div>
                                                                                        </Col>
                                                                                        <div className="pageNextBtn">
                                                                                            <button className="clear" onClick={handleShow3}>Add New</button>
                                                                                            <button className="next">Next</button>
                                                                                        </div>
                                                                                    </Row>
                                                                                </div>
                                                                            </div>))}
                                                                        {!buttonClicked2 && (
                                                                            <div>
                                                                                <Row className="mb-4">
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                                <option value="0" selected>Please Select</option>
                                                                                                <option value="1" >1</option>
                                                                                                <option value="2">2</option>
                                                                                                <option value="3">3</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Total Floors
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Floor Number">
                                                                                                <option value="0" selected>Please Select</option>
                                                                                                <option value="1" >1</option>
                                                                                                <option value="2" >2</option>
                                                                                                <option value="3">3</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Floor Number
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Structure Type">
                                                                                                <option value="0" selected>Please Select</option>
                                                                                                <option value="1" >Concrete</option>
                                                                                                <option value="2">Wood</option>
                                                                                                <option value="3">Steel</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Structure Type
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                                                <option value="0" selected>Please Select</option>
                                                                                                <option value="1">Partial</option>
                                                                                                <option value="2">Initial</option>
                                                                                                <option value="3">Closure</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Stage of Construction
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="number"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                onInput={handleInput2}
                                                                                                placeholder="Age" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Age
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="text"
                                                                                                autoComplete="off"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Plinth Area" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Plinth Area
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                </Row>
                                                                                <div className="pageNextBtn">
                                                                                    <button className="clear" onClick={handleButtonClick2}>Add new</button>
                                                                                    <button className="next">Next</button>
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <Modal show={show7} onHide={handleClose7}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Structure Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1">1</option>
                                                                                    <option value="2">2</option>
                                                                                    <option value="3" selected>3</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Total Floors
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Floor Number
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1" selected>One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Structure Type
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1" selected>One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Stage of Construction
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput2}
                                                                                    placeholder="Age" defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Age
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Plinth Area" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Plinth Area
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose7} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show3} onHide={handleClose3}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Structure Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">1</option>
                                                                                    <option value="2">2</option>
                                                                                    <option value="3">3</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Total Floors
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2" >Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Floor Number
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1" >One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Structure Type
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1" >One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Stage of Construction
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput2}
                                                                                    placeholder="Age" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Age
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Plinth Area" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Plinth Area
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose3} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="apartmentDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Apartment Details  </Accordion.Header>
                                                        {!display4 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="Apartment Name" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Apartment Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Flat No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Flat No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Apartment Extent" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Apartment Extent
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Units">
                                                                            <option value="0" selected>Please Select</option>
                                                                            <option value="1" >1500 Sq Ft</option>
                                                                            <option value="2">3500 Sq Ft</option>
                                                                            <option value="3">2000 Sq Ft</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Units
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">clear</button>
                                                                <button className="next" onClick={handleClick4}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display4 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Apartment Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit" >
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow12} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Name</span>Magnum Saphire
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Flat No</span>2
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Extent</span>92
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Units</span>800 Sq Yd
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow11}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show12} onHide={handleClose12}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Apartment Details </Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress2}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Name" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Name
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Flat No." defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Flat No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Extent" defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Extent
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} id="floatingInputCustom" placeholder="Units">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" >Please Select</option>
                                                                                    <option value="1" selected>200 Sq Yd</option>
                                                                                    <option value="2">800 Sq Yd</option>
                                                                                    <option value="3">600 Sq Yd</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Units
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose12} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div></Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show11} onHide={handleClose11}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Apartment Details </Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress2}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Name" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Name
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Flat No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Flat No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Extent" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Extent
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} id="floatingInputCustom" placeholder="Units">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1" >200 Sq Yd</option>
                                                                                    <option value="2">800 Sq Yd</option>
                                                                                    <option value="3">600 Sq Yd</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Units
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose11} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="leaseDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Lease Details</Accordion.Header>
                                                        {!display7 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="date"
                                                                            type="date"
                                                                            autoComplete="off"
                                                                            placeholder="" />
                                                                        <label htmlFor="floatingInputCustom">
                                                                            W.E.F
                                                                        </label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Period in Months" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Period in Months
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Advance in Rs" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Advance in Rs
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <h4>Rent Details</h4>
                                                            {
                                                                inputFields.map((data, index) => {
                                                                    const { fullName } = data;
                                                                    return (
                                                                        <Row className="mb-4" key={index}>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="text"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Rent Period" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Rent Period
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control name="fullName"
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Rent Amount" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Rent Amount
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                        <option value="0" selected>Please Select</option>
                                                                                        <option value="1">One</option>
                                                                                        <option value="2">Two</option>
                                                                                        <option value="3">Three</option>
                                                                                    </Form.Select>
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Monthly/ Yearly
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                {
                                                                                    index === inputFields.length - 1 ?
                                                                                        (
                                                                                            <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                            </div>
                                                                                        )
                                                                                        :
                                                                                        (""
                                                                                        )
                                                                                }
                                                                            </Col></Row>
                                                                    )
                                                                })
                                                            }
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>&ensp;&ensp;
                                                                <button className="next" onClick={handleClick7}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display7 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Lease Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow24} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>W.E.F</span>29/1/2022
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Period in Months</span>6
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Advance in Rs</span>2,200
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Rent Period</span>6 Months
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Rent Amount</span>6,000
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Monthly /Yearly</span>Monthly
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow23}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                        </Accordion.Body>}
                                                        <Modal show={show23} onHide={handleClose23} className="modal-lg">
                                                            <Modal.Header closeButton>
                                                                <Modal.Title>Add Lease Details</Modal.Title>
                                                            </Modal.Header>
                                                            <Modal.Body>
                                                                <Row className="mb-4">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="date"
                                                                                type="date"
                                                                                autoComplete="off"
                                                                                placeholder="" />
                                                                            <label htmlFor="floatingInputCustom">
                                                                                W.E.F
                                                                            </label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="floatingInputCustom"
                                                                                type="number"
                                                                                autoComplete="off"
                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                onKeyDown={handleKeyPress}
                                                                                onPaste={pasteText}
                                                                                placeholder="Period in Months" />
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Period in Months
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="floatingInputCustom"
                                                                                type="number"
                                                                                autoComplete="off"
                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                onKeyDown={handleKeyPress}
                                                                                onPaste={pasteText}
                                                                                placeholder="Advance in Rs" />
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Advance in Rs
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                </Row>
                                                                <h4>Rent Details</h4>
                                                                {
                                                                    inputFields.map((data, index) => {
                                                                        const { fullName } = data;
                                                                        return (
                                                                            <Row className="mb-4" key={index}>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            autoComplete="off"
                                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            placeholder="Rent Period" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Rent Period
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control name="fullName"
                                                                                            id="floatingInputCustom"
                                                                                            type="number"
                                                                                            autoComplete="off"
                                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            placeholder="Rent Amount" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Rent Amount
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                            <option value="0" selected>Please Select</option>
                                                                                            <option value="1" >One</option>
                                                                                            <option value="2">Two</option>
                                                                                            <option value="3">Three</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Monthly/ Yearly
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                    {
                                                                                        index === inputFields.length - 1 ?
                                                                                            (
                                                                                                <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                    <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                </div>
                                                                                            )
                                                                                            :
                                                                                            (""
                                                                                            )
                                                                                    }
                                                                                </Col></Row>
                                                                        )
                                                                    })
                                                                }
                                                                <Col lg={12} md={12} xs={12}>
                                                                    <div className="pageNextBtn">
                                                                        <Button onClick={handleClose23} className="next">
                                                                            Save
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Modal.Body>
                                                        </Modal>
                                                        <Modal show={show24} onHide={handleClose24} className="modal-lg">
                                                            <Modal.Header closeButton>
                                                                <Modal.Title>Edit Lease Details</Modal.Title>
                                                            </Modal.Header>
                                                            <Modal.Body>
                                                                <Row className="mb-4">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="date"
                                                                                type="date"
                                                                                autoComplete="off"
                                                                                placeholder="" defaultValue="19/03/2022" />
                                                                            <label htmlFor="floatingInputCustom">
                                                                                W.E.F
                                                                            </label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="floatingInputCustom"
                                                                                type="number"
                                                                                autoComplete="off"
                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                onKeyDown={handleKeyPress}
                                                                                onPaste={pasteText}
                                                                                placeholder="Period in Months" defaultValue="10" />
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Period in Months
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Control
                                                                                id="floatingInputCustom"
                                                                                type="number"
                                                                                autoComplete="off"
                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                onKeyDown={handleKeyPress}
                                                                                onPaste={pasteText}
                                                                                placeholder="Advance in Rs" defaultValue="100000/-" />
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Advance in Rs
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                </Row>
                                                                <h4>Rent Details</h4>
                                                                {
                                                                    inputFields.map((data, index) => {
                                                                        const { fullName } = data;
                                                                        return (
                                                                            <Row className="mb-4" key={index}>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control defaultValue="12 Months"
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            autoComplete="off"
                                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            placeholder="Rent Period" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Rent Period
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control name="fullName"
                                                                                            id="floatingInputCustom"
                                                                                            type="number"
                                                                                            autoComplete="off"
                                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            placeholder="Rent Amount" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Rent Amount
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                            <option value="0">Please Select</option>
                                                                                            <option value="1" selected>One</option>
                                                                                            <option value="2">Two</option>
                                                                                            <option value="3">Three</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Monthly/ Yearly
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                    {
                                                                                        index === inputFields.length - 1 ?
                                                                                            (
                                                                                                <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                    <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                </div>
                                                                                            )
                                                                                            :
                                                                                            (""
                                                                                            )
                                                                                    }
                                                                                </Col></Row>
                                                                        )
                                                                    })
                                                                }
                                                                <Col lg={12} md={12} xs={12}>
                                                                    <div className="pageNextBtn">
                                                                        <Button onClick={handleClose24} className="next">
                                                                            Save
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Modal.Body>
                                                        </Modal>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="linkDocuments mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Link Documents</Accordion.Header>
                                                        {!display1 && <Accordion.Body >
                                                            <Row className="mb-4">
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="SRO Code" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            SRO Code
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Regular Document No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Regular Document No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput1}
                                                                            placeholder="Book No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Book No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput}
                                                                            placeholder="Registration Year" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Registration Year
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Cancel</button>&ensp;&ensp;
                                                                <button onClick={handleClick1} className="next">Done</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display1 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Link Documents
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow18} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>SRO Code</span>2234
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Reg Doc No.</span>23
                                                                                            </h6>

                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Reg Year</span>2022
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Book No.</span>13
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow17}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show17} onHide={handleClose17}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="SRO Code" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    SRO Code
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Regular Document No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Regular Document No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput1}
                                                                                    placeholder="Book No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Book No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput}
                                                                                    placeholder="Registration Year" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Registration Year
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose17} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show18} onHide={handleClose18}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="SRO Code" defaultValue="33" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    SRO Code
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Regular Document No." defaultValue="549" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Regular Document No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput1}
                                                                                    placeholder="Book No." defaultValue="5" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Book No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput}
                                                                                    placeholder="Registration Year" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Registration Year
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose18} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="marketValue mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Market Value  <span className="propertydetails-topbutton1 float-end mt-3">
                                                        </span></Accordion.Header>
                                                        <Accordion.Body>
                                                            <Form className="float-end radioTop-pd">
                                                                <div key="inline-radio" className="mb-3">
                                                                    <Form.Check
                                                                        inline
                                                                        label="Online Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-1" checked />
                                                                    <Form.Check
                                                                        inline
                                                                        label="Post Manual Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-2" />
                                                                </div>
                                                            </Form>
                                                            <div className="mt-5">
                                                                <div>
                                                                    {cards3.map((card, index) => (
                                                                        <div key={index} >
                                                                            <div>
                                                                                <Row className="mb-4">
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="number"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Loan Amount in Rs" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Loan Amount in Rs
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col></Row>
                                                                                <div className="pageNextBtn">
                                                                                    <button className="clear">Clear</button>
                                                                                    <button onClick={handleNextClick} className="next">Next</button>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                {!buttonClicked3 && (
                                                                    <div>
                                                                        <Row className="mb-4">
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Land Cost Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Land Cost Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Structured Cost Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Structured Cost Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={5} md={5} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Other Property Cost Rs (Tree, Well, etc.,)" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Other Property Cost Rs (Tree, Well, etc.,)
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Value in Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Value in Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Consideration Value" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Consideration Value
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Market Value" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Market Value
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Annual Rent Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Annual Rent Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <div className="pageNextBtn">
                                                                                <button className="clear">Clear</button>
                                                                                <button onClick={handleButtonClick3} className="next">Next</button>
                                                                            </div>
                                                                        </Row>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                        </Tab.Pane>
                                        <Tab.Pane eventKey="third">
                                            <div className="scheduleDetails mb-3">
                                                <Accordion defaultActiveKey="0">
                                                    <Accordion.Item eventKey="0"  >
                                                        <Accordion.Header>Basic Details
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput1}
                                                                            placeholder="Book No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Book No
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput}
                                                                            placeholder="Year" />
                                                                        <Form.Label htmlFor="floatingInputCustom">Year</Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="CS Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            CS No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <Row >
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="1 out of 2 schedules." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            1 out of 2 schedules : <span style={{ fontWeight: 'bold' }}>URBAN</span>
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="Jurisdication" id="floatingInputCustom" placeholder="Jurisdication">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1">Kankipadu</option>
                                                                            <option value="2">Guntur</option>
                                                                            <option value="3">Ongole</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Jurisdication
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="villageName" id="floatingInputCustom" placeholder="villageName">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Amaravathi</option>
                                                                            <option value="2" >Tenneru</option>
                                                                            <option value="3">Karumanchi</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom" >
                                                                            Village Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="scheduleDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Schedule Details <span className="propertydetails-topbutton float-end">Permission Granted</span>
                                                        </Accordion.Header>
                                                        <Accordion.Body className="accordionContent-sd">
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown onSelect={handleItemClick}>
                                                                                <Dropdown.Toggle id="local-body-dropdown" className="form-select" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    {selectedItem || 'Please Select'}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Local Body</th>
                                                                                                <th className="text-center">Local Body Desc</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">01</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='Municipal Corporation'
                                                                                                    >
                                                                                                        Municipal Corporation
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">02</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='SPL/ Selection grade municipality'>
                                                                                                        SPL/ Selection grade municipality
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center">03</td>
                                                                                                <td>
                                                                                                    <Dropdown.Item eventKey='other Municipality/ Notified Area'>
                                                                                                        other Municipality/ Notified Area
                                                                                                    </Dropdown.Item>
                                                                                                </td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Village Name  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown >
                                                                                <Dropdown.Toggle id="" className=" form-select" style={{ border: '1px solid #2279c5' }} variant="">
                                                                                    {selectedItems.length > 0 ? selectedItems.join(", ") : "Please Select"}
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Select</th>
                                                                                                <th className="text-center" >Claimant Details</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("All")}>All</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Rahul")}>Rahul</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("Bindu")}>Bindu</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("33")}>33</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("55")}>55</Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"><Form.Check aria-label="" /></td>
                                                                                                <td><Dropdown.Item onClick={() => handleItemClick1("77")}>77</Dropdown.Item></td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}>  Map Claimants  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="landUse" id="floatingInputCustom" placeholder="Land Use">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Farming</option>
                                                                            <option value="2">Rent</option>
                                                                            <option value="3">Own Property</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Land Use
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="localBody" id="floatingInputCustom" placeholder="ULC Act">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Vacant Land</option>
                                                                            <option value="2">Building</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            ULC Act
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="mapClaimants" id="floatingInputCustom" placeholder="Locality/ Habitation">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Vuyyuru</option>
                                                                            <option value="2">Koduru</option>
                                                                            <option value="3">Gannavaram</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Locality/ Habitation
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Ward No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Ward No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Block No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Block No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <div className="drop-section">
                                                                        <Form.Floating>
                                                                            <Dropdown>
                                                                                <Dropdown.Toggle id="" className=" form-select remove-icon" variant="" style={{ border: '1px solid #2279c5' }}>
                                                                                    Please Select
                                                                                </Dropdown.Toggle>
                                                                                <Dropdown.Menu>
                                                                                    <table className="tableData listData tableheadBg table mb-0">
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th className="text-center">Door Number</th>
                                                                                                <th className="text-center">Building Number</th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="text-center">
                                                                                                    <input type="" className="form-control1 " defaultValue="529" id="floatingPassword" placeholder=""></input></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <input type="" className="form-control1" defaultValue="34" id="" placeholder=""></input></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="text-center"></td>
                                                                                                <td><Dropdown.Item href="#/action-1">
                                                                                                    <Row >
                                                                                                        <Col lg={8} md={8} xs={12} ></Col>
                                                                                                        <Col lg={4} md={4} xs={12} >
                                                                                                            <Image alt="Image" src="/images/plus-circle.svg" className="plus-circle-img" />
                                                                                                        </Col>
                                                                                                    </Row></Dropdown.Item></td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </Dropdown.Menu>
                                                                            </Dropdown>
                                                                            <Form.Label htmlFor="floatingInputCustom" style={{ top: "-25px", }}>
                                                                                <span style={{ background: "white", padding: "4px" }}> Door No.  </span>
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </div>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Survey No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Survey No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Sub-Survey No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Sub-Survey No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Survey Extent" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Survey Extent
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            autoComplete="off"
                                                                            placeholder="Layout Name." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Layout Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Layout Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Layout Number
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput3}
                                                                            placeholder="Ptin Number" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Ptin Number
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Plot No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Plot No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Plinth Area" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Plinth Area
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="localBody" id="floatingInputCustom" placeholder="Building Type - House/Flat">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1">Apartment</option>
                                                                            <option value="2">House</option>
                                                                            <option value="3">Hotel</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Building Type - House/Flat
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>
                                                                <button className="next" onClick={handleShow4}>Next</button>
                                                                <Modal show={show4} onHide={handleClose4}>
                                                                    <Modal.Header closeButton>
                                                                        <Modal.Title>Attention!</Modal.Title>
                                                                    </Modal.Header>
                                                                    <Modal.Body className="justify-content-center text-center"><h6>Given property details is in prohibited property Area</h6></Modal.Body>
                                                                    <Modal.Footer className="justify-content-center">
                                                                        <Button className="submit" onClick={handleClose4}>
                                                                            Submit for request
                                                                        </Button>
                                                                    </Modal.Footer>
                                                                </Modal>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="boundaries mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Boundaries</Accordion.Header>
                                                        <Accordion.Body>
                                                            <h6 className="mb-4"><small>Property Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="East" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            East
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="West" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            West
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="North" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            North
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="South" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            South
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="PPD Desc" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            PPD Desc
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Total Extent/Undivided Share" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Total Extent/Undivided Share
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={12} md={12} xs={12} className="mb-3" >
                                                                    <Col lg={12} md={12} xs={12} className="mb-3">
                                                                        <Form.Floating>
                                                                            <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Units">
                                                                                <option value="0">Please Select</option>
                                                                                <option value="1">500 sq yd</option>
                                                                                <option value="2">800 sq yd</option>
                                                                                <option value="3">1000 sq yd</option>
                                                                            </Form.Select>
                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                Units
                                                                            </Form.Label>
                                                                        </Form.Floating>
                                                                    </Col>
                                                                </Col>
                                                            </Row>
                                                            <h6 className="mb-4"><small>Flat Boundaries</small></h6>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="East" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            East
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="West" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            West
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="North" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            North
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="South" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            South
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>
                                                                <button className="next">Next</button>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="structureDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Structure Details </Accordion.Header>
                                                        <Accordion.Body>
                                                            <div>
                                                                <div>
                                                                    {cards4.map((card, index) => (
                                                                        <div key={index} >
                                                                            <div>
                                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                                    <Col lg={3} md={4} xs={12} className="mb-3" />
                                                                                    <Col lg={6} md={4} xs={12} className="mb-3">
                                                                                        <div className="card">
                                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                                <h5>
                                                                                                    Structure Details
                                                                                                </h5>
                                                                                                <h4 className="cardBtns">
                                                                                                    <button className="edit">
                                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow8} />
                                                                                                    </button>
                                                                                                    <button className="delete">
                                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                                    </button>
                                                                                                </h4>
                                                                                            </div>
                                                                                            <div className="cardBody">
                                                                                                <Row>
                                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                            <h6>
                                                                                                                <span>Total Floors</span><center>2</center>
                                                                                                            </h6>
                                                                                                            <h6>
                                                                                                                <span>Floor No.</span><center>2</center>
                                                                                                            </h6>
                                                                                                            <h6>
                                                                                                                <span>Structure Type</span><center>RCC</center>
                                                                                                            </h6>
                                                                                                        </div>
                                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                                            <h6>
                                                                                                                <span>Plinth Area</span><center>2,200 Sq.ft</center>
                                                                                                            </h6>
                                                                                                            <h6 >
                                                                                                                <span>Stage of Construction</span><center>Under...</center>
                                                                                                            </h6>
                                                                                                            <h6 >
                                                                                                                <span>Age</span><center>5 Years</center>
                                                                                                            </h6>
                                                                                                        </div>
                                                                                                    </Col>
                                                                                                </Row>
                                                                                            </div>
                                                                                        </div>
                                                                                    </Col>
                                                                                    <div className="pageNextBtn">
                                                                                        <button className="clear" onClick={handleShow5}>Add New</button>
                                                                                        <button className="next">Next</button>
                                                                                    </div>
                                                                                </Row>
                                                                            </div></div>))}
                                                                    {!buttonClicked4 && (
                                                                        <div>
                                                                            <Row className="mb-4">
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                            <option value="0" selected>Please Select</option>
                                                                                            <option value="1" >1</option>
                                                                                            <option value="2">2</option>
                                                                                            <option value="3">3</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Total Floors
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Floor Number">
                                                                                            <option value="0" selected>Please Select</option>
                                                                                            <option value="1" >1</option>
                                                                                            <option value="2">2</option>
                                                                                            <option value="3">3</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Floor Number
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Structure Type">
                                                                                            <option value="0" selected>Please Select</option>
                                                                                            <option value="1" >Concrete</option>
                                                                                            <option value="2">Wood</option>
                                                                                            <option value="3">Steel</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Structure Type
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                                            <option value="0" selected>Please Select</option>
                                                                                            <option value="1">Partial</option>
                                                                                            <option value="2">Initial</option>
                                                                                            <option value="3">Closure</option>
                                                                                        </Form.Select>
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Stage of Construction
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="number"
                                                                                            autoComplete="off"
                                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            onInput={handleInput2}
                                                                                            placeholder="Age" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Age
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                    <Form.Floating>
                                                                                        <Form.Control
                                                                                            id="floatingInputCustom"
                                                                                            type="text"
                                                                                            autoComplete="off"
                                                                                            onKeyDown={handleKeyPress}
                                                                                            onPaste={pasteText}
                                                                                            placeholder="Plinth Area" />
                                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                                            Plinth Area
                                                                                        </Form.Label>
                                                                                    </Form.Floating>
                                                                                </Col>
                                                                            </Row>
                                                                            <div className="pageNextBtn">
                                                                                <button className="clear" onClick={handleButtonClick4}>Add new</button>
                                                                                <button className="next">Next</button>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <Modal show={show8} onHide={handleClose8}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Structure Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1">1</option>
                                                                                    <option value="2">2</option>
                                                                                    <option value="3" selected>3</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Total Floors
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2" selected>Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Floor Number
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1" selected>One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Structure Type
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0">Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2" selected>Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Stage of Construction
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput2}
                                                                                    placeholder="Age" defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Age
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Plinth Area" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Plinth Area
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose8} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show5} onHide={handleClose5}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Structure Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Total Floors">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">1</option>
                                                                                    <option value="2">2</option>
                                                                                    <option value="3" >3</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Total Floors
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Floor Number">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2" >Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Floor Number
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Structure Type">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1" >One</option>
                                                                                    <option value="2">Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Structure Type
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3" id="floatingInputCustom" placeholder="Stage of Construction">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1">One</option>
                                                                                    <option value="2" >Two</option>
                                                                                    <option value="3">Three</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Stage of Construction
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput2}
                                                                                    placeholder="Age" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Age
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Plinth Area" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Plinth Area
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} >
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose1} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="apartmentDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Apartment Details  </Accordion.Header>
                                                        {!display5 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress2}
                                                                            onPaste={pasteText}
                                                                            placeholder="Apartment Name" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Apartment Name
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Flat No" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Flat No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Apartment Extent" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Apartment Extent
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Units">
                                                                            <option value="0" selected>Please Select</option>
                                                                            <option value="1" >1500 Sq Ft</option>
                                                                            <option value="2">3500 Sq Ft</option>
                                                                            <option value="3">2000 Sq Ft</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Units
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">clear</button>
                                                                <button className="next" onClick={handleClick5}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display5 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Apartment Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow14} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Name</span>Magnum Saphire
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Flat No</span>2
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Apartment Extent</span>92
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Units</span>800 Sq Yd
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow13}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show13} onHide={handleClose13}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Apartment Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress2}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Name" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Name
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Flat No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Flat No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Extent" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Extent
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} id="floatingInputCustom" placeholder="Units">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" selected>Please Select</option>
                                                                                    <option value="1" >200 Sq Yd</option>
                                                                                    <option value="2">800 Sq Yd</option>
                                                                                    <option value="3">600 Sq Yd</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Units
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose13} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show14} onHide={handleClose14}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Apartment Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="text"
                                                                                    autoComplete="off"
                                                                                    onKeyDown={handleKeyPress2}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Name" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Name
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Flat No." defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Flat No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Apartment Extent" defaultValue="54" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Apartment Extent
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} id="floatingInputCustom" placeholder="Units">
                                                                            <Form.Floating>
                                                                                <Form.Select aria-label="units">
                                                                                    <option value="0" >Please Select</option>
                                                                                    <option value="1" selected>200 Sq Yd</option>
                                                                                    <option value="2">800 Sq Yd</option>
                                                                                    <option value="3">600 Sq Yd</option>
                                                                                </Form.Select>
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Units
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose14} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="leaseDetails mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Lease Details</Accordion.Header>
                                                        {!display8 && <Accordion.Body>
                                                            <Row className="mb-4">
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="date"
                                                                            type="date"
                                                                            autoComplete="off"
                                                                            placeholder="" />
                                                                        <label htmlFor="floatingInputCustom">
                                                                            W.E.F
                                                                        </label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Period in Months" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Period in Months
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Advance in Rs" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Advance in Rs
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <h4>Rent Details</h4>
                                                            {
                                                                inputFields.map((data, index) => {
                                                                    const { fullName } = data;
                                                                    return (
                                                                        <Row className="mb-4" key={index}>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="text"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Rent Period" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Rent Period
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control name="fullName"
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Rent Amount" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Rent Amount
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                        <option value="0" selected>Please Select</option>
                                                                                        <option value="1">One</option>
                                                                                        <option value="2">Two</option>
                                                                                        <option value="3">Three</option>
                                                                                    </Form.Select>
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Monthly/ Yearly
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                {
                                                                                    index === inputFields.length - 1 ?
                                                                                        (
                                                                                            <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                            </div>
                                                                                        )
                                                                                        :
                                                                                        (""
                                                                                        )
                                                                                }
                                                                            </Col></Row>
                                                                    )
                                                                })
                                                            }
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>&ensp;&ensp;
                                                                <button className="next" onClick={handleClick8}>Next</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display8 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Lease Details
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow26} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image  alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>W.E.F</span>29/1/2022
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Period in Months</span>6
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Advance in Rs</span>2,200
                                                                                            </h6>
                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Rent Period</span>6 Months
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Rent Amount</span>6,000
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Monthly /Yearly</span>Monthly
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow25}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show25} onHide={handleClose25} className="modal-lg">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Lease Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="date"
                                                                                    type="date"
                                                                                    autoComplete="off"
                                                                                    placeholder="" />
                                                                                <label htmlFor="floatingInputCustom">
                                                                                    W.E.F
                                                                                </label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Period in Months" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Period in Months
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Advance in Rs" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Advance in Rs
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                    </Row>
                                                                    <h4>Rent Details</h4>
                                                                    {
                                                                        inputFields.map((data, index) => {
                                                                            const { fullName } = data;
                                                                            return (
                                                                                <Row className="mb-4" key={index}>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="text"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Rent Period" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Rent Period
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control name="fullName"
                                                                                                id="floatingInputCustom"
                                                                                                type="number"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Rent Amount" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Rent Amount
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                                <option value="0" selected>Please Select</option>
                                                                                                <option value="1" >One</option>
                                                                                                <option value="2">Two</option>
                                                                                                <option value="3">Three</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Monthly/ Yearly
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                        {
                                                                                            index === inputFields.length - 1 ?
                                                                                                (
                                                                                                    <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                        <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                    </div>
                                                                                                )
                                                                                                :
                                                                                                (""
                                                                                                )
                                                                                        }
                                                                                    </Col></Row>
                                                                            )
                                                                        })
                                                                    }
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <div className="pageNextBtn">
                                                                            <Button onClick={handleClose25} className="next">
                                                                                Save
                                                                            </Button>
                                                                        </div>
                                                                    </Col>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show26} onHide={handleClose26} className="modal-lg">
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Lease Details</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="date"
                                                                                    type="date"
                                                                                    autoComplete="off"
                                                                                    placeholder="" defaultValue="19/03/2022" />
                                                                                <label htmlFor="floatingInputCustom">
                                                                                    W.E.F
                                                                                </label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Period in Months" defaultValue="10" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Period in Months
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Advance in Rs" defaultValue="100000/-" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Advance in Rs
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                    </Row>
                                                                    <h4>Rent Details</h4>
                                                                    {
                                                                        inputFields.map((data, index) => {
                                                                            const { fullName } = data;
                                                                            return (
                                                                                <Row className="mb-4" key={index}>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control defaultValue="12 Months"
                                                                                                id="floatingInputCustom"
                                                                                                type="text"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Rent Period" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Rent Period
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control name="fullName"
                                                                                                id="floatingInputCustom"
                                                                                                type="number"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Rent Amount" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Rent Amount
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Select aria-label="units" name="fullName" id="floatingInputCustom" placeholder="Monthly/ Yearly">
                                                                                                <option value="0">Please Select</option>
                                                                                                <option value="1" selected>One</option>
                                                                                                <option value="2">Two</option>
                                                                                                <option value="3">Three</option>
                                                                                            </Form.Select>
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Monthly/ Yearly
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col>
                                                                                    <Col lg={1} md={1} xs={12} className="col-sm-*">
                                                                                        {
                                                                                            index === inputFields.length - 1 ?
                                                                                                (
                                                                                                    <div className="pageNextBtn" style={{ padding: 0 }}>
                                                                                                        <button onClick={addInputField} style={{ background: "#274c77", width: "10px", justifyContent: "center", color: "white" }}><span className="d-flex justify-content-center mx-auto"><strong>+</strong></span></button>
                                                                                                    </div>
                                                                                                )
                                                                                                :
                                                                                                (""
                                                                                                )
                                                                                        }
                                                                                    </Col></Row>
                                                                            )
                                                                        })
                                                                    }
                                                                    <Col lg={12} md={12} xs={12}>
                                                                        <div className="pageNextBtn">
                                                                            <Button onClick={handleClose26} className="next">
                                                                                Save
                                                                            </Button>
                                                                        </div>
                                                                    </Col>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="linkDocuments mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Link Documents</Accordion.Header>
                                                        {!display2 && <Accordion.Body >
                                                            <Row className="mb-4">
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="SRO Code" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            SRO Code
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Regular Document No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Regular Document No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput1}
                                                                            placeholder="Book No." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Book No.
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={5} md={5} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="number"
                                                                            autoComplete="off"
                                                                            pattern="^[0-9]+([.][0-9]+)?$"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            onInput={handleInput}
                                                                            placeholder="Registration Year" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Registration Year
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Cancel</button>&ensp;&ensp;
                                                                <button onClick={handleClick2} className="next">Done</button>
                                                            </div>
                                                        </Accordion.Body>}
                                                        {display2 && <Accordion.Body>
                                                            <div className="linkdocuments-bg">
                                                                <Row className="partyDetails mb-3 linkdocuments-bg">
                                                                    <Col lg={4} md={4} xs={12} className="mb-3" />
                                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                                        <div className="card">
                                                                            <div className="cardHeader d-flex align-items-center justify-content-between">
                                                                                <h5>
                                                                                    Link Documents
                                                                                </h5>
                                                                                <h4 className="cardBtns">
                                                                                    <button className="edit">
                                                                                        <Image alt="Image" src="/images/edit-icon.svg" onClick={handleShow20} />
                                                                                    </button>
                                                                                    <button className="delete">
                                                                                        <Image alt="Image" src="/images/delete-icon.svg" />
                                                                                    </button>
                                                                                </h4>
                                                                            </div>
                                                                            <div className="cardBody">
                                                                                <Row>
                                                                                    <Col lg={12} md={12} xs={12}>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>SRO Code</span>2234
                                                                                            </h6>
                                                                                            <h6>
                                                                                                <span>Reg Doc No.</span>23
                                                                                            </h6>

                                                                                        </div>
                                                                                        <div className="d-flex align-items-center justify-content-evenly mb-3">
                                                                                            <h6>
                                                                                                <span>Reg Year</span>2022
                                                                                            </h6>
                                                                                            <h6 >
                                                                                                <span>Book No.</span>1
                                                                                            </h6>
                                                                                        </div>
                                                                                    </Col>
                                                                                </Row>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <div className="pageNextBtn">
                                                                        <button className="clear" onClick={handleShow19}>Add New</button>
                                                                        <button className="next">Next</button>
                                                                    </div>
                                                                </Row></div>
                                                            <Modal show={show19} onHide={handleClose19}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Add Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="SRO Code" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    SRO Code
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Regular Document No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Regular Document No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput1}
                                                                                    placeholder="Book No." />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Book No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput}
                                                                                    placeholder="Registration Year" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Registration Year
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose19} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                            <Modal show={show20} onHide={handleClose20}>
                                                                <Modal.Header closeButton>
                                                                    <Modal.Title>Edit Link Documents</Modal.Title>
                                                                </Modal.Header>
                                                                <Modal.Body>
                                                                    <Row className="mb-4">
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="SRO Code" defaultValue="33" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    SRO Code
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    placeholder="Regular Document No." defaultValue="549" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Regular Document No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput1}
                                                                                    placeholder="Book No." defaultValue="5" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Book No.
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12} className="mb-3">
                                                                            <Form.Floating>
                                                                                <Form.Control
                                                                                    id="floatingInputCustom"
                                                                                    type="number"
                                                                                    autoComplete="off"
                                                                                    pattern="^[0-9]+([.][0-9]+)?$"
                                                                                    onKeyDown={handleKeyPress}
                                                                                    onPaste={pasteText}
                                                                                    onInput={handleInput}
                                                                                    placeholder="Registration Year" />
                                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                                    Registration Year
                                                                                </Form.Label>
                                                                            </Form.Floating>
                                                                        </Col>
                                                                        <Col lg={12} md={12} xs={12}>
                                                                            <div className="pageNextBtn">
                                                                                <Button onClick={handleClose20} className="next">
                                                                                    Save
                                                                                </Button>
                                                                            </div>
                                                                        </Col>
                                                                    </Row>
                                                                </Modal.Body>
                                                            </Modal>
                                                        </Accordion.Body>}
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="marketValue mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Market Value  <span className="propertydetails-topbutton1 float-end mt-3">
                                                        </span></Accordion.Header>
                                                        <Accordion.Body>
                                                            <Form className="float-end radioTop-pd">
                                                                <div key="inline-radio" className="mb-3">
                                                                    <Form.Check
                                                                        inline
                                                                        label="Online Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-1" checked />
                                                                    <Form.Check
                                                                        inline
                                                                        label="Post Manual Entry"
                                                                        name="group1"
                                                                        type="radio"
                                                                        id="inline-radio-2" />
                                                                </div>
                                                            </Form>
                                                            <div className="mt-5">
                                                                <div>
                                                                    {cards5.map((card, index) => (
                                                                        <div key={index} >
                                                                            <div>
                                                                                <Row className="mb-4">
                                                                                    <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                        <Form.Floating>
                                                                                            <Form.Control
                                                                                                id="floatingInputCustom"
                                                                                                type="number"
                                                                                                autoComplete="off"
                                                                                                pattern="^[0-9]+([.][0-9]+)?$"
                                                                                                onKeyDown={handleKeyPress}
                                                                                                onPaste={pasteText}
                                                                                                placeholder="Loan Amount in Rs" />
                                                                                            <Form.Label htmlFor="floatingInputCustom">
                                                                                                Loan Amount in Rs
                                                                                            </Form.Label>
                                                                                        </Form.Floating>
                                                                                    </Col></Row>
                                                                                <div className="pageNextBtn">
                                                                                    <button className="clear">Clear</button>
                                                                                    <button onClick={handleButtonClick} className="next">Next</button>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                {!buttonClicked5 && (
                                                                    <div>
                                                                        <Row className="mb-4">
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Land Cost Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Land Cost Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Structured Cost Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Structured Cost Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={5} md={5} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Other Property Cost Rs (Tree, Well, etc.,)" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Other Property Cost Rs (Tree, Well, etc.,)
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={3} md={3} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Value in Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Value in Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={4} md={4} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Consideration Value" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Consideration Value
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Market Value" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Market Value
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <Col lg={6} md={6} xs={12} className="mb-3">
                                                                                <Form.Floating>
                                                                                    <Form.Control
                                                                                        id="floatingInputCustom"
                                                                                        type="number"
                                                                                        autoComplete="off"
                                                                                        pattern="^[0-9]+([.][0-9]+)?$"
                                                                                        onKeyDown={handleKeyPress}
                                                                                        onPaste={pasteText}
                                                                                        placeholder="Annual Rent Rs" />
                                                                                    <Form.Label htmlFor="floatingInputCustom">
                                                                                        Annual Rent Rs
                                                                                    </Form.Label>
                                                                                </Form.Floating>
                                                                            </Col>
                                                                            <div className="pageNextBtn">
                                                                                <button className="clear">Clear</button>
                                                                                <button onClick={handleButtonClick5} className="next">Next</button>
                                                                            </div>
                                                                        </Row>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                            <div className="dutyFigure mb-3">
                                                <Accordion>
                                                    <Accordion.Item eventKey="0">
                                                        <Accordion.Header>Duty Figure</Accordion.Header>
                                                        <Accordion.Body>
                                                            <p className="text-center1 text-center">This is total of two Schedule Duty Figures</p>
                                                            <Row className="mb-4">
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Sale agreement Y/N?">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Yes</option>
                                                                            <option value="2">No</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Sale agreement Y/N?
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Select aria-label="units" id="floatingInputCustom" placeholder="Section 16. enclosed Y/N?">
                                                                            <option value="0">Please Select</option>
                                                                            <option value="1" >Yes</option>
                                                                            <option value="2">No</option>
                                                                        </Form.Select>
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Section 16. enclosed Y/N?
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Sale Agreement stamp duty/Duty Paid..." />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Sale Agreement stamp duty/Duty Paid...
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <hr></hr>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Stamp Duty Borne by Doct" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Stamp Duty Borne by Doct
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Final Chargeable Value" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Final Chargeable Value
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <Row className="mb-4">
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Other Fee" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Other Fee
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Stamp Duty Payable" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Stamp Duty Payable
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Transfer Duty Payable" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Transfer Duty Payable
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="DSD Payable" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            DSD Payable
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="User Charges" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            User Charges
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-3">
                                                                    <Form.Floating>
                                                                        <Form.Control
                                                                            id="floatingInputCustom"
                                                                            type="text"
                                                                            autoComplete="off"
                                                                            onKeyDown={handleKeyPress}
                                                                            onPaste={pasteText}
                                                                            placeholder="Regn Fee Payable" />
                                                                        <Form.Label htmlFor="floatingInputCustom">
                                                                            Regn Fee Payable
                                                                        </Form.Label>
                                                                    </Form.Floating>
                                                                </Col>
                                                            </Row>
                                                            <div className="pageNextBtn">
                                                                <button className="clear">Clear</button>
                                                                <button className="next" >Save</button>
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </div>
                                        </Tab.Pane>
                                    </Tab.Content>
                                </Tab.Container>

                            </div>
                        </div>
                    </div>
                </div>
            </div></>
    );
};
export default PropertyDetails;
