import {useEffect} from 'react';
import { esignStatusWithoutBundle, getESignStatus } from '../axios';
import { setGetUsersReqParams } from '../redux/docUsersSlice';
import { useAppDispatch } from '../redux/hooks';
import { useRouter } from 'next/router';
import { CheckStorageData, Loading, ShowAlert } from '../GenericFunctions';

const CheckEsignStatus = () => {
    const dispatch = useAppDispatch();
    const router = useRouter();


    useEffect(
        () => {
        (async() => {
            let data:any = localStorage.getItem('esignData');
            
        if(data){
            data = JSON.parse(data);
            Loading(true);
            let ar = CheckStorageData(["SelectedPendingEsign"]);
            let result:any = ar[0].DOC_BUNDLE === 'Y' ? await getESignStatus(data) : await esignStatusWithoutBundle(data);
            if(!result.status){
                ShowAlert(false, result.message, '');
            } else {
                ShowAlert(true, 'Esign completed', '');
            }
            dispatch(setGetUsersReqParams({
                'SR_CODE': data.sroCode,
                'BOOK_NO': data.bookNo,
                'REG_YEAR': data.registedYear,
                'DOCT_NO': data.documentNo
            }));
            Loading(false);
            setTimeout(() => {
                router.push(data.isCertficateOfRegistrationEsign ? '/CORPage' : '/imagingExecutant');
            }, 0)
        } else {
            router.push(data.isCertficateOfRegistrationEsign ? '/CORList' : '/admissionofExecution');
        }
        localStorage.removeItem('esignData');
        })()
        
    }, 
    [])

    return <>Loading...</>
}

export default CheckEsignStatus;