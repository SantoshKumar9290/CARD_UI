import {useEffect} from 'react';
import { esignrefusalStatusWithoutBundle, getESignStatus } from '../axios';
import { setGetUsersReqParams } from '../redux/docUsersSlice';
import { useAppDispatch } from '../redux/hooks';
import { useRouter } from 'next/router';
import { CheckStorageData, Loading, ShowAlert } from '../GenericFunctions';

const RefusalCheckEsignStatus = () => {
    const dispatch = useAppDispatch();
    const router = useRouter();


    useEffect(
        () => {
        (async() => {
            let data:any = sessionStorage.getItem('esignData');
            console.log(data,"esignData")
        if(data){
            data = JSON.parse(data);
            Loading(true);
            let ar = CheckStorageData(["SelectedPendingEsign"]);
            let result:any = ar[0].DOC_BUNDLE === 'Y' ? await getESignStatus(data) : await esignrefusalStatusWithoutBundle(data);
            if(!result.status){
                ShowAlert(false, result.message, '');
            } else {
                localStorage.setItem('esignstatus', 'true');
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
                router.push(data.isCertficateOfRegistrationEsign ? '/CORPage' : '/RefuseimagingExecutant');
            }, 0)
        } else {
            router.push(data.isCertficateOfRegistrationEsign ? '/CORList' : '/RefuseadmissionofExecution');
        }
        sessionStorage.removeItem('esignData');
        })()
        
    }, 
    [])

    return <>Loading...</>
}

export default RefusalCheckEsignStatus;