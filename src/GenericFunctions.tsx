import React from 'react';
import { PopupAction, AadharPopupAction, LoadingAction, ConfirmPopupAction, InputPopupAction, InputPDFPopupAction, GrantApproveAction } from './redux/commonSlice';
import { store } from "./redux/store";
import { DeviceStatusAction, IrisStatusAction, MachineDetailsAction } from './redux/KYCSlice';
import { UseCallRDService, UseCapture, UseDeviceInfo } from './KycAxios';
import { GetDownloadedDocType, UseGet_CheckSlip_Doc, UseUpdateCashApplicationStatus, UsegetPdfreceipt, anywhereDocumentPreview } from './axios';
import CryptoJS from "crypto-js";
import { get } from 'lodash';

export const ShowAlert = (type, message, redirectOnSuccess, time?) => {
  store.dispatch(PopupAction({ enable: true, type: type, message: message, redirectOnSuccess, time: time ? time : null }));
}
export const MvColorIndicatehead = () => {
  return (
    <div className="color-indications mx-5 my-1" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
      <strong>Note:</strong>
      {[
        { color: "red", label: "Red", description: "Indicates Negative values" },
        { color: "green", label: "Green", description: "Indicates Higher values" },
        { color: "orange", label: "Orange", description: "Indicates Lesser values" },
        { color: "black", label: "Black", description: "Indicates Same values" },
      ].map(({ color, label, description }) => (
        <span key={color} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <input
            type="radio"
            style={{
              appearance: "none",
              width: "14px",
              height: "14px",
              backgroundColor: color,
              border: "2px solid white",
              marginRight: "5px",
            }}
            disabled
          />
          <label style={{ color }}>{label}</label> - {description}
        </span>
      ))}
    </div>
  );
};
 
export const ShowAlertDalay6 = (type, message, redirectOnSuccess, time = 5000) => {
  store.dispatch(PopupAction({ enable: true, type: type, message: message, redirectOnSuccess, time}));
}

export const ShowConfirmAlert = (message, buttons, type, passData) => {
  store.dispatch(ConfirmPopupAction({ enable: true, message: message, buttons: buttons, type: type, passData: passData }));
}

export const ClearConfirmAlert = () => {
  store.dispatch(ConfirmPopupAction({ enable: false, message: "", buttons: [], type: "", passData: "" }));
}

export const ShowInputPopup = (title, inputs, type, passData) => {
  store.dispatch(InputPopupAction({ enable: true, title: title, inputs: inputs, type: type, passData: passData }));
}
export const ShowGrantAccessPopup = (data, passData,type) => {
  store.dispatch(GrantApproveAction({ enable:true, data:data, passData: passData,type:type }));
}

export const ShowgrantInputPopup = (title, inputs, type, passData, eSignFor) => {
  store.dispatch(InputPopupAction({ enable: true, title: title, inputs: inputs, type: type, passData: passData , eSignFor: eSignFor}));
}

export const ClearInputPopup = () => {
  store.dispatch(InputPopupAction({ enable: false, title: "", inputs: [], result: {}, type: "", passData: "" }));
}

export const ShowPDFPopup = (title, inputs, pdf, buttons, type, passData) => {
  store.dispatch(InputPDFPopupAction({ enable: true, title: title, inputs: inputs, type: type, passData: passData, pdf: pdf, buttons: buttons }));
}

export const ClearPDFPopup = () => {
  store.dispatch(InputPDFPopupAction({ enable: false, title: "", inputs: [], result: {}, type: "", passData: "", pdf: "", buttons: [] }));
}
export const ClearGrantAccessPopup = () => {
  store.dispatch(GrantApproveAction({ enable: false, data:[], result: false, passData: ""}));
}




// export const ShowConfirmPopup = (message, redirectOnSuccess) => {
//     dispatch(PopupAction({ enable: true, message: message, redirectOnSuccess }));
// }


export const ShowAadharPopup = (op = '') => {
  store.dispatch(AadharPopupAction({ enable: true, status: false, response: false, data: {}, op }));
}

export const Loading = (value: boolean, message: string = '') => { store.dispatch(LoadingAction({ enable: value, message })); }

export const CallingAxios = async (myFunction, message = '') => {
  Loading(true, message);
  let result = await myFunction;
  Loading(false, '');
  return result;
}

export const setMachineDetails = (data) => { store.dispatch(MachineDetailsAction(data)); }

export const discoverRDService = async (MachineDetails) => {
  store.dispatch(DeviceStatusAction({ status: "Connecting" }))
  let Allstatus = [];
  let i, flag;
  for (i = 11100; i <= 11120; i++) {
    flag = await CheckDevice(MachineDetails, i);
    Allstatus.push(flag ? true : false);
    if (Allstatus.includes(true)) {
      break;
    }
  }
  setTimeout(() => {
    if (!Allstatus.find(x => x == true)) {
      store.dispatch(DeviceStatusAction({ status: "Device Not Connected" }))
    } else {
      store.dispatch(DeviceStatusAction({ status: "Device Connected" }))
    }
  }, 6000);
  if (i > 11120) {
    return null;
  } else {
    return flag;
  }
}

export const CheckDevice = async (MachineDetails, i) => {
  let result: any = await UseCallRDService(i);
  if (result.status && !(result.data).includes("NOTREADY") && (!result.data.includes('Startek') && !result.data.includes('Iris') && !result.data.includes('IMS.MK2120UL'))) {
    result = result.data;
    let NewDetails = { ...MachineDetails, RDServiceInfo: result, CAPTUREPath: PathIdentifier("CAPTURE", result), DEVICEINFOPath: PathIdentifier("DEVICEINFO", result), AvRDService: String(i) }
    setMachineDetails(NewDetails);
    return NewDetails;
  }
  else {
    return false;
  }
}

const PathIdentifier = (key, data) => {
  let keylength = key.length + 12;
  // console.log(data);
  let StartIndex = data.indexOf("id=\"" + key + "\" path=");
  // console.log("StartIndex="+StartIndex);
  data = data.substring(StartIndex + keylength);
  // console.log(data);
  let EndLength = data.indexOf("\" />");
  // console.log("EndLength="+EndLength);
  return data.substring(0, EndLength)
}

export const CallDeviceInfo = async (MachineDetails) => {
  let result: any = await UseDeviceInfo({ Port: MachineDetails.AvRDService, DEVICEINFOPath: MachineDetails.DEVICEINFOPath });
  if (result.status) {
    setMachineDetails({ ...MachineDetails, DeviceInfo: result.data })
    setTimeout(() => {
      store.dispatch(DeviceStatusAction({ status: "Device Connected" }))
    }, 1500);

  }
  else {
    // store.dispatch(DeviceStatusAction({ status: "Device Not Connected" }))
    // window.alert(result.message);
  }
}


export const CaptureFingerPrint = async (MachineDetails) => {
  let details = {
    Port: MachineDetails.AvRDService,
    CAPTUREPath: MachineDetails.CAPTUREPath,
    data: '<?xml version="1.0"?> <PidOptions ver="1.0"> <Opts fCount="' + MachineDetails.FCount + '" fType="' + MachineDetails.Ftype + '" format="' + MachineDetails.Format + '" pidVer="' + MachineDetails.PidVer + '" timeout="' + MachineDetails.TimeEnd + '" env="' + (`${process.env.ENVIRONMENT}` === 'PRODUCTION' ? 'P' : MachineDetails.ENV) + '" posh="' + MachineDetails.FingerPosition + '" wadh="E0jzJ/P8UopUHAieZn8CKqS4WPMi5ZSYXgfnlfkWjrc=" /> <CustOpts> <Param name="LockingKey" value="' + MachineDetails.LockingKey + '" /> </CustOpts> </PidOptions>',
  }
  let result: any = await UseCapture(details);
  if (result.status) {
    let p = result.data;
    let response = { ...MachineDetails, PidRes: p, Pid: details.data }
    setMachineDetails(response)
    return result.data;
  }
  else {
    // window.alert(result.message);
    return null
  }
}


export const ConnectDevice = async (MachineDetails) => {

  store.dispatch(DeviceStatusAction({ status: "Connecting" }))
  let NewDetails: any = await discoverRDService(MachineDetails);
  // console.log(NewDetails)
  // console.log(NewDetails.AvRDService)
  if (NewDetails && NewDetails.AvRDService && NewDetails?.AvRDService != "") {

    await CallDeviceInfo(NewDetails)
  }
  else {
    // store.dispatch(DeviceStatusAction({ status: "Device Not Connected" }))
  }
}

