import React, { useEffect, useState } from 'react';
import styles from '../styles/components/PDFViewer.module.scss';
import styles2 from '../styles/components/PopupAlert.module.scss';
import { ImCross } from 'react-icons/im';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { GrantApproveAction, LoadingAction } from '../redux/commonSlice';
import { useRouter } from 'next/router';
import { CallingAxios, CheckStorageData, ClearGrantAccessPopup, Loading, ShowAlert, } from '../GenericFunctions';
import TableInputLongText from './TableInputLongText';
import TableText from './TableText';
import { GrantApproval, UseUpdateProhibStatus } from '../axios';

const GrantApprovePopup = () => {
    const router = useRouter();
    const GrantApproveMemory = useAppSelector((state) => state.common.GrantApproveMemory);
    const dispatch = useAppDispatch();
    const [InputDetails, setInputDetails] = useState<any>([])
    const [ApprovedDocs, setApprovedDocs] = useState<any>([])
    const [LoginData, setLoginData] = useState<any>({});


    useEffect(() => {

        if (GrantApproveMemory.enable && GrantApproveMemory.data && GrantApproveMemory.data.length) {
            let Memory = CheckStorageData(["loginDetails"])
            if (!Memory[0]) {
                ShowAlert(false, "Invalid Login", "/", "4000");
            }
            else {
                setLoginData(Memory[0]);
                setInputDetails(GrantApproveMemory.data);
                let appproveStatus = [];
                GrantApproveMemory.data.map(x => {
                    if (x.PROBH_CHECK == "N") {
                        appproveStatus.push(false);
                    }
                    else {
                        appproveStatus.push(true);
                    }
                })
                setApprovedDocs(appproveStatus)
            }
        }
    }, [GrantApproveMemory.enable])


    useEffect(() => {
        function areAllTrue(array) {
            let value = true
            array.map((element)=> {
                // console.log(element)
                if(element == false||element==undefined||element==null){
                    value =  false
                }
            });
            return value;
        }
        // console.log(ApprovedDocs)
        const result = areAllTrue(ApprovedDocs);
        // console.log(result)
        if (result) {
            
            setInputDetails([]);
            dispatch(GrantApproveAction({ ...GrantApproveMemory, enable: false, result: true }))
        }
    }, [ApprovedDocs])


    const Onchange = async (event, index) => {
        let addName = event.target.name;
        let addValue = event.target.value;
        let RenderReceiptTemp = [...InputDetails]
        let TempDetails = { ...InputDetails[index] }

        TempDetails = { ...TempDetails, [addName]: addValue }
        RenderReceiptTemp[index] = TempDetails;
        setInputDetails([...RenderReceiptTemp]);
    }

    const OnCancelAction = () => {
        dispatch(LoadingAction({ ...Loading, enable: false }));
        Loading(false);
        setInputDetails([]);
        ClearGrantAccessPopup()
    }

    const CallGrantApproval = async (scheduleData, passData, index) => {
        // console.log("hitting save api");
        if (!scheduleData.COMMENTS || scheduleData.COMMENTS == "") {
            return ShowAlert(false, "Property Approval comment is mandatory", "");
        }
        let body = {
            "APP_ID": scheduleData.ID?scheduleData.ID:null,
            "SR_CODE": passData.SR_CODE?Number(passData.SR_CODE):null,
            "BOOK_NO": scheduleData.BOOK_NO?scheduleData.BOOK_NO:null,
            "DOCT_NO": scheduleData.DOCT_NO?scheduleData.DOCT_NO:null,
            "REG_YEAR": passData.PREREG_YR?Number(passData.PREREG_YR):null,
            "SCHEDULE_NO": scheduleData.SCHEDULE_NO?scheduleData.SCHEDULE_NO:null,
            "VILLAGE_CD": scheduleData.VILLAGE_CODE?scheduleData.VILLAGE_CODE:null,
            "SURVEY_NO": scheduleData.SURVEY_NO?scheduleData.SURVEY_NO:null,
            "WARD_NO": scheduleData.WARD_NO?scheduleData.WARD_NO:null,
            "BLOCK_NO": scheduleData.BLOCK_NO?scheduleData.BLOCK_NO:null,
            "DOOR_NO": scheduleData.DOOR_NO?scheduleData.DOOR_NO:null,
            "ERROR_TYPE": "RSNO",
            "JURISDICTION": scheduleData.JURISDICTION?scheduleData.JURISDICTION:null,
            "OPERATOR": LoginData.EMPL_ID?String(LoginData.EMPL_ID):null,
            "COMMENTS": scheduleData.COMMENTS?scheduleData.COMMENTS:null

        }
        // console.log(body);

        let result = await CallingAxios(GrantApproval(body));
        if (result.status) {
            // console.log("got success");
            let Approved = [ ...ApprovedDocs ]
            Approved[index] = true
            setApprovedDocs(Approved);
            UpdateProhibStatus(scheduleData);
        } else {
            ShowAlert(false, "Grant Approve process failed", "");
        }
    }
    const UpdateProhibStatus = async(scheduleData)=>{
        let data = {
            "ID": scheduleData.ID?scheduleData.ID:null,
            "SCHEDULE_NO": scheduleData.SCHEDULE_NO?scheduleData.SCHEDULE_NO:null,
            "PROBH_CHECK":"Y"
        }
       let result =  await UseUpdateProhibStatus(data);
       if(!result.status){
        ShowAlert(false,"Prohib property update failed","");
       }
    }

    return (
        <div>
            {GrantApproveMemory.enable &&
                <div className={styles.container}>
                    <div className={styles.Messagebox} style={{ width: '50%' }}>
                        <div className={styles.header}>
                            <div className={styles.letHeader} >
                                <p className={styles.text}>Prohibited Property</p>
                            </div>
                            <div>
                                <ImCross onClick={OnCancelAction} className={styles.crossButton} />
                            </div>
                        </div>

                        <div style={{ width: '100%', overflowY: 'scroll' }}>
                            {/* three-columns */}
                            <div style={{ margin: '70px', marginBottom: '0px', marginTop: '30px' }}>
                                <div style={{ marginBottom: '50px' }}>
                                    <TableText label={"Following Schedules are Prohibited"} required={false} LeftSpace={false} />
                                </div>

                                {/* <pre>{JSON.stringify(InputDetails, null, 2)}</pre> */}
                                {/* <pre>{JSON.stringify(GrantApproveMemory, null, 2)}</pre> */}
                                {InputDetails.map((x, i) => {
                                    return (
                                        <div key={i}>
                                            <div className={styles2.tableMain} >
                                                <div className={styles2.tableRow}>
                                                    <div>
                                                        <TableText label={"Schedule Number : "} required={false} LeftSpace={false} />
                                                    </div>
                                                    <div className={styles2.tableCell}>
                                                        <TableText label={x.SCHEDULE_NO} required={false} LeftSpace={false} />
                                                    </div>
                                                </div>
                                            </div>
                                            {ApprovedDocs[i] ?
                                                <div style={{ color: 'green', fontSize: '12', marginBottom: '20px' }}>This property grant is Approved !
                                                </div>
                                                :
                                                <div>
                                                    <TableInputLongText label={"Comment"} placeholder={"Add Comment for approval of document"} required={true} value={x.COMMENTS} onChange={(e) => Onchange(e, i)} name={"COMMENTS"} />
                                                    <div className='pageNextBtnPDF' style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                                        <button className='next' style={{ margin: '2px', paddingLeft: '1em', paddingRight: '1em' }} key={i} onClick={() => CallGrantApproval(x, GrantApproveMemory.passData, i)}>Grant Approve</button>
                                                    </div>
                                                </div>
                                            }

                                        </div>
                                    )
                                })}

                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default GrantApprovePopup

