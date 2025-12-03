import { useEffect, useState } from 'react';
import { CallingAxios, ShowAlert, CheckStorageData, DateFormator, GetCurrentDate } from '../GenericFunctions';
import { getTDAllocationDetails, getTDAllocationDetailsDrilldown, getTDAllocationPDF, getTDAllocationDrillPDF, getTDAllocationPDFA, getTDAllocationPDFB, getTDAllocationPDFC, getTDAllocationPDFD, getTDAllocationPDFE, getTDAllocationPDFF, getTDAllocationPDFG, getTDAllocationPDFH, getTDAllocationPDFI, getTDAllocationPDFJ, getTDAllocationPDFK, getTDAllocationPDFL, getTDAllocationPDFM, getTDAllocationPDFN, getTDAllocationPDFO, getTDAllocationDrillPDFA, getTDAllocationDrillPDFB, getTDAllocationDrillPDFC, getTDAllocationDrillPDFD, getTDAllocationDrillPDFE, getTDAllocationDrillPDFF, getTDAllocationDrillPDFG, getTDAllocationDrillPDFH, getTDAllocationDrillPDFI, getTDAllocationDrillPDFJ, getTDAllocationDrillPDFK, getTDAllocationDrillPDFL, getTDAllocationDrillPDFM, getTDAllocationDrillPDFN, getTDAllocationDrillPDFO, loginWithPassword, getTDAllocationDetailsA } from '../axios';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import TableSelectDate from '../components/TableSelectDate';
import Button from '../components/Button';
import styles from '../styles/pages/GetPahaniDetails.module.scss';
import { Col, Container, Row, Table } from 'react-bootstrap';
import moment from 'moment';
import React from 'react';

const tdAllocationFormsList = [
    { title: "FORM A", code: 1 },
    { title: "FORM B", code: 2 },
    { title: "FORM C", code: 3 },
    { title: "FORM D", code: 4 },
    { title: "FORM E", code: 5 },
    { title: "FORM F", code: 6 },
    { title: "FORM G", code: 7 },
    { title: "FORM H", code: 8 },
    { title: "FORM I", code: 9 },
    { title: "FORM J", code: 10 },
    { title: "FORM K", code: 11 },
    { title: "FORM L", code: 12 },
    { title: "FORM M", code: 13 },
    { title: "FORM N", code: 14 },
    { title: "FORM O", code: 15 },
]

const TdAllocationReports = () => {

    const [loginDetails, setLoginDetails] = useState<{}>({});
    const [fetchdata, setFetchData] = useState<any>([]);
    const [drilldata, setDrillData] = useState<any>([]);
    const [addDetails, setAddDetails] = useState(false);
    const [showdata, setShowdata] = useState(false);
    const [localbodyname, setLocalbodyname] = useState('')
    const [hoveredRow, setHoveredRow] = useState(null);
    const [formList, setFormList] = useState<any>(tdAllocationFormsList);
    let [maxD,setMaxD]= useState<any>(Date);
    const [formdata, setFormData] = useState({
        srocode: (loginDetails as any).SR_CODE,
        fromDate: '',
        toDate: '',
        listDetails: ''
    })


    const handleMouseEnter = (index) => {
        setHoveredRow(index);
    };

    const handleMouseLeave = () => {
        setHoveredRow(null);
    };

    const hoverStyle = {
        textDecoration: 'underline',
        color: 'blue',
        cursor: 'pointer',
    };


    const getLoginDetails = () => {
        const details = localStorage.getItem('loginDetails');
        if (details) {
            return JSON.parse(details)
        }
    }

    const resetFields = () => {
        setAddDetails(false);
        setShowdata(false);
        setFetchData([]);
        setDrillData([]);
    }

    const onChange = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        if (addName === 'fromDate' || addName === 'toDate') {
            resetFields();
        }
        if (addName === 'fromDate') {
            setFormData({
                ...formdata,
                [addName]: addValue,
                toDate: ''
            });
        } else {
            setFormData({
                ...formdata,
                [addName]: addValue
            });
        }
    };

    useEffect(()=>{
        let cDate :any= new Date();
        let dd = String(new Date(cDate).getDate()).padStart(2,"0")
        let mm = String(new Date().getMonth() + 1).padStart(2, '0'); //January is 0!
        let yyyy = new Date(cDate).getFullYear();
        setMaxD(yyyy+'-'+mm+'-'+dd)
    },[])

    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
            const details = getLoginDetails();
            let newList = [...formList]
            setFormList(newList)
            if (details) {
                setLoginDetails(details);
            }
        }
    }, [])

    const getAllocationDetails = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY")
            };
            const result = await CallingAxios(getTDAllocationDetails(data));
            if (result.status) {
                setFetchData(result.data);
                setAddDetails(false);
                setShowdata(true);
            } else {
                ShowAlert(false, result.message, "");
                setFetchData([]);
            }
        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }


    const excelConvertA = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFA(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertB = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFB(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertC = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFC(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertD = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFD(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertE = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFE(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertF = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFF(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertG = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFG(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertH = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFH(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertI = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFI(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertJ = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFJ(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertK = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFK(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertL = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFL(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertM = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFM(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertN = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFN(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertO = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationPDFO(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }

    const excelConvertDrillA = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFA(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillB = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFB(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillC = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFC(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillD = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFD(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillE = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFE(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillF = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFF(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillG = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFG(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillH = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFH(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillI = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFI(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillJ = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFJ(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillK = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFK(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillL = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFL(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillM = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFM(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillN = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFN(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    const excelConvertDrillO = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: localbodyname
            };
            console.log(data, 'data');

            const result = await CallingAxios(getTDAllocationDrillPDFO(data));
            let b64Data = result.data.excel;
            const decodedData = safeDecodeBase64(b64Data);

            if (decodedData !== null) {
                const byteArray = new Uint8Array(decodedData.length);
                for (let i = 0; i < decodedData.length; i++) {
                    byteArray[i] = decodedData.charCodeAt(i);
                }
                const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = URL.createObjectURL(blob);

                window.open(url, '_blank');
            } else {
                console.error('Failed to decode base64 data.');
            }

        } catch (error) {
            console.error("Error fetching TD Alloction details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }

    let safeDecodeBase64 = (base64Data) => {
        try {
            return atob(base64Data);
        } catch (error) {
            console.error('Error decoding base64 data:', error);
            return null;
        }
    }

    let totalCount = 0;
    let totalDocCount = 0;
    let eZpp = 0;
    let totalEzpp = 0;
    let eZpp5percent = 0;
    let e35Zpp = 0;
    let e35Zppercent = 0;


    fetchdata.forEach((item) => {
        totalCount += item.COUNT || 0;
        totalDocCount += item.COUNT_DOC || 0;
        eZpp += item.COUNT * 1 / 5 || 0;
        totalEzpp += (item.COUNT * 1 / 5) + (item.COUNT * 1 / 5) || 0;
        eZpp5percent += ((item.COUNT * 1/5) * 0.05) || 0;
        e35Zpp += (item.COUNT * 3/5) || 0;
        e35Zppercent += (item.COUNT * 3/5 * 0.05) || 0;
    });


    const getDetails = async (item) => {
        try {
            const data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                LOCAL_BODY_NAME: item.LOCAL_BODY_NAME,
            };
            setLocalbodyname(item.LOCAL_BODY_NAME);
            const result = await CallingAxios(getTDAllocationDetailsDrilldown(data));
            if (result.status) {
                if (result.data.length > 0) {
                    setDrillData(result.data);
                    setShowdata(false);
                    setAddDetails(true);
                } else {
                    ShowAlert(false, "Details not found", "");
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error fetching document details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }

    const backtogetDetails = () => {
        setAddDetails(false);
        setShowdata(true);
        setDrillData([]);
        setLocalbodyname('');
    }

    const handlePDF1 = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY")
            };
            let result = await CallingAxios(getTDAllocationPDF(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };


    const handlePDF1A = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFA(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2A = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFA(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1B = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFB(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2B = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFB(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1C = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFC(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2C = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFC(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1D = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFD(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2D = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFD(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1E = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFE(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2E = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFE(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1F = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFF(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2F = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFF(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1G = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFG(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2G = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFG(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1H = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFH(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2H = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFH(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1I = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFI(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2I = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFI(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1J = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFJ(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2J = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFJ(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1K = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFK(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2K = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFK(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1L = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFL(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2L = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFL(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1M = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFM(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2M = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFM(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1N = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            let result = await CallingAxios(getTDAllocationPDFN(data));

            if (result.status) {
                const binaryPdf = atob(result.data.pdf);
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url);
                ShowAlert(true, "Sucessful", "");
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling preview:", error);
            ShowAlert(false, error.message, "");
        }
    };
    // const handlePDF2N = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFN(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };


    const handlePDF1O = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,
                FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
                TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
                docType: "pdf"
            };
            console.log("Sending data to backend:", JSON.stringify(data, null, 2)); // Detailed log
    
            let result = await CallingAxios(getTDAllocationPDFO(data));
    
            if (result.status) {
                console.log("Received result from backend:", JSON.stringify(result, null, 2)); // Detailed log
    
                if (result.data && result.data.pdf) {
                    const binaryPdf = atob(result.data.pdf);
                    const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                    const uint8Array = new Uint8Array(arrayBuffer);
                    for (let i = 0; i < binaryPdf.length; i++) {
                        uint8Array[i] = binaryPdf.charCodeAt(i);
                    }
                    const blob = new Blob([uint8Array], { type: "application/pdf" });
                    const url = URL.createObjectURL(blob);
                    window.open(url);
                    ShowAlert(true, "Successful", "");
                } else {
                    console.error("PDF data is missing or malformed in the response");
                    ShowAlert(false, "PDF data is missing or malformed in the response", "");
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("An error occurred while handling PDF preview:", error);
            ShowAlert(false, error.message, "");
        }
    };     
    // const handlePDF2O = async () => {
    //     try {
    //         const data = {
    //             SR_CODE: (loginDetails as any).SR_CODE,
    //             FROM_DATE: moment(formdata.fromDate).format("DD-MM-YYYY"),
    //             TO_DATE: moment(formdata.toDate).format("DD-MM-YYYY"),
    //             docType: "pdf",
    //             LOCAL_BODY_NAME: localbodyname
    //         };
    //         let result = await CallingAxios(getTDAllocationDrillPDFO(data));
    //         if (result.status) {
    //             const binaryPdf = atob(result.data.pdf);
    //             const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    //             const uint8Array = new Uint8Array(arrayBuffer);
    //             for (let i = 0; i < binaryPdf.length; i++) {
    //                 uint8Array[i] = binaryPdf.charCodeAt(i);
    //             }
    //             const blob = new Blob([uint8Array], { type: "application/pdf" });
    //             const url = URL.createObjectURL(blob);
    //             window.open(url);
    //             ShowAlert(true, "Sucessful", "");
    //         } else {
    //             ShowAlert(false, result.message, "");
    //         }
    //     } catch (error) {
    //         console.error("An error occurred while handling preview:", error);
    //         ShowAlert(false, error.message, "");
    //     }
    // };

    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>TD Allocation Reports</h4>
                    </div>
                    <div className="postMain">
                        <div className="postCon">
                            <form onSubmit={(e) => { e.preventDefault() }}>
                                <Row className="mainHead justify-content-center align-items-center">
                                    <Col lg={2} md={6} xs={12}>
                                        <TableInputText name={"SROCODE"} label={"SRO Code"} errorMessage={""} value={(loginDetails as any).SR_CODE} disabled={true} type={''} onChange={undefined} />
                                    </Col>
                                    <Col lg={2} md={6} xs={12}>
                                        <TableSelectDate name={"fromDate"} label={"From Date"} max={maxD} errorMessage={""} value={formdata.fromDate} disabled={false} onChange={onChange} placeholder={''} required={true} />
                                    </Col>
                                    <Col lg={2} md={6} xs={12}>
                                        <TableSelectDate name={"toDate"} label={"To Date"} min={formdata.fromDate} max={maxD} errorMessage={""} value={formdata.toDate} disabled={false} onChange={onChange} placeholder={''} required={true} />
                                    </Col>
                                    <Col lg={2} md={6} xs={12}>
                                        <TableDropDown required={true} onChange={onChange} options={formList} name={"listDetails"} keyName={"title"} label={"Select Form"} errorMessage={""} keyValue={"code"} value={formdata.listDetails} />
                                    </Col>
                                    <Col lg={2} md={6} xs={12} style={{height: '38px'}}>
                                    {!addDetails &&
                                    // <div className="d-flex justify-content-center mt-4">
                                        <Button type="button" btnName={'Get Details'} onClick={getAllocationDetails} disabled={!(formdata.toDate && formdata.toDate)}/>
                                    // </div>   
                                }
                                    </Col>
                                </Row>
                               
                            </form>
                        </div>
                    </div>
                    <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "" && <div className={styles.tabStyle}>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No</th>
                                    <th>SRO Code</th>
                                    <th>SR Name</th>
                                    <th>Local Body Name</th>
                                    <th>Total TD</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index} className={hoveredRow === index ? 'hovered' : ''} onClick={() => getDetails(item)} onMouseEnter={() => handleMouseEnter(index)} onMouseLeave={handleMouseLeave}>
                                            <td>{index + 1}</td>
                                            <td>{item.SR_CODE}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td>{item.COUNT}</td>
                                        </tr>
                                    )) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1} />
                            </div>
                            {/* <div>
                                <CSVLink data={fetchdata} filename={`TDAllocationReport_${moment().format('DD-MM-YYYY')}.csv`}>
                                    <Button type="button" btnName={'Export to Excel'} />
                                </CSVLink>
                            </div> */}
                        </div>
                    </div>}
</div>
</Col>
</Row>

    <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
     
                    {showdata && formdata.listDetails == "1" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-A</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Mandal</th>
                                    <th style={{width:'25%'}}>Name of The Local Authority</th>
                                    <th>No. of Docs</th>
                                    <th>T.D Collected</th>
                                    <th>3/5th of TD Collected To Panchayats</th>
                                    <th>1/5th of TD Collected To MPP</th>
                                    <th>1/5th of TD Collected To ZPP</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td style={{textAlign: 'center'}}>{item.COUNT_DOC}</td>
                                            <td style={{textAlign: 'center'}}>{item.COUNT}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 3 / 5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}} className='total'>Total</td>
                                            <td></td>
                                            <td></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{totalDocCount}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{totalCount}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 1 / 5).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 1 / 5).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1A} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertA} />
                            </div> */}
                        </div>
                    </div>}
                    </div>
                    </Col>
    </Row>
                    {showdata && formdata.listDetails == "2" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-B</h4>
                        <Table style={{marginTop: '30px'}}>
                            {/* <thead style={{ backgroundColor: '#274c77' }}> */}
                                {/* <tr>
                                    <th className='slno'>S.No</th>
                                    <th>NAME OF THE LOCAL AUTHORITY</th>
                                    <th>NO OF Docs</th>
                                    <th>T.D COLLECTED</th>
                                    <th>3/5th COLLECTED TO PanchayatS</th>
                                    <th>1/5th COLLECTED TO MPP</th>
                                    <th>1/5th COLLECTED TO ZPP</th>
                                </tr> */}                
                            {/* </thead> */}
                            {/* <tbody>
                             */}
                                {/* {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td>{item.COUNT_DOC}</td>
                                            <td>{item.COUNT}</td>
                                            <td>{(item.COUNT * 3 / 5).toFixed(2)}</td>
                                            <td>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                            <td>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td>Total</td>
                                            <td></td>
                                            <td>{totalDocCount}</td>
                                            <td>{totalCount}</td>
                                            <td>{(totalCount * 3 / 5).toFixed(2)}</td>
                                            <td>{(totalCount * 1 / 5).toFixed(2)}</td>
                                            <td>{(totalCount * 1 / 5).toFixed(2)}</td>
                                        </tr>
                                    ) : */}
                                    {/* <tr> */}
                                        <h6 className='noAvailable'>No Data Available</h6>
                                    {/* </tr> */}
                                {/* } */}
                            {/* </tbody> */}
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'}/>
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertB} />
                            </div> */}
                        </div>
                    </div>}
                    <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>    
                    {showdata && formdata.listDetails == "3" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-C</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    {/* <th className='slno'>S.No.</th> */}
                                    <th>Mandal</th>
                                    <th>Name of Sub Treasury</th>
                                    <th>No of Docs</th>
                                    <th>T.D Collected</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    
                                        <tr>
                                            {/* <td style={{textAlign: 'center'}}>{index + 1}</td> */}
                                            <td>{fetchdata[0].SR_NAME}</td>
                                            <td>{fetchdata[0].TREASURY_NAME_STO}</td>
                                            <td style={{textAlign: 'center'}}>{totalDocCount}</td>
                                            <td style={{textAlign: 'center'}}>{totalCount}</td>
                                        </tr>
                                    
                                    // .concat(
                                    //     <tr>
                                    //         <td>Total</td>
                                    //         <td></td>
                                    //         <td>{totalDocCount}</td>
                                    //         <td>{totalCount}</td>
                                    //     </tr>
                                    // ) 
                                    :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1C} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertC} />
                            </div> */}
                        </div>
                    </div>}
                   

</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
                    {showdata && formdata.listDetails == "4" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-D</h4>
                        <Table>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                {/* <tr>
                                    <th className='slno'>S.No</th>
                                    <th>NAME OF THE LOCAL AUTHORITY</th>
                                    <th>T.D COLLECTED</th>
                                </tr> */}
                            </thead>
                            <tbody>
                                {/* {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td>{item.COUNT}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td>Total</td>
                                            <td></td>
                                            <td>{totalCount}</td>
                                        </tr>
                                    ) : */}
                                    <h6 className='noAvailable'>No Data Available</h6>
                                {/* } */}
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertD} />
                            </div> */}
                        </div>
                    </div>}
                  
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "5" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-E</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Name of Subtreasury</th>
                                    <th>1/5th T.D Collection on Behalf of Panchayat Shared To Z.P.P</th>
                                    <th>1/5th T.D Collection on Behalf of Panchayat Shared To M.P.P</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 1 / 5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT * 1 / 5) + (item.COUNT * 1 / 5)).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{eZpp.toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{eZpp.toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1E} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertE} />
                            </div> */}
                        </div>
                    </div>}
                    
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "6" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-F</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Name of Subtreasury</th>
                                    <th>No. of Docs</th>
                                    <th>T.D Collected</th>
                                    <th>3/5th of TD Collected To Panchayats</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td style={{textAlign: 'center'}}>{item.COUNT_DOC}</td>
                                            <td style={{textAlign: 'center'}}>{item.COUNT}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 3 / 5).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{totalDocCount}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{totalCount}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1F} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertF} />
                            </div> */}
                        </div>
                    </div>}
                   </div>
                   </Col>
                   </Row>

                   <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "7" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-G</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th style={{width: '27%'}}>Name of The Local Body</th>
                                    <th>TD Collected</th>
                                    <th>TD Credited</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className='tdall'>ZILLA PARISHAD {fetchdata[0].SR_NAME}</td>
                                    <td className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</td>
                                    <td className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td className='tdall'>MANDAL {fetchdata[0].SR_NAME}</td>
                                    <td className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</td>
                                    <td className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td className='tdall'>PANCHAYATS {fetchdata[0].SR_NAME}</td>
                                    <td className='tdall'>{(totalCount * 3 / 5).toFixed(2)}</td>
                                    <td className='tdall'>{(totalCount * 3 / 5).toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5 + totalCount * 1 / 5 + totalCount * 1 / 5).toFixed(2)}</td>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5 + totalCount * 1 / 5 + totalCount * 1 / 5).toFixed(2)}</td>
                                </tr>
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1G} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertG} />
                            </div> */}
                        </div>
                    </div>}
                  
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
                    {showdata && formdata.listDetails == "8" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-H</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Mandal</th>
                                    <th>Name of Local Authority</th>
                                    <th>3/5th of T.D Collected</th>
                                    <th>5% Collection Charges</th>
                                    <th>Net Amount Payable To Panchayats</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 3 / 5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 3 / 5 * 0.05).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT * 3 / 5 - item.COUNT * 3 / 5 * 0.05).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{((totalCount * 3 / 5)*0.05).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{((totalCount * 3 / 5) - (totalCount * 3 / 5) * 0.05).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                         <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>       
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1H} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertH} />
                            </div> */}
                        </div>
                    </div>}
                   
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "9" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-I</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Name of The Sub Treasury</th>
                                    <th>Mandal</th>
                                    <th>1/5th of T.D Collected</th>
                                    <th>5% Collection Charges To Regn</th>
                                    <th>Net Amount Payable To ZPP</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT*1/5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT*1/5)*0.05).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT*1/5)-((item.COUNT*1/5)*0.05)).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{eZpp.toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{((eZpp)*0.05).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(eZpp - (eZpp)*0.05).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1I} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertI} />
                            </div> */}
                        </div>
                    </div>}
                 
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>

                    {showdata && formdata.listDetails == "10" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-J</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Sub Treasury</th>
                                    <th>Mandal</th>
                                    <th>1/5th of T.D Collected</th>
                                    <th>5% Charges To Regn Dept</th>
                                    <th>Net Amount Payable To MPP</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT*1/5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT*1/5)*0.05).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT*1/5)-((item.COUNT*1/5)*0.05)).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{eZpp.toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{((eZpp)*0.05).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(eZpp - (eZpp)*0.05).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1J} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertJ} />
                            </div> */}
                        </div>
                    </div>}
                   
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
                    {showdata && formdata.listDetails == "11" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-K</h4>
                        <Table className='TableviewData header'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    <th className='slno'>S.No.</th>
                                    <th>Sub Treasury</th>
                                    <th>Mandal</th>
                                    <th>3/5th of T.D Collected</th>
                                    <th>5% Charges To Regn Dept</th>
                                    <th>Net Amount Payable To MPP</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{textAlign: 'center'}}>{index + 1}</td>
                                            <td>{item.TREASURY_NAME_STO}</td>
                                            <td>{item.SR_NAME}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT*3/5).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{(item.COUNT*3/5*0.05).toFixed(2)}</td>
                                            <td style={{textAlign: 'center'}}>{((item.COUNT*3/5)-(item.COUNT*3/5*0.05)).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}></td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{e35Zpp}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(e35Zppercent).toFixed(2)}</td>
                                            <td style={{fontWeight:'700',textAlign: 'center'}}>{(e35Zpp-e35Zppercent).toFixed(2)}</td>
                                        </tr>
                                    ) :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1K} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertK} />
                            </div> */}
                        </div>
                    </div>}
          </div>
          </Col>
          </Row>

          <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>          
                    {showdata && formdata.listDetails == "12" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-L</h4>
                        <Table className='TableviewData header tdAllocationtable'>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                <tr className='header1'>
                                    {/* <th className='slno'>S.No</th> */}
                                    <th>Name of Local Authority</th>
                                    <th>T.D.Collected</th>
                                    <th>5% of Collection Charges To Regn Dept</th>
                                    <th>Net Amount Payable To Local Bodies</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* <tr>
                                    <th className='tdall'>{fetchdata[0].SR_NAME}</th>
                                    <th className='tdall'>{totalCount}</th>
                                    <th className='tdall'>{(totalCount * 0.05).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount - totalCount * 0.05).toFixed(2)}</th>
                                </tr>
                                
                                <tr>
                                    <td colSpan={8} className='noData'>{drilldata.length === 0 && 'No data available'}</td>
                                </tr> */}
                                  {fetchdata.length > 0 ?
                                    // fetchdata.map((item, index) => ( */}
                                        <tr>
                                    <th className='tdall'>{fetchdata[0].SR_NAME}</th>
                                    <th className='tdall'>{totalCount}</th>
                                    <th className='tdall'>{(totalCount * 0.05).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount - totalCount * 0.05).toFixed(2)}</th>
                                        </tr>
                                    
                                    :
                                    <tr>
                                        <td colSpan={8} className='noData'>{fetchdata.length === 0 && 'No data available'}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1L} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertL} />
                            </div> */}
                        </div>
                    </div>}
            </div>
            </Col>
            </Row>

            <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>        
                    {showdata && formdata.listDetails == "13" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-M</h4>
                        <Table>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                {/* <tr>
                                    <th className='slno'>S.No</th>
                                    <th>NAME OF LOCAL AUTHORITY</th>
                                    <th>5% COLLECTION CHARGES TO REGN DEPT</th>
                                    <th>NET AMOUNT PAYABLE TO LOCAL BODIES</th>
                                </tr> */}
                            </thead>
                            <tbody>
                                {/* {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td>{item.COUNT}</td>
                                            <td>{item.COUNT * 0.05}</td>

                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td>Total</td>
                                            <td></td>
                                            <td>{totalDocCount}</td>
                                            <td>{(totalCount * 1 / 5).toFixed(2)}</td>
                                        </tr>
                                    ) : */}
                                    <h6 className='noAvailable'>No Data Available</h6>
                                {/* } */}
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertM} />
                            </div> */}
                        </div>
                    </div>}
                   
