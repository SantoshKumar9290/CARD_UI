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

interface EditIndexDutiesProps {
  Duties?: any;
  DutiesOnchange?: Function;
}

const EditIndexDuties = ({ Duties, DutiesOnchange }: EditIndexDutiesProps) => {
  return (
    <>
      {Duties?.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Accordion defaultExpanded sx={{ borderRadius: 2, boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="duties-content"
              id="duties-header"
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
                Duties ({Duties.length})
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {Duties?.map((singleDuties: any, index: number) => {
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
                    <Row className="m-3">
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="REG_YEAR"
                          label={"REG Year"}
                          value={singleDuties.REG_YEAR}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={4}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="TRAN_MAJ_CODE"
                          label={"TRAN MAJ Code"}
                          value={singleDuties.TRAN_MAJ_CODE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={2}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="TRAN_MIN_CODE"
                          label={"TRAN MIN Code"}
                          value={singleDuties.TRAN_MIN_CODE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={2}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="P_DATE"
                          label={"P Date"}
                          value={singleDuties.P_DATE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="E_DATE"
                          label={"E Date"}
                          value={singleDuties.E_DATE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="R_DATE"
                          label={"R Date"}
                          value={singleDuties.R_DATE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="DT_PURCH_STAMP"
                          label={"DT Purch Stamp"}
                          value={singleDuties.DT_PURCH_STAMP}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="P_CODE"
                          label={"P_CODE"}
                          value={singleDuties.P_CODE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                          txtNum={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="P_NAME"
                          label={"P NAME"}
                          value={singleDuties.P_NAME}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          txtNum={false}
                          splChar={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-4">
                        <TableInputText
                          type="number"
                          name="STAMP_DUTY_PAID"
                          label={"Stamp Duty Paid"}
                          value={singleDuties.STAMP_DUTY_PAID}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="FINAL_TAXABLE_VALUE"
                          label={"Final Taxable Value"}
                          value={singleDuties.FINAL_TAXABLE_VALUE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="SD_PAYABLE"
                          label={"SD Payable"}
                          value={singleDuties.SD_PAYABLE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="TD_PAYABLE"
                          label={"TD Payable"}
                          value={singleDuties.TD_PAYABLE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="RF_PAYABLE"
                          label={"RF Payable"}
                          value={singleDuties.RF_PAYABLE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="DSD_PAYABLE"
                          label={"DSD Payable"}
                          value={singleDuties.DSD_PAYABLE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={20}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="TD2"
                          label={"TD2"}
                          value={singleDuties.TD2}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SEC41_2"
                          label={"SEC41-2"}
                          value={singleDuties.SEC41_2}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="MODE_OF_ENTRY"
                          label={"Mode Of Entry"}
                          value={singleDuties.MODE_OF_ENTRY}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          txtNum={false}
                          splChar={false}
                          maxLength={1}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SITE_STATUS"
                          label={"Site Status"}
                          value={singleDuties.SITE_STATUS}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          txtNum={false}
                          splChar={false}
                          maxLength={1}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="OTHER_FEE"
                          label={"Other Fee"}
                          value={singleDuties.OTHER_FEE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={15}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="RDOCT_NO"
                          label={"RDOC No"}
                          value={singleDuties.RDOCT_NO}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={10}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="VOL_NO"
                          label={"Vol No"}
                          value={singleDuties.VOL_NO}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="PAGE_NO"
                          label={"Page No"}
                          value={singleDuties.PAGE_NO}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SCANNED"
                          label={"Scanned"}
                          value={singleDuties.SCANNED}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={2}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="RYEAR"
                          label={"R Year"}
                          value={singleDuties.RYEAR}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={4}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="OPERATOR"
                          label={"Operator"}
                          value={singleDuties.OPERATOR}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SCANNED_BY"
                          label={"Scanned By"}
                          value={singleDuties.SCANNED_BY}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SCAN_DATE"
                          label={"Scan date"}
                          value={singleDuties.SCAN_DATE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="ACK_NO"
                          label={"ACK No"}
                          value={singleDuties.ACK_NO}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={10}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="number"
                          name="ACK_YEAR"
                          label={"ACK Year"}
                          value={singleDuties.ACK_YEAR}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                          splChar={false}
                          maxLength={4}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="SUBIDX"
                          label={"SUBIDX"}
                          value={singleDuties.SUBIDX}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12} className="mb-3">
                        <TableInputText
                          type="text"
                          name="FST_SCAN_DATE"
                          label={"First Scanned Date"}
                          value={singleDuties.FST_SCAN_DATE}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={3} md={4} xs={12}>
                        <TableInputText
                          type="text"
                          name="TIME_STAMP"
                          label={"Time Stamp"}
                          value={singleDuties.TIME_STAMP}
                          onChange={(e) => DutiesOnchange(e, index)}
                          disabled={true}
                        />
                      </Col>
                    </Row>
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

export default EditIndexDuties;
