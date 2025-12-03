import React, { useState, useEffect } from "react";
import {getSkipeSignStatus,updateEsignStatus} from "../axios";
import { useRouter } from "next/router";
import { ShowAlert, CallingAxios, CheckStorageData } from "../GenericFunctions";
import Button from "../components/Button";
import { Row, Col, Table } from "react-bootstrap";
import TableSelectDate from "../components/TableSelectDate";
import TableInputRadio from "../components/TableInputRadio";
import moment from "moment";


const EsignSkip = () => {
    const router = useRouter();
    let [maxD,setMaxD]= useState<any>(Date)
    const [formData, setFormData] = useState({date: "",action : "N"});
    const [fetchData, setFetchData] = useState([]);
    const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_ID: "", SR_CODE: "", Status : '' });
    

    useEffect(()=>{
        let cDate :any= new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2,"0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); 
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy+'-'+mm+'-'+dd)
    },[]) 

    useEffect(() => {
        const checkLoginDetails = async () => {
        let memory = CheckStorageData(["loginDetails"]);
        if (!memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            if(memory[0].DIG_CD === '99') {
                setLoginDetails(memory[0])
                getEsignStatus();
            }
            else {
                router.push('/dashboard')
            }
        }
        };
        checkLoginDetails();
    }, []);

    const getEsignStatus = async () => {
        try {
            let result = await CallingAxios(getSkipeSignStatus());
            if (!result.status) {
                ShowAlert(false, result.message, "");
            }
            else {
                setFetchData(result.data);
            }
        } catch (error) {
            console.error("Error fetching skip e-Sign details:", error);
        }
    }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
        const data = {
            DATE : moment(formData.date).format('DD-MM-YYYY'),
            STATUS : formData.action,
            ACTION_BY :LoginDetails.EMPL_ID
        }
        const result = await CallingAxios(updateEsignStatus(data));
        if (result.status) {
            if(result.data > 0) {
                getEsignStatus();
                ShowAlert(true,"Action Submitted Successfully","");
            }
            else {
                ShowAlert(false,"Updated failed","");
            }
        } else {
            ShowAlert(false, result.message, "");
        }
    } catch (error) {
      console.error("Error updating skip e-Sign failed:", error);
    }
  };

  return (
    <div className={`pageMainWrap innerpage`}>
      <div className="mainWrapper">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>E-Sign Process</h4>
          </div>
            <div className="m-5 mx-5">
              <div>
                <Row>
                  <Col lg={3} md={12} xs={12}>
                        <TableSelectDate name="date" label="Action Date" max={maxD} errorMessage="" value={formData.date} disabled={false} onChange={handleChange} placeholder="" required={true} />
                  </Col>
                  <Col lg={3} md={12} xs={12}>
                        <TableInputRadio disabled={false} required={true} options={[{ 'label': "Enable", value : 'N' }, { 'label': "Disable", value : 'Y' }]} name={"action"} onChange={handleChange} keyName={"label"} keyValue={"value"} defaultValue={formData.action}></TableInputRadio>
                  </Col>
                </Row>
              </div>
              <div className="mx-5">
                <Row>
                  <Col>
                    <div className="text-end d-flex justify-content-center">
                      <div className="me-4 mb-3">
                        <Button
                          type="button"
                          btnName={"SUBMIT"}
                          onClick={handleSubmit}
                          disabled={!formData.date}
                        />
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
              <div>
                <Table className="TableviewData header text-center">
                    <thead style={{backgroundColor : '#274c77'}}>
                        <tr>
                            <th>Action Date</th>
                            <th>E-Sign Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            fetchData.length > 0 && fetchData.map((item, index) => (
                                <tr key={index}>
                                    <td className="p-3">{moment(item.SKIP_DATE).format('DD-MM-YYYY')}</td>
                                    <td className="p-3 large-text" style={{color: item.STATUS === 'Y' ? 'red' : 'green', fontWeight : 600}}>{item.STATUS === 'Y' ? 'E-SIGN PROCESS DISABLED' : 'E-SIGN PROCESS ENABLED'}</td>
                                </tr>
                            ))
                        }
                        {
                            fetchData.length === 0 && 
                            <tr>
                                <td colSpan={2} className="text-danger fw-bold text-center">No data found</td>
                            </tr>
                        }
                    </tbody>
                </Table>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EsignSkip;
