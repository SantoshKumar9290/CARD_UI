import { useEffect, useMemo, useState } from 'react';
import { getDistricts, getMandals, getPahaniData, getVillages } from '../axios';
import { Loading, ShowAlert } from '../GenericFunctions';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import Button from '../components/Button';
import styles from '../styles/pages/GetPahaniDetails.module.scss';
import { Table } from 'react-bootstrap';

const GetPahaniDetails = () => {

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

    const cardData = ['landNature', 'totalExtent', 'cultivated', 'nonCultivated', 'occupantExtent', 'classification', 'waterResource', 'occupantName', 'fatherName', 'occupantKhataNo'];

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
    }

    const compareObjs = (obj1, obj2) => {
        return JSON.stringify(obj1) === JSON.stringify(obj2)
    }

    const flag = useMemo(() => compareObjs(pageObj, dummyPageObj), [pageObj, dummyPageObj])

    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Adangal Details</h4>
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
                        <Button btnName='Get Pahani Details' type='submit' disabled={flag} />
                    </form>
                    {
                        !!phList.length &&
                        <div className={styles.tabStyle}>
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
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
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        phList.map((p, index) => {
                                            return <tr key={index}>
                                                {
                                                    cardData.map((c, i) => {
                                                        return (
                                                            <td key={i}>{p[c]}</td>
                                                        )
                                                    })
                                                }
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </Table>
                        </div>}
                </div>
            </div>
        </div>
    )
}

export default GetPahaniDetails;