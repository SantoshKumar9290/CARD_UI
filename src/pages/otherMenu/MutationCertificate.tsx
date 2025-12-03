import React, { useMemo, useEffect } from "react";
import Head from "next/head";
import { useState } from 'react';
import TableInputText from "../../components/TableInputText";
import TableDropDown from "../../components/TableDropDown";
import Button from "../../components/Button";
import styles from '../../styles/pages/otherMenu/CheckSlip.module.scss';
import { get } from 'lodash';
import { getYears } from "../../util/CommonFunctions";
import { CallingAxios, CheckStorageData, Loading, ShowAlert, formatDate, getLocalStorageData, z } from "../../GenericFunctions";
import { checkDocRuralStatus, getLPMAdangalsByKhata, getMutationCertificate, getPreRequisiteData, getSurveyAdangalsByKhata } from "../../axios";
import styles2 from '../../styles/pages/GetPahaniDetails.module.scss';
import { Table } from "react-bootstrap";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { setShowElements } from "../../redux/docUsersSlice";
import { useRouter } from "next/router";
import axios from "axios";
import instance from "../../redux/api";


const initialForm = {
    'bookNo': '1',
    'docNo': '',
    'regYear': '',
    'srCode': ''
};

const heading = [{ 'label': 'District', 'value': 'district' }, { 'label': 'Mandal', 'value': 'mandal' }, { 'label': 'Village', 'value': 'village' }, { 'label': 'Khata No', 'value': 'khata' }]

const survey_arr = [['Survey No', 'Total Extent', 'Uncultivated', 'Cultivated', 'Nature', 'Classification', 'Water Resource', 'Pattadar', 'Occupant', 'Occupant Extent'],
['pSurvey_no', 'pTotal_Extent', 'pUncultivated_Land', 'pCultivatable_Land', 'pLand_Nature', 'pLand_Classification', 'pWater_Resource', 'pPattadar_Name', 'pOccupant_Name', 'pOccupant_Extent']];

const lpm_arr = [['LPM No', 'Pattadar', 'LPM Extent', 'Occupant', 'Land Nature', 'Classification', 'Nature of Land Use', 'Enjoyer Nature'],
['LPMNO', 'PattadarName', 'LPM_Extent', 'EnjoyerName', 'LandNature', 'LandCalssification', 'NatureOfLandUse', 'EnjoyerNature']];

