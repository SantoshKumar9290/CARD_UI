import React from "react";
import { Col, Row } from "react-bootstrap";
import TableInputText from "./TableInputText";
import EditIndexDeleteLabel from "./EditIndexDeleteLabel";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface EditIndexRepresentativesProps {
  Representatives?: any;
  UpdatedRepresentativesFields?: any;
  UpdateRepresentative?: Function;
  RepresentativesOnchange?: Function;
}

const EditIndexRepresentatives = ({
  Representatives,
  UpdatedRepresentativesFields,
  UpdateRepresentative,
  RepresentativesOnchange,
}: EditIndexRepresentativesProps) => {
  return (
    <>
      {Representatives?.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Accordion sx={{ borderRadius: 2, boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="representatives-content"
              id="representatives-header"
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
                Represenstatives ({Representatives.length})
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {Representatives?.map(
                (singleRepresentatives: any, index: number) => {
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
                      {singleRepresentatives?.SERVICE_TYPE === "D" && (
                        <EditIndexDeleteLabel />
                      )}
                      <Row className="m-3">
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="EC_NUMBER"
                            label={"EC Number"}
                            value={singleRepresentatives.EC_NUMBER}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            disabled={true}
                            splChar={false}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="CODE"
                            label={"Code"}
                            value={singleRepresentatives.CODE}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            disabled={true}
                            maxLength={1}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="FIRM_NUMBER"
                            label={"Firm Number"}
                            value={singleRepresentatives.FIRM_NUMBER}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            maxLength={3}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="NAME"
                            label={"Name"}
                            value={singleRepresentatives.NAME}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            maxLength={400}
                            splChar={false}
                            disabled={
                              singleRepresentatives?.SERVICE_TYPE !== "E"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="R_CODE"
                            label={"R Code"}
                            value={singleRepresentatives.R_CODE}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="R_NAME"
                            label={"R Name"}
                            value={singleRepresentatives.R_NAME}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            maxLength={50}
                            splChar={false}
                            txtNum={false}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="AGE"
                            label={"Age"}
                            value={singleRepresentatives.AGE}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            splChar={false}
                            maxLength={3}
                            disabled
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="ADDRESS1"
                            label={"Address 1"}
                            value={singleRepresentatives.ADDRESS1}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            isAddressField={true}
                            rows={4}
                            maxLength={150}
                            disabled
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="ADDRESS2"
                            label={"Address 2"}
                            value={singleRepresentatives.ADDRESS2}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            isAddressField={true}
                            rows={4}
                            maxLength={100}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="RDOCT_NO"
                            label={"RDOCT No"}
                            value={singleRepresentatives.RDOCT_NO}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            maxLength={6}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="PAN_NO"
                            label={"PAN No"}
                            value={singleRepresentatives.PAN_NO}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            splChar={false}
                            maxLength={10}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="AADHAR"
                            label={"Aadhaar"}
                            value={singleRepresentatives.AADHAR}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            splChar={false}
                            maxLength={12}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="CAPACITY"
                            label={"Capacity"}
                            value={singleRepresentatives.CAPACITY}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            maxLength={20}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={3} xs={12}>
                          <TableInputText
                            type="number"
                            name="RYEAR"
                            label={"R Year"}
                            value={singleRepresentatives.RYEAR}
                            onChange={(e) => RepresentativesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={true}
                          />
                        </Col>
                      </Row>
                      {UpdatedRepresentativesFields[index]?.size > 0 && (
                        <div className="pageNextBtn justify-content-end me-3">
                          <button
                            className="next mb-3"
                            onClick={() =>
                              UpdateRepresentative(singleRepresentatives, index)
                            }
                          >
                            Save
                          </button>
                        </div>
                      )}
                    </Box>
                  );
                }
              )}
            </AccordionDetails>
          </Accordion>
        </Box>
      )}
    </>
  );
};

export default EditIndexRepresentatives;
