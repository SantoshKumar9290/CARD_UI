import { Table } from 'react-bootstrap';
import Button from '../../components/Button';
import CheckBox from '../../components/CheckBox';
import TableDropDown from '../../components/TableDropDown';
import TableInputText from '../../components/TableInputText';
import styles from '../../styles/pages/otherMenu/AutoMutation.module.scss';
import { useEffect, useState, memo, useMemo } from 'react';
import { CallingAxios, Loading, ShowAlert, getLocalStorageData } from '../../GenericFunctions';
import { get } from 'lodash';
import Image from 'next/image';
import { getYears } from '../../util/CommonFunctions';
import { getCheckSlipData, getAutoMutationDocs, getSurveyDetails } from '../../axios';
import { EXECUTANT_CODES } from '../../util/Constants';

const ob = {
    'executant': "",
    'claimant': "",
    'oldSNo': "",
    'oldEx': "",
    "newSNo": "",
    'newEx': ""
};

const tableEx = ({ data, onTableChange, index }) => {
    const data2 = JSON.parse(data);
    return (
        <tr key={index}>
            <td>
                <TableDropDown options={[]} value={data2['executant']} label='' required={false} onChange={(e) => onTableChange(e, index)} name='executant' errorMessage='' keyName='' keyValue='' />
            </td>
            <td>
                <TableInputText name='oldSNo' value={data2['oldSNo']} label='' required={false} disabled={true} onChange={(e) => onTableChange(e, index)} errorMessage='' type='text' />
            </td>
            <td>
                <TableInputText value={data2['oldEx']} name='oldEx' onChange={(e) => onTableChange(e, index)} label='' errorMessage='' required={false} type='text' disabled={true} />
            </td>
        </tr>
    )
}

const tableCl = ({ data, onTableChange, onDeleteRow, index }) => {
    const data2 = JSON.parse(data);
    return (
        <tr key={index}>
            <td>
                <TableDropDown options={[]} value={data2['claimant']} label='' required={false} onChange={(e) => onTableChange(e, index)} name='claimant' errorMessage='' keyName='' keyValue='' />
            </td>
            <td>
                <TableDropDown options={[]} name='newSNo' onChange={(e) => onTableChange(e, index)} label='' errorMessage='' required={false} keyName='' keyValue='' value={data2['newSNo']} />
            </td>
            <td>
                <TableInputText value={data2['newEx']} name='newEx' onChange={(e) => onTableChange(e, index)} label='' errorMessage='' required={false} type='text' />
            </td>
            <td className={styles.lastTd}>
                <Image src="/card/images/delete-red.svg" height={24} width={24} onClick={() => { onDeleteRow(index) }} />
            </td>
        </tr>
    )
}

const MemoziedTableEx = memo(tableEx);
const MemoziedTableCL = memo(tableCl);

