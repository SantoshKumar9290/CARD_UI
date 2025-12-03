import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import React from "react";
import TableInputText from "./TableInputText";
import { Col, Row } from "react-bootstrap";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIndexDeleteLabel from "./EditIndexDeleteLabel";

interface EditIndexPartiesProps {
  Parties?: any;
  PartiesOnchange?: Function;
  UpdatedPartiesFields?: any;
  UpdateParty?: Function;
}

const EditIndexParties = ({
  Parties,
  UpdatedPartiesFields,
  UpdateParty,
  PartiesOnchange,
}: EditIndexPartiesProps) => {
  return (
    <>
      {Parties?.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Accordion sx={{ borderRadius: 2, boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="parties-content"
              id="parties-header"
              sx={{
                backgroundColor: "#F4F6F8",
                borderBottom: "1px solid #e0e0e0",
                padding: "12px 20px",
              }}
            >
              <Typography
                sx={{
                  color: "#274C77",
                  fontSize: "18px",
                  fontWeight: 600,
                  fontFamily: "Noto Sans",
                }}
              >
                Party Details ({Parties.length})
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {Parties?.map((singleParty: any, index: number) => {
                return (
                  <Box
                    key={index}
                    className="pageTableContainer m-3 p-3"
                    sx={{
                      border: "1px solid #ccc",
                      borderRadius: 2,
                      backgroundColor: "#fff",
                    }}
                  >
                    {singleParty?.SERVICE_TYPE === "D" && (
                      <EditIndexDeleteLabel />
                    )}
                    <Row className="m-3">
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="NAME"
                          label={"Party Name"}
                          value={singleParty.NAME}
                          onChange={(e) => PartiesOnchange(e, index)}
                          maxLength={200}
                          splChar={false}
                          txtNum={false}
                          disabled={singleParty?.SERVICE_TYPE !== "E"}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="R_CODE"
                          label={"R Code"}
                          value={singleParty.R_CODE}
                          onChange={(e) => PartiesOnchange(e, index)}
                          maxLength={1}
                          splChar={false}
                          txtNum={false}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="R_NAME"
                          label={"Relation Name"}
                          value={singleParty.R_NAME}
                          onChange={(e) => PartiesOnchange(e, index)}
                          maxLength={70}
                          splChar={false}
                          txtNum={false}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="AGE"
                          label={"Age"}
                          value={singleParty.AGE}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          maxLength={3}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="EC_NUMBER"
                          label={"EC Number"}
                          value={singleParty.EC_NUMBER}
                          onChange={(e) => PartiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={3}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="CODE"
                          label={"Code"}
                          value={singleParty.CODE}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          disabled={true}
                          maxLength={2}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="AADHAR"
                          label={"Aadhaar"}
                          value={singleParty.AADHAR}
                          onChange={(e) => PartiesOnchange(e, index)}
                          maxLength={12}
                          splChar={false}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="PHONE_NO"
                          label={"Phone No"}
                          value={singleParty.PHONE_NO}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          maxLength={10}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="PAN_NO"
                          label={"PAN No"}
                          value={singleParty.PAN_NO}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          maxLength={10}
                          disabled
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="RDOCT_NO"
                          label={"RDOCT NO"}
                          value={singleParty.RDOCT_NO}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          maxLength={6}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="RDOCT_NO"
                          label={"RDOCT NO"}
                          value={singleParty.RDOCT_NO}
                          onChange={(e) => PartiesOnchange(e, index)}
                          splChar={false}
                          maxLength={6}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <TableInputText
                          type="text"
                          name="ADDRESS1"
                          label={"Address 1"}
                          value={singleParty.ADDRESS1}
                          onChange={(e) => PartiesOnchange(e, index)}
                          isAddressField={true}
                          rows={4}
                          maxLength={150}
                          disabled
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <TableInputText
                          type="text"
                          name="ADDRESS2"
                          label={"Address 2"}
                          value={singleParty.ADDRESS2}
                          onChange={(e) => PartiesOnchange(e, index)}
                          isAddressField={true}
                          rows={4}
                          maxLength={100}
                          disabled
                        />
                      </Col>
                    </Row>
                    {UpdatedPartiesFields[index]?.size > 0 && (
                      <div className="pageNextBtn justify-content-end me-3">
                        <button
                          className="next mb-3"
                          onClick={() => UpdateParty(singleParty, index)}
                        >
                          Save
                        </button>
                      </div>
                    )}
                  </Box>
                );
              })}
            </AccordionDetails>
          </Accordion>
        </Box>
      )}
    </>
  );
};

export default EditIndexParties;
