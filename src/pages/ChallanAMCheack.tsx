import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { getAMChallanDetails } from '../axios';
import { CallingAxios, ShowAlert } from "../GenericFunctions";
import moment from 'moment';


const ChallanAMCheack = () => {
  const [challanaNo, setChallanaNo] = useState('');
  const [challandetails, setChallandetails] = useState(null);

  // useEffect(() => {
  //   setChallandetails({...challandetails});
  // }, [challandetails])

  const handlechallanaNo = (e) => {
    let chalananumber = e.target.value;
    setChallanaNo(chalananumber);
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    try {
      const response = await CallingAxios(getAMChallanDetails(challanaNo));
      if (response.status === 'Success') {
        setChallandetails(response.data);
        ShowAlert(true, "Challan Details Fetched Successfully", "")
      }
      else {
        
        ShowAlert(false, response.message, "")
      }
    } catch (error) {
      setChallandetails(null);
      ShowAlert(false, error.message, "")
    }
  
  };

  return (
    <div >
      <div className="pageMainWrap innerpage mt-0 ">
        <Head>
          <title>Challana Page</title>
        </Head>
        <div className="mainWrapper mt-0 mb-0 mx-3">
          <div className="wrapperInner mb-0" style={{ minHeight: `calc(100vh - 228px)` }}>
            <div className="acknowledgement">
              <button className="active partyDetails">CFMS Challan Status</button>
            </div>
            <div className='row col-lg-12 col-md-12 col-12 m-0 d-flex justify-content-center align-items-center'>
              <div className='form-group col-lg-2 col-md-3 col-4 d-flex justify-content-md-end'>
                <label id='challanNo' className=' fw-bold'>
                  Challan No:
                </label>
              </div>
              <div className='col-lg-2 col-md-2 col-6 px-0'>
                <input
                  type='text'
                  id='challanNo'
                  className={`form-control`}
                  placeholder='Enter Challan Number'
                  value={challanaNo}
                  onChange={handlechallanaNo}
                  maxLength={14}
                />
              </div>
              <div className='col-lg-2 col-md-2 col-10 getdetailsbutton'>
                <button className='btn btn-primary' onClick={handleSubmit} disabled={challanaNo.length !== 14}>
                  Get Challan Details
                </button>
              </div>
            </div>
            <div>
              {challandetails != null && (
                <Row className='mx-5 d-flex justify-content-center'>
                  <h2 className='fs-3 my-3 text-decoration-underline text-center'>ALTRATION MEMO CHALLAN DETAILS</h2>
                  <Table bordered striped className='w-50'>
                    <tbody>
                      <tr>
                        <td className='fw-bold'>Old DDO Number:</td>
                        <td>{challandetails.Old_DDO}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>New DDO Number:</td>
                        <td>{challandetails.New_DDO}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Challan Number:</td>
                        <td>{challandetails.Challan_Num}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Old HOA Number:</td>
                        <td>{challandetails.Old_HOA}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>New HOA Number:</td>
                        <td>{challandetails.New_HOA}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Bill Number:</td>
                        <td>{challandetails.Bill_No}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Bill Amount:</td>
                        <td>{challandetails.Bill_Amt}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>CFMS Transaction ID:</td>
                        <td>{challandetails.CFMS_TRAID}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Department Transaction ID:</td>
                        <td>{challandetails.Dept_TranID}</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Total Amount:</td>
                        <td>{challandetails.Challan_Amt}</td>
                      </tr>
                    </tbody>
                  </Table>
                </Row>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallanAMCheack;