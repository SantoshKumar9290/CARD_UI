import { Action, configureStore, ThunkAction } from '@reduxjs/toolkit';
import commonReducer from './commonSlice';
import KYCReducer from './KYCSlice';
import docUsersReducer from './docUsersSlice';

export const store = configureStore({
    reducer:{
        common: commonReducer,
        KYC:KYCReducer,
        docUsers: docUsersReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
