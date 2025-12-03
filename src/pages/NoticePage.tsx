import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Container, Row, Col } from "react-bootstrap";
import TableInputText from '../components/TableInputText';
import { publicNote } from "../axios";
import { CallingAxios, ShowAlert } from "../GenericFunctions";

const NoticePage = () => {
    const [data , setNote] = useState<any>({note:""});
    const router = useRouter();
    const [showdata,setShowData] = useState("")
    
    const onChange = (e : any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...data }
        setNote({ ...TempDetails, [addName]: addValue });
    }

    // publicNote
    const handleProceedClick = async () => {
        let result: any = await CallingAxios(publicNote(data.note));
        if (result.status) {
            setNote({ note: "" });
            ShowAlert(true, result.message, ""); 
        }
        else {
             ShowAlert(false, result.message, ""); }

    };

    return (
        <div>
            <div className="tableWithPagination">
                <Container>
                    <div className="noticePageInfoMain">
                    <div className="noticePageInfo">
                    <div className="noticePageinfoText"><h4 className="text-center">Public Notice</h4>  </div>
                    <Row>  
                        <Col lg={12} md={12} xs={12}>
                            <TableInputText type="text" name="note" label={"NOTE"} required={false} value={data?.note} disabled={false} dot={false} onChange={onChange} errorMessage={""}  />
                        </Col>
                    </Row>
                    <Row>
                    <Col lg={12} md={4} xs={12}  className="text-center">
                        <button className="noticeBtn" type="submit" onClick={()=>{handleProceedClick()}}>SUBMIT</button>
                    </Col>

                    </Row>
                    </div>
                    </div>
                </Container>
            </div>
        </div>
    )
}
export default NoticePage;

