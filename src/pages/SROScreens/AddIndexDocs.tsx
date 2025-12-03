import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { CallingAxios, CheckStorageData, ShowAlert } from '../../GenericFunctions';
import { UseGetDocDutiesDetails, UseGetDocLinkDocDetails, UseGetDocPartyDetails, UseGetDocPropertyDetails, UseGetDocRepDetails, UseUpdateDocParty, UseUpdateDocRepresentative, UseUpdateLinkDocumentDetails, UseUpdatePropertyDetails, UseUpdateRescan, UseGet83_98Index, UsePartyndProperty83_98Index, UseLinkDocs83_98Index, UseFreezDocsFor_83_03, UseLinkdocdelete83_98Index, UsePartydelete83_98Index, UsePropertydelete83_98Index } from '../../axios';
import TableInputText from '../../components/TableInputText';
import TableInputLongText from '../../components/TableInputLongText';

import { useRouter } from 'next/router';
import { FaLessThanEqual } from 'react-icons/fa';
import Image from "next/image";
import PartyDetails from '../partyDetailsForm';
import TableDropDown from '../../components/TableDropDown';
import { setPriority } from 'os';

const DropdownOptions = {
    unitList: ["Agriculture", "Non-Agriculture"],
    LandUseList: [],
    regtypeList: [
        "SALE",
        "MORTGAGE",
        "GIFT",
        "PARTITION",
        "RELEASE",
        "EXCHANGE",
        "LEASE",
        "RECTIFICATION/RATIFICATION/CANCELLATION DEED",
        "POWER OF ATTORNEY",
        "WILL",
        "ADOPTION DEED",
        "AFFIDAVIT",
        "AGREEMENT (OTHERS)",
        "AWARD (NOT DIRECTING PARTITION)",
        "BOND",
        "CANCELLATION GPA",
        "CANCELLATION (OTHERS)",
        "DIVORCE",
        "INDEMNITY BOND",
        "PARTNERSHIP",
        "DISSOLUTION OF PARTNERSHIP",
        "POWER OF  ATTORNEY",
        "SECURITY BOND",
        "TRUST",
        "BOOK 4 (OTHERS)"
    ],

    "Classifications": {
        "SALE": "01",
        "MORTGAGE": "02",
        "GIFT": "03",
        "PARTITION": "04",
        "RELEASE": "05",
        "EXCHANGE": "06",
        "LEASE": "07",
        "RECTIFICATION/RATIFICATION/CANCELLATION DEED": "08",
        "POWER OF ATTORNEY": "09",
        "WILL": "10",
        "ADOPTION DEED": "11",
        "AFFIDAVIT": "12",
        "AGREEMENT (OTHERS)": "13",
        "AWARD (NOT DIRECTING PARTITION)": "14",
        "BOND": "15",
        "CANCELLATION GPA": "16",
        "CANCELLATION (OTHERS)": "17",
        "DIVORCE": "18",
        "INDEMNITY BOND": "19",
        "PARTNERSHIP": "20",
        "DISSOLUTION OF PARTNERSHIP": "21",
        "POWER OF  ATTORNEY": "22",
        "SECURITY BOND": "23",
        "TRUST": "24",
        "BOOK 4 (OTHERS)": "25"
    }

}



