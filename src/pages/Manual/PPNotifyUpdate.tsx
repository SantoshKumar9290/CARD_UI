import React, { useMemo, useState, useEffect } from "react";
import Head from "next/head";
import { Row, Col, } from "react-bootstrap";
import TableInputText from "../../components/TableInputText";
import TableSelectDate from "../../components/TableSelectDate";
import TableDropDown from "../../components/TableDropDown";
import TableInputRadio from "../../components/TableInputRadio";
import { CallingAxios, CheckStorageData, DateFormator, ShowAlert, Sort } from "../../GenericFunctions";
import { UseGetPPCodes, UseGetPPSections, UseGetSROListbyDR, UseGetVillagebySRO, UseSaveNotify, getNotifyData, updateNotifyData } from "../../axios";
import Image from "next/image";
import moment from "moment";
import Button from '../../components/Button';
import { useRouter } from "next/router";

function PPNotify() {
    let router = useRouter();
    const [NotifyDetails, setNotifyDetails] = useState({ location: "", SR_CODE: "", SR_NAME: "", VILLAGE_CODE: "", VILLNAME: "" });
    const [LoginData, setLoginData] = useState<any>({})
    const [SROList, setSROList] = useState([]);
    const [VillageList, setVillageList] = useState([])
    const [RuralList, setRuralList] = useState([
    ]);
    const [UrbanList, setUrbanList] = useState([])

    const [PPCodesList, setPPCodesList] = useState([]);
    
    const [MasterPPSectionsList, setMasterPPSectionsList] = useState([]);
    const [PPSectionsList, setPPSectionsList] = useState([]);



    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            if(Memory[0].Status != 'ITINER') {
            let login = Memory[0];
            setLoginData(login);
            CallGetPPCodes();
            CallGetPPSections();
            if (login.role == "DR") {
                CallGetSRList(login.DR_CD)
            }
            else if (login.role == "SRO" || login.role == "STAFF") {
                // CallVillageList(login.SR_CODE);
                setNotifyDetails({ ...NotifyDetails, SR_CODE: login.SR_CODE, SR_NAME: login.SR_NAME })
            }
        }
        else {
            router.push("/pdeScrutinyList");
        }
        }
    }, [])

    const CallGetPPCodes = async () => {
        let result = await UseGetPPCodes();
        if (result.status) {
            setPPCodesList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetPPSections = async () => {
        let result = await UseGetPPSections();
        if (result.status) {
            setMasterPPSectionsList(result.data)
        }
        else {
            ShowAlert(false, result.message, "");
        }
    }

    const CallGetSRList = async (DR_CD: any) => {
        let result = await CallingAxios(UseGetSROListbyDR(DR_CD));
        if (result.status) {
            setSROList(Sort(result.data, ""))
        }
    }

    const OnChange = (e: any) => {
        setRuralList([]);
        setUrbanList([]);
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...NotifyDetails };
        if (addName == "SR_NAME") {
            let Selected = SROList.find(x => x.SR_NAME == addValue);
            // CallVillageList(Selected.SR_CD);
            TempDetails = { ...TempDetails, SR_CODE: Selected.SR_CD }
        }
        else if (addName == "VILLNAME") {
            let Selected = VillageList.find(x => x.VILLNAME == addValue);
            TempDetails = { ...TempDetails, VILLAGE_CODE: Selected.VILLAGE_CODE }
        }
        else if (addName == "location") {
            TempDetails = { ...TempDetails, VILLNAME: "", VILLAGE_CODE: "" }
            if (NotifyDetails.SR_CODE) {
                CallVillageList(addValue, NotifyDetails.SR_CODE);
            }
            else {
                ShowAlert(false, "Please Select SRO Office First", "");
                addValue = "";
            }
        }
        setNotifyDetails({ ...TempDetails, [addName]: addValue })
    }

    const CallVillageList = async (location, SR_CD) => {
        let data = {
            sroCode: SR_CD,
            type: location == "Rural" ? "R" : "U"
        }
        let result = await CallingAxios(UseGetVillagebySRO(data));
        if (result.status) {
            let uniqueVillages = result.data.filter(
            (obj, index, self) =>
                index === self.findIndex((o) => o.VILLAGE_CODE === obj.VILLAGE_CODE)
            );
            setVillageList(Sort(uniqueVillages, "VILLNAME"));
        }
    };

    const getNotifyDetails = async () => {
        try {
            let data = {
                SR_CODE: NotifyDetails.SR_CODE,  
                VILLAGE_CODE: NotifyDetails.VILLAGE_CODE,
            };
    
            const result = await CallingAxios(getNotifyData(data, NotifyDetails.location));
            if (result.status) {
                if(result.data.length > 0) {
                if(NotifyDetails.location === 'Rural') {
                    setRuralList(result.data);
                }
                else {
                    setUrbanList(result.data)
                }
            }
                else {
                    ShowAlert(false, "No data found", "");
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error fetching Notify details:", error);
            ShowAlert(false, error.message, "");
        }
    }

    
// const OnChangeRural = (e, index) => {
//     const { name, value } = e.target;
//     let newRuralList = [...RuralList];
//     newRuralList[index][name] = value;

//     if (name === "PROHIB_CD") {
//         let selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == value);
//         let newPPSectionList = [];
//         MasterPPSectionsList.map((x) => {
//             if (x.PP_CODE == selectedPPCode.CLASS_CODE) {
//                 newPPSectionList.push(x);
//             }
//         });
//         newRuralList[index]["PPSectionsList"] = newPPSectionList;
//     }

//     setRuralList(newRuralList);
// };

useEffect(() => {
    const updatedRuralList = RuralList.map(detail => {
        const selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == detail.PROHIB_CD);
        if (selectedPPCode) {
            const newPPSectionList = MasterPPSectionsList.filter(x => x.PP_CODE == selectedPPCode.CLASS_CODE);
            return { ...detail, PPSectionsList: newPPSectionList };
        }
        return detail;
    });
    setRuralList(updatedRuralList);
}, [RuralList.map(detail => detail.PROHIB_CD)]);



const OnChangeRural = (e, index) => {
    const { name, value } = e.target;
    let newRuralList = [...RuralList];
    newRuralList[index][name] = value;

    if (name === "PROHIB_CD") {
        let selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == value);
        let newPPSectionList = [];
        MasterPPSectionsList.map((x) => {
            if (x.PP_CODE == selectedPPCode.CLASS_CODE) {
                newPPSectionList.push(x);
            }
        });
        newRuralList[index]["PPSectionsList"] = newPPSectionList;
    }

    setRuralList(newRuralList);
};

    const OnChangeUrban = (event: any, index: number) => {
        let UrbanListTemp = [...UrbanList]
        let TempDetails = { ...UrbanListTemp[index] }
        let addName = event.target.name;
        let addValue = event.target.value;
        if (addName == "CLASS_DESC") {
            let selectedPPCode = PPCodesList.find(x => x.CLASS_DESC == addValue);
            let newPPSectionList = [];
            MasterPPSectionsList.map((x) => {
                if (x.PP_CODE == selectedPPCode.CLASS_CODE) {
                    newPPSectionList.push(x);
                }
            })
            setPPSectionsList(newPPSectionList);
            TempDetails = { ...TempDetails, PROHIB_CD: selectedPPCode.CLASS_CODE, PP_CODE: "" }
        }
        TempDetails = { ...TempDetails, [addName]: addValue }
        UrbanListTemp[index] = TempDetails;
        setUrbanList(UrbanListTemp);
    }

    const CallSaveNotify = async (data, type) => {
        try {
        console.log(data);
        const result = await CallingAxios(updateNotifyData(data, type));
            if (result.status) {
                if(result.response > 0) {
                    ShowAlert(true, "Notify updated successfully", "");
                    setRuralList([]);
                    setUrbanList([]);
                    setNotifyDetails({...NotifyDetails, VILLNAME : ''   })
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error fetching Notify details:", error);
            ShowAlert(false, error.message, "");
        }
        // let Break = false;
        // const date = new Date();
        // let day = date.getDate();
        // let month = date.getMonth() + 1;
        // let year = date.getFullYear();
        // let currentDate = `${day}-${month}-${year}`;
        // let NewData = [];
        // data.map((x: any) => {
        //     if (type == "urban") {
        //         if (x.WARD_NO == "" || x.BLOCK_NO == "" || x.DOOR_NO == "" || x.REV_SURVEY_NO == "" || x.EXTENT == "" || x.CLASS_DESC == "" || x.PROHIB_CD == "" || x.PP_CODE == "" || x.NOTI_GAZ_NO == "" || x.NOTI_GAZ_DT == "" || x.PP_TYPE == "" || !NotifyDetails.VILLAGE_CODE) {
        //         if((x.WARD_NO == "" && x.BLOCK_NO == "" && x.DOOR_NO == "" && x.REV_SURVEY_NO == "" && x.EXTENT == "" && x.CLASS_DESC == "" && x.PROHIB_CD == "" && x.PP_CODE == "" && x.NOTI_GAZ_NO == "" && x.NOTI_GAZ_DT == "" && x.PP_TYPE == "") == false) {
        //                 return Break = true;
        //             }
        //         }
        //         else {
        //             NewData.push({
        //                 ...x,
        //                 SR_CODE: NotifyDetails.SR_CODE,
        //                 VILLAGE_CODE: NotifyDetails.VILLAGE_CODE,
        //                 DENOTI_GAZ_NO: null,
        //                 DENOTI_GAZ_DT: null,
        //                 ENTRY_DATE: null,
        //                 SHIFTING_DATE: null,
        //                 NOTIFY_IP: null,
        //                 USER_NAME: LoginData.EMPL_NAME,
        //                 SURVEY_NO: Number(x.SURVEY_NO),
        //                 EXTENT: Number(x.EXTENT),
        //                 PROHIB_CD: Number(x.PROHIB_CD),
        //                 NOTI_GAZ_DT: DateFormator(x.NOTI_GAZ_DT, "dd-mm-yyyy"),

        //                 SUB_SURVEY_NO: null,
        //                 PLOT_NO: null,
        //                 UNIT: "Y",
        //                 OTH_REF: "",
        //                 H_NAME: "",
        //                 LOCAL_BODY_CODE: null,
        //                 LOCAL_BODY_NAME: null,
        //                 HAB_CODE: null,
        //                 TOWN_SURVEY_NO: null,
        //                 T_WARD_NO: null,
        //                 T_BLOCK_NO: null,
        //             })
        //         }
        //     }
        //     else {
        //         if (x.SURVEY_NO == "" || x.EXTENT == "" || x.CLASS_DESC == "" || x.PP_CODE == "" || x.H_NAME == "" || x.NOTI_GAZ_NO == "" || x.NOTI_GAZ_DT == "" || x.OTH_REF == "" || x.PP_TYPE == "" || !NotifyDetails.VILLAGE_CODE) {
        //             if ((x.SURVEY_NO == "" && x.EXTENT == "" && x.CLASS_DESC == "" && x.PP_CODE == "" && x.H_NAME == "" && x.NOTI_GAZ_NO == "" && x.NOTI_GAZ_DT == "" && x.OTH_REF == "" && x.PP_TYPE == "") == false) {
        //                 return Break = true;
        //             }
        //         }
        //         else {
        //             NewData.push({
        //                 ...x,
        //                 SR_CODE: NotifyDetails.SR_CODE,
        //                 VILLAGE_CODE: NotifyDetails.VILLAGE_CODE,
        //                 DENOTI_GAZ_NO: null,
        //                 DENOTI_GAZ_DT: null,
        //                 ENTRY_DATE: currentDate,
        //                 SHIFTING_DATE: null,
        //                 NOTIFY_IP: null,
        //                 USER_NAME: LoginData.EMPL_NAME,
        //                 SURVEY_NO: Number(x.SURVEY_NO),
        //                 EXTENT: Number(x.EXTENT),
        //                 PROHIB_CD: Number(x.PROHIB_CD),
        //                 NOTI_GAZ_DT: DateFormator(x.NOTI_GAZ_DT, "dd-mm-yyyy"),
        //                 UNIT: "ACERS",
        //             })
        //         }
        //     }

        // })
        // if (Break || NewData.length == 0) {
        //     return ShowAlert(false, "Kindly provide all important Details", "");
        // }
        // else {
        //     let result = await CallingAxios(UseSaveNotify(NewData, type));
        //     if (result.status&&result.response==1) {
        //         ShowAlert(true, "Notified Successfully", "");
        //     }
        //     else if (result.status&&result.response==0) {
        //         ShowAlert(false, "Document already Notified.", "");
        //     }
        //     else {
        //         ShowAlert(false, result.message, "");
        //     }
        // }
    }

    const formatDoorNo = (doorNo: string) => {
        if (!doorNo) return "-";   // empty/null case handle
        const parts = doorNo.split("-");
        if (parts.length === 2) {
            return parts[1];       // one hyphen → value after first hyphen
        } else if (parts.length >= 3) {
            return parts.slice(2).join("-");  // two or more hyphens → after second hyphen
        }
        return doorNo;             // no hyphen → show as is
    };


    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>PP Notify Update</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper">
                    <div className="otherMenuwrapperInner1">
                        <div className="acknowledgement">
                            <h4>PP Notify Update</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer">
                            <Row className='mt-0 mb-0'>
                                <Col lg={3} md={4} xs={12} className="pb-2">
                                    <TableDropDown required={true} disabled={LoginData.role == "DR" ? false : true} onChange={OnChange} options={SROList} name={"SR_NAME"} keyName={"SR_NAME"} label={"Sub Register Office"} errorMessage={""} keyValue={"SR_NAME"} value={NotifyDetails.SR_NAME} />

                                </Col>
                                <Col lg={3} md={3} xs={12} className="mb-3">
                                    <TableInputRadio options={[{ Name: "Urban" }, { Name: "Rural" }]} required={true} defaultValue={NotifyDetails.location} name='location' onChange={OnChange} keyName={"Name"} keyValue={"Name"} />
                                </Col>
                                <Col lg={3} md={5} xs={12} className="mb-3">
                                    <TableDropDown required={true} onChange={OnChange} options={VillageList} name={"VILLNAME"} keyName={"VILLNAME"} label={"Village Name"} errorMessage={""} keyValue={"VILLNAME"} value={NotifyDetails.VILLNAME} />
                                </Col>
                                <Col lg={3} md={5} xs={12} className="mb-3">
                                    <Button type="button"  btnName={'Get Details'} onClick={getNotifyDetails} disabled = {!(NotifyDetails.SR_NAME && NotifyDetails.VILLNAME)}/>
                                </Col>
                            </Row>

                            {RuralList.length > 0  ?
                                <div>
                                    {/* Rural */}
                                    <div className="col ">
                                        <h4 className="crop-image-text">List of Prohibited Properties - Rural</h4>
                                    </div>
                                    <div className="tableWithPagination table-responsive-xl  ">
                                        <table className="NotifytableInfo">
                                            <thead>
                                                <tr>
                                                    <th rowSpan={2} className="text-center">Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Sub Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Plot No.</th>
                                                    <th rowSpan={2} className="text-center" style={{width : '100px'}}>Extent</th>
                                                    <th rowSpan={2} className="text-center">Unit</th>
                                                    <th colSpan={3} className="text-center">Prohibited Under</th>
                                                    <th rowSpan={2} className=" text-center">Holder Name</th>
                                                    <th colSpan={2} className="extraFont text-center">Notify Gazette</th>
                                                    {/* <th rowSpan={2} className="text-center">Reference</th> */}
                                                    {/* <th rowSpan={2} className="text-center">Type</th> */}
                                                </tr>
                                                <tr>
                                                    <th className="text-center">Name</th>
                                                    <th className="text-center rounded-0">Code</th>
                                                    <th className="text-center" style={{width: '145px'}}>Section</th>
                                                    <th className="text-center">Number</th>
                                                    <th className="text-center rounded-0" style={{width: '105px'}}>Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-center">
    {RuralList.map((SingleRuralDetail: any, index: number) => {
        return (
            <tr key={index}>
                <td>{SingleRuralDetail.SURVEY_NO ? SingleRuralDetail.SURVEY_NO : '-'}</td>
                <td>{SingleRuralDetail.SUB_SURVEY_NO ? SingleRuralDetail.SUB_SURVEY_NO: '-'}</td>
                <td>{SingleRuralDetail.PLOT_NO ? SingleRuralDetail.PLOT_NO : '-'}</td>
                <td>{SingleRuralDetail.EXTENT ? (SingleRuralDetail.EXTENT).toFixed(2) : '-'}</td>
                <td>{SingleRuralDetail.UNIT ? SingleRuralDetail.UNIT : '-'}</td>
                <td>{SingleRuralDetail.NAME ? SingleRuralDetail.NAME : '-'}</td>
                <td>{SingleRuralDetail.PROHIB_CD ? SingleRuralDetail.PROHIB_CD : '-'}</td>
                <td>
                    <TableDropDown
                        onChange={(e) => OnChangeRural(e, index)}
                        options={MasterPPSectionsList.filter(x => x.PP_CODE === SingleRuralDetail.PROHIB_CD)}
                        value={SingleRuralDetail.PP_CODE}
                        name="PP_CODE"
                        keyName={"PP_MAP_CODE"}
                        label={"PP_CODE"}
                        errorMessage={""}
                        keyValue={"PP_MAP_CODE"}
                        required={false}
                    />
                </td>
                <td className="Notifytable">{SingleRuralDetail.H_NAME ? SingleRuralDetail.H_NAME : '-'}</td>
                {/* <td><TableInputText splChar={false} type="text" name="NOTI_GAZ_NO" value={SingleRuralDetail.NOTI_GAZ_NO} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={40} disabled={true} allowFSlash={true} allowNeg={true} dot={true} /></td> */}
                <td>{SingleRuralDetail.NOTI_GAZ_NO ? SingleRuralDetail.NOTI_GAZ_NO : '-'}</td>
                <td>{SingleRuralDetail.NOTI_GAZ_DT ? moment(SingleRuralDetail.NOTI_GAZ_DT).format('DD-MM-YYYY') : '-'}</td>
                {/* <td><TableInputText splChar={false} type="text" name="OTH_REF" value={SingleRuralDetail.OTH_REF} label="" errorMessage={""} required={false} onChange={(e) => OnChangeRural(e, index)} maxLength={100} /> </td> */}
                {/* <td>
                    <TableDropDown
                        onChange={(e) => OnChangeRural(e, index)}
                        options={[{ key: "Permanent", value: "P" }, { key: "Temporary", value: "T" }]}
                        value={SingleRuralDetail.PP_TYPE}
                        name="PP_TYPE"
                        keyName={"key"}
                        label={""}
                        errorMessage={""}
                        keyValue={"value"}
                        required={false}
                    />
                </td> */}
            </tr>
        );
    })}
</tbody>

                                        </table>
                                        <Row className="">
                                            <Col lg={11}></Col>
                                            <Col lg={1}>
                                                <button className='digital-sign-btn-enable' onClick={() => { CallSaveNotify(RuralList, "rural") }} >Update</button>
                                            </Col>
                                        </Row>
                                    </div>


                                </div>
                                : null}
                            {UrbanList.length > 0 ?
                                <div>                            {/* urban */}
                                    <div className="col ">
                                        <h4 className="crop-image-text">List of Prohibited Properties - Urban</h4>
                                    </div>
                                    <div className="tableWithPagination table-responsive-xl  ">
                                        <table className="NotifytableInfo">
                                            <thead>
                                                <tr>
                                                    <th rowSpan={2} className="text-center">Ward</th>
                                                    <th rowSpan={2} className="text-center">Bi Ward</th>
                                                    <th rowSpan={2} className="text-center">Block</th>
                                                    <th rowSpan={2} className="text-center">Bi Block</th>
                                                    <th rowSpan={2} className="text-center">Door No.</th>
                                                    <th rowSpan={2} className="text-center">Revenue Survey No.</th>
                                                    <th rowSpan={2} className="text-center">Revenue Sub No.</th>
                                                    <th rowSpan={2} className="text-center">Extent</th>
                                                    <th rowSpan={2} className="text-center">Unit</th>
                                                    {/* <th rowSpan={2} className=" text-center">Bi-No</th> */}
                                                    <th rowSpan={2} className="extraFont text-center">House No.</th>
                                                    <th colSpan={3} className="text-center">Prohibited Under</th>
                                                    <th colSpan={2} className="extraFont text-center">Notified Gazette</th>
                                                    {/* <th rowSpan={2} className="text-center">Type</th> */}
                                                </tr>
                                                <tr>
                                                    <th className="text-center">Name</th>
                                                    <th className="text-center rounded-0">Code</th>
                                                    <th className="text-center" style={{width : '145px'}}>Section</th>
                                                    <th className="text-center">Number</th>
                                                    <th className="text-center rounded-0" style={{width : '105px'}}>Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-center">
                                                {UrbanList.map((SingleUrbanDetail: any, index: number) => {
                                                    return (
                                                        <tr key={index}>
                                                            <td>{SingleUrbanDetail.WARD_NO ? SingleUrbanDetail.WARD_NO : '-'}</td>
                                                            <td>{SingleUrbanDetail.BI_WARD_NO ? SingleUrbanDetail.BI_WARD_NO : '-'}</td>
                                                            <td>{SingleUrbanDetail.BLOCK_NO ? SingleUrbanDetail.BLOCK_NO: '-'}</td>
                                                            <td>{SingleUrbanDetail.BI_BLOCK_NO ? SingleUrbanDetail.BI_BLOCK_NO: '-'}</td>
                                                            <td>{SingleUrbanDetail.DOOR_NO ? formatDoorNo(SingleUrbanDetail.DOOR_NO) : '-'}</td>
                                                            <td>{SingleUrbanDetail.REV_SURVEY_NO ? SingleUrbanDetail.REV_SURVEY_NO : '-'}</td>
                                                            <td>{SingleUrbanDetail.REV_SUB_SURVEY_NO ? SingleUrbanDetail.REV_SUB_SURVEY_NO : '-'}</td>
                                                            <td>{SingleUrbanDetail.EXTENT ? (SingleUrbanDetail.EXTENT).toFixed(2) : '-'}</td>
                                                            <td>{SingleUrbanDetail.UNIT ? SingleUrbanDetail.UNIT : '-'}</td>
                                                            {/* <td><TableInputText splChar={false} type="text" name="" value={SingleUrbanDetail.ABC} label="XXX" errorMessage={""} required={false} onChange={(e) => OnChangeUrban(e, index)} /></td> */}
                                                            <td>{SingleUrbanDetail.DOOR_NO}</td>
                                                            <td>{SingleUrbanDetail.NAME ? SingleUrbanDetail.NAME : '-'}</td>                                                            
                                                            <td>{SingleUrbanDetail.PROHIB_CD ? SingleUrbanDetail.PROHIB_CD : '-'}</td>
                                                            <td> <TableDropDown onChange={(e) => OnChangeUrban(e, index)} options={MasterPPSectionsList.filter(x => x.PP_CODE === SingleUrbanDetail.PROHIB_CD)} value={SingleUrbanDetail.PP_CODE} name="PP_CODE" keyName={"PP_MAP_CODE"} label={""} errorMessage={""} keyValue={"PP_MAP_CODE"} required={false} /></td>
                                                            <td>{SingleUrbanDetail.NOTI_GAZ_NO ? SingleUrbanDetail.NOTI_GAZ_NO : '-'}</td>
                                                            <td>{SingleUrbanDetail.NOTI_GAZ_DT ? moment(SingleUrbanDetail.NOTI_GAZ_DT).format('DD-MM-YYYY') : '-'}</td>
                                                        </tr>
                                                    );

                                                })}

                                            </tbody>
                                        </table>
                                        <Row className="">
                                            <Col lg={11}></Col>
                                            <Col lg={1}>
                                                <button className='digital-sign-btn-enable' onClick={() => { CallSaveNotify(UrbanList, "urban") }} >Update</button>
                                            </Col>
                                        </Row>
                                    </div>
                                </div> : null}

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default PPNotify;