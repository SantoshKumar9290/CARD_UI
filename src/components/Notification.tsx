import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { NotificationAction } from '../redux/commonSlice';

const Notification = () => {
  let NotificationMemory: any = useAppSelector((state) => state.common.NotificationMemory);
  const dispatch = useAppDispatch();

  return (
    <>
      {NotificationMemory?.List?.length > 0 && (
        <div className='notify' style={{ cursor: 'pointer' }} onClick={() => dispatch(NotificationAction({ ...NotificationMemory, enable: true, auto: false }))}>
          <Image src="/card/images/bell_icon.svg" width={60} height={36} alt='icon'/>
          <span className="notifyno">{NotificationMemory?.List?.length}</span>
        </div>
      )}
    </>
  );
}

export default Notification;