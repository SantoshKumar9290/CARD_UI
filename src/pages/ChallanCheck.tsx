import React, { useState } from 'react';
import Head from 'next/head';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { getChallanDetails } from '../axios';
import { CallingAxios, ShowAlert } from "../GenericFunctions";

 
 
const ChallanaCheck = () => {
  const [challanaNo, setChallanaNo] = useState('');
  const [challandetails, setChallandetails] = useState(null);
  const handlechallanaNo = (e) => {
    let chalananumber = e.target.value;
    setChallanaNo(chalananumber);
  };
 
  const handleSubmit = async () => {
    try {
      const response = await CallingAxios(getChallanDetails(challanaNo));
      setChallandetails(response);
      // ShowAlert(true,response.message,"")z
    } catch (error) {
      ShowAlert(false,error.message,"")
      // alert(error.message);
    }
  };
 
  return (
    <div className='p-0'>
      <Head>
        <title>Challana Page</title>
      </Head>
 
      <div className='row col-lg-12 col-md-12 col-12 m-0 mt-5 d-flex justify-content-center align-items-center'>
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
          <button className='btn btn-primary' onClick={handleSubmit}>
            Get Challan Details
          </button>
        </div>
      </div>
      <div>
        {challandetails && (
          <Row className='mx-5 d-flex justify-content-center'>
            <h2 className='fs-3 my-3 text-decoration-underline text-center'>CHALLAN DETAILS</h2>
            <Table bordered striped className='w-50'>
              <tbody>
                <tr>
                  <td className='fw-bold'>Remitter Name:</td>
                  <td>{challandetails.remitterName}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Challan Number:</td>
                  <td>{challandetails.challans[0].challanNumber}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Bank Reference ID:</td>
                  <td>{challandetails.bankReferenceId}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>CFMS Transaction ID:</td>
                  <td>{challandetails.cfmsTransactionId}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Department Transaction ID:</td>
                  <td>{challandetails.departmentTransactionId}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Challan Date:</td>
                  <td>{challandetails.challanDate}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Bank Transaction Date:</td>
                  <td>{challandetails.bankTransactionDate}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Total Amount:</td>
                  <td>{challandetails.totalAmount}</td>
                </tr>
                <tr>
                  <td className='fw-bold'>Challan Status:</td>
                  {(challandetails.status==='Success')?  <td className='text-success fw-bold'>{challandetails.status}</td>:<td className='text-success'>{challandetails.status}</td>}
                </tr>
              </tbody>
            </Table>
          </Row>
        )}
      </div>
    </div>
  );
};
 
export default ChallanaCheck;
 
