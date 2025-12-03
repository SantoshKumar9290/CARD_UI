import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

import instance from "./api";

import {get} from 'lodash';



interface TypeOFinitialState {
    usersList: any,
    usersListLoading: boolean,
    usersListMsg: string,
    usersrefusalList :any,
    usersrefusalListLoading :boolean,
    usersrefusalListMsg : string,
    usersrefusaldoctList :any,
    usersrefusaldoctListLoading :boolean,
    usersrefusaldoctListMsg : string,
    usersrList:any,
    usersrListLoading:boolean,
    usersrListMsg:string,
    getUsersReqParams: any,
    // postEkycData: any,
    postrefusalEkycLoading :boolean,
    postrefusalEkycMsg: string;
    postEkycLoading: boolean,
    postEkycMsg: string,
    getEkycDataList: any,
    getEkycDataLoading: boolean,
    getEkycDataMsg: string,
    getEkycrefusalDataList:any,
    getEkycrefusalDataLoading : boolean,
    getEkycrefusalDataMsg :string,
    witnessList: any,
    witnessListLoading: boolean,
    witnessListMsg: string,
    witnessrefusalList: any,
    witnessrefusalListLoading: boolean,
    witnessrefusalListMsg:string,
    userrefusalFingerData : any,
    userrefusalFingerDataLoading:boolean,
    userrefusalFingerDataMsg:string,
    userFingerData: any,
    userFingerDataLoading: boolean,
    userFingerDataMsg: string,
    witnessSaveData: any,
    witnessSaveLoading: boolean,
    witnessSaveMsg: string,
    witnessrefusalSaveData :any,
    witnessrefusalSaveLoading :boolean,
    witnessrefusalSaveMsg :string,
    userFingerPhotos: any,
    userFingerPhotosLoading: boolean,
    userFingerPhotosMsg: string,
    userFingerrefusalPhotos :any;
    userFingerrefusalPhotosLoading :boolean,
    userFingerrefusalPhotosMsg :string,
    sroList: any,
    sroListLoading: boolean,
    sroListMsg: string,
    showElements: boolean,
    urban_preview_data: any,
    urban_preview_msg: string,
    urban_preview_loading: boolean,
    concessions: any
}



const initialState: TypeOFinitialState = {
    usersList: [],
    usersListLoading: false,
    usersListMsg: '',
    usersrefusalList : [],
    usersrefusalListLoading :false,
    usersrefusalListMsg :'',
    usersrefusaldoctList :[],
    usersrefusaldoctListLoading :false,
    usersrefusaldoctListMsg : '',
    usersrList:[],
    usersrListLoading:false,
    usersrListMsg:'',
    getUsersReqParams: {},
    // postEkycData: {},
    postrefusalEkycLoading :false,
    postrefusalEkycMsg: '',
    postEkycLoading: false,
    postEkycMsg: '',
    getEkycDataList: [],
    getEkycDataLoading: false,
    getEkycDataMsg: '',
    getEkycrefusalDataList : [],
    getEkycrefusalDataLoading : false,
    getEkycrefusalDataMsg :'',
    witnessrefusalList: [],
    witnessrefusalListLoading: false,
    witnessrefusalListMsg:'',
    witnessList: [],
    witnessListLoading: false,
    witnessListMsg: '',
    userrefusalFingerData : {},
    userrefusalFingerDataLoading : false,
    userrefusalFingerDataMsg : '',
    userFingerData: {},
    userFingerDataLoading: false,
    userFingerDataMsg: '',
    witnessSaveData: {},
    witnessSaveLoading: false,
    witnessSaveMsg: '',
    witnessrefusalSaveData :{},
    witnessrefusalSaveLoading :false,
    witnessrefusalSaveMsg :'',
    userFingerPhotos: [],
    userFingerPhotosLoading: false,
    userFingerPhotosMsg: '',
    userFingerrefusalPhotos : [],
    userFingerrefusalPhotosLoading : false,
    userFingerrefusalPhotosMsg :'',
    sroList: [],
    sroListLoading: false,
    sroListMsg: '',
    showElements: true,
    urban_preview_data: {},
    urban_preview_msg: "",
    urban_preview_loading: false,
    concessions: []
}



