import React,{useState,useEffect} from 'react'
import Head from "next/head";
import { Col, Container, Row, Table } from "react-bootstrap";
import { CallingAxios, ShowAlert } from "../../GenericFunctions";
import { useAppSelector } from '../../redux/hooks';
import { CheckStorageData } from '../../GenericFunctions';
import { getSlotsData } from '../../axios';
import moment from 'moment';

const SlotBookingReport = () => {
    const [startDate, setStartDate] = useState(Date);
    const [endDate, setEndDate] = useState(Date);
    const [today, setToday] = useState(Date);
    const [showTable, setShowTable] = useState(false);
    const [slotData,setSlotData] = useState([]);
    let InitialLoginDetails = useAppSelector(state => state.common.loginDetails);
    const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);
      
    useEffect(()=>{
        let Memory = CheckStorageData(["loginDetails"]);
        let login = Memory[0]
        if (login) {
            setLoginDetails(login);
        };
        let cDate = new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2,"0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0');
        let yyyy = new Date(cDate).getFullYear();
        setToday(yyyy+'-'+mm+'-'+dd);
        setStartDate(yyyy+'-'+mm+'-'+dd);
        setEndDate(yyyy+'-'+mm+'-'+dd);

    },[InitialLoginDetails]);
    
    useEffect(()=>{
        if(LoginDetails.access_token){
            getSlotDetailsData()
        }
    },[LoginDetails])
    
    const getSlotDetailsData = async() =>{
        const paramsObj:{role:string,selectedDate:string,digCode?:string}={
            role:LoginDetails.role,
            selectedDate:startDate         
        }
        if(paramsObj.role==='DIG'){
            paramsObj.digCode=LoginDetails.DIG_CD
        }
        let result: any = await CallingAxios(getSlotsData(paramsObj));
        if(result.data && result.data.length > 0){
            setSlotData(result.data);
            setShowTable(true);
        }else{
            ShowAlert(false, result.message, "");
        }
    }

    const handleSubmit=(event:any)=>{
        event.preventDefault();
        getSlotDetailsData();
    }
    const handleFromDateChange = (event:any) => {
        setStartDate(event.target.value);
        setEndDate("");
    };

  return (
    <>
    <div className="pageMainWrap innerpage" style={{ marginTop: "3%" }}>
          <Head>
            <title>Slot Bookings Report - IGRS</title>
            <meta name="description" content="Slot Bookings Report" />
            <link rel="icon" href="#" />
          </Head>
          <main className="mainWrapper mt-5 mx-3">
            <div className="wrapperInner">
              <div className="acknowledgement">
                <h4>Slot Bookings Report</h4>
              </div>
              <div className="finalReportInfo">
                <div className="certified-main mt-3">
                  <form onSubmit={handleSubmit}>
                    <Row>
                      <Col lg={3} md={6} xs={12}>
                        <div className="form-group">
                          <label>
                            <b>Selected Date<b className="text-danger">*</b></b>
                          </label>
                          <input
                            type="date"
                            className="columnDateInputBox"
                            value={startDate}
                            onChange={handleFromDateChange}
                            max={(moment(moment().toDate())).add(14,'days').format("YYYY-MM-DD")}
                            />
                        </div>
                      </Col>
                      <Col lg={3} md={6} xs={12} style={{paddingTop:'20px'}}>
                      <button
                          type="submit"
                          className="btn btn-primary"
                          style={{ width: "150px" }}
                        >
                          Search
                        </button>
                      </Col>
                    </Row>
                  </form>
                </div>
              </div>
              <div>
            <div>
                {showTable && (
                    <div  className="mt-3 msTable">
                    <div className="pageTable mx-4 table-container">
                      <div className="page-inner-content mb-5">
                        <Table
                          striped
                          bordered
                          className="tableData listData tableheadBg table table-responsive text-center"
                        >
                          <thead>
                            <tr>
                              <th>S.NO</th>
                              <th>SRO Code</th>
                              <th>SRO Name</th>
                              <th>Total Slots</th>
                              <th>Booked Slots</th>
                              <th>Verified Slots</th>
                              <th>Verified Missed Slots</th>
                              <th>Available Slots</th>
                            </tr>
                          </thead>
                          <tbody>
                            {slotData.length > 0 ? (
                              slotData.map((eachitem, index) => (
                                <tr key={index} className="finalreportrow">
                                  <td>{index + 1}</td>
                                  <td>{eachitem.sroCode}</td>
                                  <td>{eachitem.sroName}</td>
                                  <td>{eachitem.totalSlots}</td>
                                  <td>{eachitem.bookedSlots}</td>
                                  <td>{eachitem.verifiedSlots}</td>
                                  <td>{eachitem.verifiacationMissedSlots}</td>
                                  <td>{eachitem.availbleSlots}</td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td className="text-danger text-center">
                                  <strong>No data found.</strong>
                                </td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                            )}
                          </tbody>
                        </Table>
                      </div>
                    </div>
                  </div>
                )}    
            </div>
            </div>
            </div>
          </main>
        </div>
    </>
  )
}

export default SlotBookingReport