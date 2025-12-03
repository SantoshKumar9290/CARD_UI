import { Col, Row, Form } from "react-bootstrap"
import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import React from "react";
import Stepper from "../../components/Stepper";
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
const DocumentHandover = () => {
    const [selectedOption, setSelectedOption] = useState("S/o");
    const [checked, setchecked] = useState(0);
    const handleOptionClick = (event) => { setSelectedOption(event.target.textContent); };
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const [clicked, setclicked] = useState(false);
    const handleClick = () => { setclicked(true); setborder("1px solid #989898 ") };
    const [border, setborder] = useState("0px solid #989898")
    const [show, setshow] = useState(false)
    const clickFunction = () => {
        setshow(true)
    }
    const [show1, setshow1] = useState(false)
    const clickFunction1 = () => {
        setshow1(true)
        setdisplay(true)
    }
    const [display, setdisplay] = useState(false);
    // const clickFunction2 = () => {

    // }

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
        bookNo: ""

    })

    // const onChangeHandlerInputs = (e) => {
    //     let addname = e.target.name;
    //     let addValue = e.target.value;

    //     if (addname == "idnumber") {
    //         addValue = addValue.replace(/[a-z]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //         addValue = addValue.replace(/[^\w\S]/g, '');
    //         if (addValue.length > 12) addValue = addValue.substring(0, 12);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname == "age") {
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
    //     } else if (addname == "name" || addname == "relationName" || addname == "idtype") {
    //         addValue = addValue.replace(/[0-9]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, "");
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname == "address") {
    //         addValue = addValue.replace(/[^a-zA-Z0-9\/\-\,\s\w]/g, "");
    //         setinputs({ ...inputs, [addname]: addValue })
    //     } else if (addname === 'pancardNumber') {
    //         addValue = addValue.replace(/[^\W\S]|_/gi, " ");
    //         addValue = addValue.replace(/[^a-zA-Z0-9\/\-\,\w\s]/g, "");
    //         addValue = addValue.replace(/^([a-zA-Z]{5})([0-9]{4})([a-zA-Z]{1})$/).toUpperCase();
    //         if (addValue.length > 10) addValue = addValue.substring(0, 10);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     }
    //     else if (addname == "csYear") {
    //         addValue = addValue.replace(/[a-z]/gi, "");
    //         addValue = addValue.replace(/[^\w\s]|_/gi, " ");
    //         addValue = addValue.replace(/[^\w\S]/g, '');
    //         if (addValue.length > 12) addValue = addValue.substring(0, 12);
    //         setinputs({ ...inputs, [addname]: addValue })
    //     }
    // }
    return (
        <><div><Stepper showReason3={true} /></div>
            <Stepper showReason={false} />
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Document Handover - CARD</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/images/APGovtLogo.png" />
                </Head>
                <div style={{ width: "100%" }}>
                    <div className="mainWrapper">
                        <div className="wrapperInner pageTableMain">
                            <div>
                                <div className="acknowledgement">
                                    <button className="active partyDetails">Document Handover</button>
                                </div>
                                <div>
                                    <Row className="justify-content-center mt-3">
                                        <Col lg={2} md={2} xs={12} className="mb-3 ">
                                            <TableDropDown required={false} onChange={undefined}
                                            options={[
                                                { value: 0, label: "1" },
                                                { value: 10, label: "3" },
                                                { value: 10, label: "4" }
                                            ]}
                                            name={"dropdownValue"} keyName={"label"} keyValue={inputs.bookNo} label={"Book No"} errorMessage={"Please select Book Number"} disabled={false} value={""} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3 ">
                                            <TableDropDown required={false} onChange={undefined}
                                            options={[
                                                { value: 0, label: "2022" },
                                                { value: 10, label: "2023" }
                                            ]}
                                            name={"dropdownValue"} keyName={"label"} keyValue={inputs.year} label={"Year"} errorMessage={"Please select Year"} disabled={false} value={""} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3 ">
                                            <TableInputText type="number" name="Doc number" value={inputs.docNumber}  label={"Doc No"} required={false} disabled={false} onChange={undefined} errorMessage={"Doc Number is required"} />
                                        </Col>
                                        <Col lg={1} md={2} xs={4} className="mb-3">
                                            <button onClick={clickFunction} className="bluebuttonclass">Verify</button>
                                        </Col>
                                        <Col lg={1} md={2} xs={4}>
                                            <button className="whitebuttonclass">Clear</button>
                                        </Col>
                                    </Row>
                                    <hr />
                                    <Row className="justify-content-start">
                                        <Col lg={2} md={2} xs={2}></Col>
                                        <Col lg={6} md={6} xs={12} className="justify-content-start">
                                            <p className="text-color">
                                                Basic Details
                                            </p>
                                        </Col>
                                    </Row>
                                    <Row className="justify-content-center">
                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                            <TableInputText type="number" name="Ack number" value={inputs.ackNumber}  label={"Ack No"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                            <TableInputText type="number" name="Ack Year" value={inputs.ackYear}  label={"Ack Year"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                            <TableInputText type="number" name="csnumber" value={inputs.csNumber}  label={"CS Number"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                        </Col>
                                        <Col lg={2} md={2} xs={12} className="mb-3">
                                            <TableInputText type="number" name="csyear" value={inputs.csYear}  label={"CS Year"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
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
                                        <Col lg={6} md={6} xs={12} className="mb-3">
                                            <Row>
                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                    <TableInputText type="number" name="Nominee Aadhar" value={inputs.idnumber}  label={"Nominee Aadhar"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                </Col>
                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                    <TableInputText type="text" name="Nominee Name" value={inputs.name}  label={"Nominee Name"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                </Col>
                                                <Col lg={4} md={4} xs={12} className="mb-3">
                                                    <button className={show1 ? "redbuttonclass-disable" : "redbuttonclass"} onClick={clickFunction1}>e-KYC</button>
                                                </Col>
                                            </Row>
                                        </Col>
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
                                                        <TableInputText type="text" name="Name" value={inputs.age}  label={"Name"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                    </Col>
                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                        <div className="input-group">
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
                                                            {/* <Form.Floating>
                                                                <Form.Control
                                                                    id="floatingInputCustom"
                                                                    type="text"
                                                                    placeholder="Relation Name"
                                                                    className="form-control"
                                                                    // value={show1 ? "venkateswara rao" 
                                                                    : null}
                                                                />
                                                                <label htmlFor="floatingInputCustom">
                                                                    Relation Name
                                                                </label>
                                                            </Form.Floating> */}
                                                            {/* <TableDropDown required={true} onChange={undefined}
                                                        options={[
                                                            { value: 0, label: "S/o" },
                                                            { value: 10, label: "W/o" },
                                                            { value: 10, label: "D/o" },
                                                        ]}
                                                        name={"dropdownValue"} keyName={"label"} keyValue={"value"} errorMessage={""} disabled={false} label={"Relation"} />
                                                            <TableInputText name='relationname' type='text' placeholder='Relation Name' required={true} value={inputs.relationName} onChange={undefined} label={"Relation Name"} errorMessage={"Relation Name is required "} /> */}
                                                        </div>
                                                    </Col>
                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                        <TableInputText type="number" name="age" value={inputs.age} label={"Age"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col lg={8} md={8} xs={12}>
                                                        <TableInputText type="text" name="address" value={inputs.address}  label={"Address"} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                    </Col>
                                                    <Col lg={4} md={4} xs={12} className="mb-3">
                                                        <TableInputText type="number" name="phonenumber" value={inputs.phoneNumber}  label={""} errorMessage={""} required={false} disabled={false} onChange={undefined} />
                                                    </Col>
                                                </Row>
                                            </Col>
                                            <Col lg={3} md={2} xs={4} className="float-end">
                                                <div className="partydetails-image-box">
                                                    {show1 ? <Image alt="Image" width={200} height={165} src="/card/images/executant-img.svg" /> : null}
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="py-2">
                                            <Col lg={4} md={4} xs={2}></Col>
                                            <Col lg={2} md={2} xs={4}>
                                                <button className="bluebuttonclass">Save</button>
                                            </Col>
                                        </Row>
                                    </div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
export default DocumentHandover;