const MutationCertificate = () => {
    const [formData, setFormData] = useState({ ...initialForm });
    const yearsArr = useMemo(() => getYears(), []);
    const dispatch = useAppDispatch();
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [preData, setPreData] = useState<any>('');
    const [mode, setMode] = useState('');
    const [adangalForm, setAdangalForm] = useState({
        district: "",
        mandal: "",
        village: "",
        vCode: "",
        khata: "",
        vList: [],
        kList: []
    });

    const [adangals, setAdangals] = useState([]);
    const [showInputs, setShowInputs] = useState(false);


    // useEffect(() => {
    //     (async () => {
    //         if (Object.keys(adangalForm).every(k => adangalForm[k])) {
    //             setAdangals([]); Loading(true);
    //             let result = mode === 'survey' ? await getSurveyAdangalsByKhata(adangalForm.vCode, adangalForm.khata) : await getLPMAdangalsByKhata(adangalForm.vCode, adangalForm.khata);
    //             Loading(false);
    //             if (result.message) {
    //                 ShowAlert(false, result.message, "");
    //             } else {
    //                 setAdangals(result);
    //             }
    //         }
    //     })();
    // }, [adangalForm])

    useEffect(() => {
        if(localStorage.getItem('preData')) {
            afterGotData(JSON.parse(localStorage.getItem('preData')));
            setShowInputs(true);
        }
    }, [])

    const afterGotData = (data) => {
        Loading(true);
        let d = JSON.parse(JSON.stringify(data.res_data));
        setPreData(d);
        let arr = [];
        Object.keys(d).forEach((k) => {
            if (k === 'survey') {
                d[k].forEach(v => {
                    v.khata.forEach(khata => {
                        arr.push(`/automutation/surveyByKhata?vCode=${v.vCode}&KhataNo=${khata}`);
                    })
                })
            } else {
                d[k].forEach(v => {
                    v.khata.forEach(khata => {
                        arr.push(`/automutation/LPMByKhata?vCode=${v.vCode}&KhataNo=${khata}`);
                    })
                })
            }
        });
        axios.all(arr.map(url => instance.get(url))).then(res => {
            let adangal = res.map(r => r.data);
            setAdangals([...adangal]);
            Loading(false);
        }).catch(err => {
            ShowAlert(false, err.message, "")
            Loading(false);
            onBackClick();
        })

        // let ifSurvey = get(data, 'res_data.survey', '');
        // setMode(ifSurvey ? 'survey' : 'lpm');
        // let adForm = {...adangalForm, vList: ifSurvey ? ifSurvey : get(data, 'res_data.lpm', '')};
        // if(Object.keys(data.res_data).length === 1 && adForm.vList.length === 1 && adForm.vList[0].khata.length === 1){
        //     adForm.district = adForm.vList[0].district;
        //     adForm.mandal = adForm.vList[0].mandal;
        //     adForm.village = adForm.vList[0].village;
        //     adForm.vCode = adForm.vList[0].vCode;
        //     adForm.khata = adForm.vList[0].khata[0];
        //     adForm.kList = adForm.vList[0].khata;
        // }
        // setAdangalForm({...adForm});
    }

    const redirectToPage = (location: string) => {
        setTimeout(() => {
            router.push({
                pathname: location,
            })
        }, 0)
    }

    const onSubmit = async () => {
        setLoading(true);
        let fData = { ...formData };
        let logDetails = getLocalStorageData('loginDetails', true);
        fData.srCode = logDetails.SR_CODE;
        let statusResult = await checkDocRuralStatus(fData);
        if (statusResult.status) {
            let data = await getPreRequisiteData({ ...fData, lpmSchedules: statusResult.lpmSchedules, AdangalSchedules: statusResult.AdangalSchedules });
            if (data.status) {
                afterGotData(data)
            } else {
                ShowAlert(false, data.message, "");
            }
            setLoading(false);
        } else {
            ShowAlert(false, statusResult.message, "");
            setLoading(false);
        }
    }

    const handleSubdivison = async () => {
        try {
            setLoading(true);
            let fData = { ...formData };
            let logDetails = getLocalStorageData('loginDetails', true);
            fData.srCode = logDetails.SR_CODE;
            const data = {
                SR_CODE: fData?.srCode,
                BOOK_NO: fData?.bookNo,
                DOCT_NO: fData?.docNo,
                REG_YEAR: fData?.regYear
              };
            let statusResult = await CallingAxios(getMutationCertificate(data));
            if(statusResult.status) {
                let ruralData = await CallingAxios(checkDocRuralStatus(fData));
                if(ruralData.status) {
                    let data = await CallingAxios(getPreRequisiteData({ ...fData, lpmSchedules: ruralData?.lpmSchedules, AdangalSchedules: ruralData?.AdangalSchedules }));
                    if (data.status) {
                        afterGotData(data)
                    } else {
                        ShowAlert(false, data.message, "");
                    }
                } else {
                    ShowAlert(false, ruralData.message, "");
                }
            }
            else {
                ShowAlert(false, statusResult.message, "");
            }
            setLoading(false);
        } catch (error) {
            ShowAlert(false, error.message, "");
            setLoading(false);  
        }
    }

    const onChange = (e) => {
        let fData = { ...formData };
        let name = e.target.name;
        let value = e.target.value;
        setFormData({
            ...fData,
            [name]: value
        })
    }

    const onBackClick = () => {
        if (localStorage.getItem('preData')) {
            localStorage.removeItem('preData');
            redirectToPage('/documentHandover');
        } else {
            setPreData('');
            setFormData({
                ...initialForm
            })
            setAdangals([]);
        }
    }

    const returnCertBody = (a, index, mode, arr) => {
        let o = preData[mode].filter(p => p.vCode == a.vCode)[0];
            return (
                <>
                    <div className={styles2['flex-box']} key={index}>
                        {
                            heading.map((l, ind) => {
                                return (
                                    <div key={ind} className={styles2['flex-item']}>
                                        <label>{l.label}:</label>
                                        <span>{ind === 3 ? a.khata : o[l.value]}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className={styles2.tabStyle} key={'t' + index}>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    {
                                        arr[0].map(h => {
                                            return <th key={`${h}`}>{h}</th>
                                        })
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    a.data.map((v, ind) => {
                                        return (
                                            <tr key={ind}>
                                                {
                                                    arr[1].map(k => {
                                                        return (
                                                            <td className="text-wrap" key={`${k}`}>{mode === 'survey' ? v[k]._text : v[k]}</td>
                                                        )
                                                    })
                                                }
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </Table>
                    </div>
                </>
            )
    }

    return (
        <>
            <Head>
                <title>Mutation Certificate - CARD</title>
                <meta name="description" content="Document status" />
                <link rel="icon" href="/card/images/APGovtLogo.png" />
            </Head>
            {
                !showDetails && <>
                    <div className={styles.apHeader}>
                        <img src="/card/images/APGovtLogo.png" height={50} width={50} />
                        <div>
                            <span>REGISTRATION & STAMPS DEPARTMENT</span>
                            <span>GOVERNMENT OF ANDHRA PRADESH</span>
                        </div>
                    </div>
                    <div className={styles.docHead}><span>PROVISIONAL MUTATION STATUS REPORT - {formData.docNo ? formData.docNo : CheckStorageData(["SelectedPendingAssign"]) ? CheckStorageData(["SelectedPendingAssign"])[0].DOCT_NO : ''}</span></div>
                    <div className={styles.DandT}>
                        <div><label>Date:</label><span>{formatDate(' ', true)}</span></div>
                        <div><label>Time:</label><span>{z(new Date().getHours()) + ":" + z(new Date().getMinutes()) + ":" + z(new Date().getSeconds())}</span></div>
                    </div>
                </>
            }
            {
                preData ? <>
                    {
                        !!adangals.length ?
                            <div className={showDetails && `mt-5`}>
                                {showDetails && <h3 className="text-center text-decoration-underline" style={{color :"#274c77"}}>Mutation Certificate</h3>}
                                {
                                    adangals.map((a, index) => {
                                        if (Object.keys(a).includes('status')) {
                                           return returnCertBody(a, index, 'lpm', lpm_arr);
                                        } else {
                                           return returnCertBody(a, index, 'survey', survey_arr);
                                        }
                                    })
                                }
                            </div>
                            : ''
                    }
                    {/* <div className={styles2['flex-box']}>
                        <TableInputText name="district" type="text" label="District" value={adangalForm.district} required={false} onChange={() => { }} errorMessage="" disabled={true} />
                        <TableInputText name="mandal" type="text" label="Mandal" value={adangalForm.mandal} required={false} onChange={() => { }} errorMessage="" disabled={true} />
                        <TableDropDown name="vCode" value={adangalForm.vCode} options={adangalForm.vList} onChange={(e) => {
                            let val = e.target.value;
                            let f = { ...adangalForm };
                            let pd = { ...preData };
                            if (val) {
                                let i = pd[mode].findIndex(p => p.vCode == val);
                                f.district = pd[mode][i].district;
                                f.mandal = pd[mode][i].mandal;
                                f.village = pd[mode][i].village;
                                f.vCode = val;
                                f.kList = pd[mode][i].khata;
                            } else {
                                f.district = '';
                                f.mandal = '';
                                f.village = '';
                                f.vCode = val;
                                f.kList = [];
                            }
                            setAdangalForm(JSON.parse(JSON.stringify(f)));
                        }} required={false} errorMessage="" keyName="village" keyValue="vCode" label="Village" />

                        <TableDropDown name="khata" value={adangalForm.khata} options={adangalForm.kList} onChange={(e) => {
                            setAdangalForm({
                                ...adangalForm,
                                khata: e.target.value
                            })
                        }} required={false} errorMessage="" keyName="" keyValue="" label="KhataNo" />
                    </div> */}
                    {/* <div className={styles2.tabStyle}>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    {
                                        (mode === 'survey' ? survey_arr[0] : lpm_arr[0]).map(h => {
                                            return <th key={`${h}`}>{h}</th>
                                        })
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    adangals.map((v, index) => {
                                        return (
                                            <tr key={index}>
                                                {
                                                    (mode === 'survey' ? survey_arr[1] : lpm_arr[1]).map(k => {
                                                        return (
                                                            <td key={`${k}`}>{mode !== 'survey' ? v[k] : v[k]._text}</td>
                                                        )
                                                    })
                                                }
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </Table>
                    </div> */}
                    {
                        showDetails && !!adangals.length && <div className={`${styles.btnDiv} mb-5 `}>
                            <Button btnName="Print" type='button' onClick={(e) => {
                                dispatch(setShowElements(false));
                                setTimeout(() => {
                                    window.print();
                                    dispatch(setShowElements(true));
                                }, 100);
                            }} />
                            <Button btnName="Back" type="button" outlined={true} onClick={onBackClick} />
                        </div>
                    }
                </> :
                    <div className="pageMainWrap innerpage">
                        <div className="mainWrapper">
                            <div className="wrapperInner">
                                <div className="acknowledgement">
                                    <h4>Mutation Certificate</h4>
                                </div>
                                <form className={styles.container} onSubmit={(e) => {
                                    e.preventDefault();
                                    showInputs ? onSubmit() : handleSubdivison();
                                }}>
                                    <TableDropDown options={[1]} name='bookNo' disabled={true} onChange={onChange} required={true} value={formData.bookNo} keyName="" keyValue="" errorMessage="" label='Book No' />
                                    <TableInputText name='docNo' value={formData.docNo} required={true} onChange={onChange} errorMessage="" type="text" label="Check Slip Number" />
                                    <TableDropDown options={yearsArr} name='regYear' onChange={onChange} value={formData.regYear} label="Regn Year" required={true} errorMessage="" keyName="" keyValue="" />

                                    <div className={styles.btnDiv}>
                                        <Button btnName="Get Certificate" type="submit" loading={loading} />
                                        <Button btnName="Clear" type="button" onClick={() => {
                                            setFormData({ ...initialForm });
                                        }} />
                                    </div>
                                </form>
                                <div className="slotnoteText text-center">
                                    <h6 className="">Note: While downloading the Mutation Certificate, if any Sub Division or Mutation is pending, the process will be completed first before allowing the certificate to be downloaded.</h6>
                                </div>
                            </div>
                        </div>
                    </div>
            }
        </>
    )
}

export default MutationCertificate;