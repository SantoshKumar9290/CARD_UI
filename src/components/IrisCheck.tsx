import { checkIfIRISisReady } from "../GenericFunctions";
import { useAppSelector } from "../redux/hooks";
import {useEffect, useState} from 'react';
import styles from '../styles/Mixins.module.scss';
import Image from "next/image";

const IrisCheck = () => {
const IrisStatus = useAppSelector(state => state.KYC.IrisStatus);
    const showDetails = useAppSelector(state => state.docUsers.showElements);

    const [retry, setRetry] = useState(false);

    useEffect(() => {
        checkIfIRISisReady();
    }, [retry,checkIfIRISisReady])

    return (<div className={styles.IrisStatus} style={{display: showDetails ? 'flex' : 'none'}}>
        {IrisStatus.msg === 'Iris...' ? <Image src='/card/images/reload.png' width={12} height={12} className={styles.refreshIcon} alt="image"/> : <div className={IrisStatus.msg.includes(') Connected') ? styles.greenSignal : styles.redSignal}></div>}
        <div>{IrisStatus.msg}</div>
        {IrisStatus.msg === 'Iris Not Connected' && <Image src='/card/images/reload.svg' width={10} height={10} onClick={() => {setRetry(!retry)}} className={styles.retryBtn} alt="image"/> }
    </div>)
}

export default IrisCheck;