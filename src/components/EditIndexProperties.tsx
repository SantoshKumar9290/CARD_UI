import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import TableInputText from "./TableInputText";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIndexDeleteLabel from "./EditIndexDeleteLabel";
import DropdownField from "./DropdownField";
import { getListVillagesRural, getListVillagesUrban, getRuralUrbanHabDetails } from "../axios";
import { CallingAxios } from "../GenericFunctions";

interface EditIndexPropertiesProps {
  Properties?: any;
  UpdatedPropertiesFields?: any;
  UpdateProperty?: Function;
  PropertiesOnchange?: Function;
  srCode?: any;
  setProperties?: any;
  setUpdatedPropertiesFields?: any;
}

const EditIndexProperties = ({
  Properties,
  UpdatedPropertiesFields,
  UpdateProperty,
  PropertiesOnchange,
  srCode,
  setProperties,
  setUpdatedPropertiesFields,
}: EditIndexPropertiesProps) => {
  const [urban, setUrban] = useState<any>([]);
  const [rural, setRural] = useState<any>([]);
  const [habitations, setHabitations] = useState<any>([]);
  const [selectedVillageDetails, setSelectedVillageDetails] = useState<{
    villageCode: string;
    villageName: string;
  }>({
    villageCode: "",
    villageName: "",
  });
 
  const urbanCodes = ["01", "02", "06", "07", "09", "11"];
  const ruralCodes = ["21", "26", "30", "45", "46"];
 
  const getUrbanProperties = (data) =>
    data.filter((p) => !ruralCodes.includes(p.NATURE_USE));
  const getRuralProperties = (data) =>
    data.filter((p) => ruralCodes.includes(p.NATURE_USE));
 
  const urbanProperties = getUrbanProperties(Properties);
  const ruralProperties = getRuralProperties(Properties);
 
  const callListVillagesUrban = async (srCode) => {
    let result: any = await CallingAxios(getListVillagesUrban(srCode));
    if (result.status) {
      setUrban(result.data || []);
    }
  };
 
  const callListVillagesRural = async (srCode) => {
    let result: any = await CallingAxios(getListVillagesRural(srCode));
    if (result.status) {
      setRural(result.data || []);
    }
  };
 
  console.log('srCode', srCode, ruralProperties, urbanProperties);
  useEffect(() => {
    if (srCode) {
      if (ruralProperties?.length) {
        callListVillagesRural(srCode);
      }
      else {
        callListVillagesUrban(srCode);
      }
    }
  }, [ruralProperties?.length, urbanProperties?.length]);
 
  const CallRuralUrbanHabDetails = async (villageCode, isRural) => {
    const villageType = isRural ? "rural" : "urban";
    let result: any = await CallingAxios(
      getRuralUrbanHabDetails(villageCode, villageType)
    );
    if (result.status) {
      setHabitations(result.data || []);
    }
  };
 
  const handleVillageChange = (
    event,
    isRural: boolean,
    villageOptions,
    index
  ) => {
    const selectedVillageCode = event.target.value;
    setHabitations([]);
    const selectedVillage = villageOptions.find(
      (item) => item.value === selectedVillageCode
    );
    const villageName = selectedVillage?.label;
    if (selectedVillageCode) {
      CallRuralUrbanHabDetails(selectedVillageCode, isRural);
    }
    setSelectedVillageDetails({
      villageCode: selectedVillageCode,
      villageName: villageName,
    });
    const updatedProperties = [...Properties];
    const prop = {
      ...updatedProperties[index],
      VILLAGE_CODE: selectedVillageCode,
      LOC_HAB_NAME: "",
      HAB_CODE: ""
    };
    updatedProperties[index] = prop;
    setProperties(updatedProperties);
  };

const handleSurveyNoInputChange = (e, index) => {
  const value = handleSurveyNoChange(e); 
  if (value !== null) {
    PropertiesOnchange({ target: { name: "SURVEY_NO", value } }, index);
  }
};

const handleSurveyNoChange = (e) => {
  let value = e.target.value;
  if (value === "") {
    return "";
  }
  value = value.replace(/[^a-zA-Z0-9\-\/,]/g, "");
  if (!/^[1-9]/.test(value[0])) {
    return value.slice(1);
  }
  return value;
};
 
  const handleHabNameChange = (event, index) => {
    const { name, value, options, selectedIndex } = event.target;
    const label = options[selectedIndex].text;
    const updatedProperties = [...Properties];
    const prop = {
      ...updatedProperties[index],
      [name]: label,
      HAB_CODE: value,
    };
    updatedProperties[index] = prop;
    setProperties(updatedProperties);
    setUpdatedPropertiesFields((prev) => {
      const updated = new Set(prev[index] || []);
      updated.add(name);
      updated.add("HAB_CODE");
      updated.add("VILLAGE_CODE");
      return { ...prev, [index]: updated };
    });
  };
 
  return (
    <>
      {Properties?.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Accordion sx={{ borderRadius: 2, boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="properties-content"
              id="properties-header"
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
                Properties ({Properties.length})
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {Properties?.map((singleProperties: any, index) => {
                const isUrban = !ruralCodes?.includes(
                  singleProperties?.NATURE_USE
                );
 
                const villageOptions = isUrban
                  ? urban.map((item) => ({
                      value: item?.VILLAGE_CODE,
                      label: item?.VILLNAME,
                    }))
                  : rural.map((item) => ({
                      value: item?.VILLAGE_CODE,
                      label: item?.VILLNAME,
                    }));
                    console.log('habitations', habitations)
                const habitationOptions = habitations.map((item) => ({
                  value: item?.HABITATION,
                  label: item?.HAB_NAME,
                }));
                console.log('habitationOptions', habitationOptions)
                const defaultVillageDetails = villageOptions.find(
                  (village) => village.value === singleProperties?.VILLAGE_CODE
                );
 
 
                return (
                  
                  <>
                    <Box
                      key={index}
                      className="pageTableContainer m-3 p-3"
                      sx={{
                        border: "1px solid #ccc",
                        borderRadius: 2,
                        backgroundColor: "#fff",
                      }}
                    >
                      {singleProperties?.SERVICE_TYPE === "D" && (
                        <EditIndexDeleteLabel />
                      )}
                      <Row className="m-3">
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="REG_YEAR"
                            label={"REG Year"}
                            value={singleProperties.REG_YEAR}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            disabled
                            maxLength={4}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SCHEDULE_NO"
                            label={"Schedule No"}
                            value={singleProperties.SCHEDULE_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={4}
                            disabled
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="WARD_NO"
                            label={"Ward No"}
                            value={singleProperties.WARD_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={4}
                            disabled={singleProperties?.WARD_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="BLOCK_NO"
                            label={"Block No"}
                            value={singleProperties.BLOCK_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.BLOCK_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LOC_CODE"
                            label={"Loc Code"}
                            value={singleProperties.LOC_CODE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={5}
                            splChar={false}
                            disabled={singleProperties?.LOC_CODE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <DropdownField
                            id="villageSelect"
                            name="VILLAGE_NAME"
                            label="Village Name"
                            value={selectedVillageDetails?.villageCode ?? ""}
                            onChange={(e) =>
                              handleVillageChange(
                                e,
                                isUrban ? false : true,
                                villageOptions,
                                index
                              )
                            }
                            options={villageOptions}
                            disabled={singleProperties?.LOC_HAB_NAME_1 === "0"}
                            placeholder={defaultVillageDetails?.label}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <DropdownField
                            id="locHabSelect"
                            name="LOC_HAB_NAME"
                            label={"Loc Hab Name"}
                            value={singleProperties.LOC_HAB_NAME ?? ""}
                            onChange={(e) => handleHabNameChange(e, index)}
                            options={habitationOptions}
                            disabled={selectedVillageDetails?.villageName === ''}
                            placeholder={singleProperties.LOC_HAB_NAME}
                          />
                        </Col>
 
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="ROAD_CODE"
                            label={"Road Code"}
                            value={singleProperties.ROAD_CODE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={3}
                            disabled={singleProperties?.SCHEDULE_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LOCAL_BODY "
                            label={"Local Body"}
                            value={singleProperties.LOCAL_BODY}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            disabled={singleProperties?.LOCAL_BODY_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="VILLAGE_CODE"
                            label={"Village Code"}
                            value={singleProperties.VILLAGE_CODE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={7}
                            splChar={false}
                            disabled={singleProperties?.VILLAGE_CODE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="HAB_CODE"
                            label={"HAB Code "}
                            value={singleProperties.HAB_CODE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            maxLength={9}
                            splChar={false}
                            disabled={singleProperties?.HAB_CODE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SURVEY_NO"
                            label={"Survey No"}
                            value={singleProperties.SURVEY_NO}
                            onChange={(e) =>handleSurveyNoInputChange(e, index)}
                            maxLength={1500}
                            disabled={singleProperties?.SURVEY_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="OLD_SURVEY_NO"
                            label={"Old Survey No"}
                            value={singleProperties.OLD_SURVEY_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={25}
                            disabled={singleProperties?.OLD_SURVEY_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="PLOT_NO"
                            label={"Plot No"}
                            value={singleProperties.PLOT_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={125}
                            disabled={singleProperties?.PLOT_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="OLD_PLOT_NO"
                            label={"Old Plot No"}
                            value={singleProperties.OLD_PLOT_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={25}
                            disabled={singleProperties?.OLD_PLOT_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="NEW_HOUSE_NO"
                            label={"New House No"}
                            value={singleProperties.NEW_HOUSE_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={10}
                            disabled={singleProperties?.NEW_HOUSE_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="OLD_HOUSE_NO"
                            label={"Old House No"}
                            value={singleProperties.OLD_HOUSE_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={125}
                            disabled={singleProperties?.OLD_HOUSE_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="EAST"
                            label={"East"}
                            value={singleProperties.EAST}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={75}
                            disabled={singleProperties?.EAST_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="WEST"
                            label={"West"}
                            value={singleProperties.WEST}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={75}
                            disabled={singleProperties?.WEST_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="NORTH"
                            label={"North"}
                            value={singleProperties.NORTH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={75}
                            disabled={singleProperties?.NORTH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SOUTH"
                            label={"South"}
                            value={singleProperties.SOUTH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={75}
                            disabled={singleProperties?.SOUTH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="EXTENT"
                            label={"Extent"}
                            value={singleProperties.EXTENT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={16}
                            disabled={singleProperties?.EXTENT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="UNIT"
                            label={"Unit"}
                            value={singleProperties.UNIT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.UNIT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="EXTENT_RATE"
                            label={"Extent Rate"}
                            value={singleProperties.EXTENT_RATE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={10}
                            disabled={singleProperties?.EXTENT_RATE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="EXTENT_UNIT"
                            label={"Extent Unit"}
                            value={singleProperties.EXTENT_UNIT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={1}
                            txtNum={false}
                            disabled={singleProperties?.EXTENT_UNIT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="NATURE_USE"
                            label={"Nature Use"}
                            value={singleProperties.NATURE_USE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={2}
                            txtNum={false}
                            disabled={singleProperties?.NATURE_USE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="FLAT_NONFLAT"
                            label={"Flat NonFlat"}
                            value={singleProperties.FLAT_NONFLAT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={1}
                            txtNum={false}
                            disabled={singleProperties?.FLAT_NONFLAT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_NAME"
                            label={"APT Name"}
                            value={singleProperties.APT_NAME}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={50}
                            disabled={singleProperties?.APT_NAME_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="FLAT_NO"
                            label={"Flat No"}
                            value={singleProperties.FLAT_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={7}
                            disabled={singleProperties?.FLAT_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="TOT_FLOOR"
                            label={"Total Floors"}
                            value={singleProperties.TOT_FLOOR}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.TOT_FLOOR_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="PREV_SRCODE"
                            label={"Previous SRO Code"}
                            value={singleProperties.PREV_SRCODE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.PREV_SRCODE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="PREV_DOCTNO"
                            label={"Previous DOCT No"}
                            value={singleProperties.PREV_DOCTNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.PREV_DOCTNO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="PREV_RYEAR"
                            label={"Previous RYear"}
                            value={singleProperties.PREV_RYEAR}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.PREV_RYEAR_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="PREV_SCHNO"
                            label={"Previous SCHNO"}
                            value={singleProperties.PREV_SCHNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={6}
                            disabled={
                              singleProperties?._1 === 0 ||
                              singleProperties?.PREV_SCHNO_1 === "0"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="CON_VALUE"
                            label={"Consideration Value"}
                            value={singleProperties.CON_VALUE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.CON_VALUE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="MKT_VALUE"
                            label={"Market Value"}
                            value={singleProperties.MKT_VALUE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.MKT_VALUE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="TAXABLE_VALUE"
                            label={"Taxable Value"}
                            value={singleProperties.TAXABLE_VALUE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.TAXABLE_VALUE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="CHARG_ITEM_CD"
                            label={"Charg Item CD"}
                            value={singleProperties.CHARG_ITEM_CD}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={2}
                            disabled={singleProperties?.CHARG_ITEM_CD_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="ANNUAL_RENT"
                            label={"ANNUAL_RENT"}
                            value={singleProperties.ANNUAL_RENT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={7}
                            disabled={singleProperties?.ANNUAL_RENT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="date"
                            name="LEASE_DATE"
                            label={"Lease Date"}
                            value={singleProperties.LEASE_DATE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            disabled={singleProperties?.LEASE_DATE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LEASE_PERIOD"
                            label={"Lease Period"}
                            value={singleProperties.LEASE_PERIOD}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.LEASE_PERIOD_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LEASE_ADV"
                            label={"Lease ADV"}
                            value={singleProperties.LEASE_ADV}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.LEASE_ADV_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="TYPE_OF_ADV"
                            label={"Type Of ADV"}
                            value={singleProperties.TYPE_OF_ADV}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.TYPE_OF_ADV_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LEASE_IMP"
                            label={"Lease IMP"}
                            value={singleProperties.LEASE_IMP}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.LEASE_IMP_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="LEASE_TAX"
                            label={"Lease Tax"}
                            value={singleProperties.LEASE_TAX}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.LEASE_TAX_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="PARTY_NO"
                            label={"Party No"}
                            value={singleProperties.PARTY_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={2}
                            disabled={singleProperties?.PARTY_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="JURISDICTION"
                            label={"Jurisdiction"}
                            value={singleProperties.JURISDICTION}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.JURISDICTION_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="ULC_ACT"
                            label={"ULC ACT"}
                            value={singleProperties.ULC_ACT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={10}
                            disabled={singleProperties?.ULC_ACT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="MORE_SCH"
                            label={"More SCH"}
                            value={singleProperties.MORE_SCH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.MORE_SCH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SVIL"
                            label={"SVIL"}
                            value={singleProperties.SVIL}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={8}
                            disabled={singleProperties?.SVIL_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SCOL"
                            label={"SCOL"}
                            value={singleProperties.SCOL}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={8}
                            disabled={singleProperties?.SCOL_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SAPN"
                            label={"SAPN"}
                            value={singleProperties.SAPN}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={8}
                            disabled={singleProperties?.SAPN_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="RYEAR"
                            label={"R Year"}
                            value={singleProperties.RYEAR}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={4}
                            disabled={singleProperties?.RYEAR_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="RDOCT_NO"
                            label={"RDOCT No"}
                            value={singleProperties.RDOCT_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={6}
                            disabled={singleProperties?.RDOCT_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="ADD_VALUE"
                            label={"Add Value"}
                            value={singleProperties.ADD_VALUE}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.ADD_VALUE_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="ADD_DESC"
                            label={"Add DESC"}
                            value={singleProperties.ADD_DESC}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={120}
                            disabled={singleProperties?.ADD_DESC_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="P_P_DESC"
                            label={"P-P-DESC"}
                            value={singleProperties.P_P_DESC}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={75}
                            disabled={singleProperties?.P_P_DESC_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="NEAR_HNO"
                            label={"Near HNO"}
                            value={singleProperties.NEAR_HNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={120}
                            disabled={singleProperties?.NEAR_HNO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="TOTAL_PLINTH"
                            label={"Total Plinth"}
                            value={singleProperties.TOTAL_PLINTH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={10}
                            disabled={singleProperties?.TOTAL_PLINTH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="PREV_BNO"
                            label={"Previous Book NO"}
                            value={singleProperties.PREV_BNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.PREV_BNO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="ADV_AMOUNT"
                            label={"ADV Amount"}
                            value={singleProperties.ADV_AMOUNT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={13}
                            disabled={singleProperties?.ADV_AMOUNT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="TERRACE_EXTENT"
                            label={"Terrace Extent"}
                            value={singleProperties.TERRACE_EXTENT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={16}
                            disabled={
                              singleProperties?.TERRACE_EXTENT_1 === "0"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="TERRACE_UNIT"
                            label={"Terrace Unit"}
                            value={singleProperties.TERRACE_UNIT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.TERRACE_UNIT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="MRO_PUSH"
                            label={"Mro Push"}
                            value={singleProperties.MRO_PUSH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={21}
                            disabled={singleProperties?.MRO_PUSH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_NORTH"
                            label={"APT North"}
                            value={singleProperties.APT_NORTH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={75}
                            disabled={singleProperties?.APT_NORTH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_SOUTH"
                            label={"APT South"}
                            value={singleProperties.APT_SOUTH}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={75}
                            disabled={singleProperties?.APT_SOUTH_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_EAST"
                            label={"APT East"}
                            value={singleProperties.APT_EAST}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={75}
                            disabled={singleProperties?.APT_EAST_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_WEST"
                            label={"APT West"}
                            value={singleProperties.APT_WEST}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={75}
                            disabled={singleProperties?.APT_WEST_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="number"
                            name="APT_EXTENT"
                            label={"APT Extent"}
                            value={singleProperties.APT_EXTENT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={16}
                            disabled={singleProperties?.APT_EXTENT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="APT_EXTENT_UNIT"
                            label={"APT Extent Unit"}
                            value={singleProperties.APT_EXTENT_UNIT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={2}
                            disabled={
                              singleProperties?.APT_EXTENT_UNIT_1 === "0"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="VILL_CODE_ALIAS"
                            label={"Vill Code ALIAS"}
                            value={singleProperties.VILL_CODE_ALIAS}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={7}
                            disabled={
                              singleProperties?.VILL_CODE_ALIAS_1 === "0"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SURVEY_EXT"
                            label={"Survey EXT"}
                            value={singleProperties.SURVEY_EXT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={300}
                            disabled={singleProperties?.SURVEY_EXT_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="SURVEY_EXT_UNIT"
                            label={"Survey Ext Unit"}
                            value={singleProperties.SURVEY_EXT_UNIT}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            maxLength={125}
                            disabled={
                              singleProperties?.SURVEY_EXT_UNIT_1 === "0"
                            }
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="MULTI_SURVEY"
                            label={"Multi Survey"}
                            value={singleProperties.MULTI_SURVEY}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={1}
                            disabled={singleProperties?.MULTI_SURVEY_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="DOORNO"
                            label={"Door No"}
                            value={singleProperties.DOORNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={125}
                            disabled={singleProperties?.DOORNO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="BI_WARD"
                            label={"BI Ward"}
                            value={singleProperties.BI_WARD}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={2}
                            disabled={singleProperties?.BI_WARD_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12} className="mb-3">
                          <TableInputText
                            type="text"
                            name="BI_BLOCK"
                            label={"BI Block"}
                            value={singleProperties.BI_BLOCK}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            txtNum={false}
                            splChar={false}
                            maxLength={2}
                            disabled={singleProperties?.BI_BLOCK_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12}>
                          <TableInputText
                            type="text"
                            name="LP_NO"
                            label={"LP No"}
                            value={singleProperties.LP_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            splChar={false}
                            maxLength={250}
                            disabled={singleProperties?.LP_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12}>
                          <TableInputText
                            type="text"
                            name="PLP_NO"
                            label={"PLP No"}
                            value={singleProperties.PLP_NO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            disabled={singleProperties?.PLP_NO_1 === "0"}
                          />
                        </Col>
                        <Col lg={3} md={4} xs={12}>
                          <TableInputText
                            type="text"
                            name="LPM_SURVEYNO"
                            label={"LPM Survey No"}
                            value={singleProperties.LPM_SURVEYNO}
                            onChange={(e) => PropertiesOnchange(e, index)}
                            disabled={singleProperties?.LPM_SURVEYNO_1 === "0"}
                          />
                        </Col>
                      </Row>
                      {UpdatedPropertiesFields[index]?.size > 0 ? (
                        <div className="pageNextBtn justify-content-end me-3">
                          <button
                            className="next mb-3"
                            onClick={() =>
                              UpdateProperty(singleProperties, index)
                            }
                          >
                            Save
                          </button>
                        </div>
                      ) : null}
                    </Box>
                  </>
                );
              })}
            </AccordionDetails>
          </Accordion>
        </Box>
      )}
    </>
  );
};

export default EditIndexProperties;