const UpdateEditDocument = () => {
    const router = useRouter();
    const [SelectedUpdateDetails, setSelectedUpdateDetails] = useState<any>({ DOCT_NO: "", REG_YEAR: "", SR_CODE: "" })
    // const [SelectedUpdateDetails, setSelectedUpdateDetails] = useState({ DOCT_NO: "714", REG_YEAR: "2004", BOOK_NO: "1", SR_CODE: "103", })

    const [Duties, setDuties] = useState<any>([]);
    const [Parties, setParties] = useState<any>([]);
    const [Representatives, setRepresentatives] = useState<any>([]);
    const [Properties, setProperties] = useState<any>([]);
    const [LinkDocDetails, setLinkDocDetails] = useState<any>([]);
    const [LoginData, setLoginData] = useState<any>({});
    const [ObjParties, setObjParties] = useState<any>({ "NAME": "", "R_CODE": "", "R_NAME": "", "AGE": "", "EC_NUMBER": "", "CODE": "", "AADHAR": "", "PHONE_NO": "", "PAN_NO": "", "RDOCT_NO": "", "RYEAR": "", "ADDRESS1": "", "ADDRESS2": "" });
    const targetPartyRef = useRef(null);
    const targetPropertyRef = useRef(null);
    const [partyHide, setPartyHide] = useState<any>(true);
    const [srodataHide, setSrodataHide] = useState<any>(false);
    const [propsHide, setPropsHide] = useState<any>(true);
    const [linkDocsHide, setLinkDocsHide] = useState<any>(true);
    const [LoginDetails, setLoginDetails] = useState<any>({})


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails", "EditIndex83to03"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            // window.alert(JSON.stringify(Memory))
            setLoginData(Memory[0]);
            setPartyHide(false);
            setPropsHide(false);
            setLinkDocsHide(false);
            // if (!Memory[1]) {
            //     ShowAlert(false, "Please Select Application", "/SROScreens/EditIndexOld_83_98")
            // }
            // else {
            // let data: any = Memory[1];
            // // window.alert(JSON.stringify(data))
            // if (data) {

            setSelectedUpdateDetails({ ...SelectedUpdateDetails, SR_CODE: Memory[1].SR_CODE, REG_YEAR: Memory[1].REG_YEAR, DOCT_NO: Memory[1].DOCT_NO })
            // CallGetDocDutiesDetails(data);
            // CallGetDocPartyDetails(data);
            // CallGetDocRepDetails(data);
            // CallGetDocPropertyDetails(data);
            // CallGetDocLinkDocDetails(data);
            // }

            // }
        }
    }, [])

    useEffect(() => {
        if (
            SelectedUpdateDetails.SR_CODE &&
            SelectedUpdateDetails.REG_YEAR &&
            SelectedUpdateDetails.DOCT_NO
        ) {
            const timeout = setTimeout(() => {
                GetData();
            }, 1000);
            return () => clearTimeout(timeout);
        }
    }, [SelectedUpdateDetails]);

    const handlePartyButtonClick = () => {
        if (targetPartyRef.current) {
            targetPartyRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handlePropertyButtonClick = () => {
        if (targetPropertyRef.current) {
            targetPropertyRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const DutiesOnchange = (event: any, index: number) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let DutiesTemp = [...Duties];
        let TempDetails = { ...DutiesTemp[index] }
        TempDetails = { ...TempDetails, [addName]: addValue }
        DutiesTemp[index] = TempDetails;
        setDuties([...DutiesTemp]);
    }

    const PartiesOnchange = (event: any, index: number) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let PartiesTemp = [...Parties]
        let TempDetails = { ...PartiesTemp[index] }
        TempDetails = { ...TempDetails, [addName]: addValue, [index]: true }
        PartiesTemp[index] = TempDetails;
        setParties([...PartiesTemp]);
    }
    const RepresentativesOnchange = (event: any, index: number) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let RepresentativesTemp = [...Representatives]
        let TempDetails = { ...RepresentativesTemp[index] }
        TempDetails = { ...TempDetails, [addName]: addValue, [index]: true }
        RepresentativesTemp[index] = TempDetails;
        setRepresentatives([...RepresentativesTemp]);
    }

    const PropertiesOnchange = (event: any, index: number) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let PropertiesTemp = [...Properties]
        let TempDetails = { ...PropertiesTemp[index] }
        if (addName === "P_DATE" || addName === "E_DATE" || addName === "REGN_DT") {
            const minDate = new Date("1983-01-01");
            const maxDate = new Date("2003-12-31");
            const selectedDate = new Date(addValue);
   
            if (selectedDate < minDate || selectedDate > maxDate) {
                TempDetails[addName] = "";
                PropertiesTemp[index] = TempDetails;
                setProperties([...PropertiesTemp]);
                ShowAlert(false,"Please select a date between 1983 and 2003.","");
                return;
            }
        }
        // if(addName === "UNIT"){
        //     addValue =  addValue === "Agriculture"  ? "A" :"Y";
        // }
        if (addName === "TRAN_DESC1") {
            // window.alert(JSON.stringify(DropdownOptions.Classifications[addValue]))
            TempDetails = { ...TempDetails, [addName]: addValue, [index]: true, TRAN_CODE1: DropdownOptions.Classifications[addValue] }
        } else {
            TempDetails = { ...TempDetails, [addName]: addValue, [index]: true }
        }

        TempDetails = { ...TempDetails, [addName]: addValue, [index]: true }
        PropertiesTemp[index] = TempDetails;
        setProperties([...PropertiesTemp]);
        if (addName == 'UNIT') { LandUseDesider(addValue); }
    }

    const LinkDocDetailsOnchange = (event: any, index: number) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let LinkDocDetailsTemp = [...LinkDocDetails]
        let TempDetails = { ...LinkDocDetailsTemp[index] }
        TempDetails = { ...TempDetails, [addName]: addValue }
        LinkDocDetailsTemp[index] = TempDetails;
        setLinkDocDetails([...LinkDocDetailsTemp]);
    }
    const LandUseDesider = (key: any) => {
        switch (key) {
            case 'Agriculture': DropdownOptions.LandUseList = ["DRY LAND(A) [మెట్ట భూమి(A)]", "WET LAND DOUBLE CROP(A)[తడి భూమి రెట్టింపు క్రాప్ (ఎ)]", "GARDEN(A) [తోటలు(A)]", "AGRICULTURAL LAND FIT FOR H.S.(A) [నివేశ స్తలములకు తగినటువంటి వ్యవసాయ భూమి(A)]", "LAND ABUTTING NH/SH/ZPP/MPP(A) [NH / SH / ZPP / MPP ని కలిగి ఉన్న భూమి(A)"]; break;
            case 'Non-Agriculture': DropdownOptions.LandUseList = ["RESIDENTIAL (R) [నివాసయోగ్యము(R)]", "COMMERCIAL(R) [వాణిజ్యము(R)]", "NOTIFIED SLUM(R) [ప్రకటిత మురికివాడ(R)]", "INDUSTRIAL (URBAN)(R) [పారిశ్రామిక సంబంధము(R)]", "URBAN VACANT LAND(RESIDENTIAL)(R) [పట్టణ ఖాళీ స్తలము(నివాసం (R )]", "URBAN VACANT LAND(COMMERCIAL)(R) [పట్టణ ఖాళీ స్తలము(వ్యాపారపరమైన )(R)]"]; break;
            default:
                break;
        }
    }

    const CallGetDocDutiesDetails = async (document) => {
        let result: any = await CallingAxios(UseGetDocDutiesDetails(document));
        if (result.status) {
            setDuties(result.data);

        }
        // else { ShowAlert(false, "Document Duites Fetch Failed", ""); }
    }

    const CallGetDocPartyDetails = async (document) => {
        let result: any = await CallingAxios(UseGetDocPartyDetails(document));
        if (result.status) {
            setParties(result.data);
        }
        // else { ShowAlert(false, "Document Parties Fetch Failed", ""); }
    }

    const CallGetDocRepDetails = async (document) => {
        let result: any = await CallingAxios(UseGetDocRepDetails(document));
        if (result.status) {
            setRepresentatives(result.data);
        }
        // else { ShowAlert(false, "Document Representatives Fetch Failed", ""); }
    }

    const CallGetDocPropertyDetails = async (document) => {
        let result: any = await CallingAxios(UseGetDocPropertyDetails(document));
        if (result.status) {
            setProperties(result.data);
        }
        // else { ShowAlert(false, "Document Properties Fetch Failed", ""); }
    }

    const CallGetDocLinkDocDetails = async (document) => {
        let result: any = await CallingAxios(UseGetDocLinkDocDetails(document));
        if (result.status) {
            setLinkDocDetails(result.data);
        }
        // else { ShowAlert(false, "Link Document Details Fetch Failed", ""); }
    }

    const UpdatePartyAndProps = async () => {
        let chx: any, ix: any, chp: any, ip: any;
        let doorNoMissing = false;
        let mandatoryfields = false;
        let partymandatory = false;
        if (Parties && Parties.length > 0) {
            for (let i in Parties) {
                chx = Object.values(Parties[i]).every(value => value === "");
                if (chx) { ix = i; break; }
                if (!Parties[i].NAME || !Parties[i].CODE) {
                    partymandatory = true;
                    break;
                }
            }
        };

        if (Properties && Properties.length > 0) {
            for (let i in Properties) {
                chp = Object.values(Properties[i]).every(value => value === "");
                if (chp) { ip = i; break; }
                if (!Properties[i].VILLAGE || !Properties[i].EXTENT || !Properties[i].SCHEDULE_NO || !Properties[i].SOUTH || !Properties[i].NORTH || !Properties[i].JURISDICTION || !Properties[i].MKT_VALUE || !Properties[i].CON_VALUE || !Properties[i].EAST || !Properties[i].WEST) {
                    mandatoryfields = true;
                    break;
                }
                if (!Properties[i].DOORNO && !Properties[i].SURVEY_NO && !Properties[i].PLOT_NO) {
                    doorNoMissing = true;
                    break;
                }
            }
        };
        if (chx) {
            ShowAlert(false, `Atlease fill the one field in Party - ${Number(ix) + 1}`, "");
        } else if (chp) {
            ShowAlert(false, `Atlease fill the one field in Schedule - ${Number(ip) + 1}`, "");
        }else if (doorNoMissing) {
            ShowAlert(false, "Please fill the at least one value DOORNO or SURVEYNO or PLOTNO in Property details", "");
        }
        else if (partymandatory) {
            ShowAlert(false, "Please fill all Manadatory Fields in Party Details", "");
        }else if (mandatoryfields) {
            ShowAlert(false, "Please fill all Manadatory Fields in Property Details", "");
        }
         else {

            Parties && Parties.length > 0 && Parties.map((p: any) => {
                p.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                p.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                p.SR_CODE = SelectedUpdateDetails.SR_CODE
            });
            Properties && Properties.length > 0 && Properties.map((p: any) => {
                p.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                p.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                p.SR_CODE = SelectedUpdateDetails.SR_CODE;
                p.UNIT = p.UNIT === "Agriculture" ? "A" : p.UNIT === "Non-Agriculture" ? "Y" : p.UNIT;
                // p.TRAN_DESC1 = DropdownOptions.Classifications.filter((x) => {return x === p.TRAN_DESC1})[]
            });
            let Obj: any = { Parties: Parties, Property: Properties };
            let result: any = await CallingAxios(UsePartyndProperty83_98Index(Obj));
            if (result.status) {
                ShowAlert(true, "Data Updated Successfully", "");
                setProperties([]);
                setParties([]);
                GetData();
            }else{
                ShowAlert(false, "something went wrong", "")
            }
        }
    }

    const UpdateParty = async () => {

        let chx: any, ix: any
        for (let i in Parties) {
            chx = Object.values(Parties[i]).every(value => value === "");
            if (chx) { ix = i; break; }
        }
        if (chx) {
            ShowAlert(false, `Atlease fill the one field in Schedule - ${Number(ix) + 1}`, "");
        } else {
            Parties.map((p: any) => {
                p.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                p.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                p.SR_CODE = SelectedUpdateDetails.SR_CODE
            });

            let Obj: any = { Parties: Parties, Property: Properties }
            // let result: any = await CallingAxios(UseParty83_98Index(Obj))
            // if (result.status) {
            //     ShowAlert(true, "Pary Updated Successfully", "")
            // } else {
            //     ShowAlert(false, "something went wrong", "")
            // }
        }
        // window.alert(JSON.stringify(Parties))
        // let result = await CallingAxios(UseUpdateDocParty(data));
        // let PartiesTemp = [...Parties]
        // let TempDetails = { ...PartiesTemp[index] }

        // if (result.status) {
        //     TempDetails = { ...TempDetails, [index]: false }
        //     ShowAlert(true, "Party Details Updated Successfully", "");
        // }
        // else {
        //     TempDetails = { ...TempDetails, [index]: true }
        //     ShowAlert(false, "Party Details Update Failed", "");
        // }

        // PartiesTemp[index] = TempDetails;
        // setParties([...PartiesTemp]);
    }

    const UpdateRepresentative = async (Represenstative: any, index: number) => {
        let data = { ...Represenstative };
        data["SR_CODE"] = SelectedUpdateDetails.SR_CODE;
        data["DOCT_NO"] = SelectedUpdateDetails.DOCT_NO;
        data["REG_YEAR"] = SelectedUpdateDetails.REG_YEAR;
        data["BOOK_NO"] = SelectedUpdateDetails.BOOK_NO;
        let result = await CallingAxios(UseUpdateDocRepresentative(data));
        let RepresentativesTemp = [...Representatives]
        let TempDetails = { ...RepresentativesTemp[index] }
        if (result.status) {
            TempDetails = { ...TempDetails, [index]: false }
            ShowAlert(true, "Representative Details Updated Successfully", "");
        }
        else {
            TempDetails = { ...TempDetails, [index]: true }
            ShowAlert(false, "Representative Details Update Failed", "");
        }
        RepresentativesTemp[index] = TempDetails;
        setRepresentatives([...RepresentativesTemp]);
    }


    const UpdateProperty = async () => {
        let chx: any, ix: any
        for (let i in Properties) {
            chx = Object.values(Properties[i]).every(value => value === "");
            if (chx) { ix = i; break; }
        }
        if (chx) {
            ShowAlert(false, `Atlease fill the one field in Schedule - ${Number(ix) + 1}`, "");
        } else {
            Properties.map((p: any) => {
                p.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                p.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                p.SR_CODE = SelectedUpdateDetails.SR_CODE;
                p.EMP_ID = LoginDetails.EMPL_ID;
            })
            let Obj: any = { Property: Properties }
            // // let result: any = await CallingAxios(UseProperty83_98Index(Obj))
            // if (result.status) {
            //     ShowAlert(true, "Property Updated Successfully", "")
            // } else {
            //     ShowAlert(false, "something went wrong", "")
            // }
        }
    }

    // const UpdateLinkDocDetails = async () => {
    //     let chx: any, ix: any
    //     for (let i in LinkDocDetails) {
    //         chx = Object.values(LinkDocDetails[i]).every(value => value === "");
    //         if (chx) { ix = i; break; }
    //     }
    //     // window.alert(JSON.stringify(chx))
    //     if (chx) {
    //         ShowAlert(false, `Atlease fill the one field in LinkDocs - ${Number(ix) + 1}`, "");
    //     } else {
    //         let Obj: any = { LinkDoctDetails: LinkDocDetails }
    //         let result: any = await CallingAxios(UseLinkDocs83_98Index(Obj))
    //         if (result.status) {
    //             ShowAlert(true, "Property Updated Successfully", "");
    //             GetData();
    //         } else {
    //             ShowAlert(false, "something went wrong", "")
    //         }
    //     }


    //     // window.alert(JSON.stringify(LinkDocDetails.forEach((l)=>{return Object.values(l)})))
    // }

    
