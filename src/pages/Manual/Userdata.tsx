import React, { useMemo, useState, useEffect } from "react";
import Head from "next/head";
import { Row, Col, } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import Button from "../../components/Button";
import { CallingAxios, ShowAlert } from "../../GenericFunctions";
import { UseTransferdocument } from "../../axios";
const EmployeeData = ()=> {
   const [DocNo, setDocNo] = useState("")
    const CallTransfer = async()=>{
       let result = await CallingAxios(UseTransferdocument(DocNo));
       console.log(result);
    //    window.alert(JSON.stringify(result));
       if(result.status){
        ShowAlert(true,"Document Transfer Successful","");
       }
       else{
        ShowAlert(false,result.message,"");
       }
    }
return (
    <>
        <div className="pageMainWrap innerpage">
            <Head>
                <title>Employee Data</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/card/igrsfavicon.ico" />
            </Head>
            <div className="mainWrapper">
                <div className="otherMenuwrapperInner1">
                    <div className="acknowledgement">
                        <h4>Employee Data</h4>
                    </div>
                    <Row>
                    <Col lg={2}></Col >
                        <Col lg={5} className="mt-1">
                   <TableInputText type="number" maxLength={16} splChar={false} dot={false} value={DocNo} onChange={(e)=>setDocNo(e.target.value)} name={"doc"} label={"Search"} errorMessage={""}/></Col>
                   <Col lg={3} className="mt-2"><Button btnName={"Submit"} type={"button"} onClick={()=>CallTransfer()}/></Col>
                   </Row>
                </div>
            </div>
        </div>
        {/* <pre>{JSON.stringify(SROList,null,2)}</pre> */}
    </>
);
}
export default EmployeeData;