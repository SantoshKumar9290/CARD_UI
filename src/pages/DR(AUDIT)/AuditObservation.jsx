import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Container, Row, Card, Col, Form, Modal, Button, Table } from 'react-bootstrap';
import { useRouter } from "next/router";
import { getPartypropertyDetails, getpartydetailsdata, getAuditCashDetails, AddRemarksByDR, getauditCheckSlipData, UseGetCCAudit, getAuditMarketvaluedetails, getAuditRemarkDeatls } from "../../axios";
import { CallingAxios, ShowAlert, formatDate, Loading } from '../../GenericFunctions';
import { get } from "lodash";
import { toBase64 } from "../../util/CommonFunctions";
import { EXECUTANT_CODES } from "../../util/Constants";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
const doc_req = [{ 'label': "Doc Nature", 'value': 'OTHERS_DESC' }, { 'label': 'SRO Office', 'value': 'SRNAME' }, { 'label': 'Date of Stamp Purchased', 'value': 'DT_PURCH_STAMP', 'type': 'Date' }, { 'label': 'Date of Execution', 'value': 'E_DATE1' }, { 'label': 'Doc No.', 'value': 'DOCT_NO' }]
const seller_det = [{ 'label': 'Name', 'value': 'NAME' }, { 'label': 'Age', 'value': 'AGE' }, { 'label': 'Relation Name', 'value': "R_NAME" }, { 'label': 'Address', 'value': 'ADDRESS1' }];
const property_det = [{ 'label': 'Village/Boundaries', 'value': [{ 'label': "Village Name", "value": "VILLAGENAME" }, { 'label': 'East', 'value': 'EAST' }, { 'label': 'North', 'value': 'NORTH' }, { 'label': 'West', 'value': 'WEST' }, { 'label': 'South', 'value': 'SOUTH' }] }, { 'label': "Door/flat/Plot/Survey No./Extent", 'value': [{ 'label': 'Door', 'value': 'OLD_HOUSE_NO' }, { 'label': 'Flat', 'value': 'FLAT_NO' }, { 'label': 'Plot', 'value': 'PLOT_NO' }, { 'label': 'Survey No', 'value': 'SURVEY_NO' }, { 'label': 'Extent', 'value': 'EXTENT' }] }, { 'label': "Land use", 'value': "LANDUSE" }, { 'label': "Market Value", 'value': "MKT_VALUE" }];
const payment_det = [{ 'label': 'Stamp Duty Payable', 'value': 'SD_PAYABLE' }, { 'label': "Deficit Stamp Duty Payable", 'value': 'DSD_PAYABLE' }, { 'label': "User Charge Payable", 'value': 500 }, { 'label': "Registration Fee Payable", 'value': "RF_PAYABLE" }, { 'label': "Transfer Duty Payable", 'value': "TD_PAYABLE" }]
import Image from "next/image";
import Head from "next/head";