// ---Added by nr start---
const UpdateLinkDocDetails = async () => {
    let emptyFieldIndex: any;
    let isEmptyRow = LinkDocDetails.some((doc, index) => {
        let isEmpty = Object.values(doc).every(value => value === "");
        if (isEmpty) emptyFieldIndex = index;
        return isEmpty;
    });
    if (isEmptyRow) {
        ShowAlert(false, `At least fill one field in LinkDocs - ${emptyFieldIndex + 1}`, "");
        return;
    }
    const enrichedDetails = LinkDocDetails.map(doc => ({
        ...doc,
        SR_CODE: SelectedUpdateDetails.SR_CODE,
        DOCT_NO: SelectedUpdateDetails.DOCT_NO,
        REG_YEAR: SelectedUpdateDetails.REG_YEAR,
    }));
    let payload = { LinkDoctDetails: enrichedDetails };
    try {
        let result = await CallingAxios(UseLinkDocs83_98Index(payload));
        if (result.status) {
            ShowAlert(true, "Link Document Updated Successfully", "");
            setLinkDocDetails([]);
            GetData();
        } else {
            ShowAlert(false,result.message, "Something went wrong", "");
        }
    } catch (error) {
        console.error("Error in UpdateLinkDocDetails: ", error);
        ShowAlert(false, "Failed to Update Link DocDetails. Please try again.", "");
    }
};

