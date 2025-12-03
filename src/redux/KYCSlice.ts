import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TypeOFinitialState {
    DeviceStatus: any;
    MachineDetails: any;
    Startek_Details: any;
    Startek_DeviceInfo: string;
    Startek_rdServiceInfo: string;
    Startek_Status: string;
    releaseRDInfo: number;
    IrisStatus: any;
    SelectedKYCDetails:any;
}

const initialState: TypeOFinitialState = {
    DeviceStatus: {
        status: "Connecting"
    },
    MachineDetails: {
        FCount: "1",
        Ftype: "2",
        Format: "0",
        PidVer: "2.0",
        TimeEnd: "10000",
        ENV: "P",
        LockingKey: "",
        FingerPosition: "UNKNOWN",
        Pid: "",
        AvRDService: "",
        RDServiceInfo: "",
        DeviceInfo: "",
        PidRes: "",
        CAPTUREPath: "",
        DEVICEINFOPath: "",
    },
    Startek_Details: {
        fCount: "1",
        fType: "2",
        iCount: "0",
        pCount: "0",
        format: "0",
        pidVer: "2.0",
        timeout: "20000",
        posh:"UNKNOWN",
        env:"P",
        wadh:"E0jzJ/P8UopUHAieZn8CKqS4WPMi5ZSYXgfnlfkWjrc=",
    },
    Startek_DeviceInfo: "",
    Startek_rdServiceInfo: "",
    Startek_Status: "",
    releaseRDInfo: 0, //initial zero, if pid capture 1, if released 2
    IrisStatus: {msg: 'Iris...', port: 0},
    SelectedKYCDetails:{}
}



export const KYCSlice = createSlice({
    name: "KYC",
    initialState,
    reducers: {
        DeviceStatusAction: (state, action: PayloadAction<any>) => {
            state.DeviceStatus = action.payload;
        },
        MachineDetailsAction: (state, action: PayloadAction<any>) => {
            state.MachineDetails = action.payload;
        },
        setStartekDeviceInfo: (state, action: PayloadAction<any>) => {
            state.Startek_DeviceInfo = action.payload;
        },
        setStartekRDServiceInfo: (state, action: PayloadAction<any>) => {
            state.Startek_rdServiceInfo = action.payload;
        },
        setStartekDeviceStatus: (state, action: PayloadAction<any>) => {
            state.Startek_Status = action.payload;
        },
        setReleaseRDInfo: (state, action: PayloadAction<any>) => {
            state.releaseRDInfo = action.payload;
        },
        IrisStatusAction: (state, action: PayloadAction<any>) => {
            state.IrisStatus = action.payload;
        },
        KYCDetailsAction:(state, action:PayloadAction<any>)=>{
            state.SelectedKYCDetails = action.payload;
        }
    }
})

export const { DeviceStatusAction, MachineDetailsAction, setStartekDeviceInfo, setStartekRDServiceInfo, setStartekDeviceStatus, setReleaseRDInfo, IrisStatusAction,KYCDetailsAction} = KYCSlice.actions;
export default KYCSlice.reducer;