function AuditObservation() {
    const [formData, setFormData] = useState({
        documentNo: '',
        documentYear: '',
        bookNo: '',

    });
    const Loading = useAppSelector((state) => state.common.Loading);
    const router = useRouter();
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const modalRef = useRef(null);
    const [errors, setErrors] = useState({});
    const [partydetails, setPartydetails] = useState([]);
    const [auditcashdetails, setauditcashdetails] = useState([]);
    console.log(auditcashdetails, "auditcashdetails");

    const [propertydetails, setpropertydetails] = useState([]);
    const [showtable, setshowtable] = useState(false)
    const { auditFileNo, subRegister, AuditPeriodFrom, AuditPeriodTo, AuditConductedFrom, AuditConductedTo, srocode, Drname, Document_Year, Book_no, document_no, final_taxablevalue, TRAN_MAJ_CODE, TRAN_MIN_CODE } = router.query;
    console.log(TRAN_MAJ_CODE, TRAN_MIN_CODE, "srocode details");

    const parsedSrocode = parseInt(srocode);
    const [stampDutyLevied, setStampDutyLevied] = useState();
    const [stampDutyLeviable, setStampDutyLeviable] = useState();
    const [transferDutyLeviable, setTransferDutyLeviable] = useState();
    const [registrationFeeLeviable, setRegistrationFeeLeviable] = useState();
    const [userChargesLeviable, setUserChargesLeviable] = useState();
    const [selectedFontStyle, setSelectedFontStyle] = useState('');
    const [selectedSubitem, setSelectedSubIteam] = useState('');
    const [selectedStyleChoice, setSelectedStyleChoice] = useState('');
    const [textValue, setTextValue] = useState('');
    const [year, setYear] = useState('');
    const [otherReason, setOtherReason] = useState('');
    const [selectedItem, setSelectedItem] = useState('');
    const [subItem, setSubItem] = useState('');
    const [fileBase64, setFileBase64] = useState('');
    const [yearError, setYearError] = useState('');
    const [selectedItemError, setSelectedItemError] = useState('');
    const [subItemError, setSubItemError] = useState('');
    const [fileError, setFileError] = useState('');
    const [showDeficit, setShowDeficit] = useState(false);
    const [showReport, setShowReport] = useState(false);
    const [checkslipshow, setcheckslipshow] = useState(false);
    const [inputValue, setInputValue] = useState('');
    console.log(inputValue, "inputValue");

    const [responseData, setResponseData] = useState(null);
    const [district, setDistrict] = useState('');
    const [iarnumberdata, setIarnumber] = useState("");
    const [reason, setReason] = useState('');
    const [dataFetched, setDataFetched] = useState(false);

    const [deficitValues, setDeficitValues] = useState({});
    console.log(deficitValues, "deficitValues");

    const [PNO, setPNO] = useState(1);
    const [formState, setFormState] = useState({
        imageUrl: '',
        showImageAndDownload: false,
        pdfUrl: '',
        showdata: false,
        isLoading: false,
        showPopup: false,
        registrationYearError: '',
        options: [],
    })
    console.log(formState, "formstatr")
    const checkslipshowdata = () => {
        setcheckslipshow(false)
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    useEffect(() => {
        if (localStorage.getItem("param")) {
            window.location.reload();
            localStorage.removeItem('param')
        }
    })
    // useEffect(() => {
    //     handleSubmit()


    // }, [])

    const handleSubmit = async (e) => {

        // const errors = validateForm(formData);
        if (formData) {
            console.log(formData, "formData");

            try {
                let apiCalls;
                apiCalls = [
                    getAuditpartydata(formData),
                    getAuditpropertydetails(formData),
                    getAuditCashdeatls(formData),
                    // getAuditDocument(formData),
                ]

                CallingAxios(async () => {
                    await Promise.all(apiCalls);
                    router.query.Book_no = '';
                    router.query.document_no = '';
                    router.query.Document_Year = ''


                }
                )


            } catch (error) {
                console.error('Error fetching data:', error);
            }
            setshowtable(true)

        } else {
            setErrors(errors);
            // setshowtable(true)
        }

    };
    const handleChangevalue = (event) => {
        setInputValue(event.target.value);
    };
    useEffect(() => {
        marketvalueata()
    }, [auditcashdetails, inputValue]);
    useEffect(() => {

        // Fetch IAR number data from localStorage
        // const documents = localStorage.getItem("documents");
        // console.log("333333333333333333333",documents)
        // if (documents) {
        //     try {
        //         const parsedDocuments = JSON.parse(documents);
        //         console.log("Parsed documents from localStorage:", parsedDocuments.IAR_NUMBER);
        //         if (parsedDocuments.IAR_NUMBER) {
        //             console.log("IAR_NUMBER from parsed documents:", parsedDocuments.IAR_NUMBER);
        //             setIarnumber(parsedDocuments.IAR_NUMBER);
        //         } else {
        //             console.error('IAR_NUMBER not found in parsed documents');
        //         }
        //     } catch (error) {
        //         console.error('Error parsing documents from localStorage:', error);
        //     }
        // }


        handleSubmit();
        verifyedIarnumber();
        marketvalueata()


    }, [
        Document_Year,
        Book_no,
        document_no,

    ]);
    const verifyedIarnumber = async () => {
        const documents = localStorage.getItem("documents");
        const parsedDocuments = JSON.parse(documents);
        const posteddata = {
            SR_CODE: parsedSrocode,
            IAR_NUMBER: parsedDocuments.IAR_NUMBER
        };
        console.log("passingdata", posteddata)
        try {
            const response = await CallingAxios(getAuditRemarkDeatls(posteddata));
            console.log(response.data, "log4")
            const matchingItems = response.data.filter(item => item.IAR_NUMBER === parsedDocuments.IAR_NUMBER);
            console.log(matchingItems, "log5")
            setPNO(matchingItems.length + 1);
            console.log(matchingItems.length + 1, "log3")

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const marketvalueata = async () => {
        try {
            // Fetch market value details if inputValue is available
            console.log(auditcashdetails, "adjjad");

            if (inputValue && auditcashdetails.length > 0) {
                const resultdata = {
                    adv_amount: 0,
                    con_value: inputValue,
                    finalTaxbleValue: inputValue,
                    flat_nonflat: "N",
                    local_body: 3,
                    marketValue: 0,
                    sroNumber: "",
                    tmaj_code: TRAN_MAJ_CODE,
                    tmin_code: TRAN_MIN_CODE
                };
                console.log(resultdata, "marketvaiskhsa");
                const response = await CallingAxios(getAuditMarketvaluedetails(resultdata));
                console.log(response.data, "marketvalue");
                setResponseData(response.data);
            }



        } catch (error) {

        }
    }
    const fetchData = async () => {

        try {
            const partyData = await getAuditpartydata();
            const cashDetails = await getAuditCashdeatls();
            const propertyData = await getAuditpropertydetails();

            setPartydetails(partyData);
            setAuditCashDetails(cashDetails);
            setPropertyDetails(propertyData);

        } catch (error) {
            console.error('Error fetching data:', error);

        } finally {

        }
    };
    const validateForm = (data) => {
        let errors = {};
        if (!data.documentNo.trim()) {
            errors.documentNo = 'Document No is required';
        }
        if (!data.documentYear.trim()) {
            errors.documentYear = 'Document Year is required';
        }
        if (!data.bookNo.trim()) {
            errors.bookNo = 'Book No is required';
        }
        return errors;
    };
    const handleFontStyleChange = (e) => {
        setSelectedFontStyle(e.target.value);
    };
    const handleselectSubItem = (e) => {
        setSelectedSubIteam(e.target.value);
    };


    const handleStyleChoiceChange = (event) => {
        setSelectedStyleChoice(event.target.value);

    };
    const PDF = useRef();
    const handleAmountChange = (e, index) => {
        const newValue = parseFloat(e.target.value);
        const updatedDetails = [...stampDutyLevied];
        updatedDetails[index].AMOUNT = newValue;
        updatestampDutyLevied(updatedDetails);
    };
    const handleTextChange = (e) => {
        const value = e.target.value;

        if (!value.includes("'") && !value.includes('"') && value.length <= 2000) {
            setTextValue(value);
        } else {

            ShowAlert(false, "Quotes are not allowed! 2000 chars only");
        }
    };
    const calculateDeficit = () => {
        const newDeficitValues = {};

        auditcashdetails.forEach((data, index) => {
            let deficitValue = 0;

            if (data.ACCOUNT_CODE === 7) {
                deficitValue = data.AMOUNT + data.AMOUNT_BY_ONLINE + data.AMOUNT_BY_DD + data.AMOUNT_BY_CHALLAN - responseData.sd_p;
            } else if (data.ACCOUNT_CODE === 6) {
                deficitValue = data.AMOUNT + data.AMOUNT_BY_ONLINE + data.AMOUNT_BY_DD + data.AMOUNT_BY_CHALLAN - responseData.td_p;
            } else if (data.ACCOUNT_CODE === 1) {
                deficitValue = data.AMOUNT + data.AMOUNT_BY_ONLINE + data.AMOUNT_BY_DD + data.AMOUNT_BY_CHALLAN - responseData.rf_p;
            } else {
                deficitValue = data.AMOUNT - userChargesLeviable;
            }

            newDeficitValues[index] = {
                accountCode: data.ACCOUNT_CODE,
                deficitValue: deficitValue,
            };
        });

        setDeficitValues(newDeficitValues);
        setShowDeficit(true);
    };


    const getAuditpartydata = async (formData) => {
        let resultdata = {
            srCode: parsedSrocode,
            bookNo: Book_no,
            docNo: document_no,
            regYear: Document_Year
        };
        console.log(resultdata, "resultdatauyaudyaud");
        try {
            const response = await CallingAxios(getpartydetailsdata(resultdata));
            if (response.status) {
                setPartydetails(response.data,);

            }
            console.log(response.data, "ieieuiqeiquiqqi")
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const getAuditCashdeatls = async (formData) => {
        let resultdata = {
            srCode: parsedSrocode,
            bookNo: Book_no,
            docNo: document_no,
            regYear: Document_Year
        };
        console.log(resultdata, "result1234567");
        try {
            const response = await CallingAxios(getAuditCashDetails(resultdata));
            console.log(response, "response123");

            if (response.status) {
                setauditcashdetails(response.data,);
            }

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const getAuditDocument = async (formData) => {
        setFormState((prevState) => ({
            ...prevState,
            isLoading: true,
            imageUrl: '',
            pdfUrl: ''
        }));
        let resultdata = {
            SR_CODE: parsedSrocode,
            BOOK_NO: Book_no,
            DOCT_NO: document_no,
            REG_YEAR: Document_Year
        };
        const result = await CallingAxios(UseGetCCAudit(resultdata));
        if (result?.data) {
            if (result?.data[0]?.IMAGE) {
                const imageData = result.data[0].IMAGE.data;

                setFormState((prevState) => ({
                    ...prevState,
                    imageUrl: toBase64(imageData),

                    showdata: true,
                    showImageAndDownload: true,
                    pdfUrl: '',

                    isLoading: false,

                }));
            } else if (result?.data?.dataBase64) {
                const decodedPdf = atob(result.data.dataBase64);
                const byteArray = new Uint8Array(decodedPdf.length);
                for (let i = 0; i < decodedPdf.length; i++) {
                    byteArray[i] = decodedPdf.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                setFormState((prevState) => ({
                    ...prevState,
                    pdfUrl: url,
                    showdata: false,
                    showImageAndDownload: true,
                    isLoading: false,
                }));
                return () => {
                    URL.revokeObjectURL(url);
                };
            }
            else if (result?.data?.database64 === null) {
                ShowAlert(false, "No Data Found", '');
                setFormState((prevState) => ({
                    ...prevState,
                    isLoading: false,
                }));
            }
            else {
                ShowAlert(false, result?.message, '');
                setFormState((prevState) => ({
                    ...prevState,
                    isLoading: false,
                }));
            }
        }
        else {
            ShowAlert(false, "No Data Found", '');
            setFormState((prevState) => ({
                ...prevState,
                isLoading: false,
            }));
        }


    };
    const downloadImage = () => {
        const link = document.createElement('a');
        link.href = formState.imageUrl;
        link.download = 'audit_image.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    const downloadPdf = () => {
        const link = document.createElement('a');
        link.href = formState.pdfUrl;
        link.download = 'audit_document.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getAuditpropertydetails = async (formData) => {
        let resultdata = {
            srCode: srocode,
            bookNo: Book_no,
            docNo: document_no,
            regYear: Document_Year
        };

        try {
            const response = await CallingAxios(getPartypropertyDetails(resultdata));

            if (response.status) {
                setpropertydetails(response.data,);
            }

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const handleYearChange = (e) => {
        const { value } = e.target;
        setYear(value);
        setYearError(value ? '' : 'Please enter a year.');
    };

    const handleSelectedItemChange = (e) => {
        const { value } = e.target;
        setSelectedItem(value);
        setSelectedItemError(value ? '' : 'Please select an item.');
    };

    const handleSubItemChange = (e) => {
        const { value } = e.target;
        setSubItem(value);
        setSubItemError(value ? '' : 'Please select a sub item.');
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64String = event.target.result;
            const base64WithoutType = base64String.split(',')[1];
            setFileBase64(base64WithoutType);
            setFileError('');
        };
        reader.readAsDataURL(file);
        const minFileSizeInBytes = 5 * 1024 * 1024;
        // if (file < minFileSizeInBytes) {
        //     alert('Please select a file with a minimum size of 5 MB.');
        //     return;
        // }


    };


    const handleUpload = () => {
        let isValid = true;

        if (!fileBase64) {
            setFileError('Please select a file.');
            isValid = false;
        }
    };
    const getCheckSlip = async (index) => {

        let result = await CallingAxios(getauditCheckSlipData({ srCode: parsedSrocode, rDoc: document_no, regYear: Document_Year, bookNo: Book_no }));
        if (result.status) {
            setShowReport(result.data);
            setcheckslipshow(true)

        } else {
            ShowAlert(false, result.message, '');
        }
    }
    const sellerList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => EXECUTANT_CODES.includes(s.CODE))
        } else {
            return [];
        }
    }, [showReport]);
    const BuyersList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'partyDetails', []).filter(s => !EXECUTANT_CODES.includes(s.CODE))
        } else {
            return [];
        }
    }, [showReport]);
    const representativeList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'representative', [])
        } else {
            return []
        }
    }, [showReport]);
    const propertyList = useMemo(() => {
        if (showReport) {
            return get(showReport, 'schedule', [])
        } else {
            return []
        }
    }, [showReport])
    const deficit_sd = Object.values(deficitValues).find(item => item.accountCode === 7)?.deficitValue || 0;
    const deficit_td = Object.values(deficitValues).find(item => item.accountCode === 6)?.deficitValue || 0;
    const deficit_rf = Object.values(deficitValues).find(item => item.accountCode === 1)?.deficitValue || 0;
    const deficit_usercharge = Object.values(deficitValues).find(item => item.accountCode === 59)?.deficitValue || 0;
    const deficit_amount = deficit_sd + deficit_td + deficit_rf + deficit_usercharge;

    const FinalsubmitionHandlar = () => {

        let isValid = true;
        if (!year) {
            setYearError('Please enter a year.');
            isValid = false;
        }

        // if (!fileBase64) {
        //     setFileError('Please select a file.');
        //     isValid = false;
        // }
        if (!textValue) {
            setTextValue("please enter text filed")
        }

        if (isValid) {
            const documents = localStorage.getItem("documents");
            const parsedDocuments = JSON.parse(documents);
            console.log(parsedDocuments, "parsedDocuments");

            const finaldata = {
                iar_number: parsedDocuments.IAR_NUMBER,
                sr_code: srocode,
                book_no: Book_no,
                reg_year: Document_Year,
                doct_no: document_no,
                dr_remarks_1: textValue,
                dr_remarks_1_by: Drname,
                auditFile: fileBase64,
                REMARK_ID: year,
                REMARK_ITEM: district,
                REMARK_SUB_ITEM: reason,
                PARA_NO: year,
                deficit_amount: deficit_amount,
                deficit_sd: deficit_sd,
                deficit_usercharge: deficit_usercharge,
                deficit_rf: deficit_rf,
                deficit_td: deficit_td,
                RESP_SRO: subregister

            }

            CallingAxios(AddRemarksByDR(finaldata))
                .then(response => {
                    console.log(response);
                    if (response.status) {
                        ShowAlert(true, "Comments Added Successfully", "")
                        let committedItems = JSON.parse(localStorage.getItem('committedItems')) || [];
                        committedItems.push({ document_no: finaldata.doct_no });
                        localStorage.setItem('committedItems', JSON.stringify(committedItems));

                        router.push('/DR(AUDIT)/auditRemarks');

                    }
                    console.log(response.data, "@@@@@@@@@@@@@@@@@@@@@")

                })
                .catch(error => {
                    console.error("Error:", error);
                });





        }

    }
    const districtOptions = [
        { value: '', label: 'Select' },
        { value: 'Loss of Revenue', label: 'Loss of Revenue' },
        { value: 'Procedures lapse', label: 'Procedures lapse' }
    ];
    const reasonOptions = {
        'Loss of Revenue': [
            { value: '', label: 'Select' },
            { value: 'Wrong Adoption of M.V', label: 'Wrong Adoption of M.V' },
            { value: 'MisClassification of Document', label: 'Misclassification of Document' },
            { value: 'Improper Scurtiny', label: 'Improper Scrutiny' },
            { value: 'Others', label: 'Others' }
        ],
        'Procedures lapse': [
            { value: '', label: 'Select' },

            { value: 'Prohibites Property', label: 'Prohibited Property' },
            { value: 'Wrong Endosement', label: 'Wrong Endorsement' },
            { value: 'Others', label: 'Others' }
        ]
    };


    const handleDistrictChange = (e) => {
        const selectedDistrict = e.target.value;
        setDistrict(selectedDistrict);

        setReason('');
        setOtherReason('');
    };
    const handleInputChange = (e) => {
        const value = e.target.value;
        console.log(e.target.value, "98765678");

        setdeficintamount(value);

    };
    const [subregister, setsubregister] = useState('')
    console.log(subregister, "subregister");

    const handlesubregister = (e) => {
        setsubregister(e.target.value);
    };



    const handleReasonChange = (e) => {
        const selectedReason = e.target.value;
        setReason(selectedReason);
        setOtherReason('');
    };
    const handleOtherReasonChange = (e) => {
        const value = e.target.value;
        setOtherReason(value);
    };
    return (
        <div className="pageMainWrap innerpage" >
            <Head>
                <title>Add Observation</title>
                <meta name="description" content="login" />
                <link rel="icon" href="/igrsfavicon.ico" />
            </Head>
            <div className="mainWrapper mx-3">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Add Observation</h4>
                    </div>
                    <div className="documentsTable pageTableMain pageTableContainer">


                        {/* <Row>
                            <Col className=' text-center'>
                                <h6>AUDIT FILE NO:{auditFileNo ? auditFileNo : iarnumberdata}</h6>
                            </Col>
                        </Row> */}

                        <Row className='mt-1 p-2' style={{ backgroundColor: "#274c77", color: "white", }}>
                            <Col lg={3}>SRO: {subRegister}-({srocode})</Col>
                            <Col lg={3}>BOOK NO: {Book_no}</Col>
                            <Col lg={3}>DOCT NO : {document_no}</Col>
                            <Col lg={3}>REG YEAR :{Document_Year}  </Col>



                            {/* <Col>Audit period Form: {new Date(AuditPeriodFrom).toLocaleDateString('en-GB')} To {new Date(AuditPeriodTo).toLocaleDateString('en-GB')}</Col>
                        <Col>Audit conducted:{new Date(AuditConductedFrom).toLocaleDateString('en-GB')} To {new Date(AuditConductedTo).toLocaleDateString('en-GB')}</Col> */}
                        </Row>


                        {showtable && (

                            <div>


                                {
                                    partydetails && Array.isArray(partydetails) && (
                                        <>
                                            <h6>Which is Registered on</h6>
                                            {partydetails.map((data, index) => (
                                                <h6 key={index}>
                                                    {data.PARTY_TYPE === 'CL' ? 'CLAIMANT(1):' : (data.PARTY_TYPE === 'REP' ? 'REPRESENTATION:' : 'EXECUTANT(1)')} {data.NAME} {data.R_NAME} Address: {data.ADDRESS_NEW}
                                                </h6>
                                            ))}
                                        </>
                                    )
                                }
                                <Row>
                                    <Col lg={2} md={8} sm={12}><Button onClick={getCheckSlip}>Check Slip</Button></Col>
                                    <Col lg={4} md={8} sm={12}>
                                        <div>
                                            {formState.isLoading && <div>Loading...</div>}
                                            {formState.showImageAndDownload && (
                                                <div>
                                                    {formState.showdata ? (
                                                        <div>
                                                            <img src={formState.imageUrl} alt="Audit Image" />
                                                            <button onClick={downloadImage}>Download Image</button>
                                                        </div>
                                                    ) : (
                                                        <div>

                                                            view Document  <Image width={20} height={23} src="/card/images/Viewdetails.svg" alt="img" onClick={downloadPdf} />

                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                            {formState.showPopup && (
                                                <div>

                                                </div>
                                            )}
                                            <Button className="clear" onClick={() => getAuditDocument({ bookNo: formData.bookNo, documentNo: formData.documentNo, documentYear: formData.documentYear })}>Document</Button>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>


                                </Row>



                                <Card.Body>
                                    <Row>
                                        <Col lg={5} md={8} sm={12} >

                                            <div className="wrapperInner mt-4">
                                                <div className="acknowledgement">
                                                    <h4>Remarks</h4>
                                                </div>
                                                <div className="documentsTable pageTableMain pageTableContainer">

                                                    {/* <div className="row"> */}
                                                    {/* <div className="col-12 mt-4 border border-1 border-dark rounded-3"> */}
                                                    {/* <h6 className='w-100 text-white text-start p-2 ' style={{ backgroundColor: "#274c77", color: "white", }}>Remarks</h6> */}
                                                    <Row className="mt-4">

                                                        <Row className="">
                                                            <Col lg={6}>
                                                                <h6>P.NO:/BOOK NO:/DOCT NO:/YEAR:</h6>
                                                                <Form.Select onChange={handleYearChange} style={{ height: '40px' }}>
                                                                    <option>Select</option>
                                                                    <option value={`${PNO}/${Book_no}/${document_no}/${Document_Year}`}>
                                                                        {PNO}/{Book_no}/{document_no}/{Document_Year}
                                                                    </option>
                                                                </Form.Select>
                                                            </Col>
                                                        </Row>

                                                    </Row>
                                                    <div className="row">
                                                        <div className="col-md-6 mb-3">
                                                            <label className="form-label">
                                                                Audit Item <span className="text-danger fs-6 fw-bold">*</span>
                                                            </label>
                                                            <select
                                                                name="districtCode"
                                                                id="districtCode"
                                                                className="form-select"
                                                                autoComplete="off"
                                                                value={district}
                                                                style={{ height: '40px' }}
                                                                onChange={handleDistrictChange}
                                                            >
                                                                {districtOptions.map(option => (
                                                                    <option key={option.value} value={option.value}>{option.label}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div className="col-md-6 mb-3">
                                                            <label className="form-label">
                                                                Reason <span className="text-danger fs-6 fw-bold">*</span>
                                                            </label>
                                                            <select
                                                                name="sroCode"
                                                                id="sroCode"
                                                                className="form-select"
                                                                autoComplete="off"
                                                                value={reason}
                                                                style={{ height: '40px' }}
                                                                onChange={handleReasonChange}
                                                            >
                                                                {reasonOptions[district] && reasonOptions[district].map(option => (
                                                                    <option key={option.value} value={option.value}>{option.label}</option>
                                                                ))}
                                                            </select>
                                                            {reason === 'Others' && (
                                                                <div className="mt-2">
                                                                    <label className="form-label">Please specify:</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control"
                                                                        value={otherReason}
                                                                        style={{ height: '40px' }}
                                                                        onChange={handleOtherReasonChange}
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {district && reason && (
                                                        <div className="mt-3">
                                                            <Form>
                                                                <div className="col-md-12 mt-3">
                                                                    <textarea
                                                                        style={{
                                                                            width: '100%',
                                                                            height: '200px',
                                                                            fontFamily: 'Arial',
                                                                            fontSize: '14px',
                                                                            fontStyle: 'normal',
                                                                            fontWeight: 'normal'
                                                                        }}
                                                                        value={textValue}
                                                                        onChange={handleTextChange}
                                                                        className="form-control"
                                                                    />
                                                                </div>
                                                                <Row className="mt-3">
                                                                    <Col lg={6} className=''>
                                                                        <label>Enter the Name of the responsible sub Register for para: </label>
                                                                        <input type="text" className="form-control" style={{ height: '60px' }} value={subregister}
                                                                            onChange={handlesubregister} />
                                                                    </Col>
                                                                    <Col lg={5} className=" rounded p-1 mt-4">


                                                                        <input
                                                                            type="file"
                                                                            className="form-control"
                                                                            accept="application/pdf"
                                                                            style={{ height: '60px', marginTop: '20px' }}
                                                                            onChange={handleFileChange}
                                                                        />


                                                                        {fileError && <div className="text-danger">{fileError}</div>}


                                                                    </Col>
                                                                </Row>
                                                            </Form>
                                                        </div>
                                                    )}
                                                </div>
                                                {/* </div>
                                                    </div> */}
                                            </div>

                                        </Col>

                                        <Col lg={7} md={8} sm={12} className="mb-4 ps-lg-4">
                                            <div className="wrapperInner mt-4">
                                                <div className="acknowledgement">
                                                    <h4>As per value of Document</h4>
                                                </div>
                                                <div className="documentsTable pageTableMain pageTableContainer">
                                                    {/* <div className="row text-dark mt-4 border border-1 border-dark pb-3 rounded-3">
                                                    <h6 className='w-100 text-white text-start p-2 ' style={{ backgroundColor: "#274c77", color: "white", }}>As per value of Document</h6> */}
                                                    <div className="table-responsive">
                                                        <table className="table table-striped">
                                                            <thead>
                                                                <tr>
                                                                    <th>Description</th>
                                                                    <th></th>
                                                                    <th></th>
                                                                    <th>Deficit</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td>Chargeable value</td>
                                                                    <td>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control"
                                                                            value={final_taxablevalue}
                                                                            readOnly
                                                                            style={{ height: '40px' }}
                                                                        />
                                                                        <span>Amount Levied</span>
                                                                    </td>
                                                                    <td>
                                                                        <input
                                                                            type="number"
                                                                            className="form-control"
                                                                            value={inputValue}
                                                                            onChange={handleChangevalue}
                                                                            style={{ height: '40px' }}
                                                                        />
                                                                        <span>Amount Leviable</span>
                                                                    </td>
                                                                    {inputValue &&
                                                                        <td>
                                                                            <input
                                                                                type="text"
                                                                                className="form-control"
                                                                                value={final_taxablevalue - inputValue}
                                                                                readOnly
                                                                                style={{ height: '40px' }}
                                                                            />
                                                                        </td>
                                                                    }
                                                                </tr>

                                                                {auditcashdetails && Array.isArray(auditcashdetails) && (
                                                                    auditcashdetails.map((data, index) => (

                                                                        <tr key={index}>
                                                                            <td>
                                                                                {data.ACCOUNT_CODE === 7 && "Stamp Duty"}
                                                                                {data.ACCOUNT_CODE === 6 && "Transfer Duty"}
                                                                                {data.ACCOUNT_CODE === 1 && "Registration Fee"}
                                                                                {data.ACCOUNT_CODE === 59 && "User Charges"}
                                                                            </td>
                                                                            <td>

                                                                                {data.ACCOUNT_CODE === 7 ? (
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-control"
                                                                                        value={data.AMOUNT + data.AMOUNT_BY_ONLINE + data.AMOUNT_BY_CHALLAN + data.AMOUNT_BY_CHALLAN}
                                                                                        style={{ height: '40px' }}
                                                                                        onChange={(e) => handleAmountChange(e, index)}
                                                                                    />
                                                                                ) : (
                                                                                    <input
                                                                                        type="number"
                                                                                        className="form-control"
                                                                                        value={data.AMOUNT + data.AMOUNT_BY_ONLINE + data.AMOUNT_BY_DD + data.AMOUNT_BY_CHALLAN}
                                                                                        style={{ height: '40px' }}
                                                                                        onChange={(e) => handleAmountChange(e, index)}
                                                                                    />
                                                                                )}
                                                                            </td>

                                                                            <td>
                                                                                <input
                                                                                    type="number"
                                                                                    className="form-control"
                                                                                    style={{ height: '40px' }}
                                                                                    value={
                                                                                        data.ACCOUNT_CODE === 7 ? (responseData === null ? '' : responseData.sd_p) :
                                                                                            data.ACCOUNT_CODE === 6 ? (responseData === null ? '' : responseData.td_p) :
                                                                                                data.ACCOUNT_CODE === 1 ? (responseData === null ? '' : responseData.rf_p) :
                                                                                                    userChargesLeviable
                                                                                    }
                                                                                />
                                                                            </td>
                                                                            <td>
                                                                                {showDeficit && (
                                                                                    <input
                                                                                        type="number"
                                                                                        className="form-control"
                                                                                        style={{ height: '40px' }}
                                                                                        // value={
                                                                                        //     data.ACCOUNT_CODE === 7 ? (data.AMOUNT+ data.AMOUNT_BY_ONLINE+data.AMOUNT_BY_DD+data.AMOUNT_BY_CHALLAN - responseData.sd_p) :
                                                                                        //         data.ACCOUNT_CODE === 6 ? (data.AMOUNT+ data.AMOUNT_BY_ONLINE+data.AMOUNT_BY_DD+data.AMOUNT_BY_CHALLAN - responseData.td_p) :
                                                                                        //             data.ACCOUNT_CODE === 1 ? (data.AMOUNT+ data.AMOUNT_BY_ONLINE+data.AMOUNT_BY_DD+data.AMOUNT_BY_CHALLAN - responseData.rf_p) :
                                                                                        //                 (data.AMOUNT - userChargesLeviable)
                                                                                        // }
                                                                                        value={deficitValues[index]?.deficitValue || ''}
                                                                                        readOnly
                                                                                    // onChange={handleInputChange}
                                                                                    />
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                    ))
                                                                )}
                                                                {/* <td></td>
                                                        <td>{final_taxablevalue}</td> */}

                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    <div className='col-md-12 d-flex justify-content-end'>
                                                        <Button onClick={calculateDeficit} >Calculate Deficit</Button>
                                                    </div>
                                                </div>
                                                {/* </div> */}
                                            </div>
                                        </Col>

                                    </Row>

                                    <Row>
                                        <Col lg={12} className='d-flex justify-content-center pt-3'><Button onClick={FinalsubmitionHandlar}>Save</Button></Col>
                                    </Row>


                                </Card.Body>
                            </div>



                        )}

                        <Modal show={checkslipshow} onHide={checkslipshowdata} className='documentModal modal-xl '>
                            <Modal.Header closeButton>
                                <Modal.Title>Check Slip</Modal.Title>
                            </Modal.Header>

                            {

                                showReport ? <div className={styles.pdfContainer} ref={PDF}>
                                    {
                                        !showDetails && <>
                                            <div className={styles.apHeader}>
                                                <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                                                <div>
                                                    <span>REGISTRATION & STAMPS DEPARTMENT</span>
                                                    <span>GOVERNMENT OF ANDHRA PRADESH</span>
                                                </div>
                                            </div>
                                            <div className={styles.docHead}><span>CHECKSLIP</span></div>
                                            <div className={styles.DandT}>
                                                <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                                                <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes())}</span></div>
                                            </div>
                                        </>
                                    }
                                    <div className={styles.heading} key='1'>Document Details:</div>
                                    <div className={styles.dataDiv} key='2' style={{ display: 'flex' }}>
                                        {
                                            doc_req.map((o, index) => {
                                                let value = get(showReport, `docDetails.0.${o.value}`, '--');
                                                if (value !== '--' && o.type === 'Date') {
                                                    value = value ? formatDate(value) : '--';
                                                }
                                                return <div className={styles.pair} key={`doc_${index}`} style={{ display: 'flex' }}>
                                                    <div>{o.label}:</div>
                                                    <div>{value}</div>
                                                </div>
                                            })
                                        }
                                    </div>
                                    {
                                        sellerList.length ?
                                            <>
                                                <div className={styles.heading} key='3'>Seller Details:</div>
                                                <Table striped bordered hover className={styles.tabStyle}>
                                                    <thead>
                                                        <tr>
                                                            <th>SL NO.</th>
                                                            {
                                                                seller_det.map((s, index) => {
                                                                    return <th key={index}>{s.label}</th>
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            sellerList.map((s, index) => {
                                                                return (<tr key={index}>
                                                                    <td>{index + 1}</td>
                                                                    {
                                                                        seller_det.map((d, ind) => {
                                                                            return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                        })
                                                                    }
                                                                </tr>)
                                                            })
                                                        }
                                                    </tbody>
                                                </Table>
                                            </>
                                            : <></>
                                    }
                                    {
                                        BuyersList.length ?
                                            <>
                                                <div className={styles.heading} key='4'>Buyers Details:</div>
                                                <Table striped bordered hover className={styles.tabStyle}>
                                                    <thead>
                                                        <tr>
                                                            <th>SL NO.</th>
                                                            {
                                                                seller_det.map((s, index) => {
                                                                    return <th key={index}>{s.label}</th>
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            BuyersList.map((s, index) => {
                                                                return (<tr key={index}>
                                                                    <td>{index + 1}</td>
                                                                    {
                                                                        seller_det.map((d, ind) => {
                                                                            return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                        })
                                                                    }
                                                                </tr>)
                                                            })
                                                        }
                                                    </tbody>
                                                </Table>
                                            </>
                                            : <></>
                                    }
                                    {
                                        representativeList.length ?
                                            <>
                                                <div className={styles.heading} key='5'>Representative Details:</div>
                                                <Table striped bordered hover className={styles.tabStyle}>
                                                    <thead>
                                                        <tr>
                                                            <th>SL NO.</th>
                                                            {
                                                                seller_det.map((s, index) => {
                                                                    return <th key={index}>{s.label}</th>
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            representativeList.map((s, index) => {
                                                                return (<tr key={index}>
                                                                    <td>{index + 1}</td>
                                                                    {
                                                                        seller_det.map((d, ind) => {
                                                                            return <td key={ind}>{get(s, `${d.value}`, '--')}</td>
                                                                        })
                                                                    }
                                                                </tr>)
                                                            })
                                                        }
                                                    </tbody>
                                                </Table>
                                            </>
                                            : <></>
                                    }
                                    {
                                        propertyList.length ?
                                            <>
                                                <div className={styles.heading} key='6'>Property Details:</div>
                                                <Table striped bordered hover>
                                                    <thead>
                                                        <tr>
                                                            <th>SL NO.</th>
                                                            {
                                                                property_det.map((s, index) => {
                                                                    return <th key={index}>{s.label}</th>
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            propertyList.map((s, index) => {
                                                                return (<tr key={index}>
                                                                    <td>{index + 1}</td>
                                                                    {
                                                                        property_det.map((d, ind) => {
                                                                            return <td key={ind} className={typeof d.value !== 'string' ? styles.flexCol : ''}>{
                                                                                typeof d.value !== 'string' ?
                                                                                    d.value.map((ob, k) => {
                                                                                        return <div className={styles.tdRow} key={k}>
                                                                                            <label>{ob.label}: </label>
                                                                                            <span>{get(s, `${ob.value}`, '--')}</span>
                                                                                        </div>
                                                                                    })
                                                                                    :
                                                                                    get(s, `${d.value}`, '--')
                                                                            }</td>
                                                                        })
                                                                    }
                                                                </tr>)
                                                            })
                                                        }
                                                    </tbody>
                                                </Table>
                                            </>
                                            : <></>
                                    }
                                    <div className={styles.heading} key='7'>Chargeable Value Details:</div>
                                    <Table striped bordered hover>
                                        <thead>
                                            <tr>
                                                <th>Market Value</th>
                                                <th>Consideration Value</th>
                                                <th>Chargeable value(Rounded to next Rs.500/-)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>{propertyList.reduce((sum, p) => { return sum + (get(p, 'MKT_VALUE', 0)) }, 0)}</td>
                                                <td>{propertyList.reduce((sum, p) => (sum + (get(p, 'CON_VALUE', '0'))), 0)}</td>
                                                <td>{get(showReport, 'docDetails.0.FINAL_TAXABLE_VALUE', 0)}</td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <div className={styles.heading}>Payable Amount Details:</div>
                                    <Table striped bordered hover>
                                        <thead>
                                            <tr>
                                                {
                                                    payment_det.map((p, index) => <th key={index}>{p.label}</th>)
                                                }
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                {
                                                    payment_det.map((p, index) => {
                                                        let value = p.value == 500 ? 500 : get(showReport, `docDetails.0.${p.value}`, '--');
                                                        return <td key={index}>{value}</td>
                                                    })
                                                }
                                            </tr>
                                        </tbody>
                                    </Table>

                                    {
                                        showDetails && <div className={styles.btnDiv}>

                                        </div>
                                    }
                                </div>
                                    :
                                    <div className="pageMainWrap innerpage">
                                        <div className="mainWrapper">
                                            <div className="wrapperInner">
                                                null
                                            </div>
                                        </div>
                                    </div>

                            }
                        </Modal>


                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuditObservation;