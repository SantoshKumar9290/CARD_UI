import { ConnectDevice } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import {useEffect, useState} from 'react';
import styles from '../styles/Mixins.module.scss';
import Image from "next/image";

const FingerPrintCheck = () => {
    const MachineDetails = useAppSelector(state => state.KYC.MachineDetails);
    const DeviceStatus = useAppSelector(state => state.KYC.DeviceStatus);
    const showDetails = useAppSelector(state => state.docUsers.showElements);

    const [retry, setRetry] = useState(false);

    useEffect(() => {
        ConnectDevice(MachineDetails);
    }, [retry,ConnectDevice])

    return (<div className={styles.deviceStatusAction} style={{display: showDetails ? 'flex' : 'none'}}>
        {DeviceStatus.status === 'Connecting' ? <Image src='/card/images/reload.png' width={12} height={12} className={styles.refreshIcon} alt="image"/> : <div className={DeviceStatus.status === 'Device Connected' ? styles.greenSignal : styles.redSignal}></div>}
        <div>{DeviceStatus.status}</div>
        {DeviceStatus.status === 'Device Not Connected' && <Image src='/card/images/reload.svg' width={10} height={10} onClick={() => {setRetry(!retry)}} className={styles.retryBtn} alt="image"/> }
    </div>)
}

export default FingerPrintCheck;