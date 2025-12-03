import React, { useState, useEffect } from "react";
import { Row, Col, Table } from "react-bootstrap";
import Head from "next/head";
import { UseGetSROListbyDR, increasedSlotSize, srSlotDetails } from "../axios";
import { CallingAxios, CheckStorageData, ShowAlert } from "../GenericFunctions";
import TableText from "../components/TableText";
import TableInputText from "../components/TableInputText";
import TableSelectDate from "../components/TableSelectDate";
import { addMonths, getTomorrowDate } from "../util/CommonFunctions";
import MultiSelectDropdown from "../components/MultiSelectDropdown";
import { useAppSelector } from "../redux/hooks";
import Button from "../components/Button";

const initialFormData = {
  districtName: "",
  selectedSROs: [],
  sroDetails: [],
  reason: "",
};

const IncreaseSlots = () => {
  const InitialLoginDetails = useAppSelector(
    (state) => state.common.loginDetails
  );
  const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);
  const [sroList, setSroList] = useState<any[]>([]);
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"]);
    let login = Memory[0];
    if (login) {
      setLoginDetails(login);
      CallPendingSRO(login.DR_CD);
    }
  }, [InitialLoginDetails]);

  const CallPendingSRO = async (DIG_CD) => {
    try {
      const result = await CallingAxios(UseGetSROListbyDR(DIG_CD));
      if (result.status) {
        const sroBaseList = result.data.map((item) => ({
          value: `${item.SR_CD}`,
          label: `${item.SR_NAME} (${item.SR_CD})`,
          srName: item.SR_NAME,
          srCode: item.SR_CD,
        }));

        const slotResult = await CallingAxios(
          srSlotDetails({ distCode: DIG_CD })
        );
        let slotDetails = [];
        if (slotResult.status) slotDetails = slotResult.data;

        const mergedList = sroBaseList.map((sro) => {
          const match = slotDetails.find(
            (slot) => `${slot.sroNumber}` === sro.value
          );
          return { ...sro, currentSlotSize: match ? match.noOfSlots : 0 };
        });

        mergedList.sort((a, b) => a.label.localeCompare(b.label));
        setSroList(mergedList);

        if (slotDetails.length > 0) {
          setFormData((prev) => ({
            ...prev,
            districtName: slotDetails[0].distName,
          }));
        }
      } else {
        ShowAlert(false, result.message, "", 5000);
      }
    } catch (error) {
      ShowAlert(false, error.message, "", 5000);
    }
  };

  const handleSROChange = (selectedValues: any[]) => {
    setFormData((prev) => {
      const updatedDetails = selectedValues.map((sro) => {
        const existing = prev.sroDetails.find(
          (item) => item.srCode === (sro.srCode || sro.value)
        );
        if (existing) {
          return existing;
        }

        return {
          srCode: sro.srCode || sro.value,
          srName: sro.srName || sro.label.split(" (")[0],
          currentSlotSize: sro.currentSlotSize || 0,
          changeSlotSize: "",
          fromDate: "",
          toDate: "",
          reason: "",
        };
      });

      return {
        ...prev,
        selectedSROs: selectedValues,
        sroDetails: updatedDetails,
      };
    });
  };

  const handleRowChange = (index: number, field: string, value: string) => {
    setFormData((prev) => {
      const updated = [...prev.sroDetails];
      let newValue = value;

      if (field === "changeSlotSize") {
        newValue = newValue.replace(/\D/g, "");
        if (newValue.startsWith("0")) {
          newValue = newValue.replace(/^0+/, "");
        }
        if (newValue.length > 2) {
          newValue = newValue.slice(0, 2);
        }
      }

      let updatedRow = { ...updated[index], [field]: newValue };

      if (field === "fromDate") {
        updatedRow.toDate = "";
      }

      updated[index] = updatedRow;
      return { ...prev, sroDetails: updated };
    });
  };

  const validateSlotSize = (index: number, value: string) => {
    const currentSlotSize = formData.sroDetails[index]?.currentSlotSize;
    const newValue = Number(value);

    if (value !== "" && !isNaN(newValue)) {
      if (newValue <= Number(currentSlotSize)) {
        ShowAlert(
          false,
          `Change Slot Size must be greater than Current Slot Size.`,
          ""
        );
        setFormData((prev) => {
          const updated = [...prev.sroDetails];
          updated[index].changeSlotSize = "";
          return { ...prev, sroDetails: updated };
        });
      }
    }
  };

  const handleSubmit = async () => {
    if (!formData.selectedSROs.length) {
      ShowAlert(false, "Please select at least one SRO.", "");
      return;
    }
    for (const sro of formData.sroDetails) {
      if (!sro.changeSlotSize || !sro.fromDate || !sro.toDate || !sro.reason) {
        ShowAlert(false, "Please fill all required fields.", "");
        return;
      }
    }

    const payload = formData.sroDetails.map((sro) => ({
      sroName: sro.srName,
      sroCode: sro.srCode,
      slotSize: Number(sro.changeSlotSize),
      fromDate: sro.fromDate,
      toDate: sro.toDate,
      reason: sro.reason,
    }));

    try {
      const result = await CallingAxios(increasedSlotSize(payload));
      if (result.status) {
        ShowAlert(true, result.message || "Slot Size Updated Successfully.", "", 7000);
        setFormData((prev) => ({
          ...prev,
          selectedSROs: [],
          sroDetails: [],
        }));
      } else {
        ShowAlert(false, result.message || "Slot Size Updation Failed.", "", 7000);
      }
    } catch (error) {
      ShowAlert(false, error.message, "", 7000);
    }
  };

  return (
    <div className="pageMainWrap innerpage">
      <Head>
        <title>Increase Slots - IGRS</title>
        <meta name="description" content="Increase Slots" />
        <link rel="icon" href="/igrs/igrsfavicon.ico" />
      </Head>

      <div className="mainWrapper">
        <div
          className="wrapperInner"
          style={{ background: "#f2f2f2", padding: "20px" }}
        >
          <div className="acknowledgement">
            <h4>Increase Slots</h4>
          </div>

          <div className="postMain">
            <div className="postCon">
              <Row
                className="mainHead finalReportInfo pt-4 px-3"
                style={{ margin: "0" }}
              >
                <Row className="mb-2">
                  <Col lg={3} md={12} xs={12}>
                    <TableText
                      label={"District Name"}
                      required={true}
                      LeftSpace={false}
                    />
                    <TableInputText
                      name={"districtName"}
                      value={formData.districtName}
                      type="text"
                      disabled
                      label={""}
                      required={true}
                      onChange={""}
                    />
                  </Col>
                  <Col lg={4} md={12} xs={12}>
                    <TableText
                      label={"Select SRO's"}
                      required={true}
                      LeftSpace={false}
                    />
                    <MultiSelectDropdown
                      name="mandalDropdown"
                      options={sroList}
                      value={formData.selectedSROs}
                      onChange={handleSROChange}
                      keyName="label"
                      keyValue="value"
                    />
                  </Col>
                </Row>

                {formData.sroDetails.length > 0 && (
                  <Row className="mt-4">
                    <Col xs={12}>
                      <div className="pageTableMain">
                        <div className="tableWithPagination">
                          <Table
                            bordered
                            responsive
                            hover
                            className="tableData listData align-middle shadow-sm"
                          >
                            <thead className="tableheadBg">
                              <tr>
                                <th>SRO Name</th>
                                <th className="text-center">
                                  Current Slot Size
                                </th>
                                <th className="text-center">
                                  Change Slot Size
                                </th>
                                <th className="text-center">
                                  Total No of Slots
                                </th>
                                <th className="text-center">From Date</th>
                                <th className="text-center">To Date</th>
                                <th className="text-center">Reason</th>
                              </tr>
                            </thead>
                            <tbody>
                              {formData.sroDetails.map((sro, index) => (
                                <tr key={sro.srCode}>
                                  <td className="fw-semibold">{`${sro.srName} (${sro.srCode})`}</td>
                                  <td className="text-center">
                                    {sro.currentSlotSize}
                                  </td>
                                  <td style={{ width: "160px" }}>
                                    <TableInputText
                                      name="changeSlotSize"
                                      value={sro.changeSlotSize}
                                      type="text"
                                      maxLength={2}
                                      label="Size 1 = 39 Slots"
                                      required={false}
                                      onChange={(e) =>
                                        handleRowChange(
                                          index,
                                          "changeSlotSize",
                                          e.target.value
                                        )
                                      }
                                      onBlurCapture={(e) =>
                                        validateSlotSize(index, e.target.value)
                                      }
                                    />
                                  </td>
                                  <td className="text-center">
                                    {sro.changeSlotSize * 39}
                                  </td>
                                  <td>
                                    <TableSelectDate
                                      name="fromDate"
                                      errorMessage=""
                                      min={getTomorrowDate()}
                                      value={sro.fromDate}
                                      onChange={(e) =>
                                        handleRowChange(
                                          index,
                                          "fromDate",
                                          e.target.value
                                        )
                                      }
                                      required={true}
                                      label=""
                                      placeholder="Select From Date"
                                    />
                                  </td>
                                  <td>
                                    <TableSelectDate
                                      name="toDate"
                                      label=""
                                      min={sro.fromDate}
                                      max={sro.fromDate ? addMonths(sro.fromDate, 3) : undefined}
                                      value={sro.toDate}
                                      errorMessage=""
                                      onChange={(e) =>
                                        handleRowChange(
                                          index,
                                          "toDate",
                                          e.target.value
                                        )
                                      }
                                      required={true}
                                      placeholder="Select To Date"
                                    />
                                  </td>
                                  <td>
                                    <TableInputText
                                      name="reason"
                                      value={sro.reason}
                                      type="text"
                                      maxLength={300}
                                      label="Reason"
                                      required={false}
                                      onChange={(e) =>
                                        handleRowChange(
                                          index,
                                          "reason",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </Table>
                        </div>
                      </div>
                    </Col>
                  </Row>
                )}

                <Row>
                  <Col className="subBtn d-flex align-items-center justify-content-center mt-3">
                    <Button
                      type="button"
                      btnName={"Submit"}
                      onClick={handleSubmit}
                    />
                  </Col>
                </Row>
              </Row>
            </div>
          </div>

          <Row className="mb-3 mx-3">
            <Col lg={12} md={12} sm={12}>
              <div className="note">
                <h6>Note:</h6>
                <ul>
                  <li>
                    You cannot decrease the slot size once you increase it, as
                    slots may already be booked.
                  </li>
                  <li>
                    Use the checkboxes to select or unselect to Add or Remove
                    the SROs.
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default IncreaseSlots;