export const DateFormator = (InputDate, format) => {

  if (!InputDate || InputDate == "") { return InputDate }

  // window.alert(InputDate);

  let DateArray = InputDate.split('T')[0].split('-');

  if (DateArray.length == 3) {

    switch (format) {

      case "dd/mm/yyyy": return DateArray[2] + "/" + DateArray[1] + "/" + DateArray[0];

      case "yyyy/mm/dd": return DateArray[0] + "/" + DateArray[1] + "/" + DateArray[2];

      case "yyyy-mm-dd": return DateArray[0] + "-" + DateArray[1] + "-" + DateArray[2];

      case "dd-mm-yyyy": return DateArray[2] + "-" + DateArray[1] + "-" + DateArray[0];
      case "hex/dd-mm-yyyy": return DateArray[2] + "%2F" + DateArray[1] + "%2F" + DateArray[0];
      case "hex-dd-mm-yyyy": return DateArray[2] + "%2D" + DateArray[1] + "%2D" + DateArray[0];

      default: return InputDate;

    }

  } else {

    return InputDate;

  }

}


export const StrToNum = (num: any) => {
  let newNum = num.toString().replaceAll(",", "");
  return parseInt(newNum);
}

export const MonthFinder = (date: string) => {
  if (date) {
    let dateArray: any = date.split('T');
    dateArray = dateArray[0].split('-');
    return Number(dateArray[1]);
  }
  else {
    return 0
  }
}

export const CallUpdateCashApplicationStatus = async (ReceivedData, failMessage, status, SuccessMessage?, ReDirect?) => {
  // window.alert(JSON.stringify(ReceivedData,null,2));
  let data = {
    srCode: ReceivedData.SR_CODE,
    bookNo: ReceivedData.BOOK_NO,
    doctNo: ReceivedData.DOCT_NO,
    regYear: ReceivedData.REG_YEAR,
    status: status
  }
  let result = await CallingAxios(UseUpdateCashApplicationStatus(data));
  if (!result.status) {
    if(failMessage&&failMessage !=""){
      ShowAlert(false, failMessage, status === 'C' ? ReDirect : "");
    }
    
  }
  else {
    if (SuccessMessage&&SuccessMessage !="") {
      ShowAlert(true, SuccessMessage, ReDirect);
    }
  }
}

export const CheckStorageData = (Location: any) => {
  let ResultArray = [];
  Location.map((singleLocation, index) => {
    let data: any = localStorage.getItem(singleLocation);
    if (data) {
      data = JSON.parse(data);
      ResultArray.push(data);
    }
    else { ResultArray.push(undefined); }
  })
  return ResultArray;

}

export const CalculateAge = (birthDate: any) => {
  let dataArray = birthDate.split('-');
  const date1: any = new Date(`${dataArray[2]}-${dataArray[1]}-${dataArray[0]}`);
  const current: any = new Date();
  const date = `${current.getFullYear()}-${current.getMonth() + 1}-${current.getDate()}`;
  const date2: any = new Date(date);
  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  // console.log(dataArray, date1, date2, diffDays);
  let finalValue = (diffDays / 365).toFixed();
  return finalValue;
}


export const Sort = (List, key) => {
  function sortByProperty(property) {
    return function (a, b) {
      if (a[property] > b[property])
        return 1;
      else if (a[property] < b[property])
        return -1;

      return 0;
    }
  }
  return List?.sort(sortByProperty(key));
}
export const SortP = (list, key, secondaryKey) => {
  const uniqueList = Array.from(new Map(list.map(item => [item[key], item])).values());
  return uniqueList.sort((a, b) => {
    if (a[secondaryKey] > b[secondaryKey]) {
      return 1;
    } else if (a[secondaryKey] < b[secondaryKey]) {
      return -1;
    }
    return 0;
  });
};



export const Sort2 = (List, key, duplicate = false, order = 'asc') => {
 
  function sortByProperty(property, order) {
    return function (a, b) {
      if (a[property] > b[property]) {
        return order === 'asc' ? 1 : -1;
      } else if (a[property] < b[property]) {
        return order === 'asc' ? -1 : 1;
      }
      return 0;
    }
  }
 
  const sortedList = List?.sort(sortByProperty(key, order));
  if (!sortedList) { return null }
  else if (duplicate) {
    return sortedList;
  }
  else {
    const uniqueList = [];
    const uniqueSet = new Set();
 
    for (const item of sortedList) {
      const value = item[key];
      if (!uniqueSet.has(value)) {
        uniqueList.push(item);
        uniqueSet.add(value);
      }
    }
 
    return uniqueList;
  }
}