</div>
</Col>
</Row>

<Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
                    {showdata && formdata.listDetails == "14" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-N</h4>
                        <Table>
                            <thead style={{ backgroundColor: '#274c77' }}>
                                {/* <tr>
                                    <th className='slno'>S.No</th>
                                    <th>NAME OF LOCAL AUTHORITY</th>
                                    <th>5% COLLECTION CHARGES TO REGN DEPT</th>
                                    <th>NET AMOUNT PAYABLE TO LOCAL BODIES</th>
                                </tr> */}
                            </thead>
                            <tbody>
                                {/* {fetchdata.length > 0 ?
                                    fetchdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.LOCAL_BODY_NAME}</td>
                                            <td>{item.COUNT}</td>
                                            <td>{(item.COUNT * 0.05).toFixed(2)}</td>
                                        </tr>
                                    )).concat(
                                        <tr>
                                            <td>Total</td>
                                            <td></td>
                                            <td>{(totalCount * 3 / 5).toFixed(2)}</td>
                                            <td>{totalCount}</td>
                                        </tr>
                                    ) : */}
                                   <h6 className='noAvailable'>No Data Available</h6>
                                {/* } */}
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertN} />
                            </div> */}
                        </div>
                    </div>}
</div>
</Col>
</Row>
                    <Row className='mx-3'>
        <Col lg={12} md={12}>
        <div className='table-responsive'>
                                       {showdata && formdata.listDetails == "15" && <div className={styles.tabStyle}>
                        <h4 className='text-center'>FORM-O</h4>
                        <Table className='TableviewData header tdAllocationtable'>
                            <thead style={{ backgroundColor: '#274c77 ' }}>
                                <tr className='header1'>
                                    <th>Name of Local Body</th>
                                    <th>Transfer Duty Collected</th>
                                    <th>5% of Collection To Regn Dept</th>
                                    <th>Net Amount Payable To Local Bodies</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th className='tdall'>3/5th Panchayathis of {fetchdata[0].SR_NAME}</th>
                                    <th className='tdall'>{(totalCount * 3 / 5).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 3 / 5 * 0.05).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 3 / 5 - totalCount * 3 / 5 * 0.05).toFixed(2)}</th>
                                </tr>
                                <tr>
                                    <th className='tdall'>1/5th M.P.PS of {fetchdata[0].SR_NAME}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5 * 0.05).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5 - totalCount * 1 / 5 * 0.05).toFixed(2)}</th>
                                </tr>
                                <tr>
                                    <th className='tdall'>1/5th Z.P.PS of {fetchdata[0].SR_NAME}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5 * 0.05).toFixed(2)}</th>
                                    <th className='tdall'>{(totalCount * 1 / 5 - totalCount * 1 / 5 * 0.05).toFixed(2)}</th>
                                </tr>
                                <tr>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>Total</td>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5 + totalCount * 1 / 5 + totalCount * 1 / 5).toFixed(2)}</td>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5 * 0.05 + totalCount * 1 / 5 * 0.05 + totalCount * 1 / 5 * 0.05).toFixed(2)}</td>
                                    <td style={{fontWeight:'700',textAlign: 'center'}}>{(totalCount * 3 / 5 - totalCount * 3 / 5 * 0.05 + totalCount * 1 / 5 - totalCount * 1 / 5 * 0.05 + totalCount * 1 / 5 - totalCount * 1 / 5 * 0.05).toFixed(2)}</td>
                                </tr>
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                                <Button type="button" btnName={'Export PDF'} onClick={handlePDF1O} />
                            </div>
                            {/* <div>
                                <Button type="button" btnName={'Export to Excel'} onClick={excelConvertO} />
                            </div> */}
                        </div>
                    </div>}
                    
</div>
</Col>
</Row>

                    {/* {addDetails &&
                        <div className='backButton'>
                            <Button type="button" btnName={'BACK'} onClick={backtogetDetails} />
                        </div>
                    } */}
                </div>
            </div>
            {/* <pre>{JSON.stringify(fetchdata,null,2)}</pre> */}
        </div>
    )
}


export default TdAllocationReports;