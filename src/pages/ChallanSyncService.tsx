import React, { useState } from 'react';
import { usePostChallan } from '../axios';
import { CallingAxios, ShowAlert } from "../GenericFunctions";

const ChallanaSync = () => {
  const [formData, setFormData] = useState({
    challanaNo: '',
    challanError: '',
  });
 
  const ChallanSync =async (challanaNo:any)=>{
    // try {
      const response = await CallingAxios(usePostChallan(challanaNo));
      if (response.STATUS === 'Success') {
          ShowAlert(true,response.message,"")
        document.getElementById('success').style.color = 'green';
        document.getElementById('success').innerHTML = 'Challan Number saved';
      }
      else if (response.STATUS == "Failure"){
        let responseMessage = response.message
        if(responseMessage.includes("unique constraint")){
          ShowAlert(false,"Challan already synced","");
          return false;
        }
        else if(responseMessage == "Invalide challan Number"){
          ShowAlert(false,"Invalid Challan Number","");
          return false;
        }
        else{
          ShowAlert(false,response.message,"")
          return false;
        }
      }
       else {
          ShowAlert(false,response.message,"")
          return false;
      }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again later.');
    // }

  }
  const HandleAddDetails = async () => {
    const { challanaNo } = formData;
    if (challanaNo.trim() !== '') {
      ChallanSync(challanaNo)
    } else {
      window.alert('Please enter a valid Challan number.');
    }
  };
  const handleChallanaNoChange = (e) => {
    const input = e.target.value;
    const numericInput = input.replace(/\D/g, '');
    if (/^\d{0,14}$/.test(numericInput)) {
      setFormData((prevData) => ({
        ...prevData,
        challanaNo: numericInput,
        challanError: numericInput.length !== 14 ? 'Please enter a valid Challan number.' : '',
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        challanaNo: numericInput,
        challanError: 'Please enter a valid Challan number.',
      }));
    }
  };
  const isValidChallanaNo = formData.challanaNo.trim().length === 14;
  return (
    <div className='container-fluid p-0'>
      <h4 className="text-center bg-image mt-4 text-gradient fw-bold">SYNC CHALLAN ID</h4>
      <div className='row col-lg-12 col-md-12 col-12 m-0 mt-3 d-flex justify-content-center align-items-center'>
        <div className="form-group col-lg-2 col-md-3 col-4 d-flex justify-content-md-end ">
          <label id="challanNo" className='fw-boldx' >
            Challan No:
          </label>
        </div>
        <div className='col-lg-2 col-md-2 col-6 px-0'>
          <input
            type="text"
            id="challanNo"
            className={`form-control ${formData.challanError ? 'is-invalid' : ''}`}
            placeholder="Enter Challan Number"
            value={formData.challanaNo}
            onChange={handleChallanaNoChange}
            maxLength={14}
          />
          {formData.challanError && <div className="invalid-feedback">{formData.challanError}</div>}
        </div>
        <div className='col-lg-2 col-md-2 col-10'>
          <button
            className="btn btn-primary"
            onClick={HandleAddDetails}
            disabled={!isValidChallanaNo}
          >
            Sync
          </button>
        </div>
      </div>
      <div id='success' className='mt-5 fs-3 text-center fw-bold'></div>
    </div>
  );
}
export default ChallanaSync;