import React, { useEffect, useState, useMemo } from "react";
import { Button, Card, Col, Container, Form, Row, Table } from "react-bootstrap";
import { CallingAxios, Sort, ShowAlert } from "../../GenericFunctions";
import { UseGetSROListbyDR, getAuditDeatils, getTopNdocuments, getAuditTopNDocumentsDetailData, getTopNselecteddocument, getDocnature, getPdfDocumentDetails, getDistrictDetails, getVillageDetailsAPI, getBycriteriaData, getNaturedoclistData, getSelectedDocumentDetails, getTopSelectedDocs, usegetauditSRlist } from "../../axios";
import { useRouter } from "next/router";
import Head from "next/head";
import TableInputText from '../../components/TableInputText';
import moment from 'moment';
import Image from "next/image";
import { PopupAction } from '../../redux/commonSlice';
import { useAppDispatch } from '../../redux/hooks';
import TableInputRadio from '../../components/TableInputRadio';
import TableDropDown from '../../components/TableDropDown';
import TableSelectDate from '../../components/TableSelectDate';
import { Loading } from "../../GenericFunctions";
import TableText from '../../components/TableText';
import TableDropdownSRO from "../../components/TableDropdownSRO";


const AuditRemarks = () => {
    const router = useRouter();
    const [auditFileNo, setAuditFileNo] = useState('');
    const [subRegister, setSubRegister] = useState('');
    const [auditFileNoError, setAuditFileNoError] = useState('');
    const [subRegisterError, setSubRegisterError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [drcode, setDrcode] = useState('');
    const [srolist1, setSrolist1] = useState([]);
    const [srolist, setSrolist] = useState([]);

    const [auditdata, setAuditdata] = useState([]);
    const [natureradiodata1, setnatureradiodata1] = useState({ nature: "All" });
    const [filteredAuditData, setFilteredAuditData] = useState([]);

    const [documentdetails, setDocumentdetails] = useState([]);

    const [inputValues, setInputValues] = useState({});
    const [countValue, setCountValue] = useState('')
    const [fetchdataOne, setFetchDataOne] = useState([]);

    const [fetchdataTwo, setFetchDataTwo] = useState([]);
    const [show, setshow] = useState({
        show1: true,
        show2: false,
        show3: false,
        show4: false
    });
    const [selectAllChecked, setSelectAllChecked] = useState(false);
    const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);


    const [documentButtonClicked, setDocumentButtonClicked] = useState(false);
    const dispatch = useAppDispatch();
    const ShowAlert = (type, message) => { dispatch(PopupAction({ enable: true, type: type, message: message })); }
    const [districts, setDistricts] = useState([]);
    // const [srolist, setSrolist] = useState([]);
    const [villagelist, setVillagelist] = useState([]);
    const [villagedata, setVillagedata] = useState({ village: "All Villages" });
    const [ruralurbandata, setRuralurbandata] = useState({ ruralurbantype: "All" });
    const [inputtext, setinputtext] = useState({ inputfield: "" });
    const [localbodydata, setLocalbodydata] = useState({ localbody: "All Local Bodies" });
    const [natureradiodata, setnatureradiodata] = useState({ nature: "All" });
    const [villagedropdown, setVillagedropdown] = useState([]);
    const [localbodydropdown, setLocalbodydropdown] = useState([]);

    const [pageObj, setPageObj] = useState({
        district: "",
        districtName: "",
        vilageName: "",
        sroName: "",
        sro: "",
        village: "",
        localbody: "",
        urban: "",
        rural: "",
        natureofdoc: "",
        Maj: '',
        Majcode: '',
    });

    const [showdefaultDetails, setShowdefaultDetails] = useState(true);
    const [showTable, setShowTable] = useState(false);
    const [showFinaltable, setshowFinaltable] = useState(false);
    const [shownatureofDoc, setShownatureofDoc] = useState(false);
    const [showlandtype, setshowlandtype] = useState(false);

    const [specificvillage, setSpecificvillage] = useState(false);
    const [showradio, setshowradio] = useState(false);
    const [specificlocalbody, setSpecificlocalbody] = useState(false);
    const [finalData, setFinalData] = useState([]);

    const [dropdownData, setdropdownData] = useState([]);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [Maj, setMaj] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            Loading(true);
            try {
                // Fetch district details
                let districtResult = await getDistrictDetails();
                if (!districtResult.status) {
                    setPageObj(prev => ({ ...prev, district: districtResult.DR_NAME }));
                    ShowAlert(false, districtResult.message);
                } else {
                    const districtData = districtResult.data.map(item => ({
                        id: item.DR_CD,
                        name: item.DR_NAME
                    }));
                    setDistricts(districtData);
                }


                // Fetch SRO list if district is available
                if (pageObj.district) {
                    let sroResult = await UseGetSROListbyDR(pageObj.district);
                    console.log(sroResult, "sroResult");

                    if (!sroResult.status) {
                        ShowAlert(false, sroResult.message);
                        setSrolist1([]);
                    } else {
                        const sroData = sroResult.data.map(item => ({
                            id: item.SR_CD,
                            name: item.SR_NAME
                        }));
                        setSrolist1(sroData);
                    }
                }
                console.log(srolist1, 'srolist');

                // Fetch village details if SRO is available
                if (pageObj.sro) {
                    console.log(pageObj, 'page');

                    let villageResult = await getVillageDetailsAPI(pageObj.sro);
                    if (!villageResult.status) {
                        ShowAlert(false, villageResult.message);
                        setVillagelist([]);
                    } else {
                        const villageData = villageResult.data.map(item => ({
                            id: item.VILLAGE_CODE,
                            name: item.VILLAGE_NAME
                        }));
                        setVillagelist(villageData);
                    }
                }


                let docNatureResult = await CallingAxios(getDocnature());
                if (!docNatureResult.status) {
                    ShowAlert(false, docNatureResult.message);
                } else {
                    const docNatureData = docNatureResult.data.map(item => ({
                        id: item.TRAN_MAJ_CODE,
                        name: item.TRAN_DESC
                    }));
                    setMaj(docNatureData);
                }


                if (pageObj.Maj) {
                    let natureDocResult = await CallingAxios(getNaturedoclistData(pageObj.Maj));
                    if (!natureDocResult.status) {
                        ShowAlert(false, natureDocResult.message);
                        setdropdownData([]);
                    } else {
                        const natureDocData = natureDocResult.data.map(item => ({
                            id: item.TRAN_MIN_CODE,
                            name: item.TRAN_DESC
                        }));
                        setdropdownData(natureDocData);
                    }
                }


                const loginDetails = localStorage.getItem("loginDetails");
                if (loginDetails) {
                    const data = JSON.parse(loginDetails);
                    setDrcode(data);
                    await callGetSROList(data.DR_CD);
                    await getAuditDetailsData(data.DR_CD);
                }
            } catch (error) {
                console.error(error);
            } finally {
                Loading(false);
            }
        };

        fetchData();

        fetchAuditData();
    }, [pageObj.district, pageObj.sro, pageObj.Maj]);

    const RadiovillageOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...villagedata }
        setVillagedata({ ...tempDetails, [addName]: addValue });
        setSpecificvillage(!specificvillage)
    }



    const RadiolocalbodyOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...localbodydata }
        setLocalbodydata({ ...tempDetails, [addName]: addValue });
        setSpecificlocalbody(!specificlocalbody)
    }
    // const handleSubmit = async (event: any, type: any) => {
    //     setShowdefaultDetails(false);
    //     setShowTable(true)
    // }
    const handleSubmit = () => {
        setshow({ ...show, show4: false })

        if (!pageObj.district) {
            ShowAlert(false, "Please select the District Details")
        }
        else if (!pageObj.sro) {
            ShowAlert(false, "Please select the SRO Details")
        }
        else if (!fromDate) {
            ShowAlert(false, "Please select From Date")
        }
        else if (!toDate) {
            ShowAlert(false, "Please select To Date")
        }
        else {
            setShowdefaultDetails(false)
            setShowTable(true)
            // setshow({...show, show4:false})


        }
    }
    // const handleonclickSubmit = async (event: any, type: any) => {
    const handleonclickSubmit = () => {
        if (specificvillage && pageObj.village === '') {
            ShowAlert(false, 'Please select the village ');
        }
        else if (specificlocalbody && pageObj.localbody == '') {
            ShowAlert(false, 'Please select the localbody ');
        }
        else {
            setShowdefaultDetails(false);
            setShowTable(false);
            setshowlandtype(true)
        }
    }

    const RadioUrbanRuralOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...ruralurbandata }
        setRuralurbandata({ ...tempDetails, [addName]: addValue });
    }

    const RadioNatureofdocOnchange = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        let tempDetails = { ...natureradiodata }
        setnatureradiodata({ ...tempDetails, [addName]: addValue });
    }

    const OnclicknatureofDocument = async () => {
        setShownatureofDoc(true);
        // show.show4(false);
        setshow({ ...show, show4: false })

    }
    const handleBack2 = () => {
        if (shownatureofDoc) {
            setPageObj({ ...pageObj, Maj: '', Majcode: '' })
            setFormData({ ...formData, ward: '', block: '', chargeablevalue1: '', chargeablevalue2: '' })
            setShowTable(false)
            setShowdefaultDetails(false)
            setshowlandtype(true);
            setShownatureofDoc(false);
            setshowFinaltable(false)
        }
        else {
            setShowTable(true)
            setShowdefaultDetails(false)
            setshowlandtype(false);
            setShownatureofDoc(false);
            setshowFinaltable(false)
        }
    }
    const handleBack4 = () => {
        setShowdefaultDetails(false)
        setshowlandtype(true);
        setShownatureofDoc(true);
        setshowFinaltable(false)
    }

    const [formData, setFormData] = useState({ ward: '', block: '', chargeablevalue1: '', chargeablevalue2: '' });

    const onChange = (event) => {
        const TempDetails = { ...formData };
        // let addName = event.target.name;
        // let addValue = event.target.value;
        const { name, value } = event.target;
        // console.log(name);
        const isNumericField = ["chargeablevalue1", "chargeablevalue2"].includes(name);
        // console.log(/^[A-Za-z\s\-,.#/\-!?]*$/.test(value));
        const numericValue = isNumericField ? /^\d*$/.test(value) ? value : formData[name] : value;
        // const isObjectiveField = ["ward", "block"].includes(name);
        // const objectiveValue = isObjectiveField ? /^[A-Za-z0-9\s.,#\-_|\\\/]*$/.test(value) ? value : formData[name] : value;
        setFormData({ ...TempDetails, [name]: numericValue });
    };
    const [fetchdata, setFetchData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [PageSize, setPageSize] = useState(5);
    const totalPages = Math.ceil(finalData.length / PageSize);
    const fetcheddata = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return finalData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, PageSize, finalData]);


    let landType = "";
    if (ruralurbandata.ruralurbantype.endsWith('Urban')) {
        landType = ruralurbandata.ruralurbantype.slice(0, -4);
    }
    else if (ruralurbandata.ruralurbantype.endsWith('Rural')) {
        landType = ruralurbandata.ruralurbantype.slice(0, -4);
    }

    let villCode;
    if (villagedata.village === "All Villages") {
        villCode = "A";
    } else {
        villCode = pageObj.village;
    }

    let locCode;
    if (localbodydata.localbody === "All Local Bodies") {
        locCode = "A";
    } else {
        locCode = pageObj.localbody;
    }

    const handlefinalsubmit = async () => {
        let data = {
            srocode: pageObj.sro,
            natureCode: pageObj.Maj + pageObj.Majcode,
            landType: landType,
            landCode: pageObj.urban || pageObj.rural,
            fromCharge: formData.chargeablevalue1,
            toCharge: formData.chargeablevalue2,
            locCode: locCode,
            ward: formData.ward,
            blockno: formData.block,
            fromDate: fromDate,
            toDate: toDate,
            villCode: villCode,

        };

        if (
            natureradiodata.nature === 'All' &&
            (formData.ward === '' ||
                formData.block === '' ||
                formData.chargeablevalue1 === '' ||
                formData.chargeablevalue2 === '')
        ) {
            ShowAlert(false, 'Please select all Details');
        } else if (
            natureradiodata.nature === 'Specific' &&
            (pageObj.Maj === '' ||
                pageObj.Majcode === '' ||
                formData.ward === '' ||
                formData.block === '' ||
                formData.chargeablevalue1 === '' ||
                formData.chargeablevalue2 === '')
        ) {
            ShowAlert(false, 'Please select all Details');
        } else {
            try {
                setShowTable(false);
                setshowlandtype(false);
                setShownatureofDoc(false);
                setshowFinaltable(true);
                const result = await CallingAxios(getBycriteriaData(data));
                if (result.status && result.data.length > 0) {
                    setFinalData(result.data);
                } else {
                    setFinalData([])
                }
            } catch (error) {
                console.error('Error in Axios call:', error);
            }
        }
    };
    const callGetSROList = async (drCode) => {
        try {
            const response = await CallingAxios(usegetauditSRlist(drCode));

            if (response.status) {
                setSrolist(response.data);
            }
        } catch (error) {
            console.error('Error fetching SRO list:', error);
        }
    };

    const getAuditDetailsData = async (drCode) => {
        try {
            const response = await CallingAxios(getAuditDeatils(drCode, '', ''));

            if (response.status) {
                const filteredData = response.data.filter(item => item.STATUS === 'N');
                setAuditdata(response.data);
            }
        } catch (error) {
            console.error('Error fetching audit data:', error);
        }
    };


    const handlesubmitForm = (e) => {
        setshow({ ...show, show4: false })
        e.preventDefault();
        if (!auditFileNo) {
            setAuditFileNoError('Please select an Audit File No.');
        } else {
            setAuditFileNoError('');
        }
        if (!subRegister) {
            setSubRegisterError('Please select a Sub Register.');
        } else {
            setSubRegisterError('');
        }
        if (auditFileNo && subRegister) {
            setSubmitted(true);

            const filteredData = auditdata.filter(item => item.IAR_NUMBER === auditFileNo && item.SR_NAME === subRegister);
            setFilteredAuditData(filteredData);
            if (filteredData.length > 0) {
                getTopNdocumentsDetails(filteredData)
                setshowradio(true);
            }
        }
    };

    const handleAuditFileNoChange = (value) => {
        setAuditFileNo(value);

        const associatedSubRegister = auditdata.find(item => item.IAR_NUMBER === value)?.SR_NAME || '';
        setSubRegister(associatedSubRegister);
    };

    const handleAuditDataClick = (iarNumber) => {

        setAuditFileNo(iarNumber);

        const associatedSubRegister = auditdata.find(item => item.IAR_NUMBER === iarNumber)?.SR_NAME || '';
        setSubRegister(associatedSubRegister);
    };
    const getTopNdocumentsDetails = async (filteredData) => {
        try {


            const resultdata = {
                sroCode: filteredData[0].SR_CODE,
                fromdate: new Date(filteredData[0].FROM_AUDIT_PERIOD).toLocaleDateString('en-GB'),
                todate: new Date(filteredData[0].TO_AUDIT_PERIOD).toLocaleDateString('en-GB')
            };

            const response = await CallingAxios(getTopNdocuments(resultdata));
            console.log(response, "ydaajdhaudyau")

            if (response.status) {
                setDocumentdetails(response.data);
            }
        } catch (error) {
            console.error('Error fetching audit data:', error);
        }
    };
    const handleInput = (e, index) => {
        const { name, value } = e.target;
        if (/^\d*$/.test(value) || value === '') {
            setInputValues(prevState => ({
                ...prevState,
                [index]: {
                    ...prevState[index],
                    [name]: value
                }
            }));
        }
    };
    //fetchdataOne
    const [currentPage1, setCurrentPage1] = useState(1);
    const [PageSize1, setPageSize1] = useState(5);
    const totalPages1 = Math.ceil(fetchdataOne?.length / PageSize1);
    const fetcheddata1 = useMemo(() => {
        const firstPageIndex1 = (currentPage1 - 1) * PageSize1;
        const lastPageIndex1 = firstPageIndex1 + PageSize1;
        return fetchdataOne?.slice(firstPageIndex1, lastPageIndex1);
    }, [currentPage1, PageSize1, fetchdataOne]);
    console.log(fetcheddata1, "adguadjadua")
    //fetchdataTwo
    const [currentPage2, setCurrentPage2] = useState(1);
    const [PageSize2, setPageSize2] = useState(5);
    const totalPages2 = Math.ceil(fetchdataTwo.length / PageSize2);
    const fetcheddata2 = useMemo(() => {

        const firstPageIndex2 = (currentPage2 - 1) * PageSize2;
        const lastPageIndex2 = firstPageIndex2 + PageSize2;
        return fetchdataTwo.slice(firstPageIndex2, lastPageIndex2);
    }, [currentPage2, PageSize2, fetchdataTwo]);
    console.log(fetcheddata2, "fetcheddata2");


    const handleDocuments = async (item, index) => {

        setDocumentButtonClicked(true);
        try {
            if (((item.COUNT / 2) >= inputValues[index].inputValues) && inputValues[index].inputValues) {
                setCountValue(inputValues[index].inputValues)
                let data = {
                    SR_CODE: filteredAuditData[0].SR_CODE,
                    FROM_DATE: new Date(filteredAuditData[0].FROM_AUDIT_PERIOD).toLocaleDateString('en-GB'),
                    TO_DATE: new Date(filteredAuditData[0].TO_AUDIT_PERIOD).toLocaleDateString('en-GB'),
                    ROWS: inputValues[index].inputValues,
                    IAR_NUMBER: filteredAuditData[0].IAR_NUMBER
                };
                localStorage.setItem('documents', JSON.stringify(data))
                const param = 'true';
                localStorage.setItem("param", param)

                const result = await CallingAxios(getAuditTopNDocumentsDetailData(data));
                if (result.status) {
                    if (result.data.length > 0) {


                        setFetchDataOne(result.data);
                        setshow({
                            ...show,
                            show1: false,
                            show2: false,
                            show3: true
                        })
                    }
                    else {
                        ShowAlert(false, "No data found");
                        setFetchDataOne([]);
                    }
                } else {
                    ShowAlert(false, result.message);
                    setFetchDataOne([]);
                }
            } else {
                ShowAlert(false, "Number should not be greater than the 50% of resulted documents");
            }
        } catch (error) {
            console.error("Error fetching Top N Document details:", error);
            ShowAlert(false, error.message);
            setFetchDataOne([]);
        }
    }
    const handleSelectAllChange = (e) => {
        const isChecked = e.target.checked;
        setSelectAllChecked(isChecked);
        // const updatedSelectedCheckboxes = fetchdataOne.map(() => isChecked);
        const updatedSelectedCheckboxes = [];
        for (let i = 1; i <= totalPages1; i++) {
            updatedSelectedCheckboxes[i] = Array(PageSize1).fill(isChecked);
        }
        setSelectedCheckboxes(updatedSelectedCheckboxes);
    };



    const handleCheckboxChange = (index) => {
        console.log(selectedCheckboxes, "88888888888888888888888");
        const updatedSelectedCheckboxes = [...selectedCheckboxes];
        const currentpageselected = updatedSelectedCheckboxes[currentPage1] || [];
        currentpageselected[index] = !currentpageselected[index];
        updatedSelectedCheckboxes[currentPage1] = currentpageselected;
        console.log(updatedSelectedCheckboxes, "999999999999999999999999");
        setSelectedCheckboxes(updatedSelectedCheckboxes);


    };


    const handleSubmitData = async () => {
        try {
            let selectedData = [];


            Object.keys(selectedCheckboxes).forEach(page => {
                const pageIndex = parseInt(page);
                const startIndex = (pageIndex - 1) * PageSize1;


                if (Array.isArray(selectedCheckboxes[page])) {
                    selectedCheckboxes[page].forEach((isSelected, index) => {
                        if (isSelected && fetchdataOne[startIndex + index]) {
                            selectedData.push(fetchdataOne[startIndex + index]);
                        }
                    });
                }
            });

            console.log(selectedData, 'ppp');


            let responseArray = selectedData.map((dataItem) => {
                const data = {
                    SR_CODE: dataItem.SR_CODE,
                    REG_YEAR: dataItem.RYEAR,
                    RDOCT_NO: dataItem.RDOCT_NO,
                    BOOK_NO: dataItem.BOOK_NO
                }
                return CallingAxios(getTopSelectedDocs(data));
            });


            let responses = await Promise.all(responseArray);

            let dataArray = [];
            for (let i = 0; i < responses.length; i++) {
                try {
                    if (responses[i].data && responses[i].data.length > 0) {
                        dataArray.push(...responses[i].data);
                    }
                } catch (error) {
                    console.error(`Error processing response data for index ${i}:`, error);
                }
            }

            console.log(dataArray.length);

            if (dataArray.length > 0) {
                let checkboxArray = [];
                console.log(selectedCheckboxes, 'checkbox');
                for (let i = 1; i < selectedCheckboxes.length; i++) {
                    try {
                        if (selectedCheckboxes[i] && selectedCheckboxes[i].length > 0) {
                            for (let j = 0; j < selectedCheckboxes[i].length; j++) {
                                if (selectedCheckboxes[i][j]) {
                                    checkboxArray.push(selectedCheckboxes[i][j]);
                                }
                                else {
                                    checkboxArray.push(false);
                                }
                            }
                        }
                    } catch (error) {
                        console.error(`Error processing response data for index ${i}:`, error);
                    }
                }
                console.log(checkboxArray);
                localStorage.setItem('ddd', JSON.stringify(checkboxArray));

                setshow({
                    ...show,
                    show1: false,
                    show2: false,
                    show3: false,
                    show4: true
                });

                setFetchDataTwo(dataArray);
                setCurrentPage1(1);
                setPageSize1(5);
            } else {
                ShowAlert(false, "No Data Found");
            }
        } catch (error) {
            console.error('Error handling data submission:', error);
            ShowAlert(false, error.message);
        }
    };




    const RadioNatureofdocOnchange1 = async (e) => {
        let addValue = e.target.value;
        let addName = e.target.name;
        if (addValue === "Index By Criteria") {
            setshow({ ...show, show4: false, show3: false })

        }

        let tempDetails = { ...natureradiodata1 }
        setnatureradiodata1({ ...tempDetails, [addName]: addValue });
    }



    const handleSubmitDataEffect = async (fetchdataOne, selectedCheckboxes) => {
        console.log(selectedCheckboxes, "selectedcheckboxes")
        console.log(fetchdataOne, "fecteddataone")
        try {
            let selectedData = fetchdataOne.filter((item, index) => selectedCheckboxes[index]);
            // let selectedData = fetchdataOne.filter((item, index) => selectedCheckboxes.includes(index));
            let responseArray = selectedData.map((dataItem) => {
                return CallingAxios(getTopNselecteddocument(dataItem));
            });


            let responses = await Promise.all(responseArray);
            let dataArray = [];
            for (let i = 0; i < responses.length; i++) {
                try {
                    if (responses[i].data && responses[i].data.length > 0) {
                        for (let j = 0; j < responses[i].data.length; j++) {
                            dataArray.push(responses[i].data[j]);
                        }
                    }
                } catch (error) {
                    console.error(`Error processing response data for index ${i}:`, error);
                }
            }


            if (dataArray.length > 0) {
                localStorage.setItem('ddd', JSON.stringify(selectedCheckboxes));
                setshow({
                    ...show,
                    show1: false,
                    show2: false,
                    show3: false,
                    show4: true
                });
                setFetchDataTwo(dataArray);
                console.log(dataArray);
            } else {
                ShowAlert(false, "No data found");
                setFetchDataTwo([]);
            }
        } catch (error) {
            console.error('Error handling data submission:', error);
            ShowAlert(false, error.message);
        }

    };
    const handleBack1 = () => {
        setShowdefaultDetails(true)
        setShowTable(false)
        setshowlandtype(false);
        setShownatureofDoc(false);
        setshowFinaltable(false)
    }



    const fetchAuditData = async () => {
        try {
            const observationData = localStorage.getItem("ddd");
            const data1 = localStorage.getItem('documents');
            if (observationData && data1) {
                const result = await CallingAxios(getAuditTopNDocumentsDetailData(JSON.parse(data1)));

                const response = result.data;
                setFetchDataOne(response);

                setSelectedCheckboxes(JSON.parse(observationData));
                await handleSubmitDataEffect(response, JSON.parse(observationData));
                localStorage.removeItem("ddd");
                // localStorage.removeItem('documents');


            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const navigateQuery = (item: any) => {
        localStorage.setItem('DocuData', item)

        localStorage.setItem('documents', JSON.stringify({ sr_code: item.SR_CODE, IAR_NUMBER: auditFileNo })),
            router.push({
                pathname: "/DR(AUDIT)/AuditObservation",
                query: {

                    auditFileNo: auditFileNo,
                    subRegister: item.SR_NAME,
                    AuditPeriodFrom: item.FROM_AUDIT_PERIOD,
                    AuditPeriodTo: item.TO_AUDIT_PERIOD,
                    AuditConductedFrom: item.FROM_DT_AUDIT,
                    AuditConductedTo: item.TO_DT_AUDIT,
                    srocode: item.SR_CODE,
                    Drname: item.DR_EMPL_ID,
                    document_no: item.DOCT_NO,
                    Book_no: 1,
                    Document_Year: item.REG_YEAR,
                    final_taxablevalue: item.CONVALUE,
                    TRAN_MAJ_CODE: item.TRAN_MAJ_CODE,
                    TRAN_MIN_CODE: item.TRAN_MIN_CODE
                }
            })
    }

    const [committedItems, setCommittedItems] = useState([]);



    useEffect(() => {
        const storedItems = JSON.parse(localStorage.getItem('committedItems')) || [];
        setCommittedItems(storedItems);
    }, []);

    return (
        <div>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>DR (MV & A) Audit Remarks</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/igrsfavicon.ico" />
                </Head>
                <div className="mainWrapper ">
                    <div className="wrapperInner">
                        <div className="acknowledgement">
                            <h4>DR (MV & A) Audit Remarks</h4>
                        </div>
                        <div className="documentsTable pageTableMain pageTableContainer"></div>
                        <Container>
                            <Form onSubmit={handlesubmitForm} className="mt-2">
                                <Row className="text-end justify-content-start">
                                    <Col lg={2} className="mt-3">
                                        <Form.Label className="justify-content-start">Audit File No:</Form.Label>

                                    </Col>
                                    <Col lg={4}>

                                        <Form.Select aria-label="Default select example" value={auditFileNo} onChange={(e) => handleAuditFileNoChange(e.target.value)}>
                                            <option disabled value="">Select</option>
                                            {auditdata.map((item) => (
                                                <option key={item.id} value={item.IAR_NUMBER}>{item.IAR_NUMBER}</option>
                                            ))}
                                        </Form.Select>
                                        {auditFileNoError && <div className="text-danger">{auditFileNoError}</div>}
                                    </Col>
                                    <Col lg={2} className="mt-3">
                                        <Form.Label>Sub Registrar:</Form.Label>
                                    </Col>
                                    <Col lg={2}>

                                        <Form.Select aria-label="Default select example" value={subRegister} onChange={(e) => setSubRegister(e.target.value)} disabled={subRegister !== ''}>
                                            <option disabled value="">Select</option>
                                            {srolist.map((item) => (
                                                <option key={item.id} value={item.SR_NAME}>{item.SR_NAME}</option>
                                            ))}
                                        </Form.Select>
                                        {subRegisterError && <div className="text-danger">{subRegisterError}</div>}
                                    </Col>
                                    <Col lg={1} className="d-flex align-items-center justify-content-end mt-1">
                                        <Button type="submit">Find</Button>
                                    </Col>
                                </Row>
                            </Form>
                            {
                                showradio && (
                                    <div className="mx-4">
                                        <div className="black-label  mt-3 mx-5">
                                            <TableInputRadio disabled={false} required={true} options={[{ 'label': "Top N" }, { 'label': "Index By Criteria" }]} name={"nature"} onChange={RadioNatureofdocOnchange1} keyName={"label"} keyValue={"label"} defaultValue={natureradiodata1.nature}  ></TableInputRadio>

                                        </div>
                                    </div>

                                )
                            }




                            {submitted && natureradiodata1.nature === 'Top N' && (

                                <Card className="mt-1">

                                    <Card.Body>
                                        {/* <h5 className="d-flex justify-content-center ">Add Audit Remarks</h5> */}
                                        <h5 className="text-center h6">Audit File No: <span className="text-danger">{auditFileNo}</span></h5>
                                        <div className="table-responsive">
                                            <Table className='TableviewData1 header mt-1'>
                                                <thead className='text-white' style={{ backgroundColor: '#274c77' }}>
                                                    <tr>
                                                        <th style={{ width: '6%' }}>S.No.</th>
                                                        <th style={{ width: '30%' }}>SR Code & SR Name </th>
                                                        <th style={{ width: '20%' }}>No. of Documents</th>
                                                        <th>Less Than or Equal to 50% of No. Of Document</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {
                                                        documentdetails.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{index + 1}</td>
                                                                <td>{item.SR_CODE + '-' + item.SR_NAME}</td>
                                                                <td>{item.COUNT}</td>
                                                                <td className='d-flex align-items-center justify-content-evenly'>
                                                                    <div className='fw-bold'>Top</div>
                                                                    <div><TableInputText name={"inputValues"} label={""} errorMessage={""} value={inputValues[index] ? inputValues[index].countOfDoucuments : ""} type={''} onChange={(e) => handleInput(e, index)} autoComplete={false} /></div>
                                                                    <div className='topNTable'><Button type="button" onClick={() => { handleDocuments(item, index) }} >Fetch Documents</Button></div>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    }
                                                    {documentdetails.length === 0 && <tr><td colSpan={5} className='text-danger fw-bold'>No data found</td></tr>}

                                                </tbody>
                                            </Table>
                                        </div>
                                    </Card.Body>
                                </Card>
                            )}
                            {submitted && natureradiodata1.nature === 'Index By Criteria' &&
                                <>
                                    <main className='main-wrap full-page-section'>
                                        <Container>
                                            <Row>
                                                <div className='page-inner-sec'>
                                                    <div className='page-right-area'>
                                                        <div className='page-right-inner'>
                                                            <div className='page-inner-content findsroformInfo'>
                                                                <h3 className='text-center h5 m-2'>Index By Criteria</h3>
                                                                <div className="findSromain w-100 mb-5">
                                                                    <div id="Table7">
                                                                        <div id="Table8">
                                                                            <div id="Table8">

                                                                                {showdefaultDetails && (
                                                                                    <>
                                                                                        <Row className="d-flex justify-content-center mt-4 ">
                                                                                            <Col lg={3} md={12} className="mb-3 ">
                                                                                                <TableDropDown
                                                                                                    multi={true}
                                                                                                    required={true}
                                                                                                    onChange={(e) => {
                                                                                                        setPageObj({
                                                                                                            ...pageObj,
                                                                                                            district: e.target.value,
                                                                                                            districtName: e.target.options[e.target.selectedIndex].text,
                                                                                                        });
                                                                                                    }}
                                                                                                    options={districts}
                                                                                                    name={'district'}
                                                                                                    value={pageObj.district}
                                                                                                    keyName=''
                                                                                                    keyValue=''
                                                                                                    label="District"
                                                                                                    errorMessage=''

                                                                                                />
                                                                                            </Col>
                                                                                            <Col lg={3} md={12}>
                                                                                                <TableDropDown
                                                                                                    multi={true}
                                                                                                    required={true}
                                                                                                    onChange={(e) => {
                                                                                                        setPageObj({
                                                                                                            ...pageObj,
                                                                                                            sro: e.target.value,
                                                                                                            sroName: e.target.options[e.target.selectedIndex].text,
                                                                                                        });
                                                                                                    }}
                                                                                                    options={srolist1}
                                                                                                    name={'sro'}
                                                                                                    value={pageObj.sro}
                                                                                                    keyName=''
                                                                                                    keyValue=''
                                                                                                    label="SRO"
                                                                                                    errorMessage=''

                                                                                                />
                                                                                            </Col>
                                                                                        </Row>
                                                                                        <Row className="mb-4 d-flex justify-content-center " >
                                                                                            <Col lg={3} md={12} className="mb-3 ">

                                                                                                <TableSelectDate
                                                                                                    name={'fromDate'}
                                                                                                    max={moment().format("YYYY-MM-DD")}
                                                                                                    label={"Fromdate"}
                                                                                                    value={fromDate}
                                                                                                    errorMessage={""}
                                                                                                    onChange={(e) => setFromDate(e.target.value)}
                                                                                                    placeholder={''}
                                                                                                    required={true}

                                                                                                />
                                                                                            </Col>
                                                                                            <Col lg={3} md={12}>

                                                                                                <TableSelectDate
                                                                                                    name={"toDate"}
                                                                                                    min={fromDate}
                                                                                                    max={moment().format("YYYY-MM-DD")}
                                                                                                    label={"Todate"}
                                                                                                    errorMessage={""}
                                                                                                    value={toDate}
                                                                                                    onChange={(e) => setToDate(e.target.value)}
                                                                                                    placeholder={''}
                                                                                                    required={true}

                                                                                                />
                                                                                            </Col>
                                                                                        </Row>
                                                                                        <Row className="mb-4">
                                                                                            <Col lg={6} md={12} className="mb-3">
                                                                                                <div className='sroTableInfo selectTableList stampvenderListInfo'>
                                                                                                    <Table className='table table-bordered listData stampvenderdata mt-3'>
                                                                                                        <thead>
                                                                                                            <tr>
                                                                                                                <th>Village</th>
                                                                                                            </tr>
                                                                                                        </thead>
                                                                                                        <tbody>
                                                                                                            <tr>
                                                                                                                <td>
                                                                                                                    <TableInputRadio
                                                                                                                        disabled={false}
                                                                                                                        required={true}
                                                                                                                        options={[{ 'label': "All Villages" }, { 'label': "Specific Village" }]}
                                                                                                                        name={"village"}
                                                                                                                        onChange={RadiovillageOnchange}
                                                                                                                        keyName={"label"}
                                                                                                                        keyValue={"label"}
                                                                                                                        defaultValue={villagedata.village}
                                                                                                                    />
                                                                                                                </td>
                                                                                                            </tr>
                                                                                                        </tbody>
                                                                                                    </Table>
                                                                                                </div>
                                                                                            </Col>
                                                                                            <Col lg={6} md={12}>
                                                                                                <div className='sroTableInfo selectTableList stampvenderListInfo'>
                                                                                                    <Table className='table table-bordered listData stampvenderdata mt-3'>
                                                                                                        <thead>
                                                                                                            <tr>
                                                                                                                <th>Local Body</th>
                                                                                                            </tr>
                                                                                                        </thead>
                                                                                                        <tbody>
                                                                                                            <tr>
                                                                                                                <td>
                                                                                                                    <TableInputRadio
                                                                                                                        disabled={false}
                                                                                                                        required={true}
                                                                                                                        options={[{ 'label': "All Local Bodies" }, { 'label': "Specific Local Body" }]}
                                                                                                                        name={"localbody"}
                                                                                                                        onChange={RadiolocalbodyOnchange}
                                                                                                                        keyName={"label"}
                                                                                                                        keyValue={"label"}
                                                                                                                        defaultValue={localbodydata.localbody}
                                                                                                                    />
                                                                                                                </td>
                                                                                                            </tr>
                                                                                                        </tbody>
                                                                                                    </Table>
                                                                                                </div>
                                                                                            </Col>
                                                                                        </Row>
                                                                                        <Row>
                                                                                            <Col className="text-center mb-4">
                                                                                                <Button type="button" onClick={handleSubmit} className="btn btn-primary">Submit</Button>
                                                                                            </Col>
                                                                                        </Row>
                                                                                    </>
                                                                                )}


                                                                                {showTable && (
                                                                                    <>
                                                                                        <Row>
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"District"} required={true} LeftSpace={false} />
                                                                                                {/* <TableInputText name={"inputValues"} label={""} errorMessage={""}  type={''} onChange={(e) => handleInput(e, index)} autoComplete={false} /> */}
                                                                                                <TableInputText type={''} label={""} required={false} value={pageObj.districtName} name={"district"} disabled={true} onChange={''} errorMessage="" autoComplete={false} />
                                                                                            </Col>
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"SRO"} required={true} LeftSpace={false} />
                                                                                                <TableInputText type={''} label={""} required={false} value={pageObj.sroName} name={'sro'} onChange={''} disabled={true} errorMessage="" />
                                                                                            </Col>
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"From Date"} required={true} LeftSpace={false} />
                                                                                                <TableInputText type={''} label={""} required={false} value={fromDate} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                            </Col>
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"To Date"} required={true} LeftSpace={false} />
                                                                                                <TableInputText type={''} label={""} required={false} value={toDate} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                            </Col>
                                                                                            {!specificvillage ?
                                                                                                <Col lg={6}>
                                                                                                    <TableText label={"village"} required={true} LeftSpace={false} />
                                                                                                    <TableInputText type={'text'} label={""} required={false} value={villagedata.village} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                                </Col> :
                                                                                                <Col lg={6}>
                                                                                                    <TableText label={"village"} required={true} LeftSpace={false} />
                                                                                                    <TableDropDown multi={true} required={true}
                                                                                                        onChange={(e) => {
                                                                                                            setPageObj({
                                                                                                                ...pageObj,
                                                                                                                village: e.target.value,
                                                                                                                vilageName: e.target.options[e.target.selectedIndex].text,
                                                                                                            });
                                                                                                        }}
                                                                                                        options={villagelist} name={'village'} value={pageObj.village} keyName='' keyValue='' label="" errorMessage=''></TableDropDown>
                                                                                                </Col>
                                                                                            }
                                                                                            {!specificlocalbody ?
                                                                                                <Col lg={6}>
                                                                                                    <TableText label={"local body"} required={true} LeftSpace={false} />
                                                                                                    <TableInputText type={''} label={""} required={false} value={localbodydata.localbody} onChange={''} errorMessage="" name={''} disabled={true} />
                                                                                                </Col> :
                                                                                                <Col lg={6}>
                                                                                                    <TableText label={"Local Body"} required={true} LeftSpace={false} />
                                                                                                    <select className="form-control" value={pageObj.localbody} name="Localbody" id="Localbody"
                                                                                                        onChange={(e) => {
                                                                                                            setPageObj({
                                                                                                                ...pageObj,
                                                                                                                localbody: e.target.value,
                                                                                                            });
                                                                                                        }}>
                                                                                                        <option value="">Select the Localbody</option>
                                                                                                        <option value="1">Municipal Corporation</option>
                                                                                                        <option value="2">spl./Selection Grade Municipality</option>
                                                                                                        <option value="3">Other Municipality/Notified area</option>
                                                                                                        <option value="4">Minor Gram Panchayat</option>
                                                                                                        <option value="5">Major Gram Panchayat</option>
                                                                                                        <option value="6">Cantonment Board</option>
                                                                                                        <option value="7">Grate I / Other Municipality Under UA</option>
                                                                                                        <option value="8">Major Gram Panchayat Under UA</option>
                                                                                                    </select>
                                                                                                </Col>
                                                                                            }
                                                                                            {/* <Col>
                                                                        <div className="offset-lg-5 mb-5 mt-4">
                                                                            <Button type="button" btnName={'Submit'} onClick={handleonclickSubmit} />
                                                                        </div>
                                                                    </Col> */}

                                                                                            <Col lg={4} className='ms-3'></Col>
                                                                                            <Col lg={3} className='text-end d-flex justify-content-center mt-2 ms-1'>
                                                                                                <div className='mb-3 mt-4'>
                                                                                                    <Button onClick={handleBack1} >Back</Button>
                                                                                                </div>
                                                                                                <div className="offset-lg-2 mt-4 ">
                                                                                                    <Button onClick={handleonclickSubmit} >Submit</Button>
                                                                                                </div>
                                                                                            </Col>
                                                                                        </Row>
                                                                                        <div className='sroTableInfo selectTableList stampvenderListInfo'>
                                                                                            <Table className=' tabledata listData stampvenderdata mt-1'>
                                                                                                <thead>
                                                                                                    <tr>
                                                                                                        <th>Note:</th>
                                                                                                    </tr>
                                                                                                </thead>
                                                                                                <tbody>
                                                                                                    <tr>
                                                                                                        <td className="fs-4">
                                                                                                            <h6>The items in the Lovs displayed varies as per the registrations taken place during that period in that SRO.</h6>
                                                                                                        </td>
                                                                                                    </tr>
                                                                                                </tbody>
                                                                                            </Table>
                                                                                        </div>
                                                                                    </>
                                                                                )}
                                                                                {showlandtype && (
                                                                                    <Row>
                                                                                        <Col lg={6}>
                                                                                            <TableText label={"District"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={pageObj.districtName} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                        </Col>
                                                                                        <Col lg={6}>
                                                                                            <TableText label={"SRO"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={pageObj.sroName} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                        </Col>
                                                                                        <Col lg={6}>
                                                                                            <TableText label={"From Date"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={fromDate} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                        </Col>
                                                                                        <Col lg={6}>
                                                                                            <TableText label={"To Date"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={toDate} name={''} disabled={true} onChange={''} errorMessage="" />
                                                                                        </Col>

                                                                                        <Col lg={6}>
                                                                                            <TableText label={"village"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={pageObj.vilageName} onChange={''} errorMessage="" name={''} disabled={true} />
                                                                                        </Col>

                                                                                        <Col lg={6}>
                                                                                            <TableText label={"Local Body"} required={true} LeftSpace={false} />
                                                                                            <TableInputText type={''} label={""} required={false} value={pageObj.localbody} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                        </Col>
                                                                                        <Col lg={6}>
                                                                                            <TableText label={"Land Type"} required={true} LeftSpace={false} />
                                                                                            <TableInputRadio disabled={shownatureofDoc} required={true} options={[{ 'label': "All" }, { 'label': "Urban" }, { 'label': "Rural" }]} name={"ruralurbantype"} onChange={RadioUrbanRuralOnchange} keyName={"label"} keyValue={"label"} defaultValue={ruralurbandata.ruralurbantype}></TableInputRadio>

                                                                                        </Col>
                                                                                        {ruralurbandata.ruralurbantype === 'All' &&
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"Land Use"} required={true} LeftSpace={false} />
                                                                                                <TableInputText type={''} label={""} required={false} value={ruralurbandata.ruralurbantype} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                            </Col>
                                                                                        }
                                                                                        {ruralurbandata.ruralurbantype === 'Urban' &&
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"Land Use"} required={true} LeftSpace={false} />
                                                                                                <Form.Select className="form-control " value={pageObj.urban} name="urban" id="urban" disabled={shownatureofDoc} style={{ height: '40px' }}
                                                                                                    onChange={(e) => {
                                                                                                        setPageObj({
                                                                                                            ...pageObj,
                                                                                                            urban: e.target.value,
                                                                                                        });
                                                                                                    }}>
                                                                                                    <option value="">Select Land Use</option>
                                                                                                    <option value="12">Demolished House (Residential)-Urban </option>
                                                                                                    <option value="13">Demolished House (Commercial)-Urban</option>
                                                                                                    <option value="01">Residential - Urban</option>
                                                                                                    <option value="02">Commercial - Urban</option>
                                                                                                    <option value="03">Govt. land (URBAN)-Urban</option>
                                                                                                    <option value="04">Assigned Land (URBAN)-Urban</option>
                                                                                                    <option value="05">Semi Commercial-Urban</option>
                                                                                                    <option value="06">Notified Slum-Urban</option>
                                                                                                    <option value="07">Industrial (URBAN)-Urban</option>
                                                                                                    <option value="08">Agricultural land fit for H,S.-Urban</option>
                                                                                                    <option value="09">URBAN VacantLand(Residential)-Urban</option>
                                                                                                    <option value="10">OTHERS-Urban</option>
                                                                                                    <option value="11">URBAN Vacant Land(Commercial)-Urban</option>
                                                                                                    <option value="50">Industrial(RURAL-Structures)-Urban</option>
                                                                                                </Form.Select>
                                                                                            </Col>
                                                                                        }
                                                                                        {ruralurbandata.ruralurbantype === 'Rural' &&
                                                                                            //rural
                                                                                            <Col lg={6}>
                                                                                                <TableText label={"Land Use"} required={true} LeftSpace={false} />
                                                                                                <Form.Select className="form-control" value={pageObj.rural} name="rural" id="rural" disabled={shownatureofDoc} style={{ height: '40px' }}
                                                                                                    onChange={(e) => {
                                                                                                        setPageObj({
                                                                                                            ...pageObj,
                                                                                                            rural: e.target.value,
                                                                                                        });
                                                                                                    }}>
                                                                                                    <option value="">Select Land Use</option>
                                                                                                    <option value="22">Dry Land with Bore or openwell-Rural</option>
                                                                                                    <option value="23">Dry Land with left irrigation-Rural</option>
                                                                                                    <option value="24">Dry Land with ayacut</option>
                                                                                                    <option value="25">Dry Land with minor irri.-Rural</option>
                                                                                                    <option value="26">Wet Land double crop-Rural</option>
                                                                                                    <option value="27">Wet Land single crop-Rural</option>
                                                                                                    <option value="28">Government Land (RURAL)-Rural</option>
                                                                                                    <option value="29">Assigned Land (RURAL)-Rural</option>
                                                                                                    <option value="30">Coconut Garden-Rural</option>
                                                                                                    <option value="31">Sugarcane-Rural</option>
                                                                                                    <option value="32">Turmeric-Rural</option>
                                                                                                    <option value="33">Betel Leaves-Rural</option>
                                                                                                    <option value="34">Arecaout Garden-Rural</option>
                                                                                                    <option value="35">Mango Garden-Rural</option>
                                                                                                    <option value="36">Fruit Garden i.e Guava etc-Rural</option>
                                                                                                    <option value="37">Other Horticulture crops-Rural</option>
                                                                                                    <option value="38">Floriculture-Rural</option>
                                                                                                    <option value="39">Pisci Culture-Rural</option>
                                                                                                    <option value="40">Prawn Culture-Rural</option>
                                                                                                    <option value="41">Paultry Farmimg-Rural</option>
                                                                                                    <option value="42">Goat</option>
                                                                                                    <option value="43">Other Commertial crop eg.Teak-Rural</option>
                                                                                                    <option value="44">House Sites-Rural</option>
                                                                                                    <option value="45">Agricultural Land fit for H,S.-Rural</option>
                                                                                                    <option value="46">Land abutting NH</option>
                                                                                                    <option value="47">Industrial (Rural)-Rural</option>
                                                                                                    <option value="48">Commercial use-Rural</option>
                                                                                                    <option value="49">Others eg.Mining,Stones-Rural</option>
                                                                                                    <option value="98">Unknown-Rural</option>
                                                                                                </Form.Select>
                                                                                            </Col>
                                                                                        }

                                                                                        <Col lg={4} className='ms-3'></Col>
                                                                                        <Col lg={3} md={4} sm={6} xs={12} className="mb-5 mt-4">
                                                                                            <div className="d-flex justify-content-center justify-content-lg-start">
                                                                                                <Button type="button" onClick={handleBack2} className="me-2">Back</Button>
                                                                                                <Button onClick={OnclicknatureofDocument} className="ms-2">Submit</Button>
                                                                                            </div>
                                                                                        </Col>


                                                                                    </Row>
                                                                                )}
                                                                                {shownatureofDoc && (
                                                                                    <>
                                                                                        <Row className="mb-4">
                                                                                            <Col lg={12}>
                                                                                                <div className='naturedocMain'>
                                                                                                    <div className='naturedocInfo'>
                                                                                                        <div className='naturedocText'>
                                                                                                            <div className='naturetextInfo'>
                                                                                                                <h5>Nature of Document</h5>
                                                                                                            </div>
                                                                                                        </div>
                                                                                                        <Row className='p-3'>
                                                                                                            <Col lg={4} md={12}>
                                                                                                                <TableInputRadio
                                                                                                                    disabled={false}
                                                                                                                    required={true}
                                                                                                                    options={[{ 'label': "All" }, { 'label': "Specific" }]}
                                                                                                                    name={"nature"}
                                                                                                                    onChange={RadioNatureofdocOnchange}
                                                                                                                    keyName={"label"}
                                                                                                                    keyValue={"label"}
                                                                                                                    defaultValue={natureradiodata.nature}
                                                                                                                />
                                                                                                            </Col>
                                                                                                            {natureradiodata.nature === 'All' && (
                                                                                                                <Col lg={4} md={12}>
                                                                                                                    <TableText label={"Specific Nature"} required={true} LeftSpace={false} />
                                                                                                                    <TableInputText type={'text'} label={""} required={false} value={undefined} name={''} onChange={''} errorMessage="" disabled={true} />
                                                                                                                </Col>
                                                                                                            )}
                                                                                                            {natureradiodata.nature === 'Specific' && (
                                                                                                                <>
                                                                                                                    <Col lg={4} md={12}>
                                                                                                                        <TableDropDown
                                                                                                                            multi={true}
                                                                                                                            required={true}
                                                                                                                            onChange={(e) => {
                                                                                                                                setPageObj({
                                                                                                                                    ...pageObj,
                                                                                                                                    Maj: e.target.value,
                                                                                                                                });
                                                                                                                            }}
                                                                                                                            options={Maj}
                                                                                                                            name={'DocNature'}
                                                                                                                            value={pageObj.Maj}
                                                                                                                            keyName=''
                                                                                                                            keyValue=''
                                                                                                                            label="Specific Nature"
                                                                                                                            errorMessage=''
                                                                                                                        />
                                                                                                                    </Col>
                                                                                                                    <Col lg={4} md={12}>
                                                                                                                        <TableDropDown
                                                                                                                            multi={true}
                                                                                                                            required={true}
                                                                                                                            onChange={(e) => {
                                                                                                                                console.log(e.target.value);
                                                                                                                                setPageObj({
                                                                                                                                    ...pageObj,
                                                                                                                                    Majcode: e.target.value,
                                                                                                                                });
                                                                                                                            }}
                                                                                                                            options={dropdownData}
                                                                                                                            name={'Majcode'}
                                                                                                                            value={pageObj.Majcode}
                                                                                                                            keyName=''
                                                                                                                            keyValue=''
                                                                                                                            label="Nature of Document"
                                                                                                                            errorMessage=''
                                                                                                                        />
                                                                                                                    </Col>
                                                                                                                </>
                                                                                                            )}
                                                                                                        </Row>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </Col>
                                                                                        </Row>

                                                                                        <Row className="mb-4">
                                                                                            <Col lg={6} md={12}>
                                                                                                <div className="sroTableInfo selectTableList stampvenderListInfo">
                                                                                                    <Table className="table table-bordered stampvenderdata mt-3">
                                                                                                        <thead>
                                                                                                            <tr>
                                                                                                                <th>Ward & Block</th>
                                                                                                            </tr>
                                                                                                        </thead>
                                                                                                        <tbody>
                                                                                                            <tr>
                                                                                                                <td>
                                                                                                                    <Row className="d-flex justify-content-center align-items-center">
                                                                                                                        <Col lg={5} md={6} className="mb-2">
                                                                                                                            <TableInputText
                                                                                                                                type="text"
                                                                                                                                label=""
                                                                                                                                errorMessage=""
                                                                                                                                required={true}
                                                                                                                                name="ward"
                                                                                                                                value={formData.ward}
                                                                                                                                onChange={onChange}
                                                                                                                                maxLength={1000}

                                                                                                                            />
                                                                                                                        </Col>
                                                                                                                        <Col lg={2} md={12} className="d-flex align-items-center justify-content-center mb-2">
                                                                                                                            <p className="mb-0">-</p>
                                                                                                                        </Col>
                                                                                                                        <Col lg={5} md={6} className="mb-2">
                                                                                                                            <TableInputText
                                                                                                                                type="text"
                                                                                                                                label=""
                                                                                                                                errorMessage=""
                                                                                                                                required={true}
                                                                                                                                name="block"
                                                                                                                                value={formData.block}
                                                                                                                                onChange={onChange}
                                                                                                                                maxLength={1000}

                                                                                                                            />
                                                                                                                        </Col>
                                                                                                                    </Row>
                                                                                                                </td>
                                                                                                            </tr>
                                                                                                        </tbody>
                                                                                                    </Table>
                                                                                                </div>
                                                                                            </Col>

                                                                                            <Col lg={6} md={12}>
                                                                                                <div className="sroTableInfo selectTableList stampvenderListInfo">
                                                                                                    <Table className="table table-bordered stampvenderdata mt-3">
                                                                                                        <thead>
                                                                                                            <tr>
                                                                                                                <th>Chargeable Value Between</th>
                                                                                                            </tr>
                                                                                                        </thead>
                                                                                                        <tbody>
                                                                                                            <tr>
                                                                                                                <td>
                                                                                                                    <Row className="d-flex justify-content-center align-items-center">
                                                                                                                        <Col lg={5} md={6} className="mb-2">
                                                                                                                            <TableInputText
                                                                                                                                type="text"
                                                                                                                                label=""
                                                                                                                                errorMessage=""
                                                                                                                                required={true}
                                                                                                                                name="chargeablevalue1"
                                                                                                                                value={formData.chargeablevalue1}
                                                                                                                                onChange={onChange}
                                                                                                                                maxLength={1000}

                                                                                                                            />
                                                                                                                        </Col>
                                                                                                                        <Col lg={2} md={12} className="d-flex align-items-center justify-content-center mb-2">
                                                                                                                            <h6 className="mb-0">And</h6>
                                                                                                                        </Col>
                                                                                                                        <Col lg={5} md={6} className="mb-2">
                                                                                                                            <TableInputText
                                                                                                                                type="text"
                                                                                                                                label=""
                                                                                                                                errorMessage=""
                                                                                                                                required={true}
                                                                                                                                name="chargeablevalue2"
                                                                                                                                value={formData.chargeablevalue2}
                                                                                                                                onChange={onChange}
                                                                                                                                maxLength={1000}

                                                                                                                            />
                                                                                                                        </Col>
                                                                                                                    </Row>
                                                                                                                </td>
                                                                                                            </tr>
                                                                                                        </tbody>
                                                                                                    </Table>
                                                                                                </div>
                                                                                            </Col>
                                                                                        </Row>

                                                                                        <Row className="mb-4">
                                                                                            <Col className="text-center">
                                                                                                <Button onClick={handlefinalsubmit} className="btn btn-primary">Submit</Button>
                                                                                            </Col>
                                                                                        </Row>
                                                                                    </>
                                                                                )}

                                                                                {showFinaltable && (
                                                                                    <>
                                                                                        <Row className='mb-4 text-center'>
                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>District Name: <span className='text-success'>{pageObj?.districtName}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>SRO Name: <span className='text-success'>{pageObj?.sroName}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>Period: <span className='text-success'>{fromDate}</span> to <span className='text-success'>{toDate}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>Village: <span className='text-success'>{villCode}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>Local Body: <span className='text-success'>{locCode}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>Land: <span className='text-success'>{pageObj.urban || pageObj.rural}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>

                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                            <Col lg={6} md={6} sm={6}>
                                                                                                <p className='fs-6'>Nature: <span className='text-success'>{pageObj.Majcode}</span></p>
                                                                                            </Col>
                                                                                            <Col lg={3} md={3} sm={3}></Col>
                                                                                        </Row>


                                                                                        <div className="table-responsive mt-3">
                                                                                            <Table className='table table-bordered table-striped'>
                                                                                                <thead className='text-white' style={{ backgroundColor: '#274c77' }}>
                                                                                                    <tr>
                                                                                                        <th className="text-center">S.NO.</th>
                                                                                                        <th className="text-center">Nature</th>
                                                                                                        <th className="text-center">Contra Entry</th>
                                                                                                        <th className="text-center">Property Link</th>
                                                                                                        <th className="text-center">Local Body</th>
                                                                                                        <th className="text-center">Land Use</th>
                                                                                                        <th className="text-center">Date(s) of Presentation</th>
                                                                                                        <th className="text-center">Date(s) of Execution</th>
                                                                                                        <th className="text-center">Date(s) of Registration</th>
                                                                                                        <th className="text-center">Consideration Value</th>
                                                                                                        <th className="text-center">Mkt. Value</th>
                                                                                                        <th className="text-center">Chargeable Value</th>
                                                                                                        <th className="text-center">Document No/Year</th>
                                                                                                        <th className="text-center">SRO Code</th>
                                                                                                        <th className="text-center">CD NO</th>
                                                                                                        <th className="text-center">Name</th>
                                                                                                        <th className="text-center">Action</th>
                                                                                                    </tr>
                                                                                                </thead>
                                                                                                <tbody>
                                                                                                    {fetcheddata.map((item, index) => (
                                                                                                        <tr key={index}>
                                                                                                            <td>{finalData.findIndex(x => x === item) + 1}</td>
                                                                                                            <td>{item.TRAN_DESC}</td>
                                                                                                            <td>{item.CONTRA_ENTRY}</td>
                                                                                                            <td>
                                                                                                                {item.PROPERTY.length > 100 ? (
                                                                                                                    <>
                                                                                                                        <span>{item.PROPERTY.substring(0, 70)}</span>
                                                                                                                        <br />
                                                                                                                        <span>{item.PROPERTY.substring(70, 140)}</span>
                                                                                                                        <br />
                                                                                                                        <span>{item.PROPERTY.substring(140, 210)}</span>
                                                                                                                        <br />
                                                                                                                        <span>{item.PROPERTY.substring(210, 280)}</span>
                                                                                                                    </>
                                                                                                                ) : (
                                                                                                                    <span>{item.PROPERTY}</span>
                                                                                                                )}
                                                                                                            </td>
                                                                                                            <td>{item.LOCBODY}</td>
                                                                                                            <td>{item.LANDUSE}</td>
                                                                                                            <td>{item['TO_CHAR(A.P_DATE,\'DD/MM/YYYY\')']}</td>
                                                                                                            <td>{item['TO_CHAR(A.E_DATE,\'DD/MM/YYYY\')']}</td>
                                                                                                            <td>{item['TO_CHAR(A.R_DATE,\'DD/MM/YYYY\')']}</td>
                                                                                                            <td>{item.CONVALUE}</td>
                                                                                                            <td>{item.MKTVALUE}</td>
                                                                                                            <td>{item.CHRVAL}</td>
                                                                                                            <td>{item.DCTYR}</td>
                                                                                                            <td>{item.SR_CODE}</td>
                                                                                                            <td>{item.CD_NO}</td>
                                                                                                            {/* <td>{item.NAME_CODE}</td> */}
                                                                                                            <td>
                                                                                                                {
                                                                                                                    item.NAME_CODE.length > 100 ? (
                                                                                                                        <>
                                                                                                                            <span>{item.NAME_CODE.substring(0, 50)}</span>
                                                                                                                            <br />
                                                                                                                            <span>{item.NAME_CODE.substring(50, 100)}</span>
                                                                                                                            <br />
                                                                                                                            <span>{item.NAME_CODE.substring(100, 150)}</span>
                                                                                                                            <br />
                                                                                                                            <span>{item.NAME_CODE.substring(150, 200)}</span>
                                                                                                                        </>
                                                                                                                    ) : (
                                                                                                                        <span>{item.NAME_CODE}</span>
                                                                                                                    )
                                                                                                                }
                                                                                                            </td>
                                                                                                            <td>
                                                                                                                <Button onClick={() => navigateQuery(item)} className="btn btn-primary">Add Remarks</Button>
                                                                                                            </td>
                                                                                                        </tr>
                                                                                                    ))}
                                                                                                    {fetcheddata.length === 0 && (
                                                                                                        <tr>
                                                                                                            <td colSpan={17} className='text-danger text-center fw-bold'>No data found</td>
                                                                                                        </tr>
                                                                                                    )}
                                                                                                </tbody>
                                                                                                {/* <Button onClick={() => navigateQuery()} className="btn btn-primary">Back</Button> */}
                                                                                            </Table>


                                                                                        </div>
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
                                                                                                            {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (
                                                                                                                <option key={pageSize} value={pageSize}>
                                                                                                                    {pageSize}
                                                                                                                </option>
                                                                                                            ))}
                                                                                                        </select>
                                                                                                    </li>
                                                                                                    <li className="pagesList ms-2 mb-3 me-2">
                                                                                                        <a className="page-link">
                                                                                                            Page {currentPage} of {Math.ceil(finalData.length / PageSize)}
                                                                                                        </a>
                                                                                                    </li>
                                                                                                </ul>
                                                                                            </div>
                                                                                            <div className='paginationMain d-flex'>
                                                                                                <ul className='pagination d-flex'>
                                                                                                    <li className='paginationPrev pageNav' onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage)}
                                                                                                    >
                                                                                                        <a className="page-link mb-4 me-2"  >
                                                                                                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                                                                                        </a>
                                                                                                    </li>
                                                                                                    <li className='paginationNext pageNav ' onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                                                                                                    >
                                                                                                        <a className="page-link mb-4">
                                                                                                            <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                                                                                                        </a>
                                                                                                    </li>
                                                                                                </ul>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className='text-end d-flex justify-content-center mt-2 ms-1'>
                                                                                            <div className='me-3 mb-3'>
                                                                                                <Button type="button" onClick={handleBack4} >Back</Button>
                                                                                            </div>
                                                                                            {/* <div className=''>
                                                                                                    {fetcheddata.length > 0 && (
                                                                                                        <button className='excel' style={{ backgroundColor: '#274c77' }} onClick={generateCSVData}>Print Excel</button>
                                                                                                    )}
                                                                                                </div> */}
                                                                                        </div>

                                                                                    </>
                                                                                )}

                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Row>
                                        </Container>
                                    </main>

                                </>
                            }


                            {
                                show.show3 && <div className='mx-1'>
                                    <div className='text-center'>
                                        <div className='h5 fw-small mt-2'>[Top {countValue} documents with highest chargeable value]</div>
                                        {/* <div><span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.toDate).format("DD-MM-YYYY")}</div> */}
                                        <div className='fw-bold'>SRO : <span className='text-danger fw-bold'>{fetchdataOne[0].SR_NAME + '-' + fetchdataOne[0].SR_CODE}</span></div>
                                        <div></div>
                                    </div>
                                    {/* <div className='d-flex justify-content-between'>
                            <div>
                                <p className="text-dark fs-6 fw-bold">
                                    [Top documents registered having highest chargeable value]
                                    <span className="text-danger"> District : {fetchdata[0].DR_NAME}</span>
                                </p>
                            </div>
                            <div>
                                <span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.fromDate).format("DD-MM-YYYY")}
                            </div>
                        </div> */}
                                    <div className="table-responsive">
                                        <Table className='TableviewData header mt-1'>
                                            <thead className='text-white' style={{ backgroundColor: '#274c77' }}>
                                                <tr style={{ textAlign: 'center' }}>
                                                    <th style={{ width: '10%' }}>S.No.</th>
                                                    <th style={{ width: '30%' }}>Document Number/Registration Year</th>
                                                    <th style={{ width: '20%' }}>Chargeble Value</th>
                                                    <th>Nature of Document</th>
                                                    <th>Select All <input type='checkbox' onChange={handleSelectAllChange} checked={selectAllChecked} /></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    fetcheddata1.map((item, index) => (
                                                        <tr className='text-center' key={index}>
                                                            <td>{fetcheddata1.findIndex((x) => x == item) + 1}</td>
                                                            <td>{item.RDOCT_NO + '/' + item.RYEAR}</td>
                                                            <td>{item.FINAL_TAXABLE_VALUE}</td>
                                                            <td className=''>{item.OTHERS_DESC}</td>
                                                            {/* <td><input type='checkbox' onChange={() => handleCheckboxChange(index)} checked={selectedCheckboxes[index]} /></td> */}
                                                            <td><input type='checkbox' onChange={() => handleCheckboxChange(index)} checked={selectedCheckboxes[currentPage1] && selectedCheckboxes[currentPage1][index]} /></td>

                                                        </tr>
                                                    ))
                                                }
                                                {fetchdataOne.length === 0 && <tr><td colSpan={5} className='text-danger fw-bold'>No data found</td></tr>}

                                            </tbody>
                                        </Table>
                                    </div>
                                    <div className="pagination d-flex align-items-center justify-content-end">
                                        <div className="paginationMain mb-4">
                                            <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                                <li className="PageItems">
                                                    Items per page:{" "}
                                                    <select className='text-center'
                                                        value={PageSize1}
                                                        onChange={(e) => {
                                                            setPageSize1(Number(e.target.value));
                                                            setCurrentPage1(1);
                                                            setSelectAllChecked(false);
                                                            setSelectedCheckboxes([]);

                                                        }}
                                                    >
                                                        {[5, 10, 15, 20, 30, 40, 50].map((pageSize1) => (
                                                            <option key={pageSize1} value={pageSize1}>
                                                                {pageSize1}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </li>
                                                <li className="pagesList ">
                                                    <a className="page-link">
                                                        Page {currentPage1} of {Math.ceil(fetchdataOne.length / PageSize1)}
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className='paginationMain d-flex'>
                                            <ul className='pagination d-flex'>
                                                <li className='paginationPrev pageNav' onClick={() => setCurrentPage1(currentPage1 > 1 ? currentPage1 - 1 : currentPage1)}
                                                // disabled={currentPage === 1}
                                                >
                                                    <a className="page-link mb-2"  >
                                                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                                                    </a>
                                                </li>
                                                <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)}
                                                // disabled={currentPage === totalPages}
                                                >
                                                    <a className="page-link mb-4">
                                                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className='text-end d-flex justify-content-center'>
                                        {/* <div className='me-4 mb-3'>
                            <Button type="button"  onClick={handleBack} >BACK</Button>
                          </div> */}
                                        <div className='mb-5'><Button type="button" onClick={handleSubmitData} >SUBMIT</Button>
                                        </div>
                                    </div>
                                </div>
                            }
                            {
                                show.show4 && <div className='mx-1'>
                                    <div className='text-center'>
                                        <div className='h5 fw-bold mt-2'>Report on top {countValue} documents</div>
                                        {/* <div><span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.toDate).format("DD-MM-YYYY")}</div> */}
                                        <div className='fw-bold h6'>SRO : <span className='text-danger fw-bold'>{fetchdataOne[0].SR_NAME + '-' + fetchdataOne[0].SR_CODE}</span></div>
                                        <div className='text-danger'>[Top documents registered having highest chargeable value]</div>
                                    </div>
                                    <div className="table-responsive">
                                        <Table className="table table-striped table-bordered header mt-3">
                                            <thead className="text-white text-nowrap" style={{ backgroundColor: "#274c77", verticalAlign: "middle" }}>
                                                <tr>
                                                    <th style={{ width: "6%" }}>S.No.</th>
                                                    <th style={{ width: "25%" }}>Property</th>
                                                    <th style={{ width: "15%" }}>
                                                        <div>SRcode</div>
                                                        <div>Doctno</div>
                                                        <div>Reg Year</div>
                                                        <div>Schedule_no</div>
                                                        <div>(Document_Id)</div>
                                                    </th>
                                                    <th>
                                                        <div>[NATURE]</div>
                                                        <div>[CHARGEABLE VALUE]</div>
                                                        <div>[REGISTRATION DATE]</div>
                                                    </th>
                                                    <th>NAME OF PARTIES</th>
                                                    <th>ADDRESS</th>
                                                    <th style={{ width: "15%" }}>ADD REMARKS</th>
                                                </tr>
                                            </thead>
                                            {/* <tbody>
                                                {fetcheddata2.map((item, index) => (
                                                    


                                                    <tr key={index}>
                                                        <td>{index + 1 + (currentPage2 - 1) * PageSize2}</td>
                                                        <td style={{ fontSize: "0.875rem" }}>
                                                            <div>{`${item.LOC_HAB_NAME} (${item.WARD_NO}-${item.BLOCK_NO})`}</div>
                                                            <div>{`W-B: ${item.WARD_NO}-${item.BLOCK_NO}`}</div>
                                                            <div>{`SURVEY: ${item.SURVEY_NO}`}</div>
                                                            <div>{item.OLD_HOUSE_NO ? `HOUSE: ${item.OLD_HOUSE_NO}` : ""}</div>
                                                            <div>{`EXTENT: ${item.SURVEY_EXT} Acres`}</div>
                                                            <div>{`BUILT: ${item.TOTAL_PLINTH} Sft`}</div>
                                                            <div>
                                                                Boundaries:
                                                                <div>[N]: {item.NORTH}</div>
                                                                <div>[S]: {item.SOUTH}</div>
                                                                <div>[E]: {item.EAST}</div>
                                                                <div>[W]: {item.WEST}</div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div>{item.SR_CODE}</div>
                                                            <div>{item.RDOCT_NO}</div>
                                                            <div>{item.RYEAR}</div>
                                                            <div>{item.SCHEDULE_NO}</div>
                                                        </td>
                                                        <td>
                                                            <div>{`${item.OTHERS_DESC} (${item.TRAN_MAJ_CODE}${item.TRAN_MIN_CODE})`}</div>
                                                            <div>{item.FINAL_TAXABLE_VALUE}</div>
                                                            <div>{moment(item.TIME_STAMP).format("DD-MM-YYYY")}</div>
                                                        </td>
                                                        <td style={{ fontSize: "0.875rem" }}>
                                                            {item.parties.map((party, partyIndex) => (
                                                                <div key={partyIndex}>{`(${party.CODE}) ${party.NAME}`}</div>
                                                            ))}
                                                        </td>
                                                        <td style={{ fontSize: "0.875rem" }}>
                                                            {item.parties.map((party, partyIndex) => (
                                                                <div key={partyIndex}>{party.ADDRESS1}</div>
                                                            ))}
                                                        </td>
                                                        <td>
                                                            <div className="mt-5">
                                                                <Button
                                                                    onClick={() => {
                                                                        // localStorage.setItem("Topndoc", item)
                                                                        router.push({
                                                                            pathname: "/DR(AUDIT)/AuditObservation",
                                                                            query: {
                                                                                auditFileNo: auditFileNo,
                                                                                subRegister: item.SR_NAME,
                                                                                AuditPeriodFrom: item.FROM_AUDIT_PERIOD,
                                                                                AuditPeriodTo: item.TO_AUDIT_PERIOD,
                                                                                AuditConductedFrom: item.FROM_DT_AUDIT,
                                                                                AuditConductedTo: item.TO_DT_AUDIT,
                                                                                srocode: item.SR_CODE,
                                                                                Drname: item.DR_EMPL_ID,
                                                                                document_no: item.RDOCT_NO,
                                                                                // Book_no: item.BOOK_NO,
                                                                                Book_no: 1,
                                                                                Document_Year: item.RYEAR,
                                                                                final_taxablevalue: item.FINAL_TAXABLE_VALUE,
                                                                                TRAN_MAJ_CODE: item.TRAN_MAJ_CODE,
                                                                                TRAN_MIN_CODE: item.TRAN_MIN_CODE
                                                                            }
                                                                        });
                                                                    }}
                                                                    className="text-center mt-5"
                                                                >
                                                                    Add Remarks
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {fetcheddata2.length === 0 && (
                                                    <tr>
                                                        <td colSpan={7} className="text-danger fw-bold">No data found</td>
                                                    </tr>
                                                )}
                                            </tbody> */}
                                            <tbody>
                                                {fetcheddata2.map((item, index) => {
                                                    // Check if this item is already committed
                                                    const isCommitted = committedItems.some(committedItem => committedItem.document_no === item.RDOCT_NO);
                                                    console.log(isCommitted, "isCommitted");


                                                    return (
                                                        <tr key={index}>
                                                            <td>{index + 1 + (currentPage2 - 1) * PageSize2}</td>
                                                            <td style={{ fontSize: "0.875rem" }}>
                                                                <div>{`${item.LOC_HAB_NAME} (${item.WARD_NO}-${item.BLOCK_NO})`}</div>
                                                                <div>{`W-B: ${item.WARD_NO}-${item.BLOCK_NO}`}</div>
                                                                <div>{`SURVEY: ${item.SURVEY_NO}`}</div>
                                                                <div>{item.OLD_HOUSE_NO ? `HOUSE: ${item.OLD_HOUSE_NO}` : ""}</div>
                                                                <div>{`EXTENT: ${item.SURVEY_EXT} Acres`}</div>
                                                                <div>{`BUILT: ${item.TOTAL_PLINTH} Sft`}</div>
                                                                <div>
                                                                    Boundaries:
                                                                    <div>[N]: {item.NORTH}</div>
                                                                    <div>[S]: {item.SOUTH}</div>
                                                                    <div>[E]: {item.EAST}</div>
                                                                    <div>[W]: {item.WEST}</div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div>{item.SR_CODE}</div>
                                                                <div>{item.RDOCT_NO}</div>
                                                                <div>{item.RYEAR}</div>
                                                                <div>{item.SCHEDULE_NO}</div>
                                                            </td>
                                                            <td>
                                                                <div>{`${item.OTHERS_DESC} (${item.TRAN_MAJ_CODE}${item.TRAN_MIN_CODE})`}</div>
                                                                <div>{item.FINAL_TAXABLE_VALUE}</div>
                                                                <div>{moment(item.TIME_STAMP).format("DD-MM-YYYY")}</div>
                                                            </td>
                                                            <td style={{ fontSize: "0.875rem" }}>
                                                                {item.parties.map((party, partyIndex) => (
                                                                    <div key={partyIndex}>{`(${party.CODE}) ${party.NAME}`}</div>
                                                                ))}
                                                            </td>
                                                            <td style={{ fontSize: "0.875rem" }}>
                                                                {item.parties.map((party, partyIndex) => (
                                                                    <div key={partyIndex}>{party.ADDRESS1}</div>
                                                                ))}
                                                            </td>
                                                            <td>
                                                                <div className="mt-5">
                                                                    {isCommitted ? (
                                                                        <span className="text-success fw-bold">Already Committed</span>
                                                                    ) : (
                                                                        <Button
                                                                            onClick={() => {
                                                                                router.push({
                                                                                    pathname: "/DR(AUDIT)/AuditObservation",
                                                                                    query: {
                                                                                        auditFileNo: auditFileNo,
                                                                                        subRegister: item.SR_NAME,
                                                                                        AuditPeriodFrom: item.FROM_AUDIT_PERIOD,
                                                                                        AuditPeriodTo: item.TO_AUDIT_PERIOD,
                                                                                        AuditConductedFrom: item.FROM_DT_AUDIT,
                                                                                        AuditConductedTo: item.TO_DT_AUDIT,
                                                                                        srocode: item.SR_CODE,
                                                                                        Drname: item.DR_EMPL_ID,
                                                                                        document_no: item.RDOCT_NO,
                                                                                        Book_no: 1,
                                                                                        Document_Year: item.RYEAR,
                                                                                        final_taxablevalue: item.FINAL_TAXABLE_VALUE,
                                                                                        TRAN_MAJ_CODE: item.TRAN_MAJ_CODE,
                                                                                        TRAN_MIN_CODE: item.TRAN_MIN_CODE
                                                                                    }
                                                                                });
                                                                            }}
                                                                            className="text-center mt-5"
                                                                        >
                                                                            Add Remarks
                                                                        </Button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                                {fetcheddata2.length === 0 && (
                                                    <tr>
                                                        <td colSpan={7} className="text-danger fw-bold">No data found</td>
                                                    </tr>
                                                )}
                                            </tbody>

                                        </Table>
                                    </div>

                                    <div className="pagination d-flex align-items-center justify-content-end">
                                        <div className="paginationMain mb-4">
                                            <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                                                <li className="PageItems">
                                                    Items per page:{" "}
                                                    <select className='text-center'
                                                        value={PageSize2}
                                                        onChange={(e) => {
                                                            setPageSize2(Number(e.target.value));
                                                            setCurrentPage2(1);
                                                        }}
                                                    >
                                                        {[5, 10, 15, 20, 30, 40, 50].map((pageSize2) => (
                                                            <option key={pageSize2} value={pageSize2}>
                                                                {pageSize2}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </li>
                                                <li className="pagesList ">
                                                    <a className="page-link">
                                                        Page {currentPage2} of {Math.ceil(fetchdataTwo.length / PageSize2)}
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className='paginationMain d-flex'>
                                            <ul className='pagination d-flex'>
                                                <li className='paginationPrev pageNav' onClick={() => setCurrentPage2(currentPage2 > 1 ? currentPage2 - 1 : currentPage2)}
                                                // disabled={currentPage === 1}
                                                >
                                                    <a className="page-link mb-2"  >
                                                        <Image alt='Image' width={15} height={18} src="/igrs/images/pagination-prev.jpg" />
                                                    </a>
                                                </li>
                                                <li className='paginationNext pageNav ' onClick={() => setCurrentPage2(currentPage2 < totalPages2 ? currentPage2 + 1 : totalPages2)}
                                                // disabled={currentPage === totalPages}
                                                >
                                                    <a className="page-link mb-4">
                                                        <Image alt='Image' width={15} height={18} src="/igrs/images/pagination-next.jpg" />
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            }

                        </Container>

                    </div>
                </div>
            </div >
        </div >
    );
};

export default AuditRemarks;