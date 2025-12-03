import { Button, Col, Row, Form } from "react-bootstrap"
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Stepper from "../../components/Stepper";
import TableDropDown from "../../components/TableDropDown";
import TableInputText from "../../components/TableInputText";
const CashReceiptPrint = () => {

  const [showModal1, setShowModal1] = useState(false);
  const [inputs, setinputs] = useState({ dropdownValue: "" })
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
    if (inputs.dropdownValue !== "") {
      setShowModal1(true);
    }
  };
  return (
    <><div><Stepper showReason1={true} /></div>
      <Stepper showReason={false} />
      <div className="pageMainWrap innerpage">
        <Head>
          <title>Digital Sign - CARD</title>
          <meta name="description" content="login" />
          <link rel="icon" href="/card/images/APGovtLogo.png" />
        </Head>
        <div className="mainWrapper">
          <div className="wrapperInner">
            <div className="acknowledgement">
              <button className="partyDetails active">Cash Receipt</button>
              {/* <button className="active imaging"></button> */}
            </div>
            <div className="pageTableContainer">
              <Row className="pt-7 order_passing ">

                <Row className="mt-3">
                  <Col lg={3} md={3} xs={3}></Col>
                  <Col lg={3} md={3} xs={3}></Col>
                </Row>

                <Row className="pt-5 pr-0 ">
                  <Col lg={4} md={4} sm={12}></Col>

                  <Col lg={4} md={4} sm={12} className="pb-3">
                    <TableInputText type="number" name="Receipt No" value={"receiptno"} label={"Receipt No"} required={false} disabled={false} onChange={undefined} errorMessage={"Receipt No is Required"} />
                  </Col>

                  <Col lg={4} md={4} sm={12}></Col>
                </Row>

                <Row >
                  <Col lg={4} md={4} sm={12}> </Col>

                  <Col lg={4} md={4} sm={12} className="pb-5">
                    <TableDropDown required={true} onChange={onChangeHandlerInputs}
                    options={[
                      { value: 0, label: "2023" },
                      { value: 10, label: "2022" },
                      { value: 20, label: "2021" },
                    ]}
                    name={"dropdownValue"} keyName={"label"} keyValue={"value"} label={"Year"} errorMessage={"Year is Required."} disabled={false} value={""} />
                  </Col>
                </Row>

                <Col lg={4} md={4} sm={12} ></Col>

              </Row>

              <Row >
                <Col lg={4} md={4} sm={12} ></Col>
                <Col lg={4} md={4} sm={12} >
                  <Row className="pb-3">
                    <Col lg={6} md={6} sm={12} >
                    <div className="pageNextBtn mb-4">
                      <Button  className="next">
                      Print
                      </Button>
                     </div>
                    </Col>
                    <Col lg={6} md={6} sm={12} >
                    <div className="pageNextBtn mb-4">
                      <Button  className="clear">
                        Clear
                      </Button>
                     </div>
                    </Col>
                  </Row>
                </Col>
                <Col lg={4} md={4} sm={12} ></Col>
              </Row>
            </div>
          </div>
        </div>
      </div >
    </>
  );
};
export default CashReceiptPrint;