export const ImageComponent = ({ base64Data, width, height, radius }) => {
  const imageUrl = `data:image/png;base64,${base64Data}`;

  return <img style={{ borderRadius: radius ? radius : '50%', }} width={width} height={height} src={imageUrl} alt="Base64 Image" />;
};

export const openPdfInNewTab = (base64Data) => {
  const byteCharacters = atob(base64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  const blob = new Blob(byteArrays, { type: 'application/pdf' });
  // Create a URL from the Blob
  const pdfUrl = URL.createObjectURL(blob);
  // Open PDF in a new tab
  window.open(pdfUrl, '_blank');
};

export const getLocalStorageData = (keyName, isObj) => {
  if (typeof window !== 'undefined' && localStorage.getItem(keyName)) {
    let a = localStorage.getItem(keyName);
    if (isObj) {
      return JSON.parse(a);
    } else {
      return a;
    }
  } else {
    return null;
  }
}

export const formatDate = (d, returnCurrentDate = false) => {
  let x;
  if (d) {
    if (d.includes('/')) {
      x = d.split('/');
      let a = x[0];
      x[0] = x[1];
      x[1] = a;
    }
  }
  else {
    return '--'
  }
  const date = returnCurrentDate ? new Date() : new Date(x ? x.join('/') : (`${d}`.includes('T') && `${d}`.includes('Z')) ? Date.parse(d.substr(0, d.length - 1)) : d);
  return z(date.getDate()) + '/' + z(date.getMonth() + 1) + '/' + date.getFullYear()
}
export function z(n) { return (n < 10 ? '0' : '') + n }

var a = ['', 'one ', 'two ', 'three ', 'four ', 'five ', 'six ', 'seven ', 'eight ', 'nine ', 'ten ', 'eleven ', 'twelve ', 'thirteen ', 'fourteen ', 'fifteen ', 'sixteen ', 'seventeen ', 'eighteen ', 'nineteen '];
var b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

export function spellNumber(num) {
  if ((num = num.toString()).length > 9) return 'overflow';
  let n: any = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return; var str = '';
  str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'crore ' : '';
  str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'lakh ' : '';
  str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'thousand ' : '';
  str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'hundred ' : '';
  str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + 'only ' : '';
  return str;
}

export const GetCurrentDate = (type) => {
  const date = new Date();
  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  if (type == "dd-mm-yyyy") {
    return `${day}-${month}-${year}`
  }
}

export const buildQuery = (o) => {
  let query = '';
  let kes = Object.keys(o);
  kes.forEach((val, index) => {
    query = query + (val + '=' + o[val] + (index !== kes.length - 1 ? '&' : ''))
  });
  return query;
}
export const HandOvertoManual = (type, LoginDetails, pathname, APP_NO) => {
  let NewDetails = {
    EMPL_ID: LoginDetails.EMPL_ID,
    EMPL_NAME: LoginDetails.EMPL_NAME,
    loginEmail: LoginDetails.EMAIL.toLowerCase(),
    loginPassword: "password@123",
    // photo: LoginDetails.photo,
    SR_NAME: LoginDetails.SR_NAME,
    RETURN_PATH: pathname,
    VILLAGE_CODE: LoginDetails.VILLAGE_CODE,
    VILLAGE_NAME: LoginDetails.VILLAGE_NAME,
    role: LoginDetails.role,
    ENTRY_TYPE: type,
    APP_NO: APP_NO
  }
  let cryptoKey = "IGRS@123#"
  let hash = encryptTheValue(NewDetails, cryptoKey)
  window.location.href = `${process.env.MANUAL_FRONTEND_URL}/LoginSroPage?data=${hash}`;
};
export function encryptTheValue(word, key = 'yourkey') {
  const encJson = CryptoJS.AES.encrypt(JSON.stringify(word), key).toString();
  const encData = CryptoJS.enc.Base64.stringify(
    CryptoJS.enc.Utf8.parse(encJson)
  );
  return encData;
}
export const encryptData = (data:string) => {
  const parsedkey = CryptoJS.enc.Utf8.parse(process.env.ENC_SECRET_KEY);
  const iv = CryptoJS.enc.Utf8.parse(process.env.ENC_SECRET_IV);
  return CryptoJS.AES.encrypt(data, parsedkey, { iv: iv, mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 }).toString();
}
 
export const decryptData = (encryptedData) => {
  var keys = CryptoJS.enc.Utf8.parse(process.env.ENC_SECRET_KEY);
  let base64 = CryptoJS.enc.Base64.parse(encryptedData);
  let src = CryptoJS.enc.Base64.stringify(base64);
  var decrypt = CryptoJS.AES.decrypt(src, keys, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 });
  return decrypt.toString(CryptoJS.enc.Utf8);
}


