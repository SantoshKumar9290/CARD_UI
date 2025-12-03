import Head from "next/head";
import Link from "next/link";
import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Row, Col, Tab, Nav, Form } from "react-bootstrap";
import Stepper from '../../components/Stepper';
import React from "react";
import TableDropDown from "../../components/TableDropDown";
import TableInputText from "../../components/TableInputText";
const PartyDetails = () => {
    let router = useRouter();
    const [selectedOption, setSelectedOption] = useState("S/o");
    const handleOptionClick = (event) => { setSelectedOption(event.target.textContent); };
    useEffect(() => { require("bootstrap/dist/js/bootstrap.bundle.min.js"); }, []);
    const [FormErrors, setFormErrors] = useState<any>({});
    const [selectedOption1, setSelectedOption1] = useState('');
    const [InputVisible, setInputVisible] = useState(false);
    //     const validatePAN = (pan) => {
    //         // var regex = /^([a-zA-Z]{5})([0-9]{4})([a-zA-Z]{1})$/;

    //         if ( /[A-Z]{3}[PCHFATBLJG]{1}[A-Z]{1}[0-9]{4}[A-Z]{1}$/.test(pan)) {
    //             return false;
    //         }
    //         else {
    //             return true;
    //         }
    // }
    useEffect(() => {
        if (selectedOption1 === '1') {
            setInputVisible(true);
        } else {
            setInputVisible(false);
        }
    }, [selectedOption1]);

    const [inputs, setinputs] = useState({
        idtype: "Aadhar",
        idnumber: "",
        name: "",
        age: "",
        relationName: "",
        phoneNumber: "",
        address: "",
        panNumber: "",
        idproof: "",
        panform6061: "",
        passport: "",
    })

    const [idnumber, setidnumber] = useState('');
    const [age, setage] = useState('');
    const [phoneNumber, setphoneNumber] = useState('');
    const [name, setname] = useState('');
    const [relationName, setrelationName] = useState('');
    const [address, setaddress] = useState('');
    const [panNumber, setpanNumber] = useState('');
    const [panform6061, setpanform6061] = useState('');
    const [idproof, setidproof] = useState('');

    // const onChangeHandlerInputs = (e) => {
    //     let addname = e.target.name;
    //     let addValue = e.target.value;

    //     if (addname === "idtype" || addname === "panform6061") {
    //         setinputs({ ...inputs, [addname]: addValue });
    //     }
    //     if (addname == "idnumber") {
    //         if (inputs.idtype == "Aadhar") {
    //             addValue = addValue.replace(/[a-z]/gi, "");
    //             addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //             addValue = addValue.replace(/[^\w\S]/g, '');
    //             if (addValue.length > 12) addValue = addValue.substring(12, 12);
    //             setinputs({ ...inputs, [addname]: addValue })
    //         }
    //         else {
    //             addValue = addValue.replace(/[a-z]/gi, "").toUpperCase();
    //             addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //             addValue = addValue.replace(/[^\w\S]/g, '');
    //             if (addValue.length > 6) addValue = addValue.substring(0, 8);
    //             setinputs({ ...inputs, [addname]: addValue })
    //         }
    //     }
    //     if (addname == "age") {
    //         addValue = addValue.replace(/[a-z]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //         addValue = addValue.replace(/[^\w\S]/g, '');
    //         if (addValue.length > 3) addValue = addValue.substring(0, 3);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname == "phoneNumber") {
    //         addValue = addValue.replace(/[a-z]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //         addValue = addValue.replace(/[^\w\S]/g, '');
    //         if (addValue.length > 10) addValue = addValue.substring(0, 10);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname == "name" || addname == "relationName") {
    //         addValue = addValue.replace(/[0-9]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname == "address") {
    //         addValue = addValue.replace(/[^a-zA-Z0-9\/\-\,\s\w]/g, "");
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname === 'panNumber') {
    //         addValue = addValue.replace(/[^\W\S]|_/gi, " ");
    //         addValue = addValue.replace(/[^a-zA-Z0-9\/\-\,\w\s]/g, "");
    //         addValue = addValue.replace(/^([a-zA-Z]{5})([0-9]{4})([a-zA-Z]{1})$/).toUpperCase();
    //         if (addValue.length > 10) addValue = addValue.substring(0, 10);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     }
    //     else if (addname == 'idtype' || addname == 'panform6061') {
    //         setinputs({ ...inputs, [addname]: addValue })
    //     }
    // }

    return (
        <><div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Party Details Form - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <form autoComplete="off">
                    <div className="mainWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <button className="active partyDetails">Party Details</button>
                                <button className="imaging">Imaging</button>
                            </div>
                            <div className="pageTableContainer partyDetailsMain">
                                <div className="partyDetails">
                                    <div className="executanttantTable">
                                        <div className="my-5">
                                            <Row>
                                                <Col lg={1} md={1} xs={1}></Col>
                                                <Col lg={8} md={8} xs={8}>
                                                    <div className="mb-4 d-flex assigningcheckboxes">
                                                        <Form.Check
                                                            value="Executant"
                                                            type="radio"
                                                            aria-label="Executant"
                                                            label="Executant"
                                                            name="inlineRadioOptions"
                                                            defaultChecked
                                                        />
                                                        <Form.Check
                                                            value="Claimant"
                                                            type="radio"
                                                            aria-label="Claimant"
                                                            label="Claimant"
                                                            name="inlineRadioOptions"
                                                        />
                                                    </div>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={1} md={1} xs={1}></Col>
                                                <Col lg={8} md={8} xs={8}>
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            {/* <Form.Floating>
                                                                <Form.Select onChange={onChangeHandlerInputs} name="idtype" value={inputs.idtype} aria-label="Id Proof" id="floatingSelectCustom" placeholder="ID Proof">
                                                                    <option value="Aadhar">Aadhar</option>
                                                                    <option value="Passport">Passport</option>
                                                                </Form.Select>
                                                                <Form.Label htmlFor="floatingInputCustom">
                                                                    Id Proof
                                                                </Form.Label>
                                                            </Form.Floating>
                                                            {idproof && <Form.Text className="warningText">{idproof}</Form.Text>} */}
                                                            <TableDropDown required={false} onChange={undefined}
                                                            options={[
                                                                { value: 0, label: "Aadhar" },
                                                                { value: 10, label: "Passport" }
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"ID Type"} errorMessage={""} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="ID number" value={inputs.idnumber} label={"ID Number"} disabled={false} onChange={undefined} errorMessage={"ID Number is Required"} required={false} />
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={4} md={4} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="Name" value={inputs.name}  label={"Name"} required={false} disabled={false} onChange={undefined} errorMessage={"Name is Required"} />
                                                        </Col>
                                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="Age" value={inputs.age}  label={"Age"} required={false} disabled={false} onChange={undefined} errorMessage={"Age is Required"} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <div className="input-group">
                                                                <TableDropDown required={false} onChange={undefined}
                                                                options={[
                                                                    { value: 0, label: "S/o" },
                                                                    { value: 10, label: "W/o" },
                                                                    { value: 10, label: "D/o" },
                                                                ]}
                                                                name={"dropdownValue"} keyName={"label"} keyValue={"value"} errorMessage={""} disabled={false} label={"Relation"} value={""} />
                                                                <TableInputText type="text" name="Relation Name" value={inputs.relationName} label={"Relation Name"} required={false} disabled={false} onChange={undefined} errorMessage={""} />
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableInputText type="number" name="Phone number" value={inputs.phoneNumber} label={"Phone Number"} required={false} disabled={false} onChange={undefined} errorMessage={"Phone Number is Required"} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            <TableInputText type="text" name="Address" value={inputs.address} label={"Address"} required={false} disabled={false} onChange={undefined} errorMessage={"Address is Required"} />
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                                            {/* <Form.Floating>
                                                                <Form.Select aria-label="Pan Card" id="floatingInputCustom" placeholder="select" value={selectedOption1} onChange={(e) => setSelectedOption1(e.target.value)}>
                                                                    <option value="">Please Select</option>
                                                                    <option value="1">PAN</option>
                                                                    <option value="2">Form 60/61</option>
                                                                </Form.Select>
                                                                <Form.Label>PAN/Form 60/61</Form.Label>
                                                            </Form.Floating>
                                                            {panform6061 && <Form.Text className="warningText">{panform6061}</Form.Text>} */}
                                                            <TableDropDown required={false} onChange={undefined}
                                                            options={[
                                                                { value: 0, label: "PAN" },
                                                                { value: 10, label: "Form 60/61" }
                                                            ]}
                                                            name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"PAN/Form 60/61"} errorMessage={""} disabled={false} value={""} />
                                                        </Col>
                                                        <Col lg={6} md={6} xs={12}>
                                                            {InputVisible && (
                                                                // <Form.Floating>
                                                                //     <Form.Control
                                                                //         id="floatingInputCustom"
                                                                //         placeholder="pancardNumber"
                                                                //         name="pancardNumber"
                                                                //         onChange={onChangeHandlerInputs}
                                                                //         value={inputs.pancardNumber}
                                                                //     />
                                                                //     <Form.Label htmlFor="floatingInputCustom">
                                                                //         PAN Number
                                                                //     </Form.Label>
                                                                //     {pancardNumber && <Form.Text className="warningText">{pancardNumber}</Form.Text>}
                                                                // </Form.Floating>
                                                                <TableInputText type="number" name="PAN number" value={inputs.panNumber}  label={"PAN Number"} required={false} disabled={false} onChange={undefined} errorMessage={"PAN Number is Required"} />
                                                            )}
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col lg={3} md={4} xs={4}>
                                                    <div className="partydetails-image-card"></div>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col lg={1} md={1} xs={1}></Col>
                                                <Col lg={8} md={10} xs={12}>
                                                    <div className="form-check assigningcheckboxes">
                                                        <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                        <h6>
                                                            Consider this Claimant/Executant as Representative
                                                        </h6>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </div>
                                        <Row>
                                            <Col lg={7} md={6} xs={4}></Col>
                                            <Col lg={4} md={6} xs={4}>
                                                <div className="pageNextBtn">
                                                    <button className="clear mb-3">
                                                        Clear
                                                    </button>
                                                    <Link href={"/mne/partyDetailsScroll"}>
                                                    <button className="next mb-3" onClick={undefined}>
                                                        Done
                                                    </button>
                                                    </Link>
                                                </div>
                                            </Col>
                                            <Col lg={1} md={1} xs={1}></Col>
                                        </Row>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div></>
    );
};
export default PartyDetails;