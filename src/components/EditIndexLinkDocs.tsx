import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import React from "react";
import { Col, Row } from "react-bootstrap";
import TableInputText from "./TableInputText";
import StyledButton from "./StyledButton";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIndexDeleteLabel from "./EditIndexDeleteLabel";

interface EditIndexLinkDocsProps {
  LinkDocDetails?: any;
  handleAddNewLinkDoc?: any;
  setLinkDocDetails?: any;
  LinkDocDetailsOnchange?: Function;
  UpdateLinkDocDetails?: Function;
  deleteLinkDocDetails?: Function;
}

const EditIndexLinkDocs = ({
  LinkDocDetails,
  UpdateLinkDocDetails,
  handleAddNewLinkDoc,
  setLinkDocDetails,
  LinkDocDetailsOnchange,
  deleteLinkDocDetails
}: EditIndexLinkDocsProps) => {
  
  LinkDocDetails?.map((doc) => doc.NUM_LINK || 0);
  const addedDocsForThisRow = (index: number) =>
    LinkDocDetails.length - 1;
  const disableAdd = (index: number) =>
    addedDocsForThisRow(index) >= (LinkDocDetails[index]?.NUM_LINK || 0);


  return (
    <>
      {LinkDocDetails?.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Accordion sx={{ borderRadius: 2, boxShadow: 3, mb: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="link-doc-content"
              id="link-doc-header"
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
                Link Document Details ({LinkDocDetails.length})
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {LinkDocDetails?.[0]?.REFERENCE_ID?.startsWith("A") && (
                <Box
                  display="flex"
                  justifyContent="flex-end"
                  right={10}
                  paddingRight={"20px"}
                  paddingTop={"inherit"}
                >
                  <StyledButton
                    startIcon={<AddIcon />}
                    onClick={() => handleAddNewLinkDoc(0)}
                    fullWidth
                    disabled={disableAdd(0)}
                  >
                    <Box sx={{ display: { xs: "none", sm: "inline" } }}>
                      Add Doc
                    </Box>
                  </StyledButton>
                </Box>
              )}
              {LinkDocDetails?.map(
                (singleLinkDocDetails: any, index: number) => {
                  return (
                    <Box
                      key={index}
                      className="pageTableContainer m-3 p-3"
                      sx={{
                        position: "relative",
                        border: "1px solid #ccc",
                        borderRadius: 2,
                        backgroundColor: "#fff",
                      }}
                    >
                      {(singleLinkDocDetails.new || index != 0) && (
                        <IconButton
                          aria-label="delete"
                          size="small"
                          onClick={() => {
                            if(singleLinkDocDetails.ROWID) {
                              deleteLinkDocDetails(singleLinkDocDetails, index);
                            }
                            else {
                              const updated = [...LinkDocDetails];
                              updated.splice(index, 1);
                              setLinkDocDetails(updated);
                            }
                          }}
                          sx={{
                            position: "absolute",
                            top: 8,
                            right: 15,
                            zIndex: 10,
                            backgroundColor: "#f5f5f5",
                            "&:hover": {
                              backgroundColor: "#e0e0e0",
                            },
                          }}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      )}
                      {singleLinkDocDetails?.REFERENCE_ID.startsWith("D") && (
                        <EditIndexDeleteLabel />
                      )}
                      {(singleLinkDocDetails.new || index != 0) && <Box sx={{ height: 30 }} />}
                      <Row className="m-3">
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="C_SRCD"
                            label={"C SRCode"}
                            value={singleLinkDocDetails.C_SRCD}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="C_BNO"
                            label={"C BookNo"}
                            value={singleLinkDocDetails.C_BNO}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="C_DOCTNO"
                            label={"C DoctNo"}
                            value={singleLinkDocDetails.C_DOCTNO}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="C_REGYEAR"
                            label={"C RegYear"}
                            value={singleLinkDocDetails.C_REGYEAR}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            disabled={true}
                            maxLength={4}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="L_SRCD"
                            label={"L SRCode"}
                            value={singleLinkDocDetails.L_SRCD}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="L_BNO"
                            label={"L BookNo"}
                            value={singleLinkDocDetails.L_BNO}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="L_DOCTNO"
                            label={"L DoctNo"}
                            value={singleLinkDocDetails.L_DOCTNO}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            maxLength={6}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="number"
                            name="L_REGYEAR"
                            label={"L REGYear"}
                            value={singleLinkDocDetails.L_REGYEAR}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="text"
                            name="CODE"
                            label={"Code"}
                            maxLength={3}
                            value={singleLinkDocDetails.CODE || 'LNK'}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            disabled={true}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="text"
                            name="C_SCHNO"
                            label={"C ScheduleNO"}
                            value={singleLinkDocDetails.C_SCHNO}
                            maxLength={4}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="text"
                            name="L_SCHNO"
                            label={"L ScheduleNO"}
                            value={singleLinkDocDetails.L_SCHNO}
                            maxLength={4}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            disabled={!singleLinkDocDetails.new && index == 0}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-2">
                          <TableInputText
                            type="text"
                            name="R_DOCTNO"
                            label={"R DoctNO"}
                            maxLength={6}
                            value={singleLinkDocDetails.R_DOCTNO}
                            onChange={(e) => LinkDocDetailsOnchange(e, index)}
                            disabled={true}
                          />
                        </Col>
                      </Row>
                      {singleLinkDocDetails[index] === true && singleLinkDocDetails.L_SRCD && singleLinkDocDetails.L_BNO
                      && singleLinkDocDetails.L_DOCTNO && singleLinkDocDetails.L_REGYEAR &&
                      singleLinkDocDetails.L_SCHNO && singleLinkDocDetails.L_REGYEAR && singleLinkDocDetails.C_SCHNO && (
                        <div className="pageNextBtn justify-content-end me-3">
                          <button
                            className="next mb-3"
                            onClick={() =>
                              UpdateLinkDocDetails(singleLinkDocDetails, index)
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

export default EditIndexLinkDocs;