export const RedirectAction = (LoginDetails, router) => {
  let location = "/dashboard";
  let tab = "";
  let Vtab = "Document Registration";
  if (LoginDetails.access?.SCRUTINY) { location = "/pdeScrutinyList"; tab = "SCRUTINY" }
  else if (LoginDetails.access?.EKYC) { location = "/ekycLandingPage", tab = "e-KYC" }
  else if (LoginDetails.access?.CASH_RECEIPT) { location = "/cashReceiptLanding", tab = "CASH RECEIPT" }
  else if (LoginDetails.access?.ASSIGNING) { location = "/assigningVerification", tab = "ASSIGNING" }
  else if (LoginDetails.access?.ENDORSEMENT_BUNDLING) { location = "/endorsementLanding", tab = "ENDORSEMENT & BUNDLING" }
  else if (LoginDetails.access?.ESIGN) { location = "/admissionofExecution", tab = "eSign" }
  else if (LoginDetails.access?.DIGITAL_SIGN) { location = "/SignList", tab = "DIGITAL SIGN" }
  else if (LoginDetails.access?.PAI_DIGITAL_SIGN) { location = "/PAISignList", tab = "PAI-DIGITAL SIGN" }
  else if (LoginDetails.access?.DOC_HANDOVER) { location = "/documentHandoverLanding", tab = "DOCUMENT HANDOVER" }
  localStorage.setItem("tab", tab);
  localStorage.setItem("Vtab", Vtab);
  router.push(location);
}

export const getValue = (obj, key) => {
  let d = null;
  function recur(o) {
    Object.keys(o).forEach(k => {
      if (k === key) {
        d = o[k]
      } else if (typeof o[k] === 'object' && !Array.isArray(o[k])) {
        recur(o[k])
      }
    })
  }

  recur(obj);
  return d;
}

export const getBase64 = (file) => {
  var reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = function () {
    return reader.result;
  };
  reader.onerror = function (error) {
    return false;
  };
}

export const DownloadDocument = async (APP_NO) => {
  let Doctype = await CallingAxios(GetDownloadedDocType(APP_NO));
  if (Doctype.status) {
    View_CheckSlip_Doc(APP_NO, Doctype.data.docDownLoadedBy);
  }
}

export const View_CheckSlip_Doc = async (APP_NO, type) => {
  let data = {
    docNo: APP_NO,
    type: type == "cs" ? "checkSlip" : type == "E" ? "engDocs" : type == "D" ? "document" : "telugu"
  }
  let result = await CallingAxios(UseGet_CheckSlip_Doc(data));
  if (result.Success) {
    let base64Data = result.dataBase64;
    openPdfInNewTab(base64Data);
  }
  else {
    ShowAlert(false, result.message, "");
  }
}

export const compareObjects = (type: string, obj) => {
  let result = true;
  function recur(o, compObj) {
    Object.keys(compObj).forEach(k => {
      if (!Object.keys(o).includes(k)) {
        result = false;
      } else {
        if (typeof compObj[k] !== typeof o[k]) {
          result = false;
        } else if (typeof compObj[k] === 'object') {
          recur(o[k], compObj[k])
        }
      }
    })
  };
  recur(obj, type === 'ekyc' ? ekycReference : {});
  return result;
};

const ekycReference = {
  "reference": "",
  "userInfo": {
    // "co": "",
    "country": "",
    "dist": "",
    // "house": "",
    "pc": "",
    "state": "",
    // "street": "",
    "dob": "",
    "gender": "",
    "name": "",
    "encodedPhoto": ""
  },
  "code": "",
  "transactionNumber": "",
  "message": "",
  "status": ""
};

