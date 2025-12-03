import React, { useEffect, useMemo, useState } from 'react';
import Head from "next/head";
import TableInputText from '../../components/TableInputText';
import TableInputRadio from '../../components/TableInputRadio';
import { CallingAxios, ShowAlert, generateRandomString, CheckStorageData, Loading, Sort2 } from '../../GenericFunctions';
import Image from 'next/image';
import TableDropDown from '../../components/TableDropDown';
import { UseCallGetSearchParty, UseGetSROSearchResultDetails, UseGetSearchResultCount, getNameSearchDistrictDetails, getNameSearchSRODetailsByData } from '../../axios';
import { Col, Form, Row, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import CryptoJS from "crypto-js";

const SearchPage = () => {
    const [Captcha, setCaptcha] = useState({ value1: "", value2: "" });
    const initialDetails: any = { caseno: "", firno: "", surname: "", middlename: "", lastname: "", surnameSpell: "", middlenameSpell: "", lastnameSpell: "", searchType: "GEN", searchMadeBy: "", districtCode: "", districtName: "", sroCode: "", middlenameSpellCheck: 0, lastnameSpellCheck: 0, sroName: "" }
    // const [SearchDetails, setSearchDetails] = useState(initialDetails);
    const [SearchDetails, setSearchDetails] = useState({
        "caseno": "", // to auto fill add there value AB1234567890
        "firno": "", //AB1234567890
        "surname": "",  //pavan
        "middlename": "",  //kumar
        "lastname": "",  //a
        "surnameSpell": "",
        "middlenameSpell": "",
        "lastnameSpell": "",
        "searchType": "GEN",
        "searchMadeBy": "", //Kumar
        "districtCode": "", //07_1
        "sroCode": "", //715
        "middlenameSpellCheck": "", //1
        "lastnameSpellCheck": "", //1
        sroName: "", //GUNTUR (R.O.)
        districtName: "" //GUNTUR
    });
    const [DistrictList, setDistrictList] = useState([]);
    const [SROList, setSROList] = useState([]);
    //const navigate = useNavigate();
    const [SearchCountRsult, setSearchCountRsult] = useState<any>({});
    const [SearchSROResult, setSearchSROResult] = useState<any>({});
    const [SelectedSROCount, setSelectedSROCount] = useState<any>({});
    const [IsResultAvailable, setIsResultAvailable] = useState(false);
    const [IsSearchSROListAvailable, setIsSearchSROListAvailable] = useState(false);
    const [PartyList, setPartyList] = useState([]);
    //  const [PartyList, setPartyList] = useState(initialPartyList);
    const [selectAll, setSelectAll] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [LoginDetails, setLoginDetails] = useState<any>({})
    const router = useRouter();


    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            setLoginDetails(Memory[0]);
            ChangeCaptcha();
            CallGetDistrictDetails(Memory[0]);
        }
    }, []);

    const CallGetDistrictDetails = async (loginuser) => {
        let result = await CallingAxios(getNameSearchDistrictDetails());
        if (result.status) {
            let districtListData = [];
            if (loginuser.role != "SRO" && loginuser.role != "DR") {
                let allDist = { "DR_CD": "0", "DR_NAME": "ALL" };
                districtListData.push(allDist);
                districtListData = districtListData.concat(result.data);
            }
            else
                districtListData = result.data;
            setDistrictList(districtListData);
        }
        else {
            ShowAlert(false, "District list fetch failed", "");
        }
    }

    const CallGetSRODetails = async (DR: any) => {
        let sroArray = [];
        if (LoginDetails.role != "SRO" && LoginDetails.role != "DR") {
            let allSRO = { "SR_CD": 0, "SR_NAME": "ALL" };
            sroArray.push(allSRO);
        }
        if (DR == "0") {
            setSROList(sroArray);
        } else {
            let result = await CallingAxios(getNameSearchSRODetailsByData(DR));
            if (result.status) {
                sroArray = sroArray.concat(result.data);
                let list = [...sroArray];
                setSROList(list);
            }
            else {
                ShowAlert(false, "SRO list fetch failed", "");
            }
        }
    }

    const onChange = (event: any) => {
        let AddName = event.target.name;
        let AddValue = event.target.value;
        let TempDetails = { ...SearchDetails };
       
        if (AddName === "caseno" || AddName ===  "firno") {
            AddValue = AddValue.replace(/[^A-Z a-z0-9\()-/_,.]/g, '');
        }

        if (AddName == "districtCode") {
            TempDetails = { ...TempDetails, districtName: DistrictList.find(x => x.DR_CD == AddValue).DR_NAME, sroCode: "" }
            // TempDetails = { ...TempDetails, sroCode: "" }
            CallGetSRODetails(AddValue);
        }
        else if (AddName == "sroCode") {
            TempDetails = { ...TempDetails, sroName: SROList.find(x => x.SR_CD == AddValue).SR_NAME }
        }
        setSearchDetails({ ...TempDetails, [AddName]: AddValue });
    }

    const ChangeCaptcha = () => {
        let value = generateRandomString(6)
        setCaptcha({ ...Captcha, value1: value, value2: "" }) 
    }

    const OnSubmit = (e: any) => {
        e.preventDefault();
        if (Captcha.value1 != Captcha.value2) {
            ShowAlert(false, "Kindly Enter Correct Captcha", "");
            return ChangeCaptcha();
        }
        let caseNumber = SearchDetails.caseno;
        let firNumber = SearchDetails.firno;
        if(caseNumber.length>0){
            let firstLetter = caseNumber.charAt(0);
            let regexp = /^[A-Z]/;
            if (!regexp.test(firstLetter))
            {
                ShowAlert(false, "Kindly Enter valid Case number.", "");
                return false;
            }
        }

        if(firNumber.length>0){
            let firstLetter = firNumber.charAt(0);
            let regexp = /^[A-Z]/;
            if (!regexp.test(firstLetter))
            {
                ShowAlert(false, "Kindly Enter valid FIR number.", "");
                return false;
            }
        }
        
        CallSearchCount();
    }

    const CallSearchCount = async () => {
        let data = { ...SearchDetails, districtCode: SearchDetails.districtCode.split('_')[0], districtName: SearchDetails }
        let result = await CallingAxios(UseGetSearchResultCount(data));
        if (result.status) {
            setSearchCountRsult(result.data.data);
            CallSROSearch(result.data.data);
        }
        else {
            ShowAlert(false, "Search count fetch failed", "");
        }
    }

    const CallSROSearch = async (ReceivedResult: any) => {
        let data = {
            wrd: ReceivedResult.wrd,
            searchType: "GEN",
            searchMadeBy: ReceivedResult.searchMadeBy,
            districtCode: ReceivedResult.districtCode,
            sroCode: ReceivedResult.sroCode,
            districtName: ReceivedResult.districtName
        }
        let result = await CallingAxios(UseGetSROSearchResultDetails(data));
        if (result.status) {
            setSearchSROResult(result.data);
            setIsSearchSROListAvailable(true);
            // CallPartyDetails(result.data);
        }
        else {
            ShowAlert(false, "Search SRO details fetch failed", "");
        }
    }

    const CallPartyDetails = async (SRO: any) => {
        setSelectedSROCount(SRO);
        let sroCode = SRO.srocode;
        let docCount = SRO.doccount;
        let data = {
            wrd: SearchSROResult.wrd,
            searchType: "GEN",
            searchMadeBy: SearchSROResult.searchMadeBy,
            districtCode: SearchSROResult.districtCode,
            districtName: SearchSROResult.districtName,
            sroCode: sroCode,
            flg: "B",
            flag: 4,
            req_no: SearchSROResult.req_no,
            doccount: docCount,
            totDocCount: SearchSROResult.totDocCount,
            
        }
        let result = await CallingAxios(UseCallGetSearchParty(data));
        if (result.status) {
            let PartyResp: any = { ...result.data };
            let NewList: any = [];
            PartyResp.partyList.map((x: any) => { NewList.push({ ...x, selected: false }) })
            let finalList = PartyResp.partyList = Sort2(NewList, "regyear", true, 'desc');
            setPartyList(finalList);
            setIsResultAvailable(true);
        }
        else {
            ShowAlert(false, "Party Search details fetch failed", "");
        }
    }

    const ClearData = () => {
        setCaptcha({ value1: "", value2: "" });
        setIsResultAvailable(false);
        setIsSearchSROListAvailable(true);
    }

    const ClearSroSearchData = () => {
        //setCaptcha({ value1: "", value2: "" });
        ChangeCaptcha();
        //setCurrentView('sroSearch');
        setSearchDetails(initialDetails);
        setIsResultAvailable(false);
        setIsSearchSROListAvailable(false);
    }

    const OpenDoc = () => {
        Loading(true);
        let partyDocList = [];
        PartyList.map((Party, index) => {
            if (Party.selected == true) {
                partyDocList.push(Party.srocode + "~" + Party.docno + "~" + Party.regyear + "~" + (index + 1) + "~" + Party.book_no);
            }
        })
        Loading(false);
        if(partyDocList.length>0){
            let selectedGenerateData = {"partyList" : partyDocList, "searchSROResult":SearchSROResult, "selectedSROCount":SelectedSROCount};
            let key = "IGRS@1985$";
            //SaveGeneratedDetails(selectedGenerateData);
            const encJson = CryptoJS.AES.encrypt(JSON.stringify(selectedGenerateData), key).toString();
            localStorage.setItem("selectedGenerateData", encJson);
            setTimeout(() => {
                router.push({
                    pathname: '/NameSearch/SearchDetails',
                });
            }, 100);
        }
        else{
            ShowAlert(false, "Please select the party records.", "");
        }
       
    }
   
    const [currentPage, setCurrentPage] = useState(1);
    const [currentPageIndex, setCurrentPageIndex] = useState(1);
    const [PageSize, setPageSize] = useState(10);
    const totalPages = Math.ceil(PartyList.length / PageSize);
    const fetcheddata = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        setCurrentPageIndex(firstPageIndex);
        const lastPageIndex = firstPageIndex + PageSize;
        return PartyList.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, PartyList]);

    const OnChange = (event: any, index) => {
        let List = [...PartyList];
        let TempDetails = List[index];
        let AddName = event.target.name;
        let AddValue = event.target.value;
        const isChecked = event.target.checked;
        if (AddName == "selected") {
            TempDetails = { ...TempDetails, selected: isChecked }
        }
        else {
            TempDetails = { ...TempDetails, [AddName]: AddValue }
        } List[index] = { ...TempDetails };
        setPartyList(List);

    }
    // const OnChange = (e, index) => {
    //     const updatedPartyList = [...PartyList];
    //     updatedPartyList[index].selected = e.target.checked;
    //     setPartyList(updatedPartyList);
    //     const allSelected = updatedPartyList.every(party => party.selected);
    //     setSelectAll(allSelected);
    // };
    const handleSelectAll = (e) => {
        const isChecked = e.target.checked;
        const updatedPartyList = PartyList.map(party => ({ ...party, selected: isChecked }));
        setPartyList(updatedPartyList);
        setSelectAll(isChecked);
    };

    return (
        <>
            <div className="pageMainWrap innerpage searchInfo">
                <Head>
                    <title>Name Search</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                {!IsSearchSROListAvailable ?
                    <div className="mainWrapper">

                        <form className="otherMenuwrapperInner1" onSubmit={OnSubmit}>
                            <div className="acknowledgement">
                                <h4>Name Search</h4>
                            </div>
                            <div className='custom-shadow'>

                                <div className='main-content' style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                                    <div className='tabContainer partiesContainer' style={{ display: 'flex', flexDirection: 'row' }}>
                                        <div className='activeTabButton'>Agreement of Access<div></div></div>
                                        <div className='activeTabButton'>Search Document<div></div></div>
                                        <div className='inactiveTabButton slotButton' style={{ color: 'lightgray' }}>Search Result<div></div></div>
                                    </div>
                                </div>
                                <div className='searchnameInfo'>
                                    <div>
                                        <h4 className="text-center">Search By Name on All Documents</h4>
                                    </div>

                                    <Row>
                                        <Col lg={4} md={4}>
                                            <div>
                                                <TableInputText type={'text'} onChange={onChange} name={'caseno'} label={'Case No.'} required={true} value={SearchDetails.caseno.toUpperCase()} errorMessage={''} maxLength={100} minLength={10}/>
                                            </div>
                                        </Col>
                                        <Col>
                                            <Row>
                                                <Col lg={2} md={2}></Col>
                                                <Col lg={10} md={2}>
                                                    <div>
                                                        <TableInputText type={'text'} onChange={onChange} name={'firno'} label={'FIR No.'} required={true} value={SearchDetails.firno.toUpperCase()} errorMessage={''} maxLength={100} minLength={10}></TableInputText>
                                                    </div>
                                                </Col>
                                            </Row>

                                        </Col>
                                        <Col lg={4} md={4}></Col>
                                    </Row>
                                </div>

                                <div className='mainInfo'>
                                    <div className='mt-4 mb-4'>
                                        <h5>Enter words of the names in order :</h5>
                                    </div>
                                    <Row className='mb-4'>
                                        <Col lg={4} md={4}>
                                            <div>
                                                <TableInputText type={'text'} onChange={onChange} name={'surname'} required={true} label={'Surname OR First Name'} errorMessage={''} value={SearchDetails.surname} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()}></TableInputText>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Row>
                                                <Col lg={2} md={4}> <h5 className="crop-image-text">OR</h5></Col>
                                                <Col lg={10} md={4}> <div>
                                                    <TableInputText type={'text'} onChange={onChange} name={'surnameSpell'} label={'Spelled also as'} errorMessage={''} value={SearchDetails.surnameSpell} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()}></TableInputText>
                                                </div></Col>


                                            </Row>
                                        </Col>
                                        <Col lg={4} md={4}></Col>
                                    </Row>


                                    <Row className='mb-4'>
                                        <Col lg={4} md={4}>
                                            <div>
                                                <TableInputText type={'text'} onChange={onChange} required={true} name={'middlename'} label={'Middle Name'} errorMessage={''} value={SearchDetails.middlename} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()}></TableInputText>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Row>
                                                <Col lg={2} md={4}>  <h5 className="crop-image-text">OR</h5></Col>
                                                <Col lg={10} md={4}>  <div>
                                                    <TableInputText type={'text'} onChange={onChange} name={'middlenameSpell'} label={'Spelled also as'} errorMessage={''} value={SearchDetails.middlenameSpell} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()} ></TableInputText>
                                                </div></Col>


                                            </Row>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <div>
                                                <TableInputRadio defaultValue={SearchDetails.middlenameSpellCheck} required={true} options={[{ label: "Exact Match", value: 0 }, { label: "Wild Card", value: 1 }]} name={"middlenameSpellCheck"} onChange={onChange} keyName={"label"} keyValue={"value"} />
                                            </div>
                                        </Col>
                                    </Row>

                                    <Row className='mb-4'>
                                        <Col lg={4} md={4}>

                                            <div style={{ width: '100%' }}>
                                                <TableInputText type={'text'} onChange={onChange} required={false} name={'lastname'} label={'Last Name'} errorMessage={''} value={SearchDetails.lastname} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()}></TableInputText>
                                            </div>


                                        </Col>
                                        <Col lg={4} md={4}>
                                            <Row>
                                                <Col lg={2} md={4}>
                                                    <h5 className="crop-image-text">OR</h5>
                                                </Col>
                                                <Col lg={10} md={4}>
                                                    <div>
                                                        <TableInputText type={'text'} onChange={onChange} name={'lastnameSpell'} label={'Spelled also as'} errorMessage={''} value={SearchDetails.lastnameSpell} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false} onPaste={(e) => e.preventDefault()}></TableInputText>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col lg={4} md={4}>
                                            <div>
                                                <TableInputRadio defaultValue={SearchDetails.lastnameSpellCheck} required={true} options={[{ label: "Exact Match", value: 0 }, { label: "Wild Card", value: 1 }]} name={"lastnameSpellCheck"} onChange={onChange} keyName={"label"} keyValue={"value"} />
                                            </div>
                                        </Col>
                                    </Row>


                                    <Row className='mt-4 mb-4'>
                                        <Col lg={4} md={4}>

                                            <div style={{ width: '100%' }}>
                                                <TableDropDown required={true} onChange={onChange} options={DistrictList} name={"districtCode"} keyName={"DR_NAME"} label={"Select District"} errorMessage={""} keyValue={"DR_CD"} value={SearchDetails.districtCode} />

                                            </div>
                                        </Col>

                                        <Col lg={4} md={4}>
                                            <Row>
                                                <Col lg={2} md={2}></Col>
                                                <Col lg={10} md={2}>
                                                    <div style={{ width: '100%' }}>
                                                        <TableDropDown required={true} onChange={onChange} options={SROList} name={"sroCode"} keyName={"SR_NAME"} label={"Select SRO Office"} errorMessage={""} keyValue={"SR_CD"} value={SearchDetails.sroCode} />
                                                    </div>
                                                </Col>
                                            </Row>



                                        </Col>
                                        <Col lg={4} md={4}></Col>
                                    </Row>


                                    <div>
                                        <Row>
                                            <Col lg={4} md={6}>
                                                <div>
                                                    <TableInputText type={'text'} onChange={onChange} name={'searchMadeBy'} label={'Search Made By (Applicant Name)'} value={SearchDetails.searchMadeBy} required={true} errorMessage={''} maxLength={40} txtNum={false} dot={false} allowNeg={false} splChar={false} allowFSlash={false}></TableInputText>
                                                </div>
                                            </Col>
                                            <Col lg={6} md={6}>
                                                <Row>
                                                    <div className='d-flex capthaaInfomain'>
                                                        <Col className="captchSpacing" lg={6} md={6}>
                                                            <div className='d-flex'>
                                                                <h5 className="crop-image-text" style={{ fontSize: "1.15rem" }}>Enter Captcha :</h5>
                                                                <Image alt="Image" height={1} width={30} src='/card/images/refresh.png' onClick={() => { ChangeCaptcha() }} className='capthaImg' />
                                                                {/* <div className='capthaValue mx-2'>{Captcha.value1}</div> */}
                                                                <div className='captcha-container mx-2'>{Captcha.value1}</div>
                                                            </div>
                                                        </Col>
                                                        <Col lg={6} md={6}>
                                                            <TableInputText onPaste={(e) => e.preventDefault()} type={'text'} value={Captcha.value2} onChange={(e) => setCaptcha({ ...Captcha, value2: e.target.value })} name={''} label={'Enter Captcha'} maxLength={6} errorMessage={''} />
                                                        </Col>
                                                    </div>
                                                </Row>
                                            </Col>
                                            <Col lg={2} md={6}></Col>
                                        </Row>
                                    </div>
                                </div>

                                <div className='text-end' style={{ width: "60%", marginLeft: "29rem" }} ><button className='digital-sign-btn-enable '>SUBMIT</button>
                                </div>
                            </div>
                            {/* <pre>{JSON.stringify(Captcha, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(SearchDetails, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(SearchCountRsult, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(SearchSROResult, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(PartyDetails?.partyList?.length, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(DistrictList, null, 2)}</pre> */}
                            {/* <pre>{JSON.stringify(SROList, null, 2)}</pre> */}
                        </form>
                    </div>



                    :
                    !IsResultAvailable ?
                        <div style={{ width: '100%' }}>
                            {/* <pre>{JSON.stringify(SearchSROResult, null, 2)}</pre> */}
                            <div className="card p-4 mx-auto mt-5 rounded-3 mb-lg-0 mb-md-3 fw-semibold border-0 shadow shadow-1"
                                style={{
                                    maxWidth: "85rem",
                                    background:
                                        "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))",
                                    fontWeight: 600,
                                }}
                            >
                                {/* <button className='digital-sign-btn-enable' style={{ width: '200px', alignSelf: 'flex-end' }} onClick={ClearData}>Back</button> */}
                                <div className="row text-dark mt-3  border-dark pb-3 ms-1 me-1">
                                    <h6 className=" w-100 text-white text-center border-dark pb-3 p-3 fs-5" style={{ backgroundColor: "#274c77", color: "white" }}>SRO SEARCH DETAILS</h6>
                                    <Form>
                                        <div className="row">                                            
                                                <div className="col-md-6">
                                                    <label className="form-label">
                                                        SEARCH BY : <span className="text-danger fs-6 fw-bold"> {SearchSROResult?.searchMadeBy}</span>
                                                    </label>

                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">
                                                        REQUEST NO : <span className="text-danger fs-6 fw-bold">{SearchSROResult?.req_no}</span>
                                                    </label>

                                                </div>
                                                </div>
                                                <div className='row'>
                                                <div className='col-md-6'>
                                                    <label className="form-label">
                                                        SEARCH WORD : <span className="text-danger fs-6 fw-bold"> {SearchSROResult?.wrd}</span> are <span className="text-danger fs-6 fw-bold"> ({SearchCountRsult?.count})</span>
                                                    </label>
                                                </div>
                                                <div className='col-md-6'>
                                                    <label className="form-label">
                                                        SELECTED SRO : <span className="text-danger fs-6 fw-bold"> {SearchDetails.sroName}</span>, SRO Code: <span className="text-danger fs-6 fw-bold"> {SearchDetails.sroCode}</span>  are <span className="text-danger fs-6 fw-bold"> ({SearchSROResult?.totDocCount})</span>
                                                    </label>
                                                </div>
                                                {/* <div>
                                                    <label className="form-label">
                                                        Total Time Taken :<span className="text-danger fs-6 fw-bold"> ({SearchSROResult?.takenTime}) Seconds</span>
                                                    </label>
                                                </div> */}
                                           
                                        </div>
                                    </Form>
                                </div>


                                {/* <div className="table-scroll"> */}
                                <div>
                                    <Row>
                                        <Col lg={12}>
                                            <div className="table-responsive ">
                                                <Table bordered striped className="TableviewData  table-striped-blue">
                                                    <thead style={{ backgroundColor: "#274c77", color: "white" }}>
                                                        <tr className="text-left pb-2">
                                                            <th className="text-center pb-2">S No.</th>
                                                            <th className="text-center pb-2">District Name</th>
                                                            <th className="text-center pb-2">SRO Name</th>
                                                            <th className="text-center pb-2">Number of Documents</th>
                                                            <th className="text-center pb-2">Action</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {SearchSROResult?.sroList?.map((SRO: any, index: number) => {
                                                            return (
                                                                <tr key={index} className="text-center">
                                                                    <td>{index + 1}</td>
                                                                    <td>{SearchDetails.districtName}</td>
                                                                    <td>{SRO.sroname}</td>
                                                                    <td>{SRO.doccount}</td>
                                                                    <td><button className='digital-sign-btn-enable' onClick={() => { CallPartyDetails(SRO) }}>NEXT</button></td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                                <button className='digital-sign-btn-enable' style={{ width: '100px', alignSelf: 'flex-end' }} onClick={ClearSroSearchData}>BACK</button>

                            </div>
                        </div>
                        : <div style={{ width: '100%' }}>
                            {/* <pre>{JSON.stringify(PartyList,null,2)}</pre> */}
                            <div className="card p-4 mx-auto mt-5 rounded-3 mb-lg-0 mb-md-3 fw-semibold border-0 shadow shadow-1"
                                style={{
                                    maxWidth: "85rem",
                                    background:
                                        "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))",
                                    fontWeight: 600,
                                }}
                            >
                                {/* <button className='digital-sign-btn-enable' style={{ width: '200px', alignSelf: 'flex-end' }} onClick={ClearData}>BACK</button> */}

                                <div className="row text-dark mt-3  border-dark pb-3 ms-1 me-1">
                                    <h6 className=" w-100 text-white text-center border-dark pb-3 p-3 fs-5" style={{ backgroundColor: "#274c77", color: "white" }}>PARTY SEARCH DETAILS</h6>
                                    <Form>
                                        <div className="row">
                                            
                                                <div className="col-md-6">
                                                    <label className="form-label">
                                                        SEARCH BY : <span className="text-danger fs-6 fw-bold"> {SearchSROResult?.searchMadeBy}</span>
                                                    </label>

                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">
                                                        REQUEST NO : <span className="text-danger fs-6 fw-bold"> {SearchSROResult?.req_no}</span>
                                                    </label>

                                                </div>
                                                </div>
                                                <div className='row'>
                                                <div className='col-md-6'>
                                                    <label className="form-label">
                                                        SEARCH WORD : <span className="text-danger fs-6 fw-bold"> {SearchSROResult?.wrd}</span> are  <span className="text-danger fs-6 fw-bold">  ({SearchCountRsult?.count})</span>
                                                    </label>
                                                </div>
                                                <div className='col-md-6'>
                                                    <label className="form-label">
                                                        SELECTED SRO : <span className="text-danger fs-6 fw-bold"> {SelectedSROCount.sroname}</span>, SRO Code: <span className="text-danger fs-6 fw-bold"> {SelectedSROCount.srocode}</span> are <span className="text-danger fs-6 fw-bold"> ({SelectedSROCount?.doccount})</span>
                                                    </label>
                                                </div>
                                                {/* <div>
                                                    <label className="form-label">
                                                        Total Time Taken :<span className="text-danger fs-6 fw-bold"> ({SearchSROResult?.takenTime}) Seconds</span>
                                                    </label>
                                                </div> */}
                                            
                                        </div>
                                    </Form>

                                </div>


                                {/* <div className="table-scroll"> */}
                                <div>
                                    <Row>
                                        <Col lg={12}>
                                            <div className="table-responsive" >
                                                <Table bordered striped className="TableviewData nameSerachTable">
                                                    <thead style={{ backgroundColor: "#274c77", color: "white", position: 'sticky', top: 0, zIndex: 4 }}>
                                                        <tr>
                                                            <th className="text-center pb-2">
                                                                <input
                                                                    type="checkbox"
                                                                    onChange={handleSelectAll}
                                                                    checked={selectAll}
                                                                />
                                                                 Select
                                                            </th>
                                                            <th className=" pb-2">S No.</th>
                                                            <th className=" pb-2">Party Name</th>
                                                            <th className=" pb-2">Relation Code</th>
                                                            <th className=" pb-2">Relation Name</th>
                                                            <th className=" pb-2">Doc No/Year</th>
                                                            <th className=" pb-2">[Schedule]/Book No</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {fetcheddata.map((Party: any, index: number) => {
                                                            return (
                                                                <tr key={index} className="text-left">
                                                                    <td>
                                                                        <input
                                                                            type="checkbox"
                                                                            name="selected"
                                                                            onChange={(e: any) => OnChange(e, (currentPageIndex + index))}
                                                                            checked={Party.selected}
                                                                        />
                                                                    </td>
                                                                    <td>{(currentPageIndex + index + 1)}</td>
                                                                    <td>{Party.partynames}</td>
                                                                    <td>{Party.relcode}</td>
                                                                    <td>{Party.relname}</td>
                                                                    <td>{Party.docno}/{Party.regyear}</td>
                                                                    <td>[{Party.scno}]/{Party.book_no}</td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </Table>

                                                <div className="pagination d-flex align-items-center justify-content-end">
                                                    <div className="paginationMain mb-4">
                                                        <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                                            <li className="PageItems">
                                                                Items per page:{" "}
                                                                <select className='text-center'
                                                                    value={PageSize}
                                                                    onChange={(e) => {
                                                                        setPageSize(Number(e.target.value));
                                                                        setCurrentPage(1);
                                                                    }}
                                                                >
                                                                    {[10, 20, 30, 40, 50].map((pageSize) => (
                                                                        <option key={pageSize} value={pageSize}>
                                                                            {pageSize}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </li>
                                                            <li className="pagesList ms-3 mb-3">
                                                                <a className="page-link">
                                                                    Page {currentPage} of {Math.ceil(PartyList.length / PageSize)}
                                                                </a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className='paginationMain d-flex ms-3 mb-3'>
                                                        <ul className='pagination d-flex'>
                                                            <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)}
                                                            // disabled={currentPage === 1}
                                                            >
                                                                <a className="page-link mb-2"  >
                                                                    <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                                                </a>
                                                            </li>
                                                            <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                                                            // disabled={currentPage === totalPages}
                                                            >
                                                                <a className="page-link mb-4 ms-2">
                                                                    <Image alt='Image' width={12} height={18} src="/card/images/pagination-next.jpg" />
                                                                </a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>


                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'right', alignItems: 'center', flexDirection: 'row', gap: '20px' }}>
                                    <button className='digital-sign-btn-enable' style={{ width: '100px', alignSelf: 'flex-end', top: '50px', }} onClick={ClearData}>BACK</button>
                                    <button className='digital-sign-btn-enable' style={{ width: '100px', alignSelf: 'flex-end' }} onClick={OpenDoc}>SUBMIT</button>
                                </div>
                            </div>
                        </div>
                }
            </div >
        </>
    )
}

export default SearchPage;