export const getUsersList = createAsyncThunk('docUsers/getUsersList', async(data: any, {rejectWithValue}) => {

   try {

       let query = '';

       Object.keys(data).forEach((val, index) => {

           query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))

       })

       const resp: any = await instance.get(`/eKyc/getParties?${query.toLowerCase()}`);

       return resp.data;

   } catch (err) {

       return rejectWithValue(err.response.data);

   }

})

export const getrefusalUsersList = createAsyncThunk('docUsers/refusalgetUsersList', async(data: any, {rejectWithValue}) => {
    try {
        let query = '';
        Object.keys(data).forEach((val, index) => {
            query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))
        })
        const resp: any = await instance.get(`/eKyc/getPartiesRefusal?${query.toLowerCase()}`);
        return resp.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
})
export const getrefusalDoctstatus = createAsyncThunk('docUsers/getrefusalDoctstatus', async(data: any, {rejectWithValue}) => {
    try {
        let query = '';
        Object.keys(data).forEach((val, index) => {
            query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))
        })
        const resp: any = await instance.get(`/refuseDoc/getRdocstatus?${query.toUpperCase()}`);
        return resp.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
})

export const postEKYCofUser = createAsyncThunk('docUsers/postEKYCofUser', async(data: any, {rejectWithValue}) => {

   try{

       const resp: any = await instance.post('/ekyc/saveparty', data);

       return resp.data

   } catch(err){

       return rejectWithValue(err.response.data);

   }

})

export const postRefusalEKYCofUser = createAsyncThunk('docUsers/refusalpostEKYCofUser', async(data: any, {rejectWithValue}) => {
    try{
        const resp: any = await instance.post('/eKyc/savepartyRefusal', data);
        return resp.data
    } catch(err){
        return rejectWithValue(err.response.data);
    }
})


export const getEkycListByAadhaarNumbers = createAsyncThunk('docUsers/getEkycListByAadhaarNumbers', async(data: any, {rejectWithValue}) => {

   try{

       let query = '';

       Object.keys(data).forEach((val, index) => {

           query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))

       })

       const resp: any = await instance.get(`/ekyc/getAadharNo?${query.toLowerCase()}`);

       return resp.data;

   } catch(err){

       return rejectWithValue(err.response.data);

   }

})

export const getEkycListByRefusalAadhaarNumbers = createAsyncThunk('docUsers/getEkycListByRAadhaarNumbers', async(data: any, {rejectWithValue}) => {

    try{
 
        let query = '';
 
        Object.keys(data).forEach((val, index) => {
 
            query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))
 
        })
 
        const resp: any = await instance.get(`/eKyc/getAadharNoRefusal?${query.toUpperCase()}`);
 
        return resp.data;
 
    } catch(err){
 
        return rejectWithValue(err.response.data);
 
    }
 
 })



export const getWitnessList = createAsyncThunk('docUsers/getWitnessList', async(data: any, {rejectWithValue}) => {

   try{

       let query = '';

       Object.keys(data).forEach((val, index) => {

           query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))

       })

       const resp: any = await instance.get(`/eKyc/getWitnessDetails?${query}`);

       return resp.data; 

   } catch (err) {

       return rejectWithValue(err.response.data);

   }

})

export const getRefusalWitnessList = createAsyncThunk('docUsers/getRefusalWitnessList', async(data: any, {rejectWithValue}) => {
    try{
        let query = '';
        Object.keys(data).forEach((val, index) => {
            query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))
        })
        const resp: any = await instance.get(`/eKyc/getWitnessDetailsRefusal?${query}`);
        return resp.data; 
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
})

export const saveFingerPhoto = createAsyncThunk('docUsers/saveFingerPhoto', async(data:any, {rejectWithValue}) => {

   try {

       const resp:any = await instance.post('/eKyc/savePhoto', data);

       return resp.data;

   } catch (err) {

       return rejectWithValue(err.response.data);

   }

})

export const saveRefusalFingerPhoto = createAsyncThunk('docUsers/refusalsaveFingerPhoto', async(data:any, {rejectWithValue}) => {
    try {
        const resp:any = await instance.post('/eKyc/savePhotoRefusal', data);
        return resp.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
})

export const getUserFingerPhotos = createAsyncThunk('docUsers/getUserFingerPhotos', async(data: any, {rejectWithValue}) => {

   try {

       let query = '';

       Object.keys(data).forEach((val, index) => {

           query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))

       })

       const resp:any = await instance.get(`/ekyc/getsaveECPhotosDetails?${query.toLowerCase()}`);

       return resp.data;

   } catch (err) {

       return rejectWithValue(err.response.data);

   }

})