export const encryptWithAES = (text:string,passphrase?:string) => {
  if(!passphrase)
  {passphrase = process.env.HASH_ENCRYPTION_KEY;
  }
  return CryptoJS.AES.encrypt(text, passphrase).toString();
};

export const decryptWithAES = (ciphertext) => {
  let val;
  try {
    const passphrase = process.env.HASH_ENCRYPTION_KEY;
    const bytes = CryptoJS.AES.decrypt(ciphertext, passphrase);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    val = originalText;
  } catch (err) {
    val = null
  }
  return val;
};

export const compareResponse = (hash, res) => {
  let val = decryptWithAES(hash);
  if (val && val == JSON.stringify(res)) {
    return true;
  } else {
    return false;
  }
}

export const encryptId = (str) => {
  const ciphertext = CryptoJS.AES.encrypt(str, process.env.IGRS_AADHAAR_ENC);
  return ciphertext.toString();
}

export const decryptId = (str) => {
  const passphrase = process.env.IGRS_AADHAAR_ENC;
  const bytes = CryptoJS.AES.decrypt(str, passphrase);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  return originalText;
}

export const decryptWithAES_aadhaar = (txt) => {
  const passphrase = process.env.adhar_Secret_key;
  const bytes = CryptoJS.AES.decrypt(txt, passphrase);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  return originalText;
}

export const addDays = (days, date) => {
  let d = date ? new Date(date) : new Date();
  let y = d.setDate(d.getDate() + Number(days));
  return new Date(y).toISOString();
}

export const sendCurrentTime = () => {
  let d = new Date();
  return z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()) + '.000';
}

export const b64toBlob = (b64Data, contentType = '', sliceSize = 512) => {
  // const byteCharacters = b64Data;
  // const byteArrays = [];

  // for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
  //   const slice = byteCharacters.slice(offset, offset + sliceSize);

  //   const byteNumbers = new Array(slice.length);
  //   for (let i = 0; i < slice.length; i++) {
  //     byteNumbers[i] = slice.charCodeAt(i);
  //   }

  //   const byteArray = new Uint8Array(byteNumbers);
  //   byteArrays.push(byteArray);
  // }

  // const blob = new Blob(byteArrays, {type: contentType});
  // return blob;
  // console.log(b64Data);
  var byteString = atob(b64Data.split(',')[1]);
  var ab = new ArrayBuffer(byteString.length);
  var ia = new Uint8Array(ab);

  for (var i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: contentType });
}

export const convertUTCtoIST = (utcDateTime) => {
  const utcDate = new Date(utcDateTime);
  const indianTime = new Date(utcDate.getTime()); // Format date and time 
  const options: any = { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true };
  const indianTimeFormatted = indianTime.toLocaleString('en-US', options); // Split date and time into separate parts 
  const [indianDate, indianTime12Hour] = indianTimeFormatted.split(', ');
  return indianDate + " :" + indianTime12Hour;
}

export const SendDocForSign = (Details, token, pathName, EMPL_ID) => {
  let NewDetails = {
    // t: token,
    s: Details.SR_CODE,
    b: Details.BOOK_NO,
    d: Details.DOCT_NO,
    y: Details.REG_YEAR,
    i: 'http://localhost:3020',
    // i: 'http://117.250.201.41:3020',
    r: process.env.MASTER_LOGIN_URL + pathName,
    u: EMPL_ID
  }
  let cryptoKey = "IGRS@123#"
  let hash = encryptTheValue(NewDetails, cryptoKey)
  window.location.href = process.env.DSC_FRONTEND_URL + `?data=${hash}`;
}

export function decryptTheValue(word, key) {
  const decData = CryptoJS.enc.Base64.parse(word).toString(CryptoJS.enc.Utf8);
  const bytes = CryptoJS.AES.decrypt(decData, key).toString(CryptoJS.enc.Utf8);
  if (bytes) {
    return JSON.parse(bytes);
  }
  else {
    return false
  }
}

