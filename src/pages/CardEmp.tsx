import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { CheckStorageData, ImageComponent,ShowAlert } from '../GenericFunctions';
import { Col, Row } from 'react-bootstrap';

const initialAccessFieldsFalse = {
  ANY_AUTH: false, ASSIGNING: false, CASH_RECEIPT: false, CC: false, EMPLOYEE: false,EKYC:false, DIGITAL_SIGN: false,PAI_DIGITAL_SIGN:false, DUTY_FEE: false,
  DOC_HANDOVER: false, E_SIGN: false, ENDORSEMENT_BUNDLING: false, EC: false, MANUAL_ENTRY: false, MARKET_VALUE: false,
  POST_MANUAL_ENTRY: false, PENDING_DOCUMENT: false,REFUSE_DOCUMENT:false, SCAN: false, SCRUTINY: false, NOTIFY: false, DENOTIFY: false
}

const CardEmp =(LoginDetails) => {
    // const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "",EMPL_ID:"",SR_CODE:"" ,photo:"",role:"",access: initialAccessFieldsFalse,VILLAGE_NAME:""})

    // useEffect(() => {
    //     let Memory = CheckStorageData(["loginDetails"])
    //     if (!Memory[0]) {
    //         ShowAlert(false, "Invalid Login", "/", "4000");
    //     } else {
    //         setLoginDetails(Memory[0])
    //     }
    // }, [])
  return (
    <Card style={{ width: '21rem',marginTop:"20px",boxShadow:"1px 1px 5px"}}>
      {/* <Card.Img variant="top" src="holder.js/100px180?text=Image cap" /> */}
      <div className='m-2' style={{display:"flex",justifyContent:"space-between"}}>
        <label>Role : {LoginDetails.role}</label>
      <ImageComponent base64Data={LoginDetails.photo} radius={"0%"} width={140} height={140} />
      </div>
      <Card.Body>
        <Card.Title style={{fontWeight:"bold",color:"#274c77",}}>{LoginDetails.EMPL_NAME}</Card.Title>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item> <div style={{display:"flex",justifyContent:"space-between"}}><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Employee Id :</label><span style={{fontWeight:"bold",color:"#274c77"}}>{LoginDetails.EMPL_ID}</span></div></ListGroup.Item>
        <ListGroup.Item> <div style={{display:"flex",justifyContent:"space-between"}}><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>SRO Name    :</label><span style={{fontWeight:"bold",marginLeft:"1rem",color:"#274c77"}}>{LoginDetails.SR_NAME}</span></div></ListGroup.Item>
        <ListGroup.Item> <div style={{display:"flex",justifyContent:"space-between"}}><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>SRO Code    :</label><span style={{fontWeight:"bold",marginLeft:"1rem",color:"#274c77"}}>{LoginDetails.SR_CODE}</span></div></ListGroup.Item>
       {LoginDetails.role == "VSWS" ? <ListGroup.Item> <div style={{display:"flex",justifyContent:"space-between"}}><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Village Name    :</label><span style={{fontWeight:"bold",marginLeft:"1rem",color:"#274c77"}}>{LoginDetails.VILLAGE_NAME}</span></div></ListGroup.Item> : null }
        <ListGroup.Item style={{height:"200px",overflowX:"hidden",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between"}}> <label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Any Where Authorisation :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.ANY_AUTH?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Cash Receipt :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.CASH_RECEIPT?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>CC :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.CC?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Employee :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.EMPLOYEE?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Digital Sign :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.DIGITAL_SIGN?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>PAI-Digital Sign :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.PAI_DIGITAL_SIGN?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Duty Fee :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.DUTY_FEE?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Document Handover :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.DOC_HANDOVER?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>E - Sign :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.E_SIGN?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Endorsement & Bundling :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.ENDORSEMENT_BUNDLING?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>e-KYC :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.EKYC?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Manual Entry :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.MANUAL_ENTRY?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Market Value :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.MARKET_VALUE?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Post Manual Entry :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.POST_MANUAL_ENTRY?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Pending Document :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.PENDING_DOCUMENT?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>REFUSE Document :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.REFUSE_DOCUMENT?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Scan :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.SCAN?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Scrutiny :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.SCRUTINY?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Notify :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.NOTIFY?"Yes":"No"}</span></div>
        <div style={{display:"flex",justifyContent:"space-between"}} ><label  style={{fontSize:"1rem",fontWeight:"bold",marginRight:"1rem"}}>Denotify :</label><span style={{fontWeight:"bold",marginLeft:"1.5rem",color:"#274c77"}}>{LoginDetails?.access?.DENOTIFY?"Yes":"No"}</span></div>

        </ListGroup.Item>

        {/* <ListGroup.Item>{LoginDetails.EMPL_ID}</ListGroup.Item> */}
      </ListGroup>
    </Card>
  );
}

export default CardEmp;