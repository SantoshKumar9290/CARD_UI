import router from "next/router";
import { useEffect, useState } from "react";
import { Window } from "react-bootstrap-icons";
const Stepper = (props) => {
  const { showReason } = props;
  useEffect(() => {
    if (window.location.pathname === "/verification" || window.location.pathname === "/propertyDetails" || window.location.pathname === "/partyDetails" || window.location.pathname === "/cashReceipt") {
      setSelected(true);
      setSelected1(true);
    }
    if (window.location.pathname === "/ekycLandingPage" || window.location.pathname.startsWith("/ekyc/")) {
      setSelected3(true);
      setSelected15(true);
    }
    if (window.location.pathname === "/admissionofExecution" || window.location.pathname === "/imagingExecutant") {
      setSelected(true);
      setSelected3(true);
      setSelected4(true);
      setSelected5(true);
      setSelected6(true);
      setSelected15(true);
      setSelected16(true);
    }
    if (window.location.pathname === "/submitForSRO" ) {
      setSelected2(true);
      setSelected1(true);
      setSelected(true);
    }
    if (window.location.pathname === "/assigningVerification" || window.location.pathname === "/assigning") {
      setSelected4(true);
      setSelected16(true)
      setSelected3(true);
      setSelected15(true);
    }
    if (window.location.pathname === "/endorsementLanding" || window.location.pathname === "/endorsement") {
      setSelected4(true);
      setSelected3(true);
      setSelected5(true);
      setSelected15(true);
      setSelected16(true);
    }
    if (window.location.pathname === "/scanningUpload" || window.location.pathname === "/scanning" || window.location.pathname === "/digitalSign" || window.location.pathname === "/bundling") {
      setSelected5(true);
      setSelected4(true);
      setSelected3(true);
      setSelected7(true);
      setSelected6(true); 
      setSelected15(true);
      setSelected16(true)    
    }
    if (window.location.pathname === "/documentHandover" || window.location.pathname === "/documentHandoverLanding") {
      setSelected6(true);
      setSelected5(true);
      setSelected4(true);
      setSelected3(true);
      setSelected8(true);
      setSelected7(true);
      setSelected15(true);
      setSelected16(true)
    }
    if (window.location.pathname === "/mne/admissionofExecution" || window.location.pathname === "/mne/imagingExecutant"  || window.location.pathname === "/mne/partyDetails"|| window.location.pathname === "/mne/partyDetailsForm"  || window.location.pathname ==="/mne/partyDetailsScroll"  ) {
      setSelected9(true);
      setSelected10(true);
    }
    if (window.location.pathname === "/mne/Verification" ||  window.location.pathname === "/mne/propertyDetails" ) {
      setSelected9(true);
      setSelected10(true);
      setSelected11(true);
    }
    if (window.location.pathname === "/mne/assigningVerification" ||   window.location.pathname === "/mne/assigning" || window.location.pathname === "/mne/endorsement") {
      setSelected16(true);
      setSelected9(true);
      setSelected10(true);
     
      setSelected11(true);
      setSelected12(true);
    }
    if (window.location.pathname === "/mne/scanningUpload" || window.location.pathname ==="/mne/scanning" || window.location.pathname ==="/mne/digitalSign"  || window.location.pathname === "/mne/scanningDocuments") {
      setSelected9(true);
      setSelected10(true);
      setSelected11(true);
      setSelected12(true);
      setSelected13(true);
    }
    if (window.location.pathname === "/mne/documentHandover" || window.location.pathname === "/mne/documentHandoverLanding") {
      setSelected9(true);
      setSelected10(true);
      setSelected11(true);
      setSelected12(true);
      setSelected13(true);
      setSelected14(true);
    }
    if (window.location.pathname === "/cashReceiptLanding" || window.location.pathname==="/cashReceipt") {
      setSelected15(true);
      setSelected16(true);
    }

    if(window.location.pathname === "/admissionofExecution2" || window.location.pathname==="/partyDetailsScroll"){
      setSelected(true);
    }



  }, []);
  const { showReason1 } = props;
  const { showReason2 } = props;
  const {showReason3}= props;
  const [selected, setSelected] = useState(false);
  const [selected1, setSelected1] = useState(false);
  const [selected2, setSelected2] = useState(false);
  const [selected3, setSelected3] = useState(false);
  const [selected4, setSelected4] = useState(false);
  const [selected5, setSelected5] = useState(false);
  const [selected6, setSelected6] = useState(false);
  const [selected7, setSelected7] = useState(false);
  const [selected8, setSelected8] = useState(false);
  const [selected9, setSelected9] = useState(false);
  const [selected10, setSelected10] = useState(false);
  const [selected11, setSelected11] = useState(false);
  const [selected12, setSelected12] = useState(false);
  const [selected13, setSelected13] = useState(false);
  const [selected14, setSelected14] = useState(false);
  const [selected15, setSelected15] = useState(false);
  const [selected16, setSelected16] = useState(false);

  const handleClick1 = () => {
    setSelected1(true);
    router.push('/verification')
  }
  const handleClick = () => {
    setSelected(true);
    router.push('/admissionofExecution2')
  }
  const handleClick2 = () => {
    setSelected2(true);
    router.push('/submitForSRO')
  }
  const handleClick3 = () => {
    setSelected3(true);
    router.push('/pdeScrutinyList')
  }
  const handleClick4 = () => {
    setSelected4(true);
    router.push('/assigningVerification')
  }
  const handleClick5 = () => {
    setSelected5(true);
    router.push('/endorsementLanding')
  }
  const handleClick6 = () => {
    setSelected6(true);
    router.push('/admissionofExecution')
  }
  const handleClick7 = () => {
    setSelected7(true);
    router.push('/scanningUpload')
  }
  const handleClick8 = () => {
    setSelected8(true);
    router.push('/documentHandoverLanding')
  }
  const handleClick9 = () => {
    setSelected9(true);
    router.push('/mne/documentRegistration')
  }
  const handleClick10 = () => {
    setSelected10(true);
    router.push('/mne/admissionofExecution')
  }
  const handleClick11 = () => {
    setSelected11(true);
    router.push('/mne/Verification')
  }
  const handleClick12 = () => {
    setSelected12(true);
    router.push('/mne/assigningVerification')
  }
  const handleClick13 = () => {
    setSelected13(true);
    router.push('/mne/scanningUpload')
  }
  const handleClick14 = () => {
    setSelected14(true);
    router.push('/mne/documentHandoverLanding')
  }
  const handleClick15 = () => {
    setSelected15(true);
    router.push('/ekycLandingPage')  
  }
  const handleClick16 = () => {
    setSelected16(true);
    router.push('/cashReceiptLanding')
  }
  return (
    <>
      {showReason1 &&
        (
          <div className="progressbar-section-pde">
            <ul className="progressbar progressbar1">
              <li className="completed" onClick={handleClick3}><div className="progress_step_text">CARD pde</div></li>
              <li className={selected15 ? "completed" : "inactive"} onClick={handleClick15}><div className="progress_step_text">Ekyc</div></li>
              <li className={selected16 ? "completed" : "inactive"} onClick={handleClick16}><div className="progress_step_text">Cash Receipt</div></li>
              <li className={selected4 ? "completed" : "inactive"} onClick={handleClick4}><div className="progress_step_text">Assigning</div></li>
              <li className={selected5 ? "completed" : "inactive"} onClick={handleClick5}><div className="progress_step_text">endorsement & BUNDLING</div></li>
              <li className={selected6 ? "completed" : "inactive"} onClick={handleClick6}><div className="progress_step_text">e-sign</div></li>
              <li className={selected7 ? "completed" : "inactive"} onClick={handleClick7}><div className="progress_step_text">digital sign</div></li>
              <li className={selected8 ? "completed" : "inactive"} onClick={handleClick8}><div className="progress_step_text">Document Handover</div></li>
            </ul>
          </div>)}
      {showReason2 &&
        (
          <div className="progressbar-section1 align-items-center mx-center">
            <ul className="progressbar">
              <li className="completed" onClick={handleClick}><div className="progress_step_text">Admission Of Execution</div></li>
              <li className={selected1 ? "completed" : "inactive"} onClick={handleClick1}><div className="progress_step_text">Verification</div></li>
              <li className={selected2 ? "completed" : "inactive"} onClick={handleClick2}><div className="progress_step_text">SRO review</div></li>
            </ul>
          </div>
        )}
      {showReason && (
        <div className="red-strip text-center p-1">
          REASON: Change Nature of Document | COMMENTS: Comments appear here
        </div>
      )}
      {showReason3 &&
        (
          <div className="progressbar-section">
            <ul className="progressbar progressbar1">
              <li className="completed" onClick={handleClick9}><div className="progress_step_text">DOCUMENT PRESENTATION </div></li>
              <li className={selected10 ? "completed" : "inactive"} onClick={handleClick10}><div className="progress_step_text ">ADMISSION OF EXECUTION</div></li>
              <li className={selected11 ? "completed" : "inactive"} onClick={handleClick11}><div className="progress_step_text">VERIFICATION</div></li>
              <li className={selected12 ? "completed" : "inactive"} onClick={handleClick12}><div className="progress_step_text">ASSIGNING</div></li>
              <li className={selected13 ? "completed" : "inactive"} onClick={handleClick13}><div className="progress_step_text">SCANNING AND UPLOAD</div></li>
              <li className={selected14 ? "completed" : "inactive"} onClick={handleClick14}><div className="progress_step_text">DOCUMENT HANDOVER</div></li>
            </ul>
          </div>)}
    </>
  );
};
export default Stepper;
