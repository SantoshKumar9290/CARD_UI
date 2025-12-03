import React, { useEffect,AnimationEvent } from 'react';
import styles from '../styles/components/Notification.module.scss';
import { ImCross } from 'react-icons/im';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { LoadingAction, NotificationAction, PopupAction } from '../redux/commonSlice';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { Loading } from '../GenericFunctions';

const NotificationAlert = () => {
    const router = useRouter();
    const NotificationMemory: any = useAppSelector((state) => state.common.NotificationMemory);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (NotificationMemory.enable && NotificationMemory.auto) {
          setTimeout(() => {
            dispatch(NotificationAction({ ...NotificationMemory, enable: false, auto: true }))
          }, 7000);
        }
      }, [NotificationMemory.enable])
    
    return (
        <div>
            {NotificationMemory.enable &&
                <div className={styles.container} style={{maxHeight:'15%', overflow:'scroll',paddingBottom:'10px'}}  onClick={()=>{dispatch(NotificationAction({...NotificationMemory,enable:false,auto:true,List:[]}))}}>
                    <div className={styles.Messagebox}>
                        {NotificationMemory.List.map((singleMessage: any, index: number) => {
                            return (
                                <div key={index} className={styles.MessageInnerContainer}>
                                    {singleMessage.message}
                                </div>
                            )
                        })}

                    </div>
                </div>
            }
        </div>
    )
}

export default NotificationAlert;