// ---Added by nr end---
    const onHide = async (type: any, i: any) => {
        let temp: any;
        if (type === "links") {
            temp = [...LinkDocDetails];
            temp.splice(i, 1);
            setLinkDocDetails(temp);
        } else if (type === "party") {
            temp = [...Parties];
            temp.splice(i, 1);
            setParties(temp);
        } else if (type === "property") {
            temp = [...Properties];
            temp.splice(i, 1);
            setProperties(temp);
        };
    }

    const AddParty = async () => {
        if (SelectedUpdateDetails.SR_CODE == "" || SelectedUpdateDetails.DOCT_NO == "" || SelectedUpdateDetails.REG_YEAR == "") {
            ShowAlert(false, "Please Enter the CS Number or Registration year", "");
        } else {
            let Obj: any = { addfrmTemp: "", "NAME": "", "R_CODE": "", "R_NAME": "", "SCHEDULE_NO": "", "CODE": "", "VOL_NO": "", "PAGE_NO": "", "PAN_NO": "", "DOCT_NO": "", "REG_YEAR": "", SR_CODE: "" };
            setParties([...Parties, Obj]);
        }

    }
    const AddSchedule = async () => {
        if (SelectedUpdateDetails.SR_CODE == "" || SelectedUpdateDetails.DOCT_NO == "" || SelectedUpdateDetails.REG_YEAR == "") {
            ShowAlert(false, "Please Enter the CS Number or Registration year", "");
        } else {
            let Obj: any = { addfrmTemp: "", VILLAGE: "", SR_CODE: "", ADDRESS1: "", SCHEDULE_NO: "", WARD_NO: "", BLOCK_NO: "", SURVEY_NO: "", PLOT_NO: "", DOORNO: "", FLAT_NO: "", EXTENT: "", TOTAL_PLINTH: "", REGN_DT: "", LINK_DOCT: "", UNIT: "", EMPL_ID: "", APT_NAME: "", FLOOR_NO: "", U_D_SHARE: "", NORTH: "", SOUTH: "", EAST: "", WEST: "", P_DATE: "", E_DATE: "", TRAN_CODE1: "", MKT_VALUE: "", CON_VALUE: "", TRAN_DESC1: "", JURISDICTION: "", P_P_DESC: "", DOCT_NO: "", REG_YEAR: "", ENTRY_DATE: "" };
            setProperties([...Properties, Obj]);
        }
    }
    const AddLinkDocs = async () => {
        if (SelectedUpdateDetails.SR_CODE == "" || SelectedUpdateDetails.DOCT_NO == "" || SelectedUpdateDetails.REG_YEAR == "") {
            ShowAlert(false, "Please Enter the CS Number or Registration year", "");
        } else {
            let Obj: any = { addfrmTemp: "", CODE: "", C_BNO: "", DOCT_NO: "", REG_YEAR: "", C_SCHNO: "", SR_CODE: "", L_BNO: "", L_DOCTNO: "", L_REGYEAR: "", L_SCHNO: "", L_SRCD: "" }
            setLinkDocDetails([...LinkDocDetails, Obj]);
        }
    }
    const GetData = async () => {
        // window.alert(JSON.stringify(SelectedUpdateDetails))
        if (SelectedUpdateDetails.REG_YEAR === "" || SelectedUpdateDetails.DOCT_NO === "") {
            ShowAlert(false, "Please fill the all the details", "")

        } else if (SelectedUpdateDetails.REG_YEAR < 1983 || SelectedUpdateDetails.REG_YEAR > 2003) {
            setSelectedUpdateDetails({ ...SelectedUpdateDetails, REG_YEAR: "" })
            ShowAlert(false, "The registration year should be between 1983 and 2003.", "")
        }
        else {
            let result = await CallingAxios(UseGet83_98Index(SelectedUpdateDetails));
            if (result.status) {
                console.log(":::::::::::::::::::::::::::::::::::::::::::::::::", result.data);
                if (result?.data?.Parties && result?.data?.Parties?.length===0){
                    ShowAlert(false, "No Data Found Kindly Enter the Details", "");
                }
                if (result?.data?.Parties && result?.data?.Parties?.length > 0){
                    ShowAlert(true, "Data Fetched Successfully", "");
                }
                if (result?.data?.Parties && result?.data?.Parties?.length) {
                    let sNo: any = 0;
                    result.data.Parties.map((pt: any,) => {
                        pt.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                        pt.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                        pt.SR_CODE = SelectedUpdateDetails.SR_CODE
                        // DOCT_NO:"", REG_YEAR: "",  SR_CODE: 
                        sNo++;

                    })
                    setParties(result.data.Parties);
                    setSrodataHide(true);
                }
                if (result?.data?.Property && result?.data?.Property?.length) {
                    let sNo: any = 0;
                    result.data.Property.map((pt: any,) => {
                        pt.DOCT_NO = SelectedUpdateDetails.DOCT_NO;
                        pt.REG_YEAR = SelectedUpdateDetails.REG_YEAR;
                        pt.SR_CODE = SelectedUpdateDetails.SR_CODE;
                        pt.UNIT = pt.UNIT === "A" ? "Agriculture" : pt.UNIT === "Y" ? "Non-Agriculture" : pt.UNIT;

                    })
                    setProperties(result.data.Property);
                }
                if (result?.data?.LinkDoctDetails && result?.data?.LinkDoctDetails?.length) {
                    setLinkDocDetails(result.data.LinkDoctDetails);
                }

            } else {
                ShowAlert(false, result.message, "");
            }

        }
    }


    const partyDeleteaction = async (singleParty: any) => {
        let data = {
            "SR_CODE": SelectedUpdateDetails.SR_CODE,
            "DOCT_NO": SelectedUpdateDetails.DOCT_NO,
            "REG_YEAR": SelectedUpdateDetails.REG_YEAR,
            "ROWID": singleParty.ROWID,
            "DELETED_BY": LoginData.EMPL_NAME,
            "EMPL_ID": LoginData.EMPL_ID,
        }
        let result: any = await CallingAxios(UsePartydelete83_98Index(data));
        // window.alert(JSON.stringify(result));
        if (result.status) {
            ShowAlert(true, "Party Deleted Successfully", "");
            GetData();
        } else {
            ShowAlert(false, result.message, "")
        }
    }

    const propertytyDeleteaction = async (singleProperties: any) => {
        let data = {
            "SR_CODE": SelectedUpdateDetails.SR_CODE,
            "DOCT_NO": SelectedUpdateDetails.DOCT_NO,
            "REG_YEAR": SelectedUpdateDetails.REG_YEAR,
            "A": singleProperties.A,
            "B": singleProperties.B,
            "DELETED_BY": LoginData.EMPL_NAME,
            "EMPL_ID": LoginData.EMPL_ID,
        }
        // window.alert(JSON.stringify(data));
        let result: any = await CallingAxios(UsePropertydelete83_98Index(data));
        // window.alert(JSON.stringify(result));
        if (result.status) {
            ShowAlert(true, "Property Deleted Successfully", "");
            GetData();
        } else {
            ShowAlert(false, result.message, "")
        }
    }

    const linkdocDeleteaction = async (singleLinkDocDetails: any) => {
        let data = {
            "SR_CODE": singleLinkDocDetails.SR_CODE,
            "DOCT_NO": singleLinkDocDetails.DOCT_NO,
            "REG_YEAR": singleLinkDocDetails.REG_YEAR,
            "ROWID": singleLinkDocDetails.ROWID,
            "DELETED_BY": LoginData.EMPL_NAME,
            "EMPL_ID": LoginData.EMPL_ID,
        }
        // window.alert(JSON.stringify(data));
        let result: any = await CallingAxios(UseLinkdocdelete83_98Index(data));
        // window.alert(JSON.stringify(result));
        if (result.status) {
            ShowAlert(true, "Link Document Deleted Successfully", "");
            GetData();
        } else {
            ShowAlert(false, "Something Went Wrong", "")
        }
    }


    const onChange = async (e: any) => {
        const { name, value } = e.target;
        setSelectedUpdateDetails(prevState => ({
            ...prevState,
            [name]: value // Dynamically update the property based on the `name` attribute
        }));
    }


    const FreezeDoc = async () => {
        let data = {
            SR_CODE: SelectedUpdateDetails.SR_CODE,
            BOOK_NO: SelectedUpdateDetails.BOOK_NO,
            DOCT_NO: SelectedUpdateDetails.DOCT_NO,
            REG_YEAR: SelectedUpdateDetails.REG_YEAR,
            STATUS: "N"
        };
        let result = await CallingAxios(UseFreezDocsFor_83_03(data));
        if (result.status) {
            ShowAlert(true, "Document has been Freezeed Successfully", "/SROScreens/EditIndexOld_83_98");
        }
    }



    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <div style={{ width: '100%' }}>
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    {/* <Head>
                        <title>Update</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head> */}
                    <div className="mainWrapper mt-0 mx-3">
                        <div className="wrapperInner ">
                            <div className="acknowledgement">
                                <button className="active partyDetails">New Edit Index</button>
                            </div>

                            <Container>
                                <div className='editindexContainer'>
                                    {/* <Button className='Acceptbtn' onClick={() => { router.push("/SROScreens/RequestToDREdit"); }}>Back</Button> */}
                                    <div className=" mt-4">

                                        <Row className="mb-4">
                                            <Col lg={3} md={3} xs={12} className="mb-2">
                                                {/* <TableInputText type="number" name="DOCT_NO" label={"CS Number"} required={false} disabled={SelectedUpdateDetails.DOCT_NO ? true :false} value={SelectedUpdateDetails.DOCT_NO} onChange={(e:any) => {onChange(e) }} errorMessage={""} /> */}
                                                <TableInputText type="number" name="DOCT_NO" label={"Reg Doc No."} value={SelectedUpdateDetails.DOCT_NO} onChange={(e: any) => { onChange(e) }} errorMessage={''} required={true} disabled={true} />
                                            </Col>
                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                <TableInputText type="number" name="REG_YEAR" value={SelectedUpdateDetails.REG_YEAR} label={"Reg Year"} errorMessage={""} required={true} disabled={true} onChange={(e: any) => { onChange(e) }} dot={false} />
                                                {/* <TableInputText type="number" name="REG_YEAR" label={"REG Year"} required={false} disabled={SelectedUpdateDetails.REG_YEAR ? true :false} value={SelectedUpdateDetails.REG_YEAR} onChange={() => { }} errorMessage={""} /> */}
                                            </Col>
                                            <Col lg={3} md={4} xs={12} className="mb-2">

                                                <TableInputText type="number" name="SR_CODE" label={"SRO Code"} required={true} disabled={true} value={SelectedUpdateDetails.SR_CODE} onChange={() => { }} errorMessage={""} />
                                            </Col>
                                        </Row>
                                    </div>
                                    <div className='justify-content-end editindexInfo' style={{ display: 'flex', gap: '10px' }}>
                                        <button className='next mb-3' onClick={() => { router.push("/SROScreens/EditIndexOld_83_98"); }}>Back</button>
                                        {/* <button className="next mb-3" onClick={() => GetData()}>Get Data</button> */}
                                        {/* <button className="next mb-3" onClick={() => handlePropertyButtonClick()}>Property Details</button> */}
                                    </div>
                                    {/* <div>
                                    <div className='pageNextBtn' style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                                        <div style={{ backgroundColor: 'green', width: '200px', padding: '10px', alignSelf: 'flex-end', borderRadius: '10px', color: 'white', margin: '20px', cursor:'pointer' }} onClick={FreezeDoc}>Freeze The Document</div>
                                    </div>
                                </div> */}

                                    {srodataHide ?
                                        <div className='small-div'><span className='small-div_name sro_div'>
                                            <Row>
                                                <Col lg={4} md={6} xs={6}><h4><span>Reg Doc No. : {SelectedUpdateDetails.DOCT_NO}</span></h4></Col>
                                                <Col lg={4} md={6} xs={6}><h4><span>Reg Year : {SelectedUpdateDetails.REG_YEAR}</span></h4></Col>
                                                <Col lg={4} md={6} xs={6}><h4><span>Document Type : {Properties[0]?.TRAN_DESC1}</span></h4></Col>
                                            </Row>
                                        </span></div> : null}

                                    {/* {Parties?.length > 0 ? */}
                                    <div className='editindexInner mb-3'>
                                        {partyHide ? <div ref={targetPartyRef} >
                                            <div className='editindexInner editindexpartyInner mb-3'>
                                                <Row>
                                                    <Col lg={6} md={6} xs={6}>
                                                        <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata'>Party Details</h4></span></div>
                                                    </Col>
                                                    <Col lg={6} md={6} xs={6}>
                                                        <div className='small-div-main editpartyExpandcon text-end d-felx'>
                                                            <div className='icon-tooltip' onClick={() => AddParty()}>
                                                                <img src="/card/images/addparty.svg" /><span>Add Party</span>
                                                            </div>
                                                            <span >
                                                                <div className='small-div_icon' onClick={() => setPartyHide(false)}>
                                                                    <img src="/card/images/up_arrow.svg" />
                                                                </div>
                                                            </span>
                                                        </div>
                                                    </Col>
                                                </Row>
                                                {/* <div> */}
                                                {/* <div className=''>
                                                <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata'>Party Details</h4></span>&nbsp; <span className='icon-tooltip' title="Add Party"><img src="/card/images/addparty.svg" height={30} width={30} onClick={() => AddParty()} /></span><span ><p className='small-div_icon' onClick={() => setPartyHide(false)}> <img src="/card/images/up_arrow.svg" /></p></span></div>
                                            </div> */}
                                                {/* <button onClick={() => AddParty()}>Add Party</button> */}


                                                {/* <h4 className="crop-image-text">Party Details</h4><button className="next mb-3" onClick={() => AddParty()}>Add Party</button></div><p onClick={()=>setPartyHide(false)}>^</p> */}
                                                {Parties && Parties.length > 0 ? Parties?.map((singleParty: any, index) => {
                                                    return (
                                                        <div key={index} className="pageTableContainer editindexInner addpartyCon">
                                                            <Row className='editpartyExpandcon editlinkExpandcon mb-3'>
                                                                <Col lg={10} md={10} xs={10}>
                                                                    <div className='small-div-main editpartyExpandcon'><h4 className="linkText">Party - {index + 1}</h4></div>
                                                                </Col>
                                                                {singleParty.addfrmTemp == 0 ?
                                                                    <Col lg={2} md={2} xs={2} className='text-end'>
                                                                        <span><p className='text-end linkText justify-content-end' onClick={() => onHide("party", index)}>X</p></span>
                                                                    </Col> :
                                                                    <Col lg={2} md={2} xs={2} className='text-end'>
                                                                        <span><p className='text-end linkText justify-content-end' onClick={() => partyDeleteaction(singleParty)}><Image alt="Image" height={25} width={25} src="/card/images/delete-red.svg" /></p></span>
                                                                    </Col>
                                                                }
                                                                {/* <Col lg={2} md={2} xs={2} className='text-end'>
                                                                {singleParty.addfrmTemp == "" && <span><p className='text-end linkText justify-content-end' onClick={() => onHide("party", index)}>X</p></span>}
                                                            </Col> */}
                                                            </Row>

                                                            <Row className="m-3 ">
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="NAME" label={"Party Name"} value={singleParty.NAME} onChange={(e) => PartiesOnchange(e, index)} maxLength={120} splChar={false} txtNum={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="R_CODE" label={"Relation Code"} value={singleParty.R_CODE} onChange={(e) => PartiesOnchange(e, index)} maxLength={5} splChar={false} txtNum={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="R_NAME" label={"Relation Name"} value={singleParty.R_NAME} onChange={(e) => PartiesOnchange(e, index)} maxLength={70} splChar={false} txtNum={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableDropDown required={false}
                                                                        options={[
                                                                            { value: 1, label: 1 },
                                                                            { value: 3, label: 3 },
                                                                            { value: 4, label: 4 },
                                                                        ]}
                                                                        name={"BOOK_NO"} keyName={"label"} keyValue={"value"} label={"Book No"} errorMessage={""} disabled={false} onChange={(e) => PartiesOnchange(e, index)} value={singleParty.BOOK_NO} />
                                                                    {/* <TableInputText type="text" name="BOOK_NO" label={"Book No."} value={singleParty.BOOK_NO} onChange={(e) => PartiesOnchange(e, index)} splChar={false} errorMessage={""} /> */}
                                                                </Col>
                                                                {/* <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="AGE" label={"Age"} value={singleParty.AGE} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={3} errorMessage={""} />
                                                            </Col> */}
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="SCHEDULE_NO" label={"Schedule No."} value={singleParty.SCHEDULE_NO} onChange={(e) => PartiesOnchange(e, index)} disabled={false} maxLength={4} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="CODE" label={"Code"} value={singleParty.CODE} onChange={(e) => PartiesOnchange(e, index)} splChar={false} disabled={false} maxLength={5} errorMessage={""} />
                                                                </Col>
                                                                {/* <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="AADHAR" label={"Aadhaar"} value={singleParty.AADHAR} onChange={(e) => PartiesOnchange(e, index)} maxLength={12} splChar={false} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="PHONE_NO" label={"Phone No"} value={singleParty.PHONE_NO} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={10} errorMessage={""} />
                                                            </Col> */}
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="VOL_NO" label={"Vol No."} value={singleParty.VOL_NO} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={6} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="PAGE_NO" label={"Page No."} value={singleParty.PAGE_NO} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} />
                                                                </Col>
                                                                {/* <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="DOCT_NO" label={"RDOCT NO"} value={singleParty.DOCT_NO} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={6} errorMessage={""} disabled={true}/>
                                                            </Col>
                                                            <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="REG_YEAR" label={"R Year"} value={singleParty.REG_YEAR} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} disabled={true}/>
                                                            </Col>
                                                            <Col lg={3} md={3} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="SR_CODE" label={"SR CODE"} value={singleParty.SR_CODE} onChange={(e) => PartiesOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} disabled={true}/>
                                                            </Col> */}

                                                                {/* <Col lg={6} md={6} xs={12} className="mb-2">
                                                                <TableInputLongText name="ADDRESS1" label={"Address 1"} value={singleParty.ADDRESS1} onChange={(e) => PartiesOnchange(e, index)} maxLength={150} placeholder={'Address1'} />
                                                            </Col>
                                                            <Col lg={6} md={6} xs={12} className="mb-2">
                                                                <TableInputLongText name="ADDRESS2" label={"Address 2"} value={singleParty.ADDRESS2} onChange={(e) => PartiesOnchange(e, index)} maxLength={100} placeholder={'Address2'} />
                                                            </Col> */}
                                                            </Row>
                                                            {/* {singleParty[index] == true ? */}

                                                            {/* :
                                                            null
                                                        } */}
                                                        </div>
                                                    )
                                                }) : <div className='no_data_index83'>No Parties Added</div>}
                                                {/* {Parties && Parties.length > 0 && <div className='editindexInfo text-end'>
                                                <button className="next mb-3" onClick={() => UpdateParty()}>Save</button>
                                            </div>} */}
                                            </div>

                                        </div> : <div className='small-div'><span className='small-div_name'><h4 >PARTIES</h4></span><span ><p className='small-div_icon' onClick={() => setPartyHide(true)}><img src="/card/images/down_arrow.svg" /></p></span></div>}

                                        {/* {Properties?.length > 0 ? */}
                                        {propsHide ? <div ref={targetPropertyRef}>
                                            {/* <div><h4 className="crop-image-text">Properties </h4></div> */}

                                            <div className='editindexInner editindexpartyInner mb-3 p-0'>
                                                <Row className='editindexInnerHead'>
                                                    <Col lg={6} md={6} xs={6}>
                                                        <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata'>Properties</h4></span></div>
                                                    </Col>
                                                    <Col lg={6} md={6} xs={6}>
                                                        <div className='small-div-main editpartyExpandcon text-end d-felx'>
                                                            <div className='icon-tooltip' onClick={() => AddSchedule()}>
                                                                <img src="/card/images/addproperty.svg" /><span>Add Property</span>
                                                            </div>
                                                            <span >
                                                                <div className='small-div_icon' onClick={() => setPropsHide(false)}>
                                                                    <img src="/card/images/up_arrow.svg" />
                                                                </div>
                                                            </span>
                                                        </div>
                                                    </Col>
                                                </Row>

                                                {/* <div>
                                                <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata' >Properties</h4></span>&nbsp; 
                                                <span className='icon-tooltip' title="Add Property"><img src="/card/images/addproperty.svg" height={30} width={30} onClick={() => AddSchedule()} /></span><span ><p className='small-div_icon' onClick={() => setPropsHide(false)}><img src="/card/images/up_arrow.svg" /></p></span></div>

                                            </div> */}
                                                {/* <div><h4 className="crop-image-text">Properties</h4><button className="next mb-3" onClick={() => AddSchedule()}>Add Schedule</button></div> */}
                                                {Properties && Properties.length > 0 ? Properties?.map((singleProperties: any, index) => {
                                                    return (
                                                        <div key={index} className="pageTableContainer editindexInner addpartyCon">
                                                            <Row className='editpartyExpandcon editlinkExpandcon mb-3' id="home_section">
                                                                <Col lg={10} md={10} xs={10}>
                                                                    <div className='small-div-main'><h4 className="linkText">Schedule - {index + 1}</h4></div>
                                                                </Col>
                                                                {singleProperties.addfrmTemp == 0 ?
                                                                    <Col lg={2} md={2} xs={2} className='text-end'>
                                                                        <span><p className='text-end linkText justify-content-end' onClick={() => onHide("property", index)}>X</p></span>
                                                                    </Col> :
                                                                    <Col lg={2} md={2} xs={2} className='text-end'>
                                                                        <span><p className='text-end linkText justify-content-end' onClick={() => propertytyDeleteaction(singleProperties)}><Image alt="Image" height={25} width={25} src="/card/images/delete-red.svg" /></p></span>
                                                                    </Col>
                                                                }
                                                                {/* <Col lg={2} md={2} xs={2} className='text-end'>
                                                                {singleProperties.addfrmTemp == "" && <span><p className='text-end linkText justify-content-end' onClick={() => onHide("property", index)}>X</p></span>}
                                                            </Col> */}
                                                            </Row>
                                                            <Row>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="VILLAGE" label={"Village"} maxLength={60} value={singleProperties.VILLAGE} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} disabled={false} errorMessage={""} />
                                                                </Col>
                                                                {/* <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="SR_CODE" label={"SR_CODE"} value={singleProperties.SR_CODE}  onChange={(e) => PropertiesOnchange(e, index)} maxLength={4} disabled={true} errorMessage={""} />
                                                            </Col> */}
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="SCHEDULE_NO" label={"Schedule No."} maxLength={4} value={singleProperties.SCHEDULE_NO} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="WARD_NO" label={"Ward No."} value={singleProperties.WARD_NO} onChange={(e) => PropertiesOnchange(e, index)} maxLength={3} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="BLOCK_NO" label={"Block No."} value={singleProperties.BLOCK_NO} onChange={(e) => PropertiesOnchange(e, index)} maxLength={4} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={singleProperties.DOORNO?true:false} name="SURVEY_NO" label={"Survey No."} maxLength={125} value={singleProperties.SURVEY_NO} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={singleProperties.DOORNO?true:false && singleProperties.SURVEY_NO?true:false} name="PLOT_NO" label={"Plot No."} value={singleProperties.PLOT_NO} maxLength={125} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={singleProperties.PLOT_NO?true:false && singleProperties.SURVEY_NO?true:false} name="DOORNO" label={"Door No."} value={singleProperties.DOORNO} maxLength={125} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} errorMessage={""} disabled={false} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="FLAT_NO" label={"Flat No."} maxLength={50} value={singleProperties.FLAT_NO} onChange={(e) => PropertiesOnchange(e, index)} txtNum={false} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="EXTENT" label={"Extent"} maxLength={200} value={singleProperties.EXTENT} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="TOTAL_PLINTH" maxLength={120} label={"Total Plinth"} value={singleProperties.TOTAL_PLINTH} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="LINK_DOCT" label={"Link Document No."} value={singleProperties.LINK_DOCT} onChange={(e) => PropertiesOnchange(e, index)} maxLength={80} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableDropDown required={true} options={DropdownOptions.unitList} name={"UNIT"} value={singleProperties.UNIT} onChange={(e) => PropertiesOnchange(e, index)} keyName={''} label={'Property Type'} errorMessage={''} keyValue={''} />
                                                                    {/* <TableInputText type="text" name="UNIT" label={"Unit"} value={singleProperties.UNIT} onChange={(e) => PropertiesOnchange(e, index)} maxLength={4} errorMessage={""} /> */}
                                                                </Col>
                                                                {/* <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="EMPL_ID" label={"Empl ID"} maxLength={50} value={singleProperties.EMPL_ID} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                            </Col> */}
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={false} name="APT_NAME" label={"Apartment Name"} maxLength={120} value={singleProperties.APT_NAME} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="FLOOR_NO" label={"Floor No."} value={singleProperties.FLOOR_NO} onChange={(e) => PropertiesOnchange(e, index)} maxLength={10} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" name="U_D_SHARE" label={"Undivided Share"} value={singleProperties.U_D_SHARE} onChange={(e) => PropertiesOnchange(e, index)} maxLength={50} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="NORTH" label={"North"} value={singleProperties.NORTH} onChange={(e) => PropertiesOnchange(e, index)} maxLength={120} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="SOUTH" label={"South"} value={singleProperties.SOUTH} onChange={(e) => PropertiesOnchange(e, index)} maxLength={120} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="EAST" label={"East"} value={singleProperties.EAST} onChange={(e) => PropertiesOnchange(e, index)} maxLength={120} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="text" required={true} name="WEST" label={"West"} value={singleProperties.WEST} onChange={(e) => PropertiesOnchange(e, index)} maxLength={120} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="date" name="P_DATE" label={"Presentation Date"} value={singleProperties.P_DATE} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="date" name="E_DATE" label={"Execution Date"} value={singleProperties.E_DATE} onChange={(e) => PropertiesOnchange(e, index)} errorMessage={""} />
                                                                </Col>

                                                                {singleProperties.addfrmTemp == 0 ?
                                                                    <Col lg={3} md={4} xs={12} className="mb-2">
                                                                        <TableDropDown required={true} options={DropdownOptions.regtypeList} name={"TRAN_DESC1"} value={singleProperties.TRAN_DESC1} onChange={(e) => PropertiesOnchange(e, index)} keyName={''} label={'Document Type'} errorMessage={''} keyValue={''} />                                                                    </Col> :
                                                                    <Col lg={3} md={4} xs={12} className="mb-2">
                                                                        <TableInputText type="text" disabled={true} name="TRAN_DESC1" label={"Document Type"} value={singleProperties.TRAN_DESC1} onChange={(e) => PropertiesOnchange(e, index)} maxLength={300} txtNum={false} errorMessage={""} />
                                                                    </Col>
                                                                }
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="TRAN_CODE1" label={"Tran Code1"} value={singleProperties.TRAN_CODE1} onChange={(e) => PropertiesOnchange(e, index)} maxLength={25} txtNum={false} errorMessage={""} />
                                                                </Col>

                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" required={true} name="MKT_VALUE" label={"Market Value"} value={singleProperties.MKT_VALUE} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} maxLength={50} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" required={true} name="CON_VALUE" label={"Consideration Value"} value={singleProperties.CON_VALUE} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} maxLength={100} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="number" required={true} name="JURISDICTION" label={"Jurisdiction"} value={singleProperties.JURISDICTION} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    {/* <TableInputText type="text" name="P_P_DESC" label={"P P Desc"} value={singleProperties.P_P_DESC} maxLength={75} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} errorMessage={""} /> */}
                                                                    {/* <TableDropDown required={true} options={DropdownOptions.unitList} name={"UNIT"} value={singleProperties.UNIT} onChange={(e) => PropertiesOnchange(e, index)} keyName={''} label={'Property Type'} errorMessage={''} keyValue={''} /> */}
                                                                    <TableDropDown required={true} options={DropdownOptions.LandUseList} name={'P_P_DESC'} value={singleProperties.P_P_DESC} onChange={(e) => PropertiesOnchange(e, index)} keyName={''} label={'Land Use'} errorMessage={''} keyValue={''} />
                                                                </Col>
                                                                {/* <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="DOCT_NO" label={"DOCT_NO"} value={singleProperties.DOCT_NO} disabled={true} maxLength={6} onChange={(e) => PropertiesOnchange(e, index)} splChar={false}  errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="REG_YEAR" label={"REG_YEAR"} value={singleProperties.REG_YEAR} disabled={true}  onChange={(e) => PropertiesOnchange(e, index)} maxLength={4} errorMessage={""} />
                                                            </Col> */}

                                                                <Col lg={3} md={4} xs={12} className="mb-2">
                                                                    <TableInputText type="date" name="REGN_DT" label={"Registration Date"} value={singleProperties.REGN_DT} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="VOL_NO" label={"Vol No."} value={singleProperties.VOL_NO} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} maxLength={6} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={3} md={3} xs={12} className="mb-2">
                                                                    <TableInputText type="number" name="PAGE_NO" label={"Page No."} value={singleProperties.PAGE_NO} onChange={(e) => PropertiesOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} />
                                                                </Col>
                                                                <Col lg={6} md={6} xs={12} className="mb-2">
                                                                    <TableInputLongText name="ADDRESS1" label={"Colony"} value={singleProperties.ADDRESS1} onChange={(e) => PropertiesOnchange(e, index)} maxLength={55} placeholder={'Address1'} />
                                                                </Col>

                                                            </Row>
                                                        </div>
                                                    )
                                                }) : <div className='no_data_index83'>No Properties Added</div>}


                                                {/* {Properties && Properties.length > 0 && <div className='editindexInfo text-end'>
                                                <button className="next mb-3" onClick={() => UpdateProperty()}>Save</button>
                                            </div>} */}
                                            </div>
                                        </div> : <div className='small-div'><span className='small-div_name'><h4 >PROPERTIES</h4></span><span><p className='small-div_icon' onClick={() => setPropsHide(true)}><img src="/card/images/down_arrow.svg" /></p></span></div>}
                                        {/* {LinkDocDetails?.length > 0 ? */}

                                        {((Parties && Parties.length > 0) || (Properties && Properties.length > 0)) && <div className='editindexInfo text-end'>
                                            <button className="next mb-3" onClick={() => UpdatePartyAndProps()}>Save</button>
                                        </div>}
                                    </div>




                                    {linkDocsHide ? <div>
                                        <div className='editindexInner mb-3'>

                                            <Row>
                                                <Col lg={6} md={6} xs={6}>
                                                    <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata'>Link Documents</h4></span></div>
                                                </Col>
                                                <Col lg={6} md={6} xs={6}>
                                                    <div className='small-div-main editpartyExpandcon text-end d-felx'>
                                                        <div className='icon-tooltip' onClick={() => AddLinkDocs()}>
                                                            <img src="/card/images/addlinkdoc.svg" /><span>Link Document</span>
                                                        </div>
                                                        <span >
                                                            <div className='small-div_icon' onClick={() => setLinkDocsHide(false)}>
                                                                <img src="/card/images/up_arrow.svg" />
                                                            </div>
                                                        </span>
                                                    </div>
                                                </Col>
                                            </Row>



                                            {/* <div>
                                                <div className='small-div-main editpartyExpandcon'><span className='small-div_name'><h4 className='indexPartydata'>Link Documents</h4></span>&nbsp; <span className='icon-tooltip' title="Add Link Document"><img src="/card/images/addlinkdoc.svg" height={10} width={10} onClick={() => AddLinkDocs()} /></span><span ><p className='small-div_icon' onClick={() => setLinkDocsHide(false)}><img src="/card/images/up_arrow.svg" /></p></span></div>
                                            </div> */}
                                            {/* <div><h4 className="crop-image-text">Link Document Details</h4><button className="next mb-3" onClick={() => AddLinkDocs()}>Add LinkDocs</button> </div> */}
                                            {LinkDocDetails && LinkDocDetails.length > 0 ? LinkDocDetails?.map((singleLinkDocDetails: any, index) => {
                                                return (
                                                    <div key={index} className="pageTableContainer editindexInner addpartyCon">
                                                        <Row className='editpartyExpandcon editlinkExpandcon mb-3'>
                                                            <Col lg={10} md={10} xs={10}>
                                                                <div className='small-div-main'><h4 className='linkText'>Link Document - {index + 1}</h4></div>
                                                            </Col>
                                                            {singleLinkDocDetails.addfrmTemp == 0 ?
                                                                <Col lg={2} md={2} xs={2} className='text-end'>
                                                                    <span><p className='text-end linkText justify-content-end' onClick={() => onHide("links", index)}>X</p></span>
                                                                </Col> :
                                                                <Col lg={2} md={2} xs={2} className='text-end'>
                                                                    <span><p className='text-end linkText justify-content-end' onClick={() => linkdocDeleteaction(singleLinkDocDetails)}><Image alt="Image" height={25} width={25} src="/card/images/delete-red.svg" /></p></span>
                                                                </Col>
                                                            }
                                                        </Row>
                                                        {/* // <div key={index} className="pageTableContainer m-4"> */}
                                                        <Row>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="SR_CODE" label={"C SR Code"} value={SelectedUpdateDetails.SR_CODE} maxLength={4} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} disabled={true} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="C_BNO" label={"C Book No."} value={singleLinkDocDetails.C_BNO} maxLength={1} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} disabled={false} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="DOCT_NO" label={"C Doct No."} value={SelectedUpdateDetails.DOCT_NO} maxLength={6} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} disabled={true} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="REG_YEAR" label={"C Reg Year"} value={SelectedUpdateDetails.REG_YEAR} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} disabled={true} maxLength={4} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="L_SRCD" label={"L SR Code"} value={singleLinkDocDetails.L_SRCD} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="L_BNO" label={"L Book No."} value={singleLinkDocDetails.L_BNO} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} maxLength={1} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="L_DOCTNO" label={"L Doct No."} value={singleLinkDocDetails.L_DOCTNO} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} maxLength={6} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="number" name="L_REGYEAR" label={"L Reg Year"} value={singleLinkDocDetails.L_REGYEAR} onChange={(e) => LinkDocDetailsOnchange(e, index)} splChar={false} maxLength={4} errorMessage={""} disabled={false} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="CODE" label={"Code"} maxLength={3} value={singleLinkDocDetails.CODE} onChange={(e) => LinkDocDetailsOnchange(e, index)} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="C_SCHNO" label={"C Schedule No."} maxLength={4} value={singleLinkDocDetails.C_SCHNO} onChange={(e) => LinkDocDetailsOnchange(e, index)} errorMessage={""} />
                                                            </Col>
                                                            <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="L_SCHNO" label={"L Schedule No."} maxLength={4} value={singleLinkDocDetails.L_SCHNO} onChange={(e) => LinkDocDetailsOnchange(e, index)} errorMessage={""} />
                                                            </Col>
                                                            {/* <Col lg={3} md={4} xs={12} className="mb-2">
                                                                <TableInputText type="text" name="R_DOCTNO" label={"R DoctNO"} value={singleLinkDocDetails.R_DOCTNO} onChange={(e) => LinkDocDetailsOnchange(e, index)} errorMessage={""} disabled={true} />
                                                            </Col> */}
                                                        </Row>
                                                    </div>
                                                )
                                            }) : <div className='no_data_index83'>No Link Documents Added</div>}
                                            {LinkDocDetails && LinkDocDetails.length > 0 && <div className='editindexInfo text-end'>
                                                <button className="next mb-3" onClick={() => UpdateLinkDocDetails()}>Save</button>
                                            </div>}
                                        </div>
                                    </div> : <div className='small-div'><span className='small-div_name'><h4 >LINK DOCUMENTS</h4></span><span ><p className='small-div_icon' onClick={() => setLinkDocsHide(true)}><img src="/card/images/down_arrow.svg" /></p></span></div>}
                                </div>
                                <div className='editindexContainer'>
                                    <div className='justify-content-end editindexInfo text-end mb-3'>
                                        <button onClick={FreezeDoc}>Freeze The Document</button>
                                        {/* <div className="next mb-3"  onClick={FreezeDoc}>Freeze The Document</div> */}
                                    </div>
                                </div>
                            </Container>
                            {/* <div className='justify-content-end editindexInfo' style={{ display: 'flex', gap: '10px' }}> */}

                        </div>
                    </div>
                </div>
                <div style={{ margin: '20px' }}>
                    {/* <pre>{JSON.stringify(SelectedUpdateDetails, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(Duties, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(Parties, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(Representatives, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(Properties, null, 2)}</pre> */}
                    {/* <pre>{JSON.stringify(LinkDocDetails, null, 2)}</pre> */}
                </div>
            </div>
        </div>
    )
}

export default UpdateEditDocument;




