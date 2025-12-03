import { Col, Row, Form } from "react-bootstrap"
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Stepper from "../../components/Stepper";
import TableDropDown from "../../components/TableDropDown";
const DigitalSign = () => {

  const [showModal1, setShowModal1] = useState(false);
  const [inputs, setinputs] = useState({dropdownValue: ""})
  const onChangeHandlerInputs = (e) => {
    let addname = e.target.name
    let addValue = e.target.value
    if (addname == "dropdownValue") {
      setinputs({ ...inputs, [addname]: addValue })
    }
  }
  const [dropdownValue, setDropdownValue] = useState('');
  const onClickHandler = () => {
    if (inputs.dropdownValue === "") {
      setDropdownValue("SRO Name is Required.");
    } else {
      setDropdownValue("");
    }
    if (inputs.dropdownValue !== "" ){
      setShowModal1(true);
    }
  };
  return (
    <><div><Stepper showReason3={true} /></div>
      <Stepper showReason={false} />
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Digital Sign - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="partyDetails active">Digital Sign</button>
              {/* <button className="active imaging"></button> */}
            </div>
            <div className="pageTableContainer">
              <Row className="pt-7 order_passing ">
                <Row>
                  <Col lg={10} md={10} sm={12}></Col>
                  <Col lg={2} md={2} sm={12}>
                    <h4>Device Mantra</h4></Col>
                </Row>
                <Row className="mt-3">
                  <Col lg={3} md={3} xs={3}></Col>
                  <Col lg={3} md={3} xs={3}>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col lg={3} md={3} xs={3}></Col>
                  <Col lg={3} md={3} xs={3}>
                  </Col>
                </Row>
                <Row>
                  <Col lg={3} md={3} sm={12}></Col>
                  <Col lg={3} md={3} sm={12} className="mb-4">
                    <Row>
                      <div className="mb-4 m-0 p-0">
                        <p className="digitalSignHeader">SRO For The Day</p>
                      </div>
                    </Row>
                  </Col>
                </Row>
                <Row>
                  <Col lg={3} md={3} sm={12}></Col>
                  <Col lg={3} md={3} sm={12} className="pb-5">
                    <TableDropDown required={true} onChange={onChangeHandlerInputs} value={"0"}
                      options={[
                        { value: 0, label: "Trinadh Rao" },
                        { value: 10, label: "Ramesh" },
                        { value: 20, label: "Pushpa Kumar" },
                      ]}
                      name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"SRO"} errorMessage={"SRO Name is Required."} disabled={false} />
                  </Col>
                  <Col lg={1} md={1} sm={12}></Col>
                  <Col lg={1} md={2} sm={12}>
                    <div className="pageNextBtn p-0">
                      <Link href={"/mne/scanningUpload"}>
                        <button className="bluebuttonclass"onClick={onClickHandler}>Submit</button>
                      </Link>
                    </div>
                  </Col>
                </Row>
                <Col lg={1} md={1} sm={12} ></Col>
              </Row>
            </div>
          </div>
        </div>
      </div >
    </>
  );
};
export default DigitalSign;
