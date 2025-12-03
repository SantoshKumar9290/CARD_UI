import { useEffect, useMemo, useState } from 'react';
import { getDistricts, getMandals, getPahaniData, getSubDivisionData, getVillages, sendRequestForSubdivision } from '../axios';
import { CallingAxios, Loading, ShowAlert, getValue } from '../GenericFunctions';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import Button from '../components/Button';
import styles from '../styles/pages/GetPahaniDetails.module.scss';
import { Table } from 'react-bootstrap';
import CheckBox from '../components/CheckBox';
import { z } from '../GenericFunctions';
import {xml2json} from 'xml-js';
import {get} from 'lodash';

const SubDivision = () => {

    const [districts, setDistricts] = useState([]);
    const [mandals, setMandals] = useState([]);
    const [villages, setVillages] = useState([]);
    const [pageObj, setPageObj] = useState({
        district: "",
        mandal: "",
        village: "",
        sryno: ""
    });
    const [dummyPageObj, setDummyPageObj] = useState({
        district: "",
        mandal: "",
        village: "",
        sryno: ""
    });
    const [phList, setPHList] = useState([]);
    const [selectedKhatas, setSelectedKhatas] = useState([]);
    const [newData, setNewData] = useState<any>(null);

    const cardData = ['landNature', 'totalExtent', 'cultivated', 'nonCultivated', 'occupantExtent', 'classification', 'waterResource', 'occupantName', 'fatherName', 'occupantKhataNo'];
    const newCardData = ['landNature', 'totalExtent', 'occupantExtent', 'SurveyNumberExtent', 'classification', 'waterResource', 'occupantName', 'fatherName', 'occupantKhataNo', 'SurveyNo'];
    useEffect(() => {
        (async () => {
            Loading(true)
            let result = await getDistricts();
            Loading(false)
            if (!result.status) {
                ShowAlert(false, result.message, '');
            } else {
                setDistricts([...result.data]);
            }
        })()
    }, [])

    

    useEffect(() => {
        if (pageObj.district) {
            (async () => {
                Loading(true)
                let result = await getMandals(pageObj.district);
                Loading(false)
                if (!result.status) {
                    ShowAlert(false, result.message, "");
                    setMandals([]);
                } else {
                    setMandals([...result.data]);
                }
            })()
        }
    }, [pageObj.district])

    useEffect(() => {
        if (pageObj.mandal) {
            (async () => {
                Loading(true)
                let result = await getVillages(pageObj.district, pageObj.mandal);
                Loading(false)
                if (!result.status) {
                    ShowAlert(false, result.message, "");
                    setVillages([]);
                } else {
                    setVillages([...result.data]);
                }
            })()
        }
    }, [pageObj.mandal])

    const onSubmit = async (e) => {
        e.preventDefault();
        Loading(true)
        let result = await getPahaniData(pageObj.sryno, pageObj.village);
        Loading(false)
        if (result.status) {
            setPHList(result.data);
            setDummyPageObj({ ...pageObj });
        } else {
            setPHList([]);
        }
        setNewData(null);
        setSelectedKhatas([]);
    }

    const compareObjs = (obj1, obj2) => {
        return JSON.stringify(obj1) === JSON.stringify(obj2)
    }

    const flag = useMemo(() => compareObjs(pageObj, dummyPageObj), [pageObj, dummyPageObj])

    const isPresent = (o) => {
        return selectedKhatas.findIndex(p => p.occupantKhataNo === o.occupantKhataNo)
    }

    const handleSubDivision = async() => {
            let t = 'AMT' + new Date().getTime();
            let v = pageObj.village.length < 7 ? ('0' + pageObj.village) : pageObj.village;
            let c = `<?xml version="1.0" encoding="utf-8"?>
            <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
             <soap:Body>
             <SubDivisionRequest xmlns="http://tempuri.org/">
             <districtcode>${z(pageObj.district)}</districtcode>
             <mandalcode>${z(pageObj.mandal)}</mandalcode>
             <villagecode>${v}</villagecode>
             <surveyno>${pageObj.sryno}</surveyno>
             <UserName>${process.env.SUBDIVISION_USERNAME}</UserName>
             <Password>${process.env.SUBDIVISION_PASSWORD}</Password>
             <SROCODE_PID>2548_${t}</SROCODE_PID> 
             <TranscationID>${t}</TranscationID>
             <ARFS>`;
             for(let i of selectedKhatas){
                c= c + `<AutoRequestForSubdivision>
                <VillageCode>${v}</VillageCode>
                <SurveyNo>${pageObj.sryno}</SurveyNo>
                <KhataNo>${i.occupantKhataNo}</KhataNo>
                <PartFull>${Number(i.sellingExtent) === Number(i.occupantExtent) ? 'F' : 'P'}</PartFull>
                <TransferExtent>${i.sellingExtent}</TransferExtent>
                </AutoRequestForSubdivision>`
             }
             c = `${c}</ARFS><_ClaimantDetails>`;
             for(let i of selectedKhatas){
                c = c + `<ClaimantDetails>
                <VillageCode>${v}</VillageCode>
                <BuyerName>${i.occupantName}</BuyerName>
                <BuyerRelationName>${i.fatherName}</BuyerRelationName>
            </ClaimantDetails>`;
             }
             c = `${c}</_ClaimantDetails></SubDivisionRequest></soap:Body></soap:Envelope>`

            let result:any = await CallingAxios(getSubDivisionData(c));
            if(result.status){
                let jsonData = xml2json(result.data, {compact: true, spaces: 4});
                let d = getValue(JSON.parse(jsonData),'AutoSubdivisionDetails');
                if(d){
                    if(typeof d === 'object' && !Array.isArray(d) && Object.keys(d.KhataNo).length === 0){
                        ShowAlert(false, get(d, 'SurveyNo._text', 'Sub division failed'), '');
                    } else {
                        setNewData(Array.isArray(d) ? d : [d]);
                    }
                } else if(!d){
                    ShowAlert(false, 'Sub division failed', '');
                }
            } else {
                ShowAlert(false, result.message, '')
            }
    }

    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Sub Division</h4>
                    </div>
                    <form onSubmit={onSubmit} className={styles.formStyle}>
                        <div className={styles['flex-box']}>
                            <TableDropDown multi={true} required={true} keyName='' keyValue='' label="District" errorMessage='' value={pageObj.district} name="district" options={districts} onChange={(e) => {
                                setPageObj({
                                    ...pageObj,
                                    district: e.target.value,
                                    mandal: '',
                                    village: ''
                                });
                                setMandals([]);
                                setVillages([]);
                                setPHList([]);
                            }} />
                            <TableDropDown multi={true} required={true} keyName='' keyValue='' label="Mandal" errorMessage='' value={pageObj.mandal} name="mandal" options={mandals} onChange={(e) => {
                                setPageObj({
                                    ...pageObj,
                                    mandal: e.target.value,
                                    village: ''
                                });
                                setVillages([]);
                                setPHList([]);

                            }} />
                            <TableDropDown multi={true} required={true} keyName='' keyValue='' label="Village" errorMessage='' value={pageObj.village} name="village" options={villages} onChange={(e) => {
                                setPageObj({
                                    ...pageObj,
                                    village: e.target.value
                                });
                                setPHList([]);
                            }} />
                            <TableInputText name='sryno' value={pageObj.sryno} label='Survey Number' type='text' onChange={(e) => {
                                setPageObj({
                                    ...pageObj,
                                    sryno: e.target.value
                                })
                            }} errorMessage='' required={true} />
                        </div>
                        <Button btnName='Get Adangal Details' type='submit' disabled={flag} />
                    </form>
                    {
                        !!phList.length && !newData &&

                        <div className={styles.tabStyle}>
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th></th>
                                        <th>Land Nature</th>
                                        <th>Total Extent</th>
                                        <th>Cutivated</th>
                                        <th>Non-Cultivated</th>
                                        <th>Occupant Extent</th>
                                        <th>Classification</th>
                                        <th>Water Resource</th>
                                        <th>Occupant Name</th>
                                        <th>Father Name</th>
                                        <th>Occupant Khata No</th>
                                        <th>Selling Extent</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        phList.map((p, index) => {
                                            let ind = isPresent(p);
                                            return <tr key={index}><td><CheckBox name="" label='' checked={ind > -1} onChange={() => {
                                                let sl = [...selectedKhatas];
                                                if(ind > -1){
                                                    sl.splice(ind, 1);
                                                } else {
                                                    sl.push({...p, sellingExtent: ''});
                                                }
                                                setSelectedKhatas(sl);
                                            }} /></td>
                                                {
                                                    cardData.map((c, i) => {
                                                        return (
                                                            <td key={i}>{p[c]}</td>
                                                        )
                                                    })
                                                }
                                                <td>
                                                    {
                                                        ind > -1 &&  <TableInputText name={'sellingExtent'} onChange={(e) => {
                                                            let s = [...selectedKhatas];
                                                            let val = e.target.value;
                                                            if(val){
                                                                
                                                                s[ind].sellingExtent = !isNaN(val) && Number(s[ind].occupantExtent) >= Number(val) ? val : s[ind].sellingExtent;
                                                            } else {
                                                                s[ind].sellingExtent= ''
                                                            }
                                                            setSelectedKhatas(s); 
                                                        }} value={selectedKhatas[ind].sellingExtent} label='' required={false} errorMessage='' type='text' />
                                                    }
                                                </td>
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </Table>
                                    {!!selectedKhatas.length && <Button type='button' onClick={handleSubDivision} btnName='Request for Subdivision' /> }
                        </div>}
                        {
                            newData && newData.length && <div className={styles.tabStyle}>
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>Land Nature</th>
                                        <th>Total Extent</th>
                                        <th>Occupant Extent(Old)</th>
                                        <th>Occupant Extent(New)</th>
                                        <th>Classification</th>
                                        <th>Water Resource</th>
                                        <th>Occupant Name</th>
                                        <th>Father Name</th>
                                        <th>Occupant Khata No</th>
                                        <th>New Survey No</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        newData.map((o, index) => {
                                            let p = phList.filter(k => k.occupantKhataNo == o.KhataNo._text)[0];

                                            return (
                                                <tr key={index} className={p.occupantExtent != o.SurveyNumberExtent._text ? styles.borderGreen : ''}>{
                                                newCardData.map((c, i) => {
                                                    return (
                                                        <td key={i}>{o[c] ? o[c]._text : p[c]}</td>
                                                    )
                                                })
                                            }
                                            </tr>)
                                        })
                                    }
                                </tbody>
                                </Table>
                                </div>
                        }
                </div>
            </div>
        </div>
    )
}

export default SubDivision;