export const getUserRefusalFingerPhotos = createAsyncThunk('docUsers/refusalgetUserFingerPhotos', async(data: any, {rejectWithValue}) => {
    try {
        let query = '';
        Object.keys(data).forEach((val, index) => {
            query = query + (val+'='+data[val]+(index !== 3 ? '&' : ''))
        })
        const resp:any = await instance.get(`/eKyc/getsaveECPhotosDetailsRefusal?${query.toLowerCase()}`);
        return resp.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
})

export const saveWitnessDetails = createAsyncThunk('docUsers/saveWitnessDetails', async(data: any, {rejectWithValue}) => {

   try {

       const resp: any = await instance.post('/eKyc/saveWPhoto', data);

       return resp.data;

   } catch (err){

       return rejectWithValue(err.response.data);

   }

})

export const saveRefusalWitnessDetails = createAsyncThunk('docUsers/refusalsaveWitnessDetails', async(data: any, {rejectWithValue}) => {
    try {
        const resp: any = await instance.post('/eKyc/saveWPhotoRefusal', data);
        return resp.data;
    } catch (err){
        return rejectWithValue(err.response.data);
    }
})


export const getSROsList = createAsyncThunk('docUsers/getSROsList', async(data: any, {rejectWithValue}) => {

   try {

       const resp: any = await instance.get(`/endorse/getSRNames?sro_code=${data}`);

       return resp.data;

   } catch (err){

       return rejectWithValue(err.response.data);

   }

})



export const getUrbanMutationPreview = createAsyncThunk('docUsers/getUrbanMutationPreview', async(data: any, {rejectWithValue}) => {

   try {

       const resp: any = await instance.post(`/automutation/previewUrbanMutation`, data);

       return resp.data;

   } catch (err){

       return rejectWithValue(err.response.data);

   }

})

const docUsersSlice = createSlice({
    name: 'docUsers',
    initialState,
    reducers: {
        resetUsersList: state => {
            state.usersList = [];
            state.usersListLoading = false;
            state.usersListMsg = ''
        },
        resetUsersRefusalList:state => {
            state.usersrefusalList = [];
            state.usersrefusalListLoading = false;
            state.usersrefusalListMsg = "";
        },
        resetRefusalDoctList:state => {
            state.usersrefusaldoctList =[];
            state.usersrefusaldoctListLoading =false;
            state.usersrefusaldoctListMsg = '';
        },
        resetRefuseUsersList: state => {
            state.usersrList=[];
            state.usersrListLoading=false;
            state.usersrListMsg='';
        },
        resetRefuseFingerPhotos:state => {
            state.userFingerrefusalPhotos = [];
            state.userFingerrefusalPhotosLoading = true;
            state.userFingerrefusalPhotosMsg = '';
        },
      
        resetRefusalFingerData:state => {
            state.userrefusalFingerData = {};
            state.userrefusalFingerDataLoading = true;
            state.userrefusalFingerDataMsg = "";
        },
        resetRefusalFingerwitnessrefusalSaveData :state => {
            state.witnessrefusalSaveData = {};
            state.witnessrefusalSaveLoading = true;
            state.witnessrefusalSaveMsg = "";
        },
        resetRefuseWitnessList: state => {
            state.witnessrefusalList= [];
            state.witnessrefusalListLoading= false;
            state.witnessrefusalListMsg='';
        },
        setGetUsersReqParams: (state, action: PayloadAction<any>) => {
            state.getUsersReqParams = action.payload
        },
        resetEKYCListData: (state) => {
            state.getEkycDataList = [];
            state.getEkycDataLoading = false;
            state.getEkycDataMsg = '';
        },
        resetRefusalEKYCListData: (state) => {
        state.getEkycrefusalDataList = [];
        state.getEkycrefusalDataLoading = false;
        state.getEkycrefusalDataMsg = "";
        },
        resetPostEkycData: state => {
            state.postEkycLoading = false;
            state.postEkycMsg = '';
        },
        resetRefusalPostEkycData: state => {
            state.postrefusalEkycLoading = false;
            state.postrefusalEkycMsg = "";
        },
        resetWitnessList: state => {
            state.witnessList = [];
            state.witnessListLoading = false;
            state.witnessListMsg = ''
        },
        resetSaveFingerData: state => {
            state.userFingerData = {};
            state.userFingerDataLoading = false;
            state.userFingerDataMsg = '';
        },
        resetUsersFingerPhotos: state => {
            state.userFingerPhotos = [];
            state.userFingerPhotosLoading = false;
            state.userFingerPhotosMsg = '';
        },
        resetWitnessSaveDetails: state => {
            state.witnessSaveData = {};
            state.witnessSaveLoading = false;
            state.witnessSaveMsg = '';
        },
        resetSroList: state => {
            state.sroList = [];
            state.sroListLoading = false;
            state.sroListMsg = '';
        },
        setShowElements: (state, action: PayloadAction<any>) => {
            state.showElements = action.payload
        },
        resetUrbanPreview: (state) => {
            state.urban_preview_data = {};
            state.urban_preview_loading = false;
            state.urban_preview_msg = '';
        },
        setConcessions: (state, action: PayloadAction<any>) => {
            state.concessions = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder.addCase(getUsersList.pending, (state) => {
            state.usersList = [];
            state.usersListLoading = true;
            state.usersListMsg = "";
        })
        builder.addCase(getUsersList.fulfilled, (state, action: PayloadAction<any>) => {
            state.usersList = get(action, 'payload.data', []);
            state.usersListLoading = false;
            state.usersListMsg = "success";
        })
        builder.addCase(getUsersList.rejected, (state, action: PayloadAction<any>) => {
            state.usersList = [];
            state.usersListLoading = false;
            state.usersListMsg = get(action, 'payload.message', 'something went wrong');
        })
        
        builder.addCase(getrefusalUsersList.pending, (state) => {
            state.usersrefusalList = [];
            state.usersrefusalListLoading = true;
            state.usersrefusalListMsg = "";
        })
        builder.addCase(getrefusalUsersList.fulfilled, (state, action: PayloadAction<any>) => {
            state.usersrefusalList = get(action, 'payload.data', []);
            state.usersrefusalListLoading = false;
            state.usersrefusalListMsg = "success";
        })
        builder.addCase(getrefusalUsersList.rejected, (state, action: PayloadAction<any>) => {
            state.usersrefusalList = [];
            state.usersrefusalListLoading = false;
            state.usersrefusalListMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getrefusalDoctstatus.pending, (state) => {
            state.usersrefusaldoctList = [];
            state.usersrefusaldoctListLoading = true;
            state.usersrefusaldoctListMsg = "";
        })
        builder.addCase(getrefusalDoctstatus.fulfilled, (state, action: PayloadAction<any>) => {
            state.usersrefusaldoctList = get(action, 'payload.data', []);
            state.usersrefusaldoctListLoading = false;
            state.usersrefusaldoctListMsg = "success";
        })
        builder.addCase(getrefusalDoctstatus.rejected, (state, action: PayloadAction<any>) => {
            state.usersrefusaldoctList = [];
            state.usersrefusaldoctListLoading = false;
            state.usersrefusaldoctListMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getEkycListByAadhaarNumbers.pending, (state) => {
            state.getEkycDataList = [];
            state.getEkycDataLoading = true;
            state.getEkycDataMsg = "";
        })
        builder.addCase(getEkycListByAadhaarNumbers.fulfilled, (state, action: PayloadAction<any>) => {
            state.getEkycDataList = get(action, 'payload.data', []);
            state.getEkycDataLoading = false;
            state.getEkycDataMsg = "success";
        })
        builder.addCase(getEkycListByAadhaarNumbers.rejected, (state, action: PayloadAction<any>) => {
            state.getEkycDataList = [];
            state.getEkycDataLoading = false;
            state.getEkycDataMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getEkycListByRefusalAadhaarNumbers.pending, (state) => {
            state.getEkycrefusalDataList = [];
            state.getEkycrefusalDataLoading = true;
            state.getEkycrefusalDataMsg = "";
        })
        builder.addCase(getEkycListByRefusalAadhaarNumbers.fulfilled, (state, action: PayloadAction<any>) => {
            state.getEkycrefusalDataList = get(action, 'payload.data', []);
            state.getEkycrefusalDataLoading = false;
            state.getEkycrefusalDataMsg = "success";
        })
        builder.addCase(getEkycListByRefusalAadhaarNumbers.rejected, (state, action: PayloadAction<any>) => {
            state.getEkycrefusalDataList = [];
            state.getEkycrefusalDataLoading = false;
            state.getEkycrefusalDataMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(postEKYCofUser.pending, (state) => {
            state.postEkycLoading = true;
            state.postEkycMsg = "";
        })
        builder.addCase(postEKYCofUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.postEkycLoading = false;
            state.postEkycMsg = "success";
        })
        builder.addCase(postEKYCofUser.rejected, (state, action: PayloadAction<any>) => {
            state.postEkycLoading = false;
            state.postEkycMsg = get(action, 'payload.message', 'something went wrong');
        })
        
        builder.addCase(postRefusalEKYCofUser.pending, (state) => {
            state.postrefusalEkycLoading = true;
            state.postrefusalEkycMsg = "";
        })
        builder.addCase(postRefusalEKYCofUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.postrefusalEkycLoading = false;
            state.postrefusalEkycMsg = "success";
        })
        builder.addCase(postRefusalEKYCofUser.rejected, (state, action: PayloadAction<any>) => {
            state.postrefusalEkycLoading = false;
            state.postrefusalEkycMsg = get(action, 'payload.message', 'something went wrong');
        })

        builder.addCase(getWitnessList.pending, (state) => {
            state.witnessList = [];
            state.witnessListLoading = true;
            state.witnessListMsg = "";
        })
        builder.addCase(getWitnessList.fulfilled, (state, action: PayloadAction<any>) => {
            state.witnessList = get(action, 'payload.data', []);
            state.witnessListLoading = false;
            state.witnessListMsg = "success";
        })
        builder.addCase(getWitnessList.rejected, (state, action: PayloadAction<any>) => {
            state.witnessList = [];
            state.witnessListLoading = false;
            state.witnessListMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getRefusalWitnessList.pending, (state) => {
            state.witnessrefusalList = [];
            state.witnessrefusalListLoading = true;
            state.witnessrefusalListMsg = "";
        })
        builder.addCase(getRefusalWitnessList.fulfilled, (state, action: PayloadAction<any>) => {
            state.witnessrefusalList = get(action, 'payload.data', []);
            state.witnessrefusalListLoading = false;
            state.witnessrefusalListMsg = "success";
        })
        builder.addCase(getRefusalWitnessList.rejected, (state, action: PayloadAction<any>) => {
            state.witnessrefusalList = [];
            state.witnessrefusalListLoading = false;
            state.witnessrefusalListMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(saveFingerPhoto.pending, (state) => {
            state.userFingerData = {};
            state.userFingerDataLoading = true;
            state.userFingerDataMsg = "";
        })
        builder.addCase(saveFingerPhoto.fulfilled, (state, action: PayloadAction<any>) => {
            state.userFingerData = get(action, 'payload.data', {});
            state.userFingerDataLoading = false;
            state.userFingerDataMsg = "success";
        })
        builder.addCase(saveFingerPhoto.rejected, (state, action: PayloadAction<any>) => {
            state.userFingerData = {};
            state.userFingerDataLoading = false;
            state.userFingerDataMsg = get(action, 'payload.message', 'something went wrong');
        })
        // save
        builder.addCase(saveRefusalFingerPhoto.pending, (state) => {
            state.userrefusalFingerData = {};
            state.userrefusalFingerDataLoading = true;
            state.userrefusalFingerDataMsg = "";
        })
        builder.addCase(saveRefusalFingerPhoto.fulfilled, (state, action: PayloadAction<any>) => {
            state.userrefusalFingerData = get(action, 'payload.data', {});
            state.userrefusalFingerDataLoading = false;
            state.userrefusalFingerDataMsg = "success";
        })
        builder.addCase(saveRefusalFingerPhoto.rejected, (state, action: PayloadAction<any>) => {
            state.userrefusalFingerData = {};
            state.userrefusalFingerDataLoading = false;
            state.userrefusalFingerDataMsg = get(action, 'payload.message', 'something went wrong');
        })
        
        builder.addCase(getUserFingerPhotos.pending, (state) => {
            state.userFingerPhotos = [];
            state.userFingerPhotosLoading = true;
            state.userFingerPhotosMsg = "";
        })
        builder.addCase(getUserFingerPhotos.fulfilled, (state, action: PayloadAction<any>) => {
            state.userFingerPhotos = get(action, 'payload.data', []);
            state.userFingerPhotosLoading = false;
            state.userFingerPhotosMsg = "success";
        })
        builder.addCase(getUserFingerPhotos.rejected, (state, action: PayloadAction<any>) => {
            state.userFingerPhotos = [];
            state.userFingerPhotosLoading = false;
            state.userFingerPhotosMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getUserRefusalFingerPhotos.pending, (state) => {
            state.userFingerrefusalPhotos = [];
            state.userFingerrefusalPhotosLoading = true;
            state.userFingerrefusalPhotosMsg = "";
        })
        builder.addCase(getUserRefusalFingerPhotos.fulfilled, (state, action: PayloadAction<any>) => {
            state.userFingerrefusalPhotos = get(action, 'payload.data', []);
            state.userFingerrefusalPhotosLoading = false;
            state.userFingerrefusalPhotosMsg = "success";
        })
        builder.addCase(getUserRefusalFingerPhotos.rejected, (state, action: PayloadAction<any>) => {
            state.userFingerrefusalPhotos = [];
            state.userFingerrefusalPhotosLoading = false;
            state.userFingerrefusalPhotosMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(saveWitnessDetails.pending, (state) => {
            state.witnessSaveData = {};
            state.witnessSaveLoading = true;
            state.witnessSaveMsg = "";
        })
        builder.addCase(saveWitnessDetails.fulfilled, (state, action: PayloadAction<any>) => {
            state.witnessSaveData = get(action, 'payload.data', {});
            state.witnessSaveLoading = false;
            state.witnessSaveMsg = "success";
        })
        builder.addCase(saveWitnessDetails.rejected, (state, action: PayloadAction<any>) => {
            state.witnessSaveData = {};
            state.witnessSaveLoading = false;
            state.witnessSaveMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(saveRefusalWitnessDetails.pending, (state) => {
            state.witnessrefusalSaveData = {};
            state.witnessrefusalSaveLoading = true;
            state.witnessrefusalSaveMsg = "";
        })
        builder.addCase(saveRefusalWitnessDetails.fulfilled, (state, action: PayloadAction<any>) => {
            state.witnessrefusalSaveData = get(action, 'payload.data', {});
            state.witnessrefusalSaveLoading = false;
            state.witnessrefusalSaveMsg = "success";
        })
        builder.addCase(saveRefusalWitnessDetails.rejected, (state, action: PayloadAction<any>) => {
            state.witnessrefusalSaveData = {};
            state.witnessrefusalSaveLoading = false;
            state.witnessrefusalSaveMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getSROsList.pending, (state) => {
            state.sroList = [];
            state.sroListLoading = true;
            state.sroListMsg = "";
        })
        builder.addCase(getSROsList.fulfilled, (state, action: PayloadAction<any>) => {
            state.sroList = get(action, 'payload.data', []);
            state.sroListLoading = false;
            state.sroListMsg = "success";
        })
        builder.addCase(getSROsList.rejected, (state, action: PayloadAction<any>) => {
            state.sroList = [];
            state.sroListLoading = false;
            state.sroListMsg = get(action, 'payload.message', 'something went wrong');
        })
        builder.addCase(getUrbanMutationPreview.pending, (state) => {
            state.urban_preview_data = {};
            state.urban_preview_loading = true;
            state.urban_preview_msg = "";
        })
        builder.addCase(getUrbanMutationPreview.fulfilled, (state, action: PayloadAction<any>) => {
            state.urban_preview_data = get(action, 'payload.data', {});
            state.urban_preview_loading = false;
            state.urban_preview_msg = get(action, 'payload.code', '') === 0 ? 'No Mutation needed. Status Changed Successfully' : "";
        })
        builder.addCase(getUrbanMutationPreview.rejected, (state, action: PayloadAction<any>) => {
            state.urban_preview_data = {};
            state.urban_preview_loading = false;
            state.urban_preview_msg = get(action, 'payload.message', 'something went wrong');
        })
    }
});

export const {resetUsersList,resetRefuseUsersList,resetUsersRefusalList,resetRefusalFingerwitnessrefusalSaveData,resetRefusalEKYCListData,resetRefusalPostEkycData,resetRefuseFingerPhotos,resetRefusalFingerData,resetRefuseWitnessList, setGetUsersReqParams, resetEKYCListData, resetPostEkycData, resetWitnessList, resetSaveFingerData, resetUsersFingerPhotos, resetWitnessSaveDetails, resetSroList, setShowElements, resetUrbanPreview, setConcessions,resetRefusalDoctList} = docUsersSlice.actions;
export default docUsersSlice.reducer;