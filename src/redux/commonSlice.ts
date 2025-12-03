import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TypeOFinitialState {
    PopupMemory: any,
    InputPopupMemory:any,
    InputPDFPopupMemory:any,
    AadharPopupMemory: any,
    DeletePopupMemory: any,
    ConfirmPopupMemory: any,
    Loading: any, 
    Browser: any,
    loginDetails:any,
    GrantApproveMemory:any,
    NotificationMemory:any,
    SlotBookingDetails:any
}

const initialState: TypeOFinitialState = {
    PopupMemory: {
        enable: false,
        message: "",
        type: "",
        redirectOnSuccess: ""
    },
    
    InputPopupMemory: {
        enable: false,
        title: "",
        inputs:[{name:"",type:"",label:"",required:false,maxLength:10000}],
        result:{},
        type:"",
        passData:{}
    },
    InputPDFPopupMemory: {
        enable: false,
        title: "",
        inputs:[{name:"",type:"",label:"",required:false,maxLength:10000}],
        result:{},
        type:"",
        passData:{},
        pdf:"",
        enableOn:null,
        enableValue:null
    },
    GrantApproveMemory: {
        enable: false,
        type:"",
        data:[],
        result:{},
        passData:{},
        eSignFor:''
    },
    AadharPopupMemory: {
        enable: false,
        status: false,
        response: false,
        data: {},
        op: ''
    },
    DeletePopupMemory: {
        enable: false,
        response: false,
        message: "",
        redirectOnSuccess: "",
        deleteId: "",
        applicationId: "",
        type: "",
    },
    ConfirmPopupMemory: {
        enable: false,
        buttons: [],
        message: "",
        result: false,
        type: "",
        passData: {}
    },
    Loading: {
        enable: false,
        message: ""
    },
    Browser: {
        IsEdge: false
    },
    loginDetails: { SR_NAME: "", EMPL_NAME: "" },

    NotificationMemory: {
        enable: false,
        List: [],
        auto: true,
        oldDataLength: 0
    },
    SlotBookingDetails:{
        sroDistrict:"",
        sroOffice:"",
		sroOfcNum:"",
        dateForSlot:"",
		slotTime:""
    },
}
export const commonSlice = createSlice({
    name: "common",
    initialState,
    reducers: {
        PopupAction: (state, action: PayloadAction<any>) => {
            state.PopupMemory = action.payload;
        },
        AadharPopupAction: (state, action: PayloadAction<any>) => {
            state.AadharPopupMemory = action.payload;
        },
        DeletePopupAction: (state, action: PayloadAction<any>) => {
            state.DeletePopupMemory = action.payload;
        },
        ConfirmPopupAction: (state, action: PayloadAction<any>) => {
            state.ConfirmPopupMemory = action.payload;
        },
        LoadingAction: (state, action: PayloadAction<any>) => {
            state.Loading = action.payload;
        },
        BrowserAction: (state, action: PayloadAction<any>) => {
            state.Browser = action.payload;
        },
        LoginAction: (state, action: PayloadAction<any>) => {
            state.loginDetails = action.payload
        },
        InputPopupAction: (state, action: PayloadAction<any>) => {
            state.InputPopupMemory = action.payload
        },
        InputPDFPopupAction: (state, action: PayloadAction<any>) => {
            state.InputPDFPopupMemory = action.payload
        },
        GrantApproveAction: (state, action: PayloadAction<any>) => {
            state.GrantApproveMemory = {
                ...action.payload,
                additionalString: action.payload.additionalString,
            };

        },
        NotificationAction: (state, action: PayloadAction<any>) => {
            state.NotificationMemory = action.payload
        },
        SaveSlotBookingDetails: (state, action: PayloadAction<any>) => {
            state.SlotBookingDetails = action.payload;
        },
    }
})

export const { PopupAction, AadharPopupAction, ConfirmPopupAction, DeletePopupAction, LoadingAction, BrowserAction, LoginAction, InputPopupAction, InputPDFPopupAction, GrantApproveAction,SaveSlotBookingDetails, NotificationAction } = commonSlice.actions;
export default commonSlice.reducer;