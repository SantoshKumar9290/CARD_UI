import { useEffect, useMemo, useState } from 'react';
import { getCDMADetails, getDistricts, getMandals, getPahaniData, getVillages } from '../axios';
import { Loading, ShowAlert } from '../GenericFunctions';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import Button from '../components/Button';
import styles from '../styles/pages/GetPahaniDetails.module.scss';
import { Table } from 'react-bootstrap';

const CDMADetails = () => {

    const [assessmentNO, setAssessmentNo] = useState('');
    
    const [data, setData] = useState<any>({});

    const onSubmit = async (e) => {
        e.preventDefault();
        let loginDetails = JSON.parse(localStorage.getItem("loginDetails"))
        Loading(true)
        let result = await getCDMADetails(assessmentNO, loginDetails.SR_CODE);
        Loading(false);
        console.log(result);
        if (result.status && !Object.hasOwn(result.data, 'errorCode')) {
            setData({...result.data})
        } else {
            ShowAlert(false, "Details not found", "");
            setData({})
        }
    }

    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>CDMA Details</h4>
                    </div>
                    <form onSubmit={onSubmit}>
                        <div className={`${styles['flex-box1']} `}>
                            <TableInputText name='Assessment-no' value={assessmentNO} label='Assessment Number' type='number' onChange={(e) => {
                                setAssessmentNo(e.target.value);
                            }} errorMessage='' required={true} />
                            <Button btnName='Get Details' type='submit' disabled={assessmentNO.length < 6}/>
                        </div>
                    </form>
                    {
                        Object.keys(data).length !== 0 
                        && 
                        <div className={styles.tabStyle}>
                            <Table striped bordered hover>
                                <thead>
                                    <tr style={{ textAlign: "center" }}>
                                        <th className='principalamount' rowSpan={2}>Property Address<br /><span>[ఆస్తి చిరునామా]</span></th>
                                        <th rowSpan={2}>Locality Name<br /><span>[స్థానికత పేరు]</span></th>
                                        <th colSpan={7}>Owner Details<br /><span>[యజమాని వివరాలు]</span></th>
                                        <th rowSpan={2}>Plinth Area<br /><span>[పునాది ప్రాంతం]</span></th>
                                        <th rowSpan={2}>Total Taxdue<br /><span>[మొత్తం పన్ను బకాయి]</span></th>
                                        <th rowSpan={2}>Door No.<br /><span>[డోర్ నెం.]</span></th>
                                        <th rowSpan={2}>Site Extent<br /><span>[సైట్ విస్తీర్ణం]</span></th>
                                        <th rowSpan={2}>Site Extent Unit<br /><span>[సైట్ విస్తరణ యూనిట్]</span></th>
                                        <th rowSpan={2}>Undivided Share<br /><span>[విభజించబడని వాటా]</span></th>
                                        <th rowSpan={2}>Undivided Unit<br /><span>[విభజించబడని వాటా యూనిట్]</span></th>
                                        <th rowSpan={2}>Water Taxdue<br /><span>[నీటి పన్ను చెల్లింపు]</span></th>
                                        {/* <th>Action</th> */}
                                    </tr>
                                    <tr style={{ textAlign: "center" }}>
                                        <td>Aadhaar Number<br /><span>[ఆధార్ నంబర్]</span></td>
                                        <td>Owner Name<br /><span>[యజమాని పేరు]</span></td>
                                        <td>Mobile Number<br /><span>[మొబైల్ నంబర్]</span></td>
                                        <td>Email ID<br /><span>[ఇమెయిల్ ఐడి]</span></td>
                                        <td>Gender<br /><span>[లింగం]</span></td>
                                        <td>Guardian<br /><span>[గార్డియన్]</span></td>
                                        <td>Guardian Relation<br /><span>[గార్డియన్ సంబంధం]</span></td>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>{data.propertyAddress || '-'}</td>
                                        <td>{data.localityName || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].aadhaarNumber || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].ownerName || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].mobileNumber || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].emailId || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].gender || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].guardian || '-'}</td>
                                        <td>{data.ownerNames && data.ownerNames[0].guardianRelation || '-'}</td>
                                        <td>{data.plinthArea || "-"}</td>
                                        <td>{data.totalTaxDue || '-'}</td>
                                        <td>{data.houseNo || '-'}</td>
                                        <td>{data.siteExtent || '-'}</td>
                                        <td>{data.siteExtentUnit || '-'}</td>
                                        <td>{data.undividedShare || '-'}</td>
                                        <td>{data.undividedShareOfLand || '-'}</td>
                                        <td>{data.waterTaxDue || '-'}</td>
                                    </tr>
                                </tbody>
                            </Table>
                        </div>
                    }
                    {/* {
                        !!list.length &&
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
                        </div>} */}
                </div>
            </div>
        </div>
    )
}

export default CDMADetails;