const AutoMutation = () => {
    const [loginDetails, setLogindetails] = useState({});
    const [tableArr, setTableArr] = useState([]);
    const [year, setYear] = useState('');
    const [docList, setDocList] = useState([]);
    const [formObj, setFormObj] = useState({
        'docNo': '',
        'scheduleNo': '',
        'surveyNo': '',
        'totalExtent': '',
        'KHATA_NO': '',
        'totalKhataExtent': '',
        'exList': [],
        'clList': [],
        'surveyList': [],
        'scheduleList': [],
        'surveyExtents': [],
        'khataList': []
    });
    const [docData, setDocData] = useState<any>(null);

    const yearsArr = useMemo(() => getYears(), []);

    const onChange = (e) => {
        const formDet = JSON.parse(JSON.stringify(formObj));
        const name = e.target.name;
        let value = e.target.value;
        formDet[e.target.name] = e.target.value;
        if (name === 'scheduleNo') {
            let schedule_info = docData.schedule.filter(s => s.SCHEDULE_NO == value)[0];
            formDet.surveyList = schedule_info.SURVEY_NO.split(',').filter(sur => sur);
            formDet.surveyExtents = schedule_info.SURVEY_EXT.split(',').filter(ext => ext);
        } else if (name === 'surveyNo') {
            let index = formDet.surveyList.findIndex(s => s === value);
            formDet.totalExtent = formDet.surveyExtents[index];
        } else if(name === 'KHATA_NO'){
            let index = formDet.khataList.findIndex(k => k.KHATA_NO == value);
            formDet.totalKhataExtent = formDet.khataList[index].TOT_EXTENT;
        }
        setFormObj(JSON.parse(JSON.stringify(formDet)));
    }

    useEffect(() => {
        let i = getLocalStorageData('loginDetails', true);
        if (i) {
            setLogindetails(i);
        }
    }, [])

    const onTableChange = (e, index) => {
        const arr = [...tableArr];
        arr[index][e.target.name] = e.target.value;
        setTableArr([...arr]);
    }

    const onDeleteRow = (index) => {
        let ar = tableArr.filter((t, i) => i !== index);
        setTableArr([...ar])
    }

    const getDocuments = async (year: any) => {
        if (year) {
            Loading(true);
            const result = await getAutoMutationDocs(get(loginDetails, 'SR_CODE', ''), year);
            Loading(false);
            if (result.status) {
                setDocList(result.data)
            } else {
                ShowAlert(false, result.message, '')
            }
        }
    }

    const getDocumentDetails = async (value) => {
        if (value) {
            let doc = docList.filter(d => d.DOCT_NO == value)[0];
            const d = {
                'srCode': doc.SR_CODE,
                'regYear': doc.REG_YEAR,
                'docNo': doc.DOCT_NO,
                'bookNo': doc.BOOK_NO
            }
            Loading(true);
            const result: any = await getCheckSlipData(d);
            Loading(false);
            if (result.status) {
                setFormObj({
                    ...formObj, docNo: value,
                    exList: get(result, 'data.partyDetails', []).filter(e => EXECUTANT_CODES.includes(e.CODE)),
                    clList: get(result, 'data.partyDetails', []).filter(e => !EXECUTANT_CODES.includes(e.CODE)),
                    scheduleList: get(result, 'data.schedule', []).map(s => s.SCHEDULE_NO),
                });
                setDocData(result.data)
            } else {
                ShowAlert(false, result.message, '');
            }
        }
    }

    const getSurveyDet = async(no) => {
        let doc = docList.filter(d => d.DOCT_NO == formObj.docNo)[0];
        const d = {
            'srCode': get(loginDetails, 'SR_CODE', ''),
            'doctNo': formObj.docNo,
            'scheduleNo': formObj.scheduleNo,
            'surNo': formObj.surveyNo,
            'bookNo': doc.BOOK_NO,
            'regYear': doc.REG_YEAR
        };
        let result = await CallingAxios(getSurveyDetails(d));
        if(result.status){
            setFormObj({
                ...formObj,
                khataList: get(result, 'data', [])
            });
        } else {
            ShowAlert(false, result.message, '')
        }
    }

    useEffect(() => {
        if(formObj.surveyNo){
            getSurveyDet(formObj.surveyNo)
        }
    }, [formObj.surveyNo])

    return (
        <div className={styles.container}>
            <div className={styles.heading}>Auto Mutation</div>
            <div className={styles.flexBox} key="1">
                <TableInputText disabled={true} name="SRO Office" value={get(loginDetails, 'SR_NAME', '')} label="SRO Office" onChange={onChange} type="text" errorMessage='' />
                <TableDropDown options={yearsArr} name='year' value={year} label='Regn Year' onChange={(e) => { setYear(e.target.value); getDocuments(e.target.value) }} keyName='' keyValue='' errorMessage='' required={true} />
                {/* <Button btnName='Get Documents' onClick={getDocuments} disabled={!year} type='button'/> */}
                <div></div>
                <div></div>
                <div></div>
            </div>
            <div className={styles.flexBox} key="7">
                <TableDropDown options={docList} name='doc_details' label='Document Details' required={true} onChange={(e) => getDocumentDetails(e.target.value)} value={formObj.docNo} keyName='DOCT_NO' keyValue='DOCT_NO' errorMessage='' />
                <div></div>
                <div></div>
                <CheckBox checked={false} label='Click for Joint Patta' name="joint_patta" onChange={onChange} />
                <div></div>
                <div></div>
            </div>
            <div className={styles.flexBox} key="2">
                <TableDropDown options={formObj.scheduleList} name='scheduleNo' label='Schedule No' required={true} onChange={onChange} value={formObj.scheduleNo} keyName='' keyValue='' errorMessage='' />
                <TableDropDown options={formObj.surveyList} name='surveyNo' label='Survey No' required={true} onChange={onChange} value={formObj.surveyNo} keyName='' keyValue='' errorMessage='' />
                <TableInputText disabled={true} name="totalExtent" value={formObj.totalExtent} label="Total Extent" onChange={onChange} type="text" errorMessage='' />
                <TableDropDown options={formObj.khataList} name='KHATA_NO' label='Khata No' required={true} onChange={onChange} value={formObj.KHATA_NO} keyName='KHATA_NO' keyValue='KHATA_NO' errorMessage='' />
                <TableInputText disabled={true} name="Total Extent" value={formObj.totalKhataExtent} label="Total Extent" onChange={onChange} type="text" errorMessage='' />
                {/* <div></div> */}
                <div></div>
                {/* <Button btnName='Get Details' type='button' /> */}
            </div>
            <div className={styles.flexBox2} key="3">
                <TableInputText name="sub divided s.no" label='Sub Divided s.no are' onChange={onChange} type='text' disabled={true} errorMessage='' value="" />
                <TableInputText name='Khata Details' label='Khata Details' onChange={onChange} type='text' disabled={true} errorMessage='' value='' />
            </div>
            <div className={styles.flexBox2} key="4">
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>EX Details</th>
                            <th>Old S.No</th>
                            <th>Old Extent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tableArr.map((o, index) => {
                                return (
                                    //             <tr>
                                    //         <td>
                                    //         <TableDropDown options={[]} value={tableArr[index]['executant']} label='' required={false} onChange={(e) => onTableChange(e, index)} name='executant' errorMessage='' keyName='' keyValue='' />
                                    //         </td>
                                    //         <td>
                                    //             <TableInputText name='oldSNo' value={tableArr[index]['oldSNo']} label='' required={false} disabled={true} onChange={(e) => onTableChange(e, index)} errorMessage='' type='text' />
                                    //         </td>
                                    //         <td>
                                    //             <TableInputText value={tableArr[index]['oldEx']} name='oldEx' onChange={(e) => onTableChange(e, index)} label='' errorMessage='' required={false} type='text' disabled={true}/>
                                    //         </td>
                                    // </tr>
                                    <MemoziedTableEx key={index} index={index} data={JSON.stringify(o)} onTableChange={onTableChange} />
                                )
                            })
                        }
                    </tbody>
                </Table>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>CL Details</th>
                            <th>New S.No</th>
                            <th>New Extent</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tableArr.map((o, index) => {
                                return <MemoziedTableCL key={index} data={JSON.stringify(o)} index={index} onTableChange={onTableChange} onDeleteRow={onDeleteRow} />
                            })
                        }
                    </tbody>
                </Table>
            </div>
            <div className={styles.addRowDiv} key='6'>
                <Button btnName='Add Row' type='button' color='#28a745' onClick={() => {
                    setTableArr([...tableArr, { ...ob }]);
                }} />
            </div>
            <div className={styles.btnDiv}>
                <Button btnName='Save Data' outlined={true} type='button' />
                <Button btnName='Send Data' type='button' />
                <Button btnName='Exit' type='button' outlined={true} />
            </div>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Ex Details</th>
                        <th>Old S.No</th>
                        <th>Old Extent</th>
                        <th>CL Details</th>
                        <th>New S.No</th>
                        <th>New Extent</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </Table>
        </div>
    )
}

export default AutoMutation;