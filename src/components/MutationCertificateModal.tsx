import React, { useEffect, useState, useRef } from "react";
import { Modal, Table } from "react-bootstrap";
import { useReactToPrint } from "react-to-print";
import axios from "axios";
import styles3 from "../styles/pages/GetPahaniDetails.module.scss";
import styles4 from "../styles/pages/otherMenu/CheckSlip.module.scss";
import { CheckStorageData, CallingAxios, ShowAlert, formatDate, z } from "../GenericFunctions";
import instance from "../redux/api";
import { getRuralDocument, getPreRequisiteData } from '../axios';
import Button from "../components/Button";

const MutationCertificateModal = ({ getEkycDataList, verifyStatus }) => {
  const [AdangalSchedules, setAdangalSchedules] = useState<any>({});
  const [adangals, setAdangals] = useState<any[]>([]);
  const [mutationCertData, setMutationCertData] = useState<any>({});
  const [showCloseBtn, setShowCloseBtn] = useState(false);
  const [showPrintOnly, setShowPrintOnly] = useState(false);
  const printRef = useRef(null);

  const [showModalSubdiv, setShowModalSubdiv] = useState<any>(false);
  const handleCloseSubdivPopup = () => {
    setShowModalSubdiv(false);
    setMutationCertData({});
    setAdangals([]);
}

const heading = [{ 'label': 'District', 'value': 'district' }, { 'label': 'Mandal', 'value': 'mandal' }, { 'label': 'Village', 'value': 'village' }, { 'label': 'Khata No', 'value': 'khata' }]

const survey_arr = [['Survey No', 'Total Extent', 'Uncultivated', 'Cultivated', 'Nature', 'Classification', 'Water Resource', 'Pattadar', 'Occupant', 'Occupant Extent'],
['pSurvey_no', 'pTotal_Extent', 'pUncultivated_Land', 'pCultivatable_Land', 'pLand_Nature', 'pLand_Classification', 'pWater_Resource', 'pPattadar_Name', 'pOccupant_Name', 'pOccupant_Extent']];

const lpm_arr = [['LPM No', 'Pattadar', 'LPM Extent', 'Occupant', 'Land Nature', 'Classification', 'Nature of Land Use', 'Enjoyer Nature'],
['LPMNO', 'PattadarName', 'LPM_Extent', 'EnjoyerName', 'LandNature', 'LandCalssification', 'NatureOfLandUse', 'EnjoyerNature']];

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (getEkycDataList && getEkycDataList.length > 0) {
          const localData = CheckStorageData(["SelectedPendingEsign"]);
          const data = {
            SR_CODE: localData[0]?.SR_CODE,
            BOOK_NO: localData[0]?.BOOK_NO,
            DOCT_NO: localData[0]?.DOCT_NO,
            REG_YEAR: localData[0]?.REG_YEAR
          };
          const filterData = getEkycDataList.filter((o: any) => o[verifyStatus] === "Y");
          if (filterData.length > 0) {
            const statusResult = await CallingAxios(getRuralDocument(data));
            if (
              statusResult?.status &&
              ((statusResult?.data?.AdangalSchedules?.length > 0 &&
                statusResult?.data?.AdangalSchedules[0]?.DOC_MUTATION === "Y" &&
                statusResult?.data?.AdangalSchedules[0]?.DOC_ASSIGN === "Y") ||
                (statusResult?.data?.lpmSchedules?.length > 0 &&
                  statusResult?.data?.lpmSchedules[0]?.DOC_MUTATION === "Y" &&
                  statusResult?.data?.lpmSchedules[0]?.DOC_ASSIGN === "Y"))
            ) {
              setAdangalSchedules(statusResult?.data);
              setShowModalSubdiv(true);
            }
          }
        }
      } catch (error) {
        console.error("Error in fetch the data for Adangal details:", error);
        ShowAlert(false, error.message, "");
      }
    };
    fetchData();
  }, [getEkycDataList]);

  const handleMutationCertificate = async () => {
    try {
      setShowCloseBtn(true);
      const localData = CheckStorageData(["SelectedPendingEsign"]);
      const data = {
        srCode: localData[0]?.SR_CODE,
        bookNo: localData[0]?.BOOK_NO,
        docNo: localData[0]?.DOCT_NO,
        regYear: localData[0]?.REG_YEAR,
        lpmSchedules: AdangalSchedules.lpmSchedules,
        AdangalSchedules: AdangalSchedules.AdangalSchedules
      };
      const result = await CallingAxios(getPreRequisiteData(data));
      if (result.status) {
        afterGotData(result);
      } else {
        ShowAlert(false, result.message, "");
      }
    } catch (error) {
      console.error("Error fetching Mutation Certificate details:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const afterGotData = async (data) => {
    try {
      let d = JSON.parse(JSON.stringify(data.res_data));
      setMutationCertData(d);
      let arr: string[] = [];
      Object.keys(d).forEach((k) => {
        d[k].forEach((v) => {
          v.khata.forEach((khata) => {
            const url =
              k === "survey"
                ? `/automutation/surveyByKhata?vCode=${v.vCode}&KhataNo=${khata}`
                : `/automutation/LPMByKhata?vCode=${v.vCode}&KhataNo=${khata}`;
            arr.push(url);
          });
        });
      });
      // axios
      //   .all(arr.map((url) => instance.get(url)))
      //   .then((res) => {
      //     setAdangals(res.map((r) => r.data));
      //   })
      //   .catch((err) => {
      //     ShowAlert(false, err.message, "");
      //   });
      const responses = await CallingAxios(axios.all(arr.map((url) => instance.get(url))));
      setAdangals(responses.map((r) => r.data));
    } catch (error) {
      console.error("Error processing Mutation Certificate data:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const returnCertBody = (a, index, mode, arr) => {
    const o = mutationCertData[mode].find((p) => p.vCode === a.vCode) || {};
    return (
      <div key={index}>
        {showPrintOnly && (
          <>
          <div className={styles4.apHeader}>
            <img src="/card/images/APGovtLogo.png" height={50} width={50} />
            <div>
              <span>REGISTRATION & STAMPS DEPARTMENT</span>
              <span>GOVERNMENT OF ANDHRA PRADESH</span>
            </div>
            </div>
            <div className={styles4.docHead}>
              <span>
                PROVISIONAL MUTATION STATUS REPORT -{" "}
                {CheckStorageData(["SelectedPendingEsign"])?.[0]?.DOCT_NO || ""}
              </span>
            </div>
            <div className={styles4.DandT}>
              <div>
                <label>Date:</label>
                <span>{formatDate(" ", true)}</span>
              </div>
              <div>
                <label>Time:</label>
                <span>
                  {z(new Date().getHours())}:{z(new Date().getMinutes())}:{z(new Date().getSeconds())}
                </span>
              </div>
            </div>
          </>
        )}
        <div className={styles3["flex-box"]}>
          {heading.map((l, ind) => (
            <div key={ind} className={styles3["flex-item"]}>
              <label>{l.label}:</label>
              <span>{ind === 3 ? a.khata : o[l.value]}</span>
            </div>
          ))}
        </div>
        <Table className="TableviewData header text-center">
          <thead>
            <tr>{arr[0].map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {a.data.map((v, ind) => (
              <tr key={ind}>
                {arr[1].map((k) => (
                  <td className="text-wrap" key={k}>
                    {mode === "survey" ? v[k]?._text : v[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
  };

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: "Mutation Certificate"
  });

  return (
    <Modal
      show={showModalSubdiv}
      onHide={showCloseBtn ? handleCloseSubdivPopup : () => {}}
      centered
      className={styles3.modalDiv}
      size={adangals.length ? "xl" : "lg"}
    >
      <Modal.Header closeButton>
        <Modal.Title>Mutation Certificate</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-1">
        <div>
          {(!showCloseBtn || !adangals.length) && (
            <div className="text-center my-3">
              <span className="text-primary fw-bold text-center text-decoration-underline"
              style={{ cursor: "pointer" }}
              onClick={handleMutationCertificate}>Click here to download the Mutation Certificate</span>
            </div>
          )}
          {showCloseBtn && adangals.length > 0 && (
            <div ref={printRef}>
              {adangals.map((a, index) =>
                Object.keys(a).includes("status")
                  ? returnCertBody(a, index, "lpm", lpm_arr)
                  : returnCertBody(a, index, "survey", survey_arr)
              )}
            </div>
          )}
          {showCloseBtn && adangals.length > 0 && (
            <div className="d-flex justify-content-center py-3">
              <>
                <Button btnName="Close" type="button" onClick={handleCloseSubdivPopup} />
                <div className="ms-3">
                  <Button
                    btnName="Print"
                    type="button"
                    onClick={() => {
                      setShowPrintOnly(true);
                      setTimeout(() => {
                        handlePrint();
                        setShowPrintOnly(false);
                      }, 100);
                    }}
                  />
                </div>
              </>
            </div>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default MutationCertificateModal;
