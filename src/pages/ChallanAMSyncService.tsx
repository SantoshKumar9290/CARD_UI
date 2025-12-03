import React, { useState } from 'react';
import { getAMChallanDetails, useAMPostChallan } from '../axios';
import { CallingAxios, ShowAlert } from "../GenericFunctions";

const ChallanAMSyncService = () => {
  const [formData, setFormData] = useState({
    challanaNo: '',
    challanError: '',
  });
 
  const ChallanSync =async (challanaNo:any)=>{
      const response = await CallingAxios(useAMPostChallan(challanaNo));
      if (response.status === 'Success') {   
          ShowAlert(true,"Challan Details Updated Successfully","")
      }
      else{
          ShowAlert(false,response.message,"")
      }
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
      <h4 className="text-center bg-image mt-4 text-gradient fw-bold">Altration Memo Sync Challan ID</h4>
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
export default ChallanAMSyncService;