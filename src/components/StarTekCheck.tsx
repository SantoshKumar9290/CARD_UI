import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {useEffect, useState} from 'react';
import styles from '../styles/Mixins.module.scss';
import Image from "next/image";
import { StarTekRDServiceInfo } from "../KycAxios";
import { setStartekDeviceStatus } from "../redux/KYCSlice";

const StarTekCheck = () => {
    const showDetails = useAppSelector(state => state.docUsers.showElements);
    const DeviceStatus = useAppSelector(state => state.KYC.Startek_Status);
    const [retry, setRetry] = useState(false);
    const dispatch = useAppDispatch();

    useEffect(() => {
        (async () => {
            dispatch(setStartekDeviceStatus("Connecting"));
            let result = await StarTekRDServiceInfo();
            if(result.status){
                dispatch(setStartekDeviceStatus("Startek Connected"));
            } else {
                dispatch(setStartekDeviceStatus("Startek Not Connected"));
            }
        })();
    }, [retry])

    return (<div className={styles.startekStatus} style={{display: showDetails ? 'flex' : 'none'}}>
        {DeviceStatus === 'Connecting' ? <Image src='/card/images/reload.png' width={12} height={12} className={styles.refreshIcon} alt="image"/> : <div className={DeviceStatus === 'Startek Connected' ? styles.greenSignal : styles.redSignal}></div>}
        <div>{DeviceStatus}</div>
        {DeviceStatus === 'Startek Not Connected' && <Image src='/card/images/reload.svg' width={10} height={10} onClick={() => {setRetry(!retry)}} className={styles.retryBtn} alt="image"/> }
    </div>)
}

export default StarTekCheck;