export const checkIfIRISisReady = async () => {
  let i;
  for ( i = 11100; i <= 11120; i++) {
    let result:any = await UseCallRDService(i);
    if (result.status && !(result.data).includes("NOTREADY") && (result.data.includes('Iris') || (result.data.includes('IMS.MK2120UL')))) {
      store.dispatch(IrisStatusAction({msg: result.data.includes('IMS.MK2120UL') ? 'Iris (S) Connected' : "Iris (M) Connected", port: i}));
      break;
    }
  }
  if(i > 11120){
    store.dispatch(IrisStatusAction({msg: "Iris Not Connected", port: 0}));
  }
} 

export const calculateTimeElapsed = (inputDate: any, currentDate: any) => {
  // const inputDateTime: any = new Date(inputDate);
  // const currentDateTime: any = new Date();
  const inputDateTime: any = new Date(inputDate);
  const currentDateTime: any = new Date(currentDate);
  const timeDifference = currentDateTime - inputDateTime;
  const minutesElapsed = Math.floor(timeDifference / (1000 * 60));
  return minutesElapsed;
}

export const keepOnlyNumbers = (inputString:string)=> {
  return inputString.replace(/[^0-9]/g, '');
}

export const RedirectToECSearch = (type, LoginDetails, pathname) => {
  let userLoginData = {
    EMPL_ID: LoginDetails.EMPL_ID,
    EMPL_NAME: LoginDetails.EMPL_NAME,
    loginEmail: LoginDetails.EMAIL.toLowerCase(),
    SR_NAME: LoginDetails.SR_NAME,
    SR_CODE: LoginDetails.SR_CODE,
    RETURN_PATH: pathname,
    VILLAGE_CODE: LoginDetails.VILLAGE_CODE,
    VILLAGE_NAME: LoginDetails.VILLAGE_NAME,
    role: LoginDetails.role,
    ENTRY_TYPE: type
  }
  let cryptoKey = "IGRS@123#"
  let hash = encryptTheValue(userLoginData, cryptoKey)
  window.location.href = `${process.env.EC_BACKEND_URL}?data=${hash}`;
};

export const generateRandomString = (length) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }

  return result;
}

export const anywhereDownloadDocument = async (APP_NO) => {
  const data = {
    APP_ID : APP_NO
  }
  let Doctype = await CallingAxios(anywhereDocumentPreview(data));
  if (Doctype.status && Doctype.data != '') {
    let base64Data = Doctype.data;
    openPdfInNewTab(base64Data);
  }
  else {
    ShowAlert(false, "File doesn't exist","");
  }
}

export const maskAadhaar = (aadharNumber) =>{
  aadharNumber=aadharNumber.length>12? decryptData(aadharNumber):aadharNumber
	return String(aadharNumber).replace(/.(?=.{4})/g, 'X');
}

export const GeneratePDFWithCashReceiptAndRegYear = async(cashReceiptSro, receipt, regYear) =>{
  const pdfdata = {
    SR_CODE: cashReceiptSro,
    C_RECEIPT_NO: receipt,
    REG_YEAR: regYear,
    EMPL_NAME: ''
  }
  let result = await CallingAxios(UsegetPdfreceipt(pdfdata));
  if (result.status) {
    const binaryPdf = atob(result.data.pdf);
    const arrayBuffer = new ArrayBuffer(binaryPdf.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < binaryPdf.length; i++) {
      uint8Array[i] = binaryPdf.charCodeAt(i);
    }
    const blob = new Blob([uint8Array], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    window.open(url);
  }else{
    ShowAlert(false, result.message, "");
  }
}

export const GenerateOCIPartyFile = (party) => {
  const fileData = party.PARTY_FILE;

  if (!fileData || !Array.isArray(fileData.data)) {
    console.error('Invalid file data');
    return;
  }

  const byteArray = new Uint8Array(fileData.data);
  const blob = new Blob([byteArray], { type: 'image/jpeg' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};
  
export const isMutationNeeded = (data) => {
  let major_code = get(data, 'TRAN_MAJ_CODE', '');
  let minor_code = get(data, 'TRAN_MIN_CODE', '');
  if (major_code == '01' && ['01', '04', '05', '06', '08', '14', '15', '16', '17', '19', '27', '28', '29'].includes(minor_code)) {
    return true;
  } else if (major_code == '03' && ['01', '02', '03', '04', '05', '06', '07', '08', '09'].includes(minor_code)) {
    return true;
  }
  else if (major_code == '04' && ['01', '02'].includes(minor_code)) {
    return true;
  }
  else {
    return false;
  }
}