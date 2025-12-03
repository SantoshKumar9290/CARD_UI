import axios from "axios";
import instance, { webLand } from "./redux/api";
import { get } from 'lodash';
import { buildQuery, compareObjects } from "./GenericFunctions";
import PDEInstance from "./redux/PDEapi";
import * as CryptoJS from "crypto-js";
import { SOMETHING_WENT_WRONG } from "./util/Constants";
let cryptoKey = '123456';
let cryptoKeys = 'igrsSecretPhrase';

const pdeAxios = axios.create({
    baseURL: process.env.PDE_BACKEND_URL + "/pdeapi/v1/"
});

export const useGetSroList = async () => {
    return await instance.get("/srolist/getSroList")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

export const useGetDRList = async () => {
    return await instance.get("/emp/getDRList")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}
export const usegetDistrictWiseReports = async (data) => {
    return await instance.get("/misreports/documentsposted?drcode=" + data.drcode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}


export const UseGetSROEmployeeId = async (sroCode: any) => {
    return await instance.get("/emp/getEmployees?srCode=" + sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

export const UseGetDREmployeeId = async (DR_CD: any) => {
    return await instance.get("/emp/getEmployeesDR?dR=" + DR_CD)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}


export const AadharKycWithPID = async (data, iris = false) => {
    return await axios.post(process.env.AADHAR_URL + (iris ? '/igrs-utility-ms/aadharEKYCWithIrisPID' : '/igrs-utility-ms/aadharEKYCWithPID'), data)
        .then(res => {
            if (res.data.status === 'Success') {
                if (compareObjects('ekyc', res.data)) {
                    return res.data
                } else {
                    return {
                        status: false,
                        message: "API Response got tampered"
                    }
                }
            } else {
                return res.data
            }
        })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        })
}

export const UseGetPendingAssign = async (data) => {
    return await instance.get("/cash/getCashDatabySro?srCode=" + data.sroCode + "&regYear=" + data.regYear + "&status=" + data.status)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Pending Assign List Fetch Failed"
            }
        })
}

export const UseLogin = async (data: any) => {
    return await instance.post("/emp/login", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Login Failed"
            }
        })
}

export const UseGetPendingRegistrationDoc = async (data) => {
    return await instance.get("/preRegistraion/pedingRegistrationDoc?srCode=" + data.sroCode + "&status=" + data.status)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Pending Registration List Fetch Failed"
            }
        })
}



export const UseGetCashPayable = async (data) => {
    return await instance.get("/cash/CashPayable?srCode=" + data.sroCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        })
}

export const UseGetCashDataBySro = async (data) => {
    return await instance.get("/cash/getCashDatabySro?srCode=" + data.srCode + "&regYear=" + data.regYear + "&status=" + data.status)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CashDataBySro List Fetch Failed"
            }
        })
}

export const UseGetAmountPaid = async (data) => {
    return await instance.get("/cash/stock/getAmountPaid?certificateId=" + data.certificateId + "&certIssueDate=" + data.certIssueDate)
        .then(res => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AmountPaid List Fetch Failed"
            }
        })
}


export const UseGetStockAmountPaid = async (data) => {
    return await instance.get("/cash/stock/getAmountPaid?certificateId=" + data.certificateId + "&certIssueDate=" + data.certIssueDate)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "StockAmountPaid List Fetch Failed"
            }
        })
}

export const UseGetOnlineAmountPaid = async (data) => {
    return await instance.get("/cash/online/getAmountPaid?dptId=" + data.dptId + "&srCode=" + data.sroCode + "&year=" + data.year)
        .then(x => { return x.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "StockAmountPaid List Fetch Failed"
            }
        })
}


export const UseGetChallanList = async (data) => {
    return await instance.get("/cash/getChallanHandler?srCode=" + data.srCode + "&days=" + data.days)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "ChallanHandler List Fetch Failed"
            }
        })
}

export const UseGetChallanStatus = async (data) => {
    return await instance.get("/cash/getChallanStatus?cfmsChallan=" + data.cfms)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "ChallanHandler List Fetch Failed"
            }
        })
}


export const UseGetStockHoldingEveryReceiptVerify = async (data) => {
    return await instance.get("/stock/eReceiptVerify?recptNo=" + data.recptNo)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "StockHoldingEveryReceiptVerify Fetch Failed"
            }
        })

}


export const UseGetAadharNo = async (data) => {
    return await instance.get("/eKyc/getAadharNo?aadharNo=" + data.aadharNo)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Aadhaar No Fetch Failed"
            }
        })

}

export const UseGetParties = async (data) => {
    return await instance.get("/eKyc/getParties?sr_code=" + data.sr_code + "&book_no=" + data.book_no + "&doct_no=" + data.doct_no + "&reg_year=" + data.reg_year)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "ExecutantParties Fetch Failed"
            }
        })

}


export const UsePreRegistraion = async (data) => {
    return await instance.get("/preRegistraion/postPdeDocs?pres_id=" + data.pres_id)
        .then((res) => { return res.data })
        .catch(e => {
            return {

                status: false,
                message: e.message ? e.message : "PreRegistraion Fetch Failed"
            }
        })

}

export const UseGetAssignBasicDetails = async (data) => {
    return await instance.get("/assign/getBasicDetails?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignBasicDetails Fetch Failed"
            }
        })

}

export const UseUpdateAmendPreRegistraion = async (data) => {
    return await instance.put("/preRegistraion/amend?id=" + data.id + "&reason=" + data.reason + "&ammend_by=" + data.by)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignBasicDetails Fetch Failed"
            }
        })

}

export const UseUpdateRejectPreRegistraion = async (data) => {
    return await instance.post("/preRegistraion/rejectreasonPA" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignBasicDetails Fetch Failed"
            }
        })

}

export const UseGetAssignPartyDetails = async (data) => {
    return await instance.get("/assign/getPartyDetails?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignPartyDetails Fetch Failed"
            }
        })

}


export const UseGetAssignPropertyDetails = async (data) => {
    return await instance.get("/assign/getPropertyDetails?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignPropertyDetails Fetch Failed"
            }
        })

}

export const UseUpdateCashApplicationStatus = async (data) => {
    return await instance.put("/cash/updateApplicationStatus?status=" + data.status + "&srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&doctNo=" + data.doctNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CashApplicationStatus Fetch Failed"
            }
        })

}

export const GetFingerPrintImage = async () => {
    return await axios.post('https://localhost:8443/SGIFPCapture', 'Timeout=10000&Quality=50&licstr=&templateFormat=ISO&imageWSQRate=0.75', {
        headers: {
            'Accept': '*/*',
            'Accept-Language': 'en-US,en;q=0.9',
            'Connection': 'keep-alive',
            'Content-Type': 'text/plain;charset=UTF-8',
            'Origin': 'https://webapi.secugen.com',
            'Referer': 'https://webapi.secugen.com/',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'cross-site',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.0.0 Safari/537.36',
            'sec-ch-ua': '"Google Chrome";v="111", "Not(A:Brand";v="8", "Chromium";v="111"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': "Windows"
        }
    }).then(res => {
        if (get(res, 'data.ErrorCode', -1) === 0) {
            return { data: res.data, status: true };
        } else {
            return {
                status: false,
                message: "Secugen Device not Connected / Scanning Failed"
            }
        }
    }).catch(err => {
        return {
            status: false,
            message: "Secugen device Error"
        }
    })
}

export const UseGetAssignRepresentativeDetails = async (data) => {
    return await instance.get("/assign/getRepresentativeDetails")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "AssignRepresentativeDetails Fetch Failed"
            }
        })

}

export const usedocumentspostedstatewise = async () => {
    return await instance.get("/misreports/documentspostedstatewise")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "misreports Fetch Failed"
            }
        })
}
export const getDistrictwisePortedData = async () => {
    return await instance.get("/misreports/getdistrictWisePortedDatareports")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "misreports Fetch Failed"
            }
        })
}
export const UseGetEKycWitnessDetails = async (data) => {
    return await instance.get("/eKyc/getWitnessDetails?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EKycWitnessDetails Fetch Failed"
            }
        })

}

export const UseGetEndorseSRNames = async (data) => {
    return await instance.get("/endorse/getSRNames?sro_code=" + data.sr_code)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetEndorseSRNames Fetch Failed"
            }
        })

}

export const UseGetDocHandoverNomineeDetails = async (data) => {
    return await instance.get("/docHandover/getNominee?srCode=" + data.SR_CODE + "&bookNo=" + data.BOOK_NO + "&docNo=" + data.DOCT_NO + "&regYear=" + data.REG_YEAR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetDocHandoverNomineesDetails Fetch Failed"
            }
        })

}

export const UseGetCashPaid = async (data) => {
    return await instance.get("/cash/getCashPaid?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&doctNo=" + data.doctNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetCashPaid Fetch Failed"
            }
        })

}

export const UseUpdateDocHandoverSaveButton = async (data) => {
    return await instance.put("/docHandover/saveHandover",data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DocHandoverSaveButton Fetch Failed"
            }
        })

}

export const UseDocHandoverSaveButton = async (data) => {
    return await instance.post("endorse/save")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DocHandoverSaveButton Fetch Failed"
            }
        })

}

export const UseSaveNomineeDetails = async (data) => {
    return await instance.post("/preRegistraion/SaveNomineDetilas", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SaveNomineDetilas Fetch Failed"
            }
        })
}

export const UseSubmitAssigning = async (data) => {
    return await instance.get("/assign/asignRegNo?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear + "&redoctNo1=" + data.redoctNo1 + "&redoctNo2=" + data.redoctNo2 + "&rDate=" + data.rDate + "&EXEMPTION_ID=" + data.EXEMPTION_ID + "&EXEMPTION_REASON=" + data.EXEMPTION_REASON)
        .then((res: any) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Asign Registration Number Fetch Failed"
            }
        })
}

export const UseSaveCashReceipts = async (data, sro_code) => {
    return await instance.post("/cash/save?SR_CODE=" + sro_code, data)
        .then((res: any) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Cash Receipt Save Failed"
            }
        })
}

export const UseShLockforCertificate = async (data: any) => {
    return await instance.put("/cash/stock/lockReceipt?certificateId=" + data.STOCK_HOLDING_ID + "&certIssueDate=" + data.STOCK_HOLDING_DT)
        .then(res => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Failed"
            }
        })
}
export const UsePostPdeAccept = async (data) => {
    return await instance.post("/preRegistraion/postPde/accept", data)
        .then((res: any) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "PDE Accept Process Failed"
            }
        })
}

export const UseEndrosementReport = async (data) => {
    return await instance.post("/endorse/endorsementReport", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EndrosementReport Fetch Failed"
            }
        })

}

export const UseEndrosementReportFingerPrint = async (data) => {
    return await instance.post("/endorse/endorsementReport/fingerprint", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EndrosementReport Fetch Failed"
            }
        })

}


export const getESignBase64 = async (data) => {
    return await instance.post("/esign", data)
        .then(res => { return { data: res.data, status: true } })
        .catch(e => {
            return { data: null, status: false, message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG)) }
        })
}

export const getESignStatus = async (data) => {
    // let query = '';
    // let kes = Object.keys(data);
    // kes.forEach((val, index) => {
    //     query = query + (val + '=' + data[val] + (index !== kes.length - 1 ? '&' : ''))
    // })
    return await instance.post(`/esign/status`, data)
        .then(res => { return { data: res.data, status: true } })
        .catch(e => {
            return { data: null, status: false, message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG)) }
        })
}

export const UseBundlingReport = async (data) => {
    return await instance.post("/endorse/bundlingReport", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "BundlingReport Fetch Failed"
            }
        })
}
export const UseRefuseBundlingReport = async (data) => {
    return await instance.post("/endorse/refusalCertificateOfRegistration", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "BundlingReport Fetch Failed"
            }
        })
}

export const getDistricts = async () => {
    return await pdeAxios.get('villages/districts').then(res => res.data).catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } })
}

export const getMandals = async (districtId: string) => {
    return await pdeAxios.get(`villages/mandals/${districtId}`).then(res => res.data).catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } });
}

export const getVillages = async (districtId: string, mandalId: string) => {
    return await pdeAxios.get(`villages/?districtId=${districtId}&mandalId=${mandalId}`).then(res => res.data).catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } })
}

export const getPahaniData = async (sryno: string, vgcode: string) => {
    return await pdeAxios.get(`villages/pahaniDetails?sryno=${sryno}&vgcode=${vgcode}`).then(res => res.data).catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } })
}

export const getCDMADetails = async (no: string, srcode: string) => {

    return await pdeAxios.post('villages/getCDMADetails', 
        { 
            'assessmentNo': no, 
            'ulbCode': no.substring(0, 4), 
            "registrationValue": 1,
            "marketValue": 1,
            'sroCode': srcode, 
        }).then(res => res.data).catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } });
}

export const UseGetAnywhereAuthorization = async (SR_CODE) => {
    return await instance.get("/preRegistraion/anywhere/accept?SR_CODE=" + SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "BundlingReport Fetch Failed"
            }
        })
}


export const UseActionAnywhereAuthorization = async (data) => {
    return await instance.put("/preRegistraion/anywhere/save?ID=" + data.ID + "&STATUS=" + data.STATUS + "&REJECT_REASON=" + data.REASON + "&SR_CODE=" + data.SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "BundlingReport Fetch Failed"
            }
        })
}

export const UseGetSROListbyDR = async (DR: any) => {
    return await instance.get("/emp/getEmployeesSR?dR=" + DR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO List Fetch Failed"
            }
        })
}

export const UseGetVillagebySRO = async (data) => {
    return await instance.get("/prohibitedProperty/getListVillages" + data.type + "?srCode=" + data.sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })

}

export const getCheckSlipBase64 = async (data) => {
    return await pdeAxios.get(`reports/checkSlip/N/2308171684086714`).then(res => { return { status: true, ...res.data } }).catch(e => { return { status: false, message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG)) } });
}

export const UseGetVSWSVillagebySRO = async (sroCode) => {
    return await instance.get("/emp/getVSWSList?srCode=" + sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES for VSWS Fetch Failed"
            }
        })

}

export const UseTransferdocument = async (docNo) => {
    return await axios.post(process.env.TRANSFER_DOC_URL + "/igrs-datasync-ws/dataSyncFromMongoToOracle/" + docNo)
        .then((res) => { return res })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Doc Transfer Failed"
            }
        })

}

export const UseGetVSWSMList = async (vill_code) => {
    return await instance.get("/emp/getVSWSMList?vill_code=" + vill_code)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Vsws Employee master list Fetch Failed"
            }
        })

}

export const UseGet_CheckSlip_Doc = async (data) => {
    let link = data.type == "telugu" ? data.type + "/N/pdf/" : data.type + "/N/";
    link = data.grantapprovestatus === true ? data.type + "/G/": link;
    return await axios.get(process.env.PDE_BACKEND_URL + "/pdeapi/v1/reports/" + link + data.docNo)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CheckSlip Fetch Failed"
            }
        })
}

export const UseGetPPCodes = async () => {
    return await instance.get("/prohibitedProperty/getPPCodes")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetPPCodes Fetch Failed"
            }
        })
}

export const UseGetPPSections = async () => {
    return await instance.get("/prohibitedProperty/getPPSections")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "PPSections Fetch Failed"
            }
        })
}


export const UseSaveNotify = async (data, type) => {
    return await instance.post("/prohibitedProperty/" + type + "/save", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Notify Save Failed"
            }
        })
}


export const getCheckSlipData = async (obj: any) => {
    let query = '';
    let kes = Object.keys(obj);
    kes.forEach((val, index) => {
        query = query + (val + '=' + obj[val] + (index !== kes.length - 1 ? '&' : ''))
    })
    return await instance.get(`/checkSlip/getCheckSlipReports?${query}`)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', 'Report Data not fetched'))
            }
        })
}

export const UseCreateEmployee = async (data: any) => {
    return await instance.post("/emp/empCreation", data)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', 'Report Data not fetched'))
            }
        })
}

export const UseGetDenotify = async (data, type) => {
    return await instance.get("/prohibitedProperty/" + type + "/getDenotify?srCode=" + data.srCode + "&villageCode=" + data.villageCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DenotifyUrban Fetch Failed"
            }
        })
}
export const getWeblandToken = async () => {
    await webLand.post(`/Token?un=${process.env.WEBLAND_USERNAME}&up=${process.env.WEBLAND_PASSWORD}`)
        .then(res => res.data)
        .catch(err => { return { status: false, ...get(err, 'response.data', {}) } })
}

export const postDataToWebland = async (data) => {
    await webLand.post('RegistrationService/AM', data).then(res => res.data).catch(err => { return { status: false, ...get(err, 'response.data', {}) } })
}

// automutation apis
export const getAutoMutationDocs = async (srcode, year) => {
    return instance.get(`/autoMutation/getDocuments?srCode=${srcode}&regYear=${year}`)
        .then(res => res.data)
        .catch(err => { return { statu: false, ...get(err, 'response.data', {}) } });
}

// export const getAutoMutationDocDetails = async(ob: any) => {
//     return instance.get(`/autoMutation/getProperty?srCode=${ob.srcode}&regYear=${ob.year}&bookNo=${ob.bookno}&doctNo=${ob.doctno}`)
//         .then(res => res.data)
//         .catch(err => { return {statu: false, ...get(err, 'response.data', {})}});
// }


// cash receipt apis

export const getCashReceiptData = async (ob) => {
    let query = '';
    Object.keys(ob).forEach((val, index) => {
        query = query + (val + '=' + ob[val] + (index !== 2 ? '&' : ''))
    })
    return instance.get(`/cash/getCashReceipt?${query}`)
        .then(res => res.data)
        .catch(err => { return { status: false, ...get(err, 'response.data', {}) } });
}

export const getCashPaid = async (ob) => {
    let query = '';
    Object.keys(ob).forEach((val, index) => {
        query = query + (val + '=' + ob[val] + (index !== 2 ? '&' : ''))
    });
    return instance.get(`/cash/getCash?${query}`)
        .then(res => res.data)
        .catch(err => { return { status: false, ...get(err, 'response.data', {}) } });
}

export const UseGetEmployeeDetails = async (data) => {
    return await instance.get("/emp/getEmpUser?EMPL_ID=" + data.EMPL_ID + "&SR_CODE=" + data.SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "USER Fetch Failed"
            }
        })
}

export const getDocStatus = async (ob) => {
    let query = '';
    Object.keys(ob).forEach((val, index) => {
        query = query + (val + '=' + ob[val] + (index !== 3 ? '&' : ''))
    });
    return await instance.get(`/cash/getDocStatus?${query}`)
        .then(res => res.data)
        .catch(err => { return { status: false, ...get(err, 'response.data', {}) } })
}
export const UseUpdateEmployee = async (data) => {
    return await instance.put("/emp/updCreation", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "USER Update Failed"
            }
        })
}

export const UseReqPendingDoc = async (data) => {
    return await instance.post("/preRegistraion/savePending", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.response.data.message ? e.response.data.message : "Document Pending Request Failed"
            }
        })
}

export const setDeclareCopy = async (data) => {
    return await instance.put('/srolist/updDeclaredCopy', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                ...get(err, 'response.data', {})
            }
        })
}
export const UseSaveUserAccess = async (data) => {
    return await instance.post("/emp/saveUser", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Save User Failed"
            }
        })
}


export const UsegetRegDocListofSRO = async (data) => {
    return await instance.get("/emp/getAssign?SR_CODE=" + data.SR_CODE + "&VSWS_CODE=" + data.VSWS_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Save User Failed"
            }
        })
}

export const UseReqRegNoByVSWS = async (data) => {
    return await instance.post("/emp/saveVSWS", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "VSWS Request Failed"
            }
        })
}



export const UseProvideRegNo = async (data) => {
    return await instance.put("/emp/updateVSWS", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "VSWS Request Failed"
            }
        })
}


export const UseSaveDENOTIFY = async (data, type) => {
    return await instance.post("/prohibitedProperty/" + type + "/denotify", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DENOTIFY  Request Failed"
            }
        })
}

export const UseGetEmpAccess = async (id) => {
    return await instance.get("/emp/getEmpRoles?LOGIN_NAME=" + id)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LOGINNAMEFetch Failed"
            }
        })
}

export const getOfficeIPCodes = async (sroCode) => {
    return await instance.get(`/emp/getSRMaster?sr_cd=${sroCode}`)
        .then(res => res.data)
        .catch(err => { return { status: false, message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)) } })
}

export const getMyIpAdress = async () => {
    return await axios.get('https://api.ipify.org/?format=json')
        .then(res => { return { status: true, ip: res.data.ip } })
        .catch(err => { return { status: false, message: 'Falied to fetch IP address' } })
}


export const UseSaveDocVerify = async (data) => {
    return await instance.put("/preRegistraion/updateDoc", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Mark Verify Request Failed"
            }
        })
}

export const getSurveyDetails = async (data) => {
    let query = buildQuery(data);
    return await instance.get(`/automutation/getSurveyDetails?${query}`)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Survey Details Fetch Failed"
            }
        })
}

export const sendAutomutationData = async (data) => {
    let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `${process.env.AUTOMUTATION_URL}`,
        headers: {
            'Content-Type': 'text/xml',
        },
        data: data
    };

    return await axios.request(config)
        .then((response) => {
            console.log(JSON.stringify(response.data));
        })
        .catch((error) => {
            console.log(error);
        });
}

export const sendRequestForSubdivision = async (data) => {
    let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `${process.env.AUTOMUTATION_URL}`,
        headers: {
            'Content-Type': 'text/xml',
            'Accept': '*/*',
        },
        data: data
    };

    return await axios.request(config)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return ''
        })
        .catch((error) => {
            console.log(error);
            return ``
        });
}
export const SaveAnywhereComment = async (data) => {
    return await instance.put("/preRegistraion/anywhere/save", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Anywhere Comment Request Failed"
            }
        })
}

export const getSubDivisionData = async (data) => {
    return await instance.post("/automutation/subdivision", { data: data })
        .then(res => {
            return {
                data: res.data,
                status: true
            }
        })
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}

export const UseGetAnywhereComment = async (ID) => {
    return await instance.get("/preRegistraion/anywhere/status?ID=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Anywhere Comment Request Failed"
            }
        })
}

export const postLPMData = async (data) => {
    return await instance.post('/automutation/postLPMData', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}


export const sendSubDivisionRequest = async (data) => {
      return await instance.post('/automutation/subDivisionProcess', data)
   
//    try{  
//     console.log(res)
//     return res.data;
//    }
//    catch(err){
//     return {
//         message:res.data.message ,
//         status: false
//     }
//    }
        // .then(res => res.data)
        // .catch(err => {
        //     return {
        //         message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
        //         status: false
        //     }
        // })
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}
 
export const GetVerifyRDocNo = async (data) => {
    return await instance.get("/assign/getVerifyRDocNo?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&RDOCT_NO=" + data.RDOCT_NO + "&RYEAR=" + data.RYEAR)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Verify Doc Fetch Failed"
            }
        })
}

export const previewBeforeDivide = async (data) => {
    return await instance.post('/automutation/preview', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}
export const UploadScanDoc = async (data) => {
    return await instance.post('/endorse/scannedReport', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}

export const GetDownloadedDocType = async (applicationId) => {
    return await PDEInstance.get('/documents/flags/' + applicationId)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', 'Server error')),
                status: false
            }
        })
}

export const previewBeforeMutation = async (data) => {
    return await instance.post('/automutation/previewMutation', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const MutateDoc = async (data) => {
    return await instance.post('/automutation/MutationForDoc', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const UsegetApplictionDetails = async (id) => {
    return await instance.get("/preRegistraion/getAmmend?id=" + id)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Application Details Fetch Failed"
            }
        })
}

export const checkDocRuralStatus = async (data) => {
    return await instance.post("/automutation/checkIfDocIsRural", data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const getPreRequisiteData = async (data) => {
    return await instance.post("/automutation/PrerequisiteDataForCertificate", data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const getSurveyAdangalsByKhata = async (vCode, KhataNo) => {
    return await instance.get(`/automutation/surveyByKhata?vCode=${vCode}&KhataNo=${KhataNo}`)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const getLPMAdangalsByKhata = async (vCode, KhataNo) => {
    return await instance.get(`/automutation/LPMByKhata?vCode=${vCode}&KhataNo=${KhataNo}`)
        .then(res => res.data.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}


export const getDSCToken = async () => {
    return await instance.get("dsc/token")
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const GetPDFtoSign = async (data) => {
    return await instance.get("/scanning/getImg?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}


// export const SignPDF = async (data) => {
//     return await instance.post("/dsc/signPdf",data)
//     .then(res => res.data)
//     .catch(err => {
//         return {
//             message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
//             status: false
//         }
//     })
// }

// export const SignPDF2 = async (reqData) => {
//     try {
//         const response = await axios.post('https://webserver.signer.digital/api/SignPdfV1/SignPdfWithSettingName', reqData, {
//             headers: {
//                 'Authorization': reqData.token,
//                 'Content-Type': 'application/json-patch+json',
//                 'X-Requested-With': 'XMLHttpRequest',
//             }
//         });
//         return response.data;
//     } catch (ex) {
//         console.error("DscServices - signPdfSrvc || Error :", ex);
//     }
// }

export const esignStatusWithoutBundle = async (data) => {
    return await instance.post("/esign/endorsement/status", data)
        .then(res => { return { data: res.data, status: true } })
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}
export const esignrefusalStatusWithoutBundle = async (data) => {
    return await instance.post("/esign/refusalCor/status", data)
        .then(res => { return { data: res.data, status: true } })
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}


export const onClickOfEsignWithoutBundle = async (data: any) => {
    return await instance.post("/esign/endorsement", data)
        .then(res => { return { data: res.data, status: true } })
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const onClickOfrefusalEsignWithoutBundle = async (data: any) => {
    return await instance.post("/esign/refusalCor", data)
        .then(res => { return { data: res.data, status: true } })
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}
export const UsegetAssignedSro = async (data) => {
    return await instance.get("/emp/assignedSro?srCode=" + data.srCode + "&fromDate=" + data.fromDate + "&toDate=" + data.toDate)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Assigned SRO List Details Fetch Failed"
            }
        })
}

export const UsesaveSR = async (data: any) => {
    return await instance.post('/emp/saveSR', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "SRO has not been updated"
            }
        })
}

export const UseGetAvailableSRO = async (data) => {
    return await instance.get("/emp/availableSros?srCode=" + data.srCode + "&fromDate=" + data.fromDate + "&toDate=" + data.toDate)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Available SRO List Details Fetch Failed"
            }
        })
}

export const UseGetLocalBody = async () => {
    return await instance.get("/cardMaster/localBody")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Localbody List Fetch Failed"
            }
        })
}

export const UseSaveLocalBodyCreation = async (data: any) => {
    return await instance.post('/cardMaster/localBodyCreation', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Local Body has not been created"
            }
        })
}

export const UseDeleteLocalBody = async (data) => {
    return await instance.delete('/cardMaster/deleteLocalbody?LOCAL_BODY_CODE=' + data.LOCAL_BODY_CODE)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Local Body has not been deleted"
            }
        })
}

export const UseGetProhibition = async () => {
    return await instance.get("/cardMaster/prohibition")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Prohibition Property List Fetch Failed"
            }
        })
}

export const UsesaveProhibition = async (data: any) => {
    return await instance.post('/cardMaster/saveProhibition', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Prohibition Property has not been Created"
            }
        })
}

export const UseDeleteProhibition = async (data) => {
    return await instance.delete('/cardMaster/deleteProhibition?CLASS_CODE=' + data.CLASS_CODE)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Prohibition Property has not been Deleted"
            }
        })
}

export const UseGetSRMasters = async () => {
    return await instance.get("/cardMaster/srMasters")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Prohibition Property List Fetch Failed"
            }
        })
}

export const UseGetDigCode = async () => {
    return await instance.get("/cardMaster/getDig")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Dig Code Fetch Failed"
            }
        })
}

export const UseGetDRCodes = async (data: any) => {
    return await instance.get("/cardMaster/SRM/dr?DIG_CD=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DR Codes Fetch Failed"
            }
        })
}

export const UseCreateNewSR = async (data: any) => {
    return await instance.post('/cardMaster/saveSRmasters', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "SRO has not been Created"
            }
        })
}

export const UseGetDRMaster = async (data) => {
    return await instance.get("cardMaster/getDR?DIG_CD=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetDRMaster Fetch Failed"
            }
        })
}

export const UseGetNewSRCode = async (data) => {
    return await instance.get("cardMaster/length/SR?DR_CD=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "New SR Code Fetch Failed"
            }
        })
}

export const UseDeleteSRCode = async (data) => {
    return await instance.delete('/cardMaster/delete/srcode?SR_CD=' + data.SR_CD)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "SR Master has not been Deleted"
            }
        })
}

export const loginWithPassword = async (data) => {
    return await instance.post('/emp/loginPwd', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG))
            }
        })
}

export const updateUserPassword = async (data) => {
    return await instance.post('/emp/updatePassword', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG))
            }
        })
}

export const UseGetDigCodes = async (data) => {
    return await instance.get("cardMaster/getDig?DIG_CD=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "GetDigCode Fetch Failed"
            }
        })

}

export const UseGetDRLanding = async () => {
    return await instance.get("cardMaster/landingDR")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Getdiglist Fetch Failed"
            }
        })

}

export const UseCreateNewDR = async (data) => {
    return await instance.post('/cardMaster/saveDR', data)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', 'Server error'),
                status: false
            }
        })
}

export const DeleteDrByDig = async (data) => {
    return await instance.delete(`/cardMaster/delete?DR_CD=${data}`)
        .then(res => res.data)
        .catch(err => {
            return {
                message: err.response?.data?.message || 'Server error',
                status: false
            };
        });
};

//CardMasters
export const useGetJobslist = async () => {
    return await instance.get("/cardMaster/jobsCR")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: "Jobs List Fetch Failed"
            }
        });
}

export const UseSaveJob = async (data) => {
    return await instance.post("/cardMaster/saveJobs", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Job Save Failed"
            }
        })
}

export const UseDeleteJob = async (data) => {
    // window.alert(JSON.stringify(data, null, 2))
    return await instance.delete("cardMaster/jobs?JOB_CODE=" + data.JOB_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Job Delete Fetch Failed"
            }
        })
}

export const useGetLanduselist = async () => {
    return await instance.get("/cardMaster/landuse")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: "Landuse List Fetch Failed"
            }
        });
}

export const UseSaveLanduse = async (data) => {
    return await instance.post("/cardMaster/saveLanduse", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Landuse Save Failed"
            }
        })
}

export const UseDeleteLanduse = async (data) => {
    return await instance.delete("cardMaster/landUse?CLASS_CODE=" + data.CLASS_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Landuse Delete Fetch Failed"
            }
        })
}

export const useGetMajorlist = async () => {
    return await instance.get("/cardMaster/tranMajor")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: "Major List Fetch Failed"
            }
        });
}

export const UseSaveMajor = async (data) => {
    return await instance.post("/cardMaster/saveMajor", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Major Document Save Failed"
            }
        })
}

export const useGetMinorrlist = async (data) => {
    return await instance.get("/cardMaster/tranMinor?TRAN_MAJ_CODE=" + data.TRAN_MAJ_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: "Minor List Fetch Failed"
            }
        });
}

export const UseSaveMinor = async (data) => {
    return await instance.post("/cardMaster/saveMinor", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Minor Document Save Failed"
            }
        })
}

export const UseDeleteMinor = async (data) => {
    // window.alert(JSON.stringify(data,null,2))
    return await instance.delete("cardMaster/deleteMinor",
        {
            data: data,
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Minor Document Delete Fetch Failed"
            }
        })
}

export const UseUpdateSignedData = async (data) => {
    return await instance.put("/scanning/updateStatus", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Digital Sign Status update failed"
            }
        })
}

export const UseGetAmmendedComment = async (ID) => {
    return await instance.get("/preRegistraion/getDoc?id=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Ammended Comment Request Failed"
            }
        })
}

export const SavePartiesinEkyc = async (data) => {
    return await instance.post('/ekyc/saveParties', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG))
            }
        })
}

export const SaveRefusalPartiesinEkyc = async (data) => {
    return await instance.post('/eKyc/savePartiesrefusal', data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG))
            }
        })
}


export const AadharKycWithPIDIRIS = async (data) => {

    return await axios.post(process.env.AADHAR_URL + '/igrs-utility-ms/aadharEKYCWithIrisPID', data)

        .then(res => {

            if (res.data.status === 'Success') {

                if (compareObjects('ekyc', res.data)) {

                    return res.data

                } else {

                    return {

                        status: false,

                        message: "API Response got tampered"

                    }

                }

            } else {

                return res.data

            }

        })

        .catch(e => {

            return {

                status: false,

                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))

            };

        })

}

// export const endorsementPending = async (data) => {
//     return await instance.post("/endorse/endorsementReport/fingerprint", data)
//         .then((res) => { return res.data })
//         .catch(e => {
//             return {
//                 status: false,
//                 message: e.message ? e.message : "EndrosementReport Fetch Failed"
//             }
//         })   
// }

export const CallPPDocCheck = async (ID) => {
    return await instance.get("/preRegistraion/getProhbStatus?ID=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Details Fetch Failed"
            }
        })
}


export const GrantApproval = async (data) => {
    return await instance.post("/preRegistraion/saveGrantApproval", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Details Fetch Failed"
            }
        })
}

export const UseUpdateProhibStatus = async (data) => {
    return await instance.put("/preRegistraion/UpdatePPGrant", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Details Fetch Failed"
            }
        })
}

export const UseGetSroDatails = async () => {
    return await instance.get("/cc/SroDetails")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO Datails Fetch Failed"
            }
        })
}

export const UseGetChallanNo = async (ID) => {
    return await instance.get("/cc/challan?CHALLAN_NO=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Challan Datails Fetch Failed"
            }
        })
}
export const UseGetCC = async (data) => {
    return await instance.get("/cc/get?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&REG_YEAR=" + data.REG_YEAR + "&DOCT_NO=" + data.DOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CertifiedCopy Datails Fetch Failed"
            }
        })
}

export const urbanMutationRequest = async (data) => {
    let query = buildQuery(data.reqbody);
    console.log(data.reqbody)
    try {
        const response = await instance.post(`/automutation/urbanMutation?${query}`, data.reqbody);
        console.log(response);
        return response.data;
    } catch (error) {
        return error.message
    }
};

export const getDocAckDetails = async (data) => {
    let query = buildQuery(data);
    return await instance.get('/assign/getDocAckDetails?' + query)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Fetching stamp paper value failed."
            }
        })
}

export const getCORCert = async (data) => {
    return await instance.post('/endorse/certificateOfRegistration', data)
        .then(res => { return { ...res.data, status: true } })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "COR Generation Failed."
            }
        })
}
export const getrefusalCORCert = async (data) => {
    return await instance.post('/endorse/refusalCertificateOfRegistration', data)
        .then(res => { return { ...res.data, status: true } })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "COR Generation Failed."
            }
        })
}

export const getFinalDocBase64 = async (data) => {
    return await instance.post('/endorse/report', data)
        .then(res => { return { ...res.data, status: true } })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "COR Generation Failed."
            }
        })
}

export const getConcessionData = async () => {
    return await pdeAxios.get('exemptions/')
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            }
        })
}

export const UseChallanCheck = async (data: any) => {
    return await instance.post("/", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Login Failed"
            }
        })
}

//  sync
export const usePostChallan = async (challanNumber: any) => {
    try {
        const encryptedChallan = CryptoJS.AES.encrypt(challanNumber, cryptoKeys).toString();
        const Challandesk = axios.create({ baseURL: process.env.CFMS_URL, });
        const response = await Challandesk.post('/igrs-utility-ms/syncChallanDetailsByChallanNumber', {
            challanNumber: encryptedChallan,
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error.message ? error.message : 'Challan Details Fetch Failed',
        };
    }
};

export const getChallanDetails = async (challanaNo: any) => {
    try {
        const encChallana = CryptoJS.AES.encrypt(challanaNo, cryptoKeys).toString();
        const Challandesk = axios.create({ baseURL: process.env.CFMS_URL, });
        const response = await Challandesk.post('/igrs-utility-ms/getChallanDetailsByChallanNumber',
            { challanNumber: encChallana }
        );

        if (response.data.status === 'Success') {
            return response.data.data;
        } else {
            throw new Error(response.data.message);
        }
    } catch (error) {
        console.error('Error fetching challan details:', error);
        throw error;
    }
};

export const UseGetValidateChallanNumber = async (data) => {
    return await instance.get('/assign/validateNumber?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR + '&BOOK_NO=' + data.BOOK_NO)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Last Regular number fetch failed."
            }
        })
}


export const UseAdharValidate = async (data: any) => {
    return await PDEInstance.put(`/ob/adhar/validate`, data)
        .then((res) => { return res.data })
        .catch(e => {
            // console.log(e.response.data);
            return {
                status: false,
                message: get(e, 'response.data.message', 'something went wrong')
            }
        });

}

export const UseGetExemptionDetails = async (data) => {
    return await PDEInstance.get("/exemptions/ekyc?majorCode=" + data.TRAN_MAJ_CODE + "&minorCode=" + data.TRAN_MIN_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Exemptions Details  Fetch Failed"
            }
        })
}


    export const UseGetDocExemptionDetails = async (id: string) => {
        try {
            const oracledbresult = await instance.get('/eKyc/getexemptiondetails/' + id);
            if (oracledbresult.data && oracledbresult.data.data && Object.keys(oracledbresult.data.data).length > 0) {
                return oracledbresult.data;
            } else {
                const mongodbresult = await PDEInstance.get('/exemptions/status/' + id);
                if (mongodbresult.data) {
                return mongodbresult.data;
                }
            }
        } catch (error) {
            return {
                status: false,
                message: error.message ? error.message : 'Exemptions Document Details Fetch Failed from both sources',
            };
        }
    };



    export const UseUpdateDocExemptionDetails = async (data) => {
        return await instance.post("/eKyc/saveekycexemptiondetails", data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Exemptions Details  Update Failed"
                }
            })
    }

export const UseGetDocDutiesDetails = async (data) => {
    return await instance.get("/updatedocument/getmajordata?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Pending Assign List Fetch Failed"
            }
        })
}


export const UseGetDocPartyDetails = async (data) => {
    return await instance.get("/updatedocument/gettranEC?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REFERENCE_ID=" + data.REFERENCE_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "TranEC List Fetch Failed"
            }
        })
}


export const UseGetDocRepDetails = async (data) => {
    return await instance.get("/updatedocument/getRepresentativeDetails?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REFERENCE_ID=" + data.REFERENCE_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Representative Details List Fetch Failed"
            }
        })
}

export const UseGetDocPropertyDetails = async (data) => {
    return await instance.get("/updatedocument/getTranSched?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REFERENCE_ID=" + data.REFERENCE_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Property Detail List Fetch Failed"
            }
        })
}


export const UseGetDocLinkDocDetails = async (data) => {
    return await instance.get("/updatedocument/getLinkDocuments?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REFERENCE_ID=" + data.REFERENCE_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Link Documents Detail List Fetch Failed"
            }
        })
}

const UpdateURL = (key, value) => {
    if (!value || value == null || value == undefined) {
        return "&" + key + "="
    }
    else {
        return "&" + key + "=" + value;
    }
}


export const UseUpdateDocRepresentative = async (data) => {
    let url = "/updatedocument/updateTranECFIRMS?SR_CODE=" + data.SR_CODE +
        UpdateURL("BOOK_NO", data.BOOK_NO) +
        UpdateURL("DOCT_NO", data.DOCT_NO) +
        UpdateURL("REG_YEAR", data.REG_YEAR) +
        UpdateURL("EC_NUMBER", data.EC_NUMBER) +
        UpdateURL("CODE", data.CODE) +
        UpdateURL("FIRM_NUMBER", data.FIRM_NUMBER) +
        UpdateURL("NAME", data.NAME) +
        UpdateURL("R_CODE", data.R_CODE) +
        UpdateURL("R_NAME", data.R_NAME) +
        UpdateURL("AGE", data.AGE) +
        UpdateURL("ADDRESS1", data.ADDRESS1) +
        UpdateURL("ADDRESS2", data.ADDRESS2) +
        UpdateURL("CAPACITY", data.CAPACITY) +
        UpdateURL("RYEAR", data.RYEAR) +
        UpdateURL("RDOCT_NO", data.RDOCT_NO) +
        UpdateURL("PAN_NO", data.PAN_NO) +
        UpdateURL("AADHAR", data.AADHAR) +
        UpdateURL("REFERENCE_ID", data.REFERENCE_ID) +
        UpdateURL("PHONE_NO", data.PHONE_NO);
    return await instance.put(url)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EC Details Update Failed"
            }
        })

}


export const UseUpdateLinkDocumentDetails = async (data) => {
 
    let url = "/updatedocument/updateTranLinkdocumentdetails?C_SRCD=" + data.C_SRCD +
        UpdateURL("C_REGYEAR", data.C_REGYEAR) +
        UpdateURL("C_BNO", data.C_BNO) +
        UpdateURL("C_DOCTNO", data.C_DOCTNO) +
        UpdateURL("L_SRCD", data.L_SRCD) +
        UpdateURL("L_BNO", data.L_BNO) +
        UpdateURL("L_DOCTNO", data.L_DOCTNO) +
        UpdateURL("L_REGYEAR", data.L_REGYEAR) +
        UpdateURL("CODE", data.CODE) +
        UpdateURL("C_SCHNO", data.C_SCHNO) +
        UpdateURL("L_SCHNO", data.L_SCHNO) +
        UpdateURL("R_DOCTNO", data.R_DOCTNO) +
        UpdateURL("R_YEAR", data.R_YEAR)+UpdateURL("ROWID", data.ROWID)+UpdateURL("REFERENCE_ID", data.REFERENCE_ID);
 
    return await instance.put(url)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " Link Document Details Update Failed "
            }
        })
}


export const GetSroJobRequestStatus = async (data) => {
    return await instance.get("/drJob/getSroJobRequestStatus" , {
        params: {
            SR_CODE: data.SR_CODE,
            BOOK_NO: data.BOOK_NO,
            REG_YEAR: data.REG_YEAR,
            RDOCT_NO: data.RDOCT_NO,
            ...(data.EVENT && { EVENT: data.EVENT })
        }
    })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}

export const getDrJobStatusbySroName = async (data) => {
    return await instance.get("/drJob/getDrJobStatusbySroName?SR_NAME=" + data.SR_NAME+"&DR_CD="+data.DR_CD+"&EVENT="+data.EVENT+"&STATUS="+data.STATUS)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}
export const UseGetSroJobStatus = async (data) => {
    return await instance.get("/drJob/getSroJobStatus?SR_CODE=" + data.SR_CODE +"&EVENT="+data.EVENT)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}

export const UseUpdateRescan = async (data) => {
    return await instance.put("/drJob/updatestatusbysro?SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS+"&REQUEST_REASONS="+data.REQUEST_REASONS+"&EVENT="+data.EVENT+"&REFERENCE_ID="+data.REFERENCE_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Rescan Request Failed"
            }
        })
}

export const saverequestdetails = async (data) => {
    return await instance.post("/drJob/saveDrJob", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save add request details Fetch Failed"
            }
        })
}

export const verifydetails = async (data) => {
    return await instance.get("/drJob/verifyDetailsStatus?BOOK_NO="+data.BOOK_NO+"&REG_YEAR="+data.REG_YEAR+"&SR_CODE="+data.SR_CODE+"&RDOCT_NO="+data.RDOCT_NO+"&STATUS="+data.STATUS)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}

export const UseUpdateSwap = async (data) => {
    return await instance.put("/drJob/UpdatestatusregdocBySro?SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS+"&REQUEST_REASONS="+data.REQUEST_REASONS+"&NEW_DOCTNO="+data.NEW_DOCTNO+"&DOCT_NO= "+data.DOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Rescan Request Failed"
            }
        })
}

export const saverequestdetailsregulardoct = async (data) => {
    return await instance.post("/drJob/saveDrJobSrvcdoct", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save add request details Fetch Failed"
            }
        })
}

export const UseGetDocCC = async (data) => {
    return await instance.get("/cc/getDoc?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&REG_YEAR=" + data.REG_YEAR + "&RDOCT_NO=" + data.RDOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CertifiedCopy Datails Fetch Failed"
            }
        })
}


export const UseGetDrJobStatus = async (data) => {
    return await instance.get("/drJob/getDrJobStatus?DR_CD=" +data.DR_CD+"&SR_CODE="+data.SR_CODE+"&STATUS="+data.STATUS+"&EVENT="+data.EVENT )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })

}
export const UseGetreportdetails = async (data) => {
    return await instance.get("/drJob/Getreportdetails?DR_NAME=" +data.DR_CD+"&MANDAL_NAME="+data.MANDAL_NAME+"&STATUS="+data.STATUS+"&VILLAGE_NAME="+data.VILLAGE_NAME )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Reports data fetch Failed"
            }
        })

}
export const UseUpdateRescanByDR = async (data) => {
    return await instance.put("/drJob/updatestatusbydr?DR_CD="+data.DR_CD+"&SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS+"&REJECT_REASONS="+data.REJECT_REASONS+"&RESPONSE_BY="+data.RESPONSE_BY+"&RESPONSE_TIME="+data.RESPONSE_TIME+"&EVENT="+data.EVENT)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Rescan Request Failed"
            }
        })
}

export const UseUpdateRescanByDRaccept = async (data) => {
    return await instance.put("/drJob/updatestatusbydraccept?DR_CD="+data.DR_CD+"&SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS+"&RESPONSE_BY="+data.RESPONSE_BY+"&RESPONSE_TIME="+data.RESPONSE_TIME+"&EVENT="+data.EVENT)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Rescan Request Failed"
            }
        })
}

export const UseUpdateDocStatus = async (data) => {
    return await instance.put("/drJob/updatestatusbydraccept?&SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EditIndex Request Failed"
            }
        })
}


export const getSroCode = async (data) => {
    return await instance.get("/drJob/getSroCode?SR_NAME=" +data.SR_NAME)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}

export const getSroName = async (data) => {
    return await instance.get("/drJob/getsrname?SR_CD=" +data.SR_CD)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO name Request Failed"
            }
        })
}

export const saveproceedingdetails = async (data) => {
    return await instance.post("/drJob/insertProceedingDetails", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save proceeding details Fetch Failed"
            }
        })
}

export const UseSubmitSwapDocNo = async (data) => {
    return await instance.get("/assign/swapRNo?srCode=" + data.srCode + "&bookNo=" + data.bookNo  + "&ryr=" + data.ryr + "&redoctNo1=" + data.redoctNo1 + "&redoctNo2=" + data.redoctNo2 )
        .then((res: any) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Swap Fetch Failed"
            }
        })
}

export const saveproceedingdetailsreject = async (data) => {
    return await instance.post("/drJob/InsertProceedingDetailsreject", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save proceeding details Fetch Failed"
            }
        })
}

export const UseassignPositiveNumber = async (data: any) => {
    return await instance.get('/assign/assignRegularNumber?srCode=' + data.SR_CODE + '&bookNo=' + data.BOOK_NO + '&regYear=' + data.REG_YEAR)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Login process failed."
            }
        })
}

export const UseassignNegativeNumber = async (data: any) => {
    return await instance.get('/assign/assignNegativeNumber?srCode=' + data.SR_CODE + '&bookNo=' + data.BOOK_NO + '&regYear=' + data.REG_YEAR)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Login process failed."
            }
        })
}

// export const GetAccountDetails = async(regYear:any, month:any, srCode:any) =>{
//     return await instance.get(`accounts/accountDetails?regYear=${regYear}&month=${month}&srCode=${srCode}`)
//     .then((res) => { return res.data })
//     .catch(e => {
//         return {
//             status: false,
//             message: e.message ? e.message : "AccountReport Fetch Failed"
//         }
//     })
// }


export const getDeficitDetailsData = async (data: any) => {
    return await instance.get('/cash/getDeficitDetails?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

export const deleteDeficitDetailsData = async (data: any) => {
    return await instance.delete('/cash/deleteDeficitDetails?SR_CODE=' + data.SR_CODE + '&BOOK_NO=' + data.BOOK_NO + '&RYEAR=' + data.RYEAR + '&RDOCT_NO=' + data.RDOCT_NO + '&FLAG=' + data.FLAG)        
    .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

export const getDocsDetailsData = async (data: any) => {
   return await instance.get('/cash/getDocsDetails?SR_CODE=' + data.SR_CODE + '&BOOK_NO=' + data.BOOK_NO + '&RYEAR=' + data.RYEAR + '&RDOCT_NO=' + data.RDOCT_NO)
       .then(res => res.data)
       .catch(e => {
           return {
               status: false,
               message: e.message ? e.message : "Document Details Fetch Failed"
           }
       })
}

export const insertDeficitDetailsData = async (data: any) => {
    try {
        const response = await instance.post('/cash/addDeficitDetails', data);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            const errorMessage = error.response.data.message;
            if (errorMessage.includes('ORA-00001: unique constraint')) {
                return {
                    status : false,
                    message : 'Data already Exists'
                }
            }
            return {
                status: false,
                message: errorMessage
            };
        } else {
            // Handle other errors
            console.error('Error:', error);
            return {
                status: false,
                message: "Insert Document Fetch Failed"
            };
        }
    }
};



export const Userefusalrepresent = async (data: any) => {
    return await instance.get('/refuseDoc/refuseDocrepresent?srCode=' + data.SR_CODE + '&bookNo=' + data.BOOK_NO + '&doctNo=' + data.DOCT_NO + '&regYear=' + data.REG_YEAR + '&scheduleNo=' + data.SCHEDULE_NO + '&refuseType=' + data.REFUSE_TYPE + '&refuseBy=' + data.REFUSE_BY + '&refuseDueTo=' + data.REFUSE_DUETO + '&dr_pr_no=' + data.DR_PR_NO + '&dr_pr_dt=' + data.DR_PR_DT)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refusal data getting failed."
            }
        })
}

export const UseGetRefuseDetails = async (data) => {
    return await instance.get("/refuseDoc/refuseDoc?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&doctNo=" + data.doctNo + "&regYear=" + data.regYear  + "&scheduleNo=" + data.scheduleNo + "&refuseType=" + data.refuseType + "&refuseBy=" + data.refuseBy + "&refuseDueTo=" + data.refuseDueTo )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })
}

export const UseGetrefusecertificateDetails = async (data) => {
    return await instance.get("/refuseDoc/generateDocument?BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR + "&SR_CODE=" + data.SR_CODE  )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })

}


export const UseGetCoordinates = async (data) => {
    return await instance.get("/refuseDoc/getcoordinatesdata?BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR + "&SR_CODE=" + data.SR_CODE + "&NAME="+data.NAME )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })

}

export const pendingesignlist = async (data) => {
    return await instance.get("/refuseDoc/pendingesignlist?BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR + "&SR_CODE=" + data.SR_CODE + "&esignstatus="+data.esignstatus )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })
}


export const previewPDF = async (data) => {
    return await instance.get("/refuseDoc/pdfpreview?BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR + "&SR_CODE=" + data.SR_CODE + "&esignstatus="+data.esignstatus , {responseType : 'blob'})
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })
}

// export const saverescandata = async (data) => {
//     return await instance.post("/drJob/InsertRescanData", data)
//     .then((res) => { return res.data })
//     .catch(e => {
//         return {
//             status: false,
//             message: e.message ? e.message : "save Rescan details Fetch Failed"
//         }
//     })
// }

// export const UpdateRescan = async (data) => {
//     return await instance.put("/drJob/updatestatusbysro?SR_CODE="+data.SR_CODE+"&BOOK_NO="+data.BOOK_NO+"&RDOCT_NO="+data.RDOCT_NO+"&REG_YEAR="+data.REG_YEAR+"&STATUS="+data.STATUS+"&REQUEST_REASONS="+data.REQUEST_REASONS+"&EVENT="+data.EVENT)
//     .then((res) => { return res.data })
//     .catch(e => {
//         return {
//             status: false,
//             message: e.message ? e.message : "Rescan Request Failed" 
//         }
//     })
// }
    export const getRescanmodule= async (data: any) => {
        return await instance.get('/drJob/getSroJobStatus?SR_CODE=' + data.SR_CODE + '&EVENT=' + data.EVENT)
            .then(res => res.data)
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Rescan failed..."
                }
            })
    }
    
export const UseGetPendingDetails = async (data) => {
    return await instance.get("/refuseDoc/getrdoctnoPendingNo?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Pending Details Fetch Failed"
            }
        })
}


export const UseGetDRAcceptedVillagesList = async (data) => {
    return await instance.get("/prohibitedProperty/getListVillagesRDRAC" + data.type + "?srCode=" + data.sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })
}



export const UseGetMVForm3Data = async (data) => {
    return await instance.get("/mvRevision/getForm3Data?sro_code=" + data.SRO_CODE + "&rev_vill_code=" + data.REV_VILL_CODE + "&classification=" + data.CLASSIFICATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


export const UseUpdateForm3Data = async (data) => {
    return await instance.put("/mvRevision/updateForm3Data", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Update Request Process Failed"
            }
        })
}


export const UseDeleteForm3Data = async (data) => {
    return await instance.post("/mvRevision/deleteForm3Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Delete Request Process Failed"
            }
        })
}

export const sendMVForm3Data = async (data) => {
    return await instance.post("/mvRevision/addForm3Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const UseGetMVForm4Data = async (data) => {
    return await instance.get("/mvRevision/getForm4Data?sro_code=" + data.SRO_CODE + "&rev_vill_code=" + data.REV_VILL_CODE + "&classification=" + data.CLASSIFICATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UseUpdateMVForm4Data = async (data) => {
    return await instance.put("/mvRevision/updateForm4Data", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Update Request Process Failed"
            }
        })

}

export const UseDeleteMVForm4Data = async (data) => {
    return await instance.post("/mvRevision/deleteForm4Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Delete Request Process Failed"
            }
        })
}

export const sendMVForm4Data = async (data) => {
    return await instance.post("/mvRevision/addForm4Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const UseGetMVForm1Data = async (data) => {
    return await instance.get("/mvRevision/getForm1Data?sro_code=" + data.SRO_CODE + "&habitation=" + data.HAB_CODE + "&ward_no=" + data.WARD_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UseUpdateMVForm1Data = async (data) => {
    return await instance.put("/mvRevision/updateForm1Data", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Update Request Process Failed"
            }
        })

}

export const UseDeleteMVForm1Data = async (data) => {
    return await instance.post("/mvRevision/deleteForm1Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Delete Request Process Failed"
            }
        })
}

export const sendMVForm1Data = async (data) => {
    return await instance.post("/mvRevision/addForm1Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            if (e.response?.data?.message?.includes("ORA-02291")) {
                return {
                    status: false,
                    message: "Entered data does not match the jurisdiction data. Please add the jurisdiction first."
                };
            }
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const UseGetMVForm2Data = async (data) => {
    return await instance.get("/mvRevision/getForm2Data?sro_code=" + data.SRO_CODE + "&habitation=" + data.HAB_CODE + "&ward_no=" + data.WARD_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UseUpdateMVForm2Data = async (data) => {
    return await instance.put("/mvRevision/updateForm2Data", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Update Request Process Failed"
            }
        })

}

export const UseDeleteMVForm2Data = async (data) => {
    return await instance.post("/mvRevision/deleteForm2Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Delete Request Process Failed"
            }
        })
}

export const sendMVForm2Data = async (data) => {
    return await instance.post("/mvRevision/addForm2Data", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            if (e.response?.data?.message?.includes("ORA-02291")) {
                return {
                    status: false,
                    message: "Entered data does not match the jurisdiction data. Please add the jurisdiction first."
                };
            }
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const UseGetMVJurisdictionList = async (data) => {
    return await instance.get("/mvRevision/getServeyNo?sro_code=" + data.SRO_CODE + "&vill_code=" + data.VILL_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Jurisdiction Request Failed"
            }
        })
}

export const sendMVJurisdictiopnData = async (data) => {
    return await instance.post("/mvRevision/insertServeyNo", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Jurisdiction List Process Failed"
            }
        })
}

export const UseDeleteMVJurisdictionData = async (data) => {
    return await instance.post("/mvRevision/deleteServeyNo", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Jurisdiction Delete Request Process Failed"
            }
        })
}

export const UseGetMVALLClassifications = async () => {
    return await instance.get("/mvRevision/getAreaClass")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UseGetMVALLLocalBodyList = async () => {
    return await instance.get("/mvRevision/getLocalBodyDirData")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UseGetMVALLHabitationsList = async (ID) => {
    return await instance.get("/mvRevision/getHabitations?sro_code=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Habitation Value Failed"
            }
        })
}


export const sendMarketValueEnableRequestData = async (data) => {
    return await instance.post("/mvRevision/sendEnableRequest", data)
        .then((response) => {
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const makeEffectiveRequestSRO = async (data) => {
    return await instance.post("/mvRevision/makeEffectiveRequest", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}


export const getMakeEffectiveRequestBySro = async (ID) => {
    return await instance.get("/mvRevision/getMakeEffectiveRequestBySro?DR_CD=" + ID ) 
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const approveMarketValueEnableRequestData = async (data) => {
    return await instance.post("/mvRevision/updateMvRevisionReq", data)
        .then((response) => {
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}
export const makeEffectiveFinalDRApprove = async (data) => {
    return await instance.put("/mvRevision/makeEffectiveFinalDRApprove", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Enable Request Process Failed"
            }
        })
}

export const UseGetMVRequestList = async (ID) => {
    return await instance.get("/mvRevision/getMvRequestList?SR_CODE=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


export const UseGetSurveyNoList = async (data) => {
    return await instance.get("/mvRevision/getSurveyNo?VILL_CODE=" + data.VILLAGE_CODE + '&NATURE=' + data.NATURE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Survey No List Request Failed"
            }
        })
}


export const UseGetReportsData= async (data) => {
    return await instance.get("/mvRevision/getPdfGenerateDataForm" + data.FORMNUMBER + "?SRO_CODE=" + data.SRO_CODE + "&VILLAGE_CODE=" + data.VILLAGE_CODE + "&SNO_DNO=" + data.SNO_DNO )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })

}

export const UseGetReportsPDF= async (data) => {
    return await instance.get("/mvRevision/getPdfGenerateForm" + data.FORMNUMBER + "?SRO_CODE=" + data.SRO_CODE + "&VILLAGE_CODE=" + data.VILLAGE_CODE + "&FILTER=" + data.FILTER + "&SNO_DNO=" + data.SNO_DNO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })
}

export const UseGetVillagebySRO1 = async (data) => {
    return await instance.get("/prohibitedProperty/getListVillages" + data.type + "?srCode=" + data.sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })
}




export const UsegetPdfreceipt = async (data) => {
    return await instance.get("/cash/getPdfreceipt?SR_CODE=" + data.SR_CODE + '&C_RECEIPT_NO=' + data.C_RECEIPT_NO + '&REG_YEAR=' + data.REG_YEAR + '&EMPL_NAME=' + data.EMPL_NAME)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Receipt PDF Generation Request Failed"
            }
        })
}
export const UseMVGetVillagebySRO = async (data) => {
    return await instance.get("/prohibitedProperty/getListVillagesMakeEffectiveReq" + data.type + "?srCode=" + data.sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "LIST OF VILLAGES UNDER SR URBAN Fetch Failed"
            }
        })
}

export const UseGetMVRequestListSRO = async (ID) => {
    return await instance.get("/mvRevision/getMvRequestsStatus?SR_CODE=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const getMakeEffectiveRequestStatusSRO = async (ID) => {
    return await instance.get("/mvRevision/getMakeEffectiveRequestBySroStatus?SR_CODE=" + ID ) 
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}    
    
    export const UsegetRdocstatus = async (data) => {
        return await instance.get("/refuseDoc/getRdocstatus?BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR + "&SR_CODE=" + data.SR_CODE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DOC_RCOR STATUS Fetch Failed"
            }
        })
}

export const UseGetSurveyNoAccordtoJuriAdded = async (data) => {
    return await instance.get("/mvRevision/getSurveyNoAccordtoJuriAdded?SR_CODE=" + data.SRO_CODE + "&VILL_CODE=" + data.VILL_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


export const UseGetMoveToAssign = async (data) => {
    return await instance.get("/srolist/getCheckcs?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&REG_YEAR=" + data.REG_YEAR + "&DOCT_NO=" + data.DOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CertifiedCopy Datails Fetch Failed"
            }
        })
}
 
 
export const moveToAssign = async (data) => {
    return await instance.post("/srolist/generateNewAppid", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', 'Move to assign failed')
            }
        })
}

export const getLPMCheck = async (data) => {
    return await instance.get("/mvRevision/getLpmCheck?VILL_CODE=" + data.VILL_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


export const saveAuditCash = async (data) => {
  return await instance.post("/cash/saveAuditCash", data)
      .then((res) => { return res.data })
      .catch(e => {
          return {
              status: false,
              message: e.message ? e.message : "Save Audit Cash Request Failed"
          }
      })
}
 
 
export const getMajorData = async (data) => {
  return await instance.get("/cash/getMajorDetails?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO)
      .then((res) => { return res.data })
      .catch(e => {
          return {
              status: false,
              message: e.message ? e.message : "Save Audit Cash Request Failed"
          }
      })
}


export const UseGetCGIEmployeeId = async () => {
    return await instance.get("/emp/getEmployeesCIG")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}


 
 
export const UseSaveDetail = async (data: any) => {
    try {
        const response = await instance.post("/emp/deptLogin", data);
        return response.data;
    } catch (error) {
        console.error("Error occurred while making the request:", error);
        throw error; // Rethrow the error to be caught by the caller
    }
}


 
export const GetDepartmentuserloginStatus = async () => {
    return await instance.get("/emp/getDept")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SroJobStatus Request Failed"
            }
        })
}

 
 
export const UseDeleteRow = async (data) => {
    return await instance.delete('/emp/deleteAT?AGENCY_NAME=' + data.AGENCY_NAME)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Prohibition Property has not been Deleted"
            }
        })
}
 


 
export const getTopNDocumentsDetailData = async (data) => {
    return await instance.get("/misHandle/getTopNDocumentsDetails?SR_CODE=" + data.SR_CODE + "&FROM_DATE=" + data.FROM_DATE + "&TO_DATE=" + data.TO_DATE + "&ROWS=" + data.ROWS)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}



export const getTopNDocumentsData = async (data) => {
    return await instance.get("/misHandle/getTopNDocuments?DR_CD=" + data.DR_CD + "&FROM_DATE=" + data.FROM_DATE + "&TO_DATE=" + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}



export const getSelectedDocumentDetails = async (data) => {
    return await instance.get("/misHandle/getSelectedDocumentDetails?SR_CODE=" + data.SR_CODE + "&RDOCT_NO=" + data.RDOCT_NO + "&REG_YEAR=" + data.RYEAR + "&BOOK_NO=" + data.BOOK_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


 

export const getPdfDocumentDetails = async (data) => {
    return await instance.get(`misHandle/documentdetailsReport?SR_CODE=${data.SR_CODE}&fromDate=${data.fromDate}&toDate=${data.toDate}&orderBy=${data.orderBy}&entryMode=${data.entryMode}&docNature=${data.docNature}&feevalue=${data.feevalue}&n_type=${data.regn_type}&amount=${data.amount}&docType=${data.docType}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}



export const getDocnature = async () => {
    return await instance.get(`misHandle/getnatureofdoclist`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}


export const GetAccountBDetails = async (data: any) => {
    return await instance.get('/accounts/reportB?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Account Reports B details Fetch Failed"
            }
        })
}

export const GetAccountHDetails = async (data: any) => {
    return await instance.get('/accounts/reportH?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Account Reports H details Fetch Failed"
            }
        })
}

export const GetminuteReport = async (data: any) => {
    return await instance.get('/accounts/minuteReport?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
    .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "minuteReport details Fetch Failed"
            }
        })
}

export const GetAccountADetailsA = async (data: any) => {
    return await instance.get('/accounts/reportA?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Account Reports A details Fetch Failed"
            }
        })
}

export const GetAccountDetails = async (data: any) => {
    return await instance.get('/accounts/reportG?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save Rescan details Fetch Failed"
            }
        })
}

export const GetAccountDDetails = async (data: any) => {
    return await instance.get('/accounts/reportD?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Account Reports D details Fetch Failed"
            }
        })
}

export const GetAccountCDetails = async (data: any) => {
    return await instance.get('/accounts/reportC?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "account details Fetch Failed"
            }
        })
}




export const getDistrictDetails = async () => {
    return await instance.get('form/districtDetails')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getSRODetailsAPI = async (data: any) => {
    return await instance.get(`/form/sroDetails?DR_CD=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getVillageDetailsAPI = async (data: any) => {
    return await instance.get(`/form/getVillageList?SR_CODE=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getForm1Details = async (data: any,  vCode: any) => {
    return await instance.get(`/form/getForm1Details?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getMVURBANFORM1PdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getMVURBANFORM1PdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getMVURBANFORM2PdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getMVURBANFORM2PdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getMVRURALFORM4PdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getMVRURALFORM4PdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getMVRURALFORM3PdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getMVRURALFORM3PdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getForm2Details = async (data: any,  vCode: any) => {
    return await instance.get(`/form/getForm2Details?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getForm3Details = async (data: any, vCode: any) => {
    return await instance.get(`/form/getForm3Details?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getForm4Details = async (data: any, vCode: any) => {
    return await instance.get(`/form/getForm4Details?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getUrbanProhibDetails = async (data: any, vCode: any) => {
    return await instance.get(`/form/getUrbanProhibDetails?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getURBANProhbPdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getURBANProhbPdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getRURALProhbPdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getRURALProhbPdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
 
export const getRuralProhibDetails = async (data: any, vCode: any) => {
    return await instance.get(`/form/getRuralProhibDetails?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}


//AM CFMS
export const getAMChallanDetails = async (challanaNo: any) => {
    try {
        const encChallana = CryptoJS.AES.encrypt(challanaNo, cryptoKeys).toString();
        const Challandesk = axios.create({ baseURL: process.env.CFMS_URL, });
        const response = await Challandesk.post('/igrs-utility-ms/getAltrationMemoChallanDetailsByChallanNumber',
            { challanNumber: encChallana }
        );
        if (response.data.status === 'Success') {
            return response.data;
        } else {
            throw new Error(response.data.message);
        }
    } catch (error) {
        console.error('Error fetching challan details:', error);
        throw error;
    }
};

export const useAMPostChallan = async (challanNumber: any) => {
    try {
        const encryptedChallan = CryptoJS.AES.encrypt(challanNumber, cryptoKeys).toString();
        const Challandesk = axios.create({ baseURL: process.env.CFMS_URL, });
        const response = await Challandesk.post('/igrs-utility-ms/syncAltrationMemoChallanDetailsByChallanNumber', {
            challanNumber: encryptedChallan,});
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error.message ? error.message : 'Challan Details Fetch Failed',
        };
    }
};


//DR(AUDIT)


export const addAuditdata = async (data) => {
    return await instance.post("/audit/auditPlan", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit post  Details  Failed"
            }
        })
}

export const getAuditDeatils = async (DR: any, SR_CODE: any, DIG_CD: any) => {

    return await instance.get("/audit/getAuditPlanDetails?DR_CD=" + DR + '&SR_CODE=' + SR_CODE + "&DIG_CODE=" + DIG_CD)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit get details  Failed"
            }
        })
}

export const getDigAuditSchudleview = async () => {

    return await instance.get("/audit/getDigAuditschuduleDetails")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Dig schdule data not found"
            }
        })
}
export const DeleteAuditdetails = async (data) => {
    return await instance.delete('/audit/auditplandelete?SR_CODE=' + data.SR_CODE + '&IAR_NUMBER=' + `${data.IAR_NUMBER}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Audit details deleted successfully"
            }
        })
}
export const getpartydetailsdata = async (data) => {

    return await instance.get("/assign/getPartyDetails?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit getparty details  Failed"
            }
        })
}
export const getPartypropertyDetails = async (data) => {

    return await instance.get("/assign/getPropertyDetails?srCode=" + data.srCode + "&bookNo=" + data.bookNo + "&docNo=" + data.docNo + "&regYear=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit getproperty details  Failed"
            }
        })
}

export const getAuditDrlist = async (DR: any) => {
    return await instance.get("/audit/getEmployeesDR?dR=" + DR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit DR employees details  Failed"
            }
        })
}

export const getAuditCashDetails = async (data) => {
    return await instance.get("/audit/getAuditCashDetails?SR_CODE=" + data.srCode + "&BOOK_NO=" + data.bookNo + "&DOCT_NO=" + data.docNo + "&REG_YEAR=" + data.regYear)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit cashdetails list Failed"
            }
        })
}
export const getAuditRemarkDeatls = async (data) => {
    return await instance.get("/audit/getAuditRemarksDetails?SR_CODE=" + data.SR_CODE + "&IAR_NUMBER=" + data.IAR_NUMBER)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit cashdetails list Failed"
            }
        })
}

export const AddRemarksByDR = async (data) => {


    return await instance.post("/audit/auditRemarks", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "add Remarks by DR Details  Failed"
            }
        })
}
export const updateAuditRemarks = async (data) => {
    // return await instance.put("/audit/updateAuditRemarks?SR_REMARKS=" + data.DR_REMARKS_2 + "&SR_CODE=" + data.SR_CODE + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR +"&BOOK_NO=" + data.BOOK_NO +"&SR_REMARKS_BY=" + data.DR_REMARKS_2_BY + "&AUDIT_FILE_2=" + data.auditFile2 + "&DR_REMARKS_2=" + data.DR_REMARKS_2 + "&DR_REMARKS_2_BY=" + data.DR_REMARKS_2_BY + "&DIG_FINAL_ORDER=" + data.DIG_FINAL_ORDER + '&SR_FILE_DESCRIPTION=' + data.SR_FILE_DESCRIPTION + '&DR_FILE_DESCRIPTION=' + data.DR_FILE_DESCRIPTION)
    return await instance.put("/audit/updateAuditRemarks", data)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "update Audit remarks Failed"
            }
        })
}
export const updateAuditRemarks1 = async (data) => {

    return await instance.put("/audit/updateAuditRemarks1", data)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "update Audit remarks Failed"
            }
        })
}
export const updateDIGAuditRemarksDetails = async (data) => {

    return await instance.put("/audit/updateDIGAuditRemarksDetails", data)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "update Audit remarks Failed"
            }
        })
}
export const UseGetCCAudit = async (data) => {
    return await instance.get("/audit/getAuditdocument?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&REG_YEAR=" + data.REG_YEAR + "&DOCT_NO=" + data.DOCT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "CertifiedCopy Datails Fetch Failed"
            }
        })
}

export const getDiglist = async () => {
    return await instance.get("/audit/getDIGLocations")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DIG List Fecth Failed "
            }
        })
}

export const getEmployeesDIG = async (DIG) => {
    return await instance.get("/audit/getEmployeesDIG?DIG=" + DIG)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DIG EMP List Failed"
            }
        })
}


export const getDIGiardetails = async (DIG) => {
    return await instance.get("/audit/getDIGiarDetails?DIG_CODE=" + DIG)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DIG EMP List Failed"
            }
        })
}

export const getTopNdocuments = async (data) => {
    return await instance.get("/misHandle/getTopNDocuments?FROM_DATE=" + data.fromdate + "&TO_DATE=" + data.todate + "&SR_CODE=" + data.sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "TOP N DOCUMENTS DETAILS FECTH FAILED"
            }
        })
}
export const getAuditTopNDocumentsDetailData = async (data) => {
    return await instance.get("/misHandle/getTopNDocumentsDetails?FROM_DATE=" + data.FROM_DATE + "&TO_DATE=" + data.TO_DATE + "&SR_CODE=" + data.SR_CODE + "&ROWS=" + data.ROWS)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "TOP N DOCUMENTS DETAILS FECTH FAILED"
            }
        })
}
export const getTopNselecteddocument = async (data) => {
    return await instance.get("/misHandle/getSelectedDocumentDetails?SR_CODE=" + data.SR_CODE + "&RDOCT_NO=" + data.RDOCT_NO + "&REG_YEAR=" + data.RYEAR + "&BOOK_NO=" + data.BOOK_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "TOP N SELECTED DOCUMENTS DETAILS FECTH FAILED"
            }
        })
}
export const getAuditPDFplanreport = async (data) => {
    const { DR_CD, IAR_NUMBER } = data;
    return await instance.get(`/audit/getAuditPdfGenerate?DR_CD=${DR_CD}&IAR_NUMBER=${IAR_NUMBER}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Get audit plan PDF report failed "
            };
        });
}
export const getAuditMarketvaluedetails = async (data) => {
    return await instance.put("/audit/dutyCalculator", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Audit Marketvalue details not found"
            }
        })
}

export const getBycriteriaData = async (data) => {
    return await instance.get("/audit/getIndexByCriteriaReport?srocode=" + data.srocode + "&natureCode=" + data.natureCode + "&landType=" + data.landType + "&landCode=" + data.landCode + "&fromCharge=" + data.fromCharge + "&toCharge=" + data.toCharge + "&locCode=" + data.locCode + "&ward=" + data.ward + "&blockno=" + data.blockno + "&fromDate=" + data.fromDate + "&toDate=" + data.toDate + "&villCode=" + data.villCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "By Criteria Request Failed"
            }
        })
}
export const getNaturedoclistData = async (data) => {
    return await instance.get("/audit/getNatureDocumentsList?TRAN_MAJ_CODE=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "nature document Request Failed"
            }
        })
}
export const getMiscashdetails = async (data) => {
    return await instance.get("/audit/getMISAuditDetails?SR_CODE=" + data.SR_CODE + "&DOCT_NO=" + data.DOCT_NO + "&BOOK_NO=" + data.BOOK_NO + "&REG_YEAR=" + data.REG_YEAR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Mic cash details fetch failed  "
            }
        })
}



export const updateFinalSubmit = async (data) => {

    return await instance.put("/audit/getAuditRemarksStatus", data)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Submit Fail"
            }
        })
}



export const getAuditPdfreceipt = async (data) => {
    return await instance.get("/audit/getPdfreceipt?SR_CODE=" + data.SR_CODE + '&C_RECEIPT_NO=' + data.C_RECEIPT_NO + '&REG_YEAR=' + data.REG_YEAR + '&BOOK_NO=' + data.BOOK_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Receipt PDF Generation Request Failed"
            }
        })
}
export const getAuditDIGFinalOrderPdfreceipt = async (data) => {
    return await instance.get("/audit/getAuditDigfinalReport?SR_CODE=" + data.SR_CODE + '&IAR_NUMBER=' + data.IAR_NUMBER)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Receipt PDF Generation Request Failed"
            }
        })
}
export const getAuditFinalsubmitPdf = async (data) => {
    return await instance.get("/audit/genarateAuditRevieworder?&IAR_NUMBER=" + data.IAR_NUMBER)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Receipt PDF Generation Request Failed"
            }
        })
}
export const updateDIGmiscverifed = async (data) => {
    return await instance.put("/audit/getAuditRemarksStatus", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Submit Fail"
            }
        })
}


//MIN

export const UseGetSearchDocDetails = async (data: any) => {
    return await instance.post('/nameSeach/getNameSearchStatementBySelectedData', data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Search details Fetch Failed"
            }
        })
}

export const UseCallGetSearchParty = async (data: any) => {
    return await instance.post('/nameSeach/getNameSearchPartiesDataListByData', data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Search details Fetch Failed"
            }
        })
}

export const UseGetSROSearchResultDetails = async (data: any) => {
    return await instance.post('/nameSeach/getNameSearchSROCountByData', data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Search details Fetch Failed"
            }
        })
}

export const UseGetSearchResultCount = async (data: any) => {
    return await instance.post('/nameSeach/getNameSearchCountByData', data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Search details Fetch Failed"
            }
        })
}

export const getNameSearchDistrictDetails = async () => {
    return await instance.get('/nameSeach/districtDetails')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const getNameSearchSRODetailsByData = async (data: any) => {
    return await instance.get(`/nameSeach/sroDetails?DR_CD=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const UseUpdatePropertyDetails = async (data) => {
    return await instance.put("/updatedocument/updateTransched", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Property Details Update Failed"
            }
        })
}
 
 
export const UseUpdateDocParty = async (data) => {
    return await instance.put("/updatedocument/updateTranEC", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Details Update Failed"
            }
        })
}

//Public Note

export const publicNote = async (data) => {
    return await instance.put(`/srolist/scroll?NOTE=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Note Updation Failed"
            }
        })
}

export const getScrollText = async () => {
    return await instance.get('/srolist/getText')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Text Fetch Failed"
            }
        })
}


//TDALLOCATION

export const getTDAllocationDetails = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport1?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldown = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport2?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDF = async (data: any) => {
    return await instance.get('/tdAllocations/getReport1PdfGenerate1?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDF = async (data: any) => {
    return await instance.get('/tdAllocations/getReport1PdfGenerate2?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsA = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport1A?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownA = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport2A?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFA = async (data: any) => {
    console.log(data.docType, "prem");
 
    return await instance.get('/tdAllocations/getReport1PdfGenerate1A?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFA = async (data: any) => {
    return await instance.get('/tdAllocations/getReport1PdfGenerate2A?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsB = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport1B?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownB = async (data: any) => {
    return await instance.get('/tdAllocations/getTdAllocationReport2B?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFB = async (data: any) => {
    return await instance.get('/tdAllocations/getReport1PdfGenerate1B?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFB = async (data: any) => {
    return await instance.get('/tdAllocations/getReport1PdfGenerate2B?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsC = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormC?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownC = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2C?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFC = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1C?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFC = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2C?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsD = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormD?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownD = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2D?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFD = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1D?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFD = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2D?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsE = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormE?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownE = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2E?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFE = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1E?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFE = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2E?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsF = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormF?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownF = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2F?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFF = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1F?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFF = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2F?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsG = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormG?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownG = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2G?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFG = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1G?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFG = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2G?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsH = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormH?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownH = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2H?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFH = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1H?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFH = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2H?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsI = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormI?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownI = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2I?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFI = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1I?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFI = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2I?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsJ = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormJ?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownJ = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2J?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFJ = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1J?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFJ = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2J?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsK = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormK?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownK = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2K?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFK = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1K?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFK = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2K?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsL = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormL?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownL = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2L?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFL = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1L?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFL = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2L?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsM = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormM?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownM = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2M?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFM = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1M?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFM = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2M?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsN = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormN?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownN = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2N?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFN = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1N?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFN = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2N?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsO = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportFormO?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDetailsDrilldownO = async (data: any) => {
    return await instance.get('/tdAllocations/tdAllocationReportForm2O?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationPDFO = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm1O?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
 
export const getTDAllocationDrillPDFO = async (data: any) => {
    return await instance.get('/tdAllocations/report1PdfGenerateForm2O?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE + '&docType=' + data.docType + '&LOCAL_BODY=' + data.LOCAL_BODY_NAME)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}


// stampname
export const getStampDetails = async () => {
    return await instance.get('/stamp/stampNames')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//stampname based category denomination type
export const getcategoryDetails = async (data: any) => {

    return await instance.get(`/stamp/stampCatTypeDeno?CODE=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//denomination based on type 
export const getdenominationDetails = async (data: any) => {

    return await instance.get(`/stamp/getstampDeno?CODE=${data}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//register entry with serial number
export const sendStampData = async (data) => {
    return await instance.post("/stamp/nodalEntryRegisterEntrywithS", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stamp Request Process Failed"
            }
        })
}
//register entry without serial number
export const sendStampDatawithoutSerialno = async (data) => {
    return await instance.post("/stamp/nodalEntryRegisterEntrywithoutS", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stamp Request Process Failed"
            }
        })
}

//Nodal distribution with serial number
export const sendStampDistributionwithSerialno = async (data) => {
    return await instance.post("/stamp/nodalDistriwithS", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stamp Request Process Failed"
            }
        })
}

//Nodal distribution without serial number
export const sendStampDistributionwithoutSerialno = async (data) => {
    return await instance.post("/stamp/nodalDistriwithoutS", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stamp Request Process Failed"
            }
        })
}

//register entry with serial number deletion(get method)
export const getnodalEntryRegisterS = async (data) => {
    return await instance.get(`/stamp/getnodalEntryRegisterS?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//register entry with serial number deletion(delete method)
export const UsemainstockserialDelete = async (data) => {
    return await instance.post(`/stamp/deletenodalEntryRegisterS`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}

//register entry without serial number deletion(get method)
export const getnodalEntryRegisterwithoutS = async (data) => {
    return await instance.get(`/stamp/getnodalEntryRegisterwithoutS?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const getAReportsPDFA = async (data: any) => {
    // return await instance.get('/accounts/getReport1PdfGenerateA?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        return await instance.post('/accounts/getReport1PdfGenerateA', data)    
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

//register entry without serial number deletion(delete method)
export const UsemainstockwithoutserialDelete = async (data) => {
    return await instance.post(`/stamp/deletenodalEntryRegisterwithoutS`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}

//register distribution with serial number deletion(get method)
export const getnodalDistributionRegisterS = async (data) => {
    return await instance.get(`/stamp/getNodalDistriwithS?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
export const getAReportsPDFB = async (data: any) => {
    return await instance.get('/accounts/getReport1PdfGenerateB?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

//register distribution with serial number deletion(delete method)
export const UseDistributionserialDelete = async (data) => {
    return await instance.post(`/stamp/deleteNodalDistriwithS`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}

//register distribuution entry without serial number deletion(get method)
export const getnodaldistributionRegisterwithoutS = async (data) => {
    return await instance.get(`/stamp/getNodalDistriwithOutS?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const getAReportsPDFC = async (data: any) => {
    return await instance.get('/accounts/getReport1PdfGenerateC?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

//register distribuution entry without serial number deletion(delete method)
export const UsedistributionwithoutserialDelete = async (data) => {
    return await instance.post(`/stamp/deleteNodalDistriwithOutS`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}

export const getAReportsPDFD = async (data: any) => {
    return await instance.get('/accounts/getReport1PdfGenerateD?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}


//get deno
export const getDeno = async (data) => {
    return await instance.get(`/stamp/getDistri?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

export const getAReportsPDFMin = async (data: any) => {
    return await instance.get('/accounts/getReport1PdfGenerateMin?SR_CODE=' + data.SR_CODE + '&FROM_DATE=' + data.FROM_DATE + '&TO_DATE=' + data.TO_DATE)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

export const getAReportsPDFG = async (data: any) => {
    return await instance.post('/accounts/getReport1PdfGenerateG', data)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}

export const getAReportsPDFH = async (data: any) => {
    return await instance.post('/accounts/getReport1PdfGenerateH', data)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Data Fetch Failed"
            }
        })
}
export const updateDIGAuditcashdetails = async (data) => {
    return await instance.put("/audit/updateDIGAuditMISCashdetails", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
//drnonserialNoDelition
export const getdrnonserialnoDelitaion = async (data) => {
    return await instance.get(`/stamp/getDistriWithoutSerial?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE +'&TO_OFFICE=' + data.TO_OFFICE +'&DENOMINATION=' + data.DENOMINATION + '&STAMP_CODE=' + data.STAMP_CODE)
    .then((res) => {
 	return res.data
 	})
         .catch(e => {
                 return { status: false,
                 message: e.message ? e.message : "Scanned Fetch Failed"
             }
         })
 }

export const updateDeficitDetailsData = async (data) => {
    return await instance.put("/cash/updateDeficitDetails", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//get deno in serial distribution delete
export const getNodalDistri = async (data) => {
    return await instance.get(`/stamp/getNodalDistri?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//get deno without in serial distribution delete
export const getNodalwithoutDistri = async (data) => {
    return await instance.get(`/stamp/getNodalDistriWithoutSerial?RECEIVED_DATE=` + data.RECEIVED_DATE + '&DENOMINATION=' + data.DENOMINATION + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&STAMP_CODE=' + data.STAMP_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}



//District from date
export const getNodalDistrifromdate = async (data) => {
    return await instance.get(`/stamp/getDistrictsAsperdiststamps?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//District from date without serial no
export const getNodalDistrifromdatewithoutserial = async (data) => {
    return await instance.get(`/stamp/getDistrictsAsperdiststampsout?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//Balance Stamp with serial no
export const getbalancestampsforwithserail = async (data) => {
    return await instance.get(`/stamp/getbalancestampsforwithserail?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&CATEGORY=' + data.CATEGORY + '&TYPE=' + data.TYPE + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}


//get venderdeatils at sro  
export const usegetVenderlist = async (data) => {
    return await instance.get(`/stamp/getVenderlist?FROM_OFFICE=` + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Vender list getting failed"
            }
        })
}

//Balance Stamp without serial no
export const getbalancestampsforwithOutserail = async (data) => {
    return await instance.get(`/stamp/getbalancestampsforwithOutserail?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&CATEGORY=' + data.CATEGORY + '&TYPE=' + data.TYPE + '&STAMP_CODE=' + data.STAMP_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//Sro citizen serial no distribution 
export const usepostCitizenSerialNuberDis = async (data) => {
    return await instance.post(`/stamp/SroCitizenDistri`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {

                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//getSrosAsperdiststamps

export const usegetSrosAsperdiststamps = async (data) => {
    return await instance.get(`/stamp/getSrosAsperdiststamps?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
//getsroWthout serial no deletion

//getDistriWithoutSerial
export const usegetWithoutSerialNuDeletion = async (data) => {
    return await instance.get(`/stamp/getDistriWithoutSerial?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//getvenderlist for DR
export const usegetVenderlistforDr = async (data) => {
    return await instance.get(`/stamp/getVenderlistforDr?DR_CD=` + data.DR_CD + '&SR_CD=' + data.SR_CD)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}

//get box and main deatils 
export const usegetBoxandMaindeatils = async (data) => {
    return await instance.get(`/stamp/getboxmainfromtoforwithserail?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&CATEGORY=' + data.CATEGORY + '&TYPE=' + data.TYPE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}

//get from Stamps data To  all data

export const usegetStampsFromdataTo = async (data) => {
    return await instance.get(`/stamp/getfromtoforwithserail?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&CATEGORY=' + data.CATEGORY + '&TYPE=' + data.TYPE + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}
//block Vender for stamp module

export const UseVenderBlock = async (data) => {
    return await instance.post(`/stamp/blockVender`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {

                message: e.message ? e.message : "Vender Block Failed"
            }
        })
}
// unblock Vender for stamp module 

export const UseVenderUnBlock = async (data) => {
    return await instance.post(`/stamp/UnblockVender`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {

                message: e.message ? e.message : "Vender UnBlock Failed"
            }
        })
}

// getBlockedVenderlistforDr for stamp module
export const UseGetBlockedVenderlist = async (data) => {
    return await instance.get(`/stamp/getBlockedVenderlistforDr?DR_CD=` + data.DR_CD + '&SR_CD=' + data.SR_CD)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}
// getNodalDistriReport
export const UsegetNodalDistriReport = async (data) => {
    return await instance.get(`/stamp/getNodalDistriReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}

// get date mainstock serial
export const getmainDate = async () => {
    return await instance.get('/stamp/getSerialMainstockDateList')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//getNodalDistriWithoutSerialReport

export const UsegetNodalDistriWithoutSerialReport = async (data) => {
    return await instance.get(`/stamp/getNodalDistriWithoutSerialReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}
// get date mainstock without serial
export const getDatemainwithoutseial = async () => {
    return await instance.get('/stamp/getNonSerialMainstockDateList')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//getDRDistriReport 

export const UsegetDRDistriReport = async (data) => {
    return await instance.get(`/stamp/getDRDistriReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}
//date for distribution delete page with serial
export const UseDistributionDateserial = async (data) => {
    return await instance.get(`/stamp/getDistributedSerialStampsDateList?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}

//getDRDistriWithoutSerialReport

export const usegetDRDistriWithoutSerialReport = async (data) => {
    return await instance.get(`/stamp/getDRDistriWithoutSerialReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getNodalDistriReport failed "
            }
        })
}
//date for distribution delete page without serial
export const UseDistributionDatewithoutserial = async (data) => {
    return await instance.get(`/stamp/getDistributedNONSerialStampsDateList?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getNodalDistriReport failed "
            }
        })
}
//get indent form detals api 

export const UsegetIndentFormFromPde = async (data) => {
    return await instance.get(`/stamp/getIndentFormFromPde?FROM_OFFICE=` + data.FROM_OFFICE + '&RECEIPT_NO=' + data.RECEIPT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getNodalDistriReport failed "
            }
        })
}

// get stampNames without seriral
export const getStampDetailswithout = async () => {
    return await instance.get('/stamp/stampNamesn')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//getSroToVenderDistri


export const getSroToVenderDistri = async (data) => {
    return await instance.get(`/stamp/getSroToVenderDistri?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}

//UsegetmainstockReport
export const UsegetmainstockReport = async (data) => {
    return await instance.get(`/stamp/getMAINSerialEntryReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}

//without serial number stock report

export const UsegetmainstockwithoutSerialReport = async (data) => {
    return await instance.get(`/stamp/getMAINEntryReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&DENOMINATION=' + data.DENOMINATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}


//get smain list
export const getBalanceSNOMAIN = async (data) => {
    return await instance.get(`/stamp/getBalanceSNOMAIN?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}

//getBlockedStampsList

export const getBlockedStampsList = async (data) => {
    return await instance.get(`/stamp/getBlockedStampsList?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getBlockedStampsList failed "

            }
        })
}
export const getBlockedStampsLists = async (data) => {
    return await instance.get(`/stamp/getBlockedStampsLists?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getBlockedStampsList failed "

            }
        })
}

//get indent from details non serial number


export const UsegetIndentFormFromPdeNONSerial = async (data) => {
    return await instance.get(`/stamp/getIndentFormFromPdeNONSerial?FROM_OFFICE=` + data.FROM_OFFICE + '&RECEIPT_NO=' + data.RECEIPT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getIndentFormFromPdeNONSerial failed "
            }
        })
}

//getIndentFormVENDER
export const usegetIndentFormVENDER = async (data) => {
    return await instance.get(`/stamp/getIndentFormVENDER?FROM_OFFICE=` + data.FROM_OFFICE + '&RECEIPT_NO=' + data.RECEIPT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getIndentFormFromPdeNONSerial failed "
            }
        })
}

//updateIndentStatus
export const UseupdateIndentStatus = async (data) => {
    return await instance.post(`/stamp/updateIndentStatus`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "updateIndentStatus failed "
            }
        })
}
//UnblockStamps
export const UseUnblockStamps = async (data) => {
    return await instance.post(`/stamp/UnblockStamps`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "updateIndentStatus failed "
            }
        })
}

//------RP----//


export const getstampavailablelist = async (data) => {
    return await instance.get(`stamp/getstampavailablelist?sr_code=${data}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

export const getstamptypelist = async (data) => {
    return await instance.get(`stamp/stamptypelist?category=${data.category}&SR_CODE=${data.SR_CODE}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}


export const getdenominationslist = async (data) => {
    return await instance.get(`stamp/denominationslist?stamp_type=${data.stamp_type}&SR_CODE=${data.SR_CODE}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}


export const getStampIndentDetails = async (data) => {
    return await instance.get("cash/getStampIndent?cfmsChallan=" + data.cfms)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

export const updateStampReceipt = async (data) => {
    return await instance.put("cash/updateStampReceipt", data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

export const getStampdetailswithApp = async (data) => {
    return await instance.get("cash/getStampdetailswithApp?REQUEST_ID=" + data.REQUEST_ID + "&SR_CODE=" + data.SR_CODE)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

export const insertStampData = async (data) => {
    return await instance.post("cash/insertStampIndent", data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

// Drilldown Denomination Balance report
export const UsebalanceDenominationReport = async (data) => {
    return await instance.get(`/stamp/getBalanceSerilaStampsReport2?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}


// Drilldown2 serial Balance report
export const UsebalanceMainserialnoReport = async (data) => {
    return await instance.get(`/stamp/getBalanceSerilaStampsReport3?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&SNO_MAIN=' + data.SNO_MAIN + '&BUNDLE_NO=' + data.BUNDLE_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "

            }
        })
}

//serial partial deletion

export const UseDistributionserialPartialDelete = async (data) => {
    return await instance.post(`/stamp/partialRevertBack`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}
//AUDIT MODULE UPDATE STATUS API 

export const updateAuditplanstatus = async (data) => {
    return await instance.put("/audit/Updateauditplanstatus", data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

// 
export const getSroToVenderDistriReport = async (data) => {
    return await instance.get(`/stamp/getSroToVenderDistriReport?fromDate=` + data.fromDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&toDate=' + data.toDate + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}


export const CheckVendor = async (data) => {
    return await instance.get(`/cash/getVendor?VENDOR_ID=` + data.VENDOR_ID + '&SR_CODE=' + data.SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}



export const UseGetNodal = async () => {
    return await instance.get("/emp/GetNodal")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

export const getSroToCitizenDistriReport = async (data) => {
    return await instance.get(`/stamp/getSroToCitizenDistriReport?fromDate=` + data.fromDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&toDate=' + data.toDate + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}

export const UsegetSroToCitizenDistriNReport = async (data) => {
    return await instance.get(`/stamp/getSroToCitizenDistriNReport?fromDate=` + data.fromDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&toDate=' + data.toDate + '&TO_OFFICE=' + data.TO_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&SNO_MAIN=' + data.SNO_MAIN)

        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}


//no serial balance report
export const UsewithoutSerialdistributionbakanceReport = async (data) => {
return await instance.get(`/stamp/getBalanceNONSerilaStampsReport?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION+ '&SR_CODE=' + data.SR_CODE)
.then((res) => { return res.data })
.catch(e => {
return {
status: false,
message: e.message ? e.message : " getNodalDistriReport failed "
 
}
})
}


export const getURBANProhbDenotifyPdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getURBANProhbDenotifyPdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const getRURALProhbDenotifyPdfGenerate = async (data: any, vCode: any) => {
    return await instance.get(`/form/getRURALProhbDenotifyPdfGenerate?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

export const getRuralProhibDenotifyDetails = async (data: any, vCode: any) => {
    return await instance.get(`/form/getRuralProhibDenotifyDetails?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
export const getUrbanProhibDenotifyDetails = async (data: any, vCode: any) => {
    return await instance.get(`/form/getUrbanProhibDenotifyDetails?SR_CODE=${data}&VILLAGE_CODE=${vCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

// get mainserial number fron box no
export const usegetmaindeatils = async (data) => {
    return await instance.get(`/stamp/getmainfromtoforwithserail?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&CATEGORY=' + data.CATEGORY + '&TYPE=' + data.TYPE + '&BUNDLE_NO=' + data.BUNDLE_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}

 //check date st stamp module
 
export const UsegetCheckdate = async (data) => {
    return await instance.get(`/stamp/Checkdate?RECEIVED_DATE=` + data.RECEIVED_DATE + '&FROM_OFFICE=' + data.FROM_OFFICE + '&CATEGORY=' + data.CATEGORY + '&DENOMINATION=' + data.DENOMINATION + '&BUNDLE_NO=' + data.BUNDLE_NO + '&TYPE=' + data.TYPE)
 
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}





export const getNotifyData = async (data, type) => {
    return await instance.get("/prohibitedProperty/" + type + "/notifyDetails?SR_CODE=" + data.SR_CODE + '&VILLAGE_CODE=' + data.VILLAGE_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
 
                message: e.message ? e.message : "Notify details Failed"
            }
        })
}
 
 
export const updateNotifyData = async (data, type) => {
    return await instance.put("/prohibitedProperty/" + type + "/update", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Update Notify Failed"
            }
        })
}
 
 
export const getExtentNotify = async (data, type) => {
    return await instance.get("/prohibitedProperty/" + type + "/getExtentnotifyDetails?SR_CODE=" + data.SR_CODE + '&VILLAGE_CODE=' + data.VILLAGE_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Notify Extent details Failed"
            }
        })
}
 
 
export const updateNotifyExtentData = async (data, type) => {
    return await instance.put("/prohibitedProperty/" + type + "/updateExtent", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Update Notify Extent Failed"
            }
        })
}



export const checkFreeHold = async (data) => {
    return await instance.get("/assign/checkfreehold?APP_ID=" + data.APP_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "check freehold Fetch Failed"
            }
        })
}


//THUMB IMPRESSION

export const Tigeneratedocument = async (data: any) => {
    return await instance.get(`/ti/generateDocument?SR_CODE=${data.SR_CODE}&BOOK_NO=${data.BOOK_NO}&REG_YEAR=${data.REG_YEAR}&DOCT_NO=${data.DOCT_NO}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Status Report Fetch Failed"
            }
        })
}
export const Tiinsertupdatedoc = async (data: any) => {
    return await instance.post(`/ti/insertTable`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Tiinsertupdatedoc Failed"
            }
        })
}

export const TiupdateRemarks = async (data: any) => {

    return await instance.get('/ti/updatePdf?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR + '&BOOK_NO=' + data.BOOK_NO + '&DOCT_NO=' + data.DOCT_NO + '&totallength=' + data.totallength + '&remarks=' + data.remarks)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Status Report Fetch Failed"
            }
        })
}

export const usegetTiupdatePdf = async (data: any) => {
    return await instance.get('/misDashboard/misprohibitedlistcount?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Status Report Fetch Failed"
            }
        })
}
export const TipdfPreview = async (data: any) => {
    return await instance.get(`/ti/pdfpreview?SR_CODE=${data.SR_CODE}&BOOK_NO=${data.BOOK_NO}&REG_YEAR=${data.REG_YEAR}&DOCT_NO=${data.DOCT_NO}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Status Report Fetch Failed"
            }
        })
}

export const getTiCoordinates = async (data: any) => {

    return await instance.get(`/ti/getCoordinatesData?SR_CODE=${data.SR_CODE}&BOOK_NO=${data.BOOK_NO}&REG_YEAR=${data.REG_YEAR}&DOCT_NO=${data.DOCT_NO}&AADHAR=${data.aadhar}&code=${data.code}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "update Audit plan successfully"
            }
        })
}

//getauditsrlist

export const usegetauditSRlist = async (DR: any) => {
    return await instance.get("/audit/getauditsrlist?dR=" + DR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO List Fetch Failed"
            }
        })
}

export const getTopSelectedDocs = async (data: any) => {
    return await instance.get('/misHandle/getTopSelectedDocumentDetails?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR + '&RDOCT_NO=' + data.RDOCT_NO + '&BOOK_NO=' + data.BOOK_NO)
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "Total Revenue Fetch Failed"
        }
    })
}

//getAuditDRList
export const useGetAuditDRList = async () => {
    return await instance.get("/audit/getAuditDRList")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

export const getauditCheckSlipData = async (obj: any) => {
    let query = '';
    let kes = Object.keys(obj);
    kes.forEach((val, index) => {
        query = query + (val + '=' + obj[val] + (index !== kes.length - 1 ? '&' : ''))
    })
    return await instance.get(`/audit/getCheckSlipReports?${query}`)
        .then(res => res.data)
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', 'Report Data not fetched'))
            }
        })
}

//lan IP
 
export const UseIprestrictAPI = async (sroCode:any) => {
    return await instance.put(`/srolist/lan?SR_CODE=${sroCode}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO Verification Failed"
            }
        })
}

export const UseSignSRO = async (data) => {
    return await instance.put("/emp/updateSRO" , data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Assign SRO Failed"
            }
        })
 
}


//get vender added aadhaar Verifyed
export const getStampAadhrOTP = async (data: any) => {
    console.log(data);
    // try{
    return await PDEInstance.post(`${process.env.AADHAR_URL2}` + "/generateOTPByAadharNumber", { "aadharNumber": data })
        .then((res) => {
            console.log(res, 'lkjhgfdsa');
            return res.data
        })
        .catch(e => {
            return { 'status': "Aadhaar api failed" }
        });
}

//get vender added aadhaar Verifyed
export const UseGetAadharDetails = async (data: any) => {
    return await axios.post(`${process.env.AADHAR_URL2}` + "/aadharEKYCWithOTP", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Update Notify Failed"
            }
        })
}

//getmethod in indentform dr and nodal
export const getstampindentdetailsinDR = async (data) => {
    return await instance.get(`/stamp/getFilledIndentRows?FROM_OFFICE=${data.FROM_OFFICE}&REQUEST_ID=${data.REQUEST_ID}`)
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "Refuse Details Fetch Failed"
        }
    })
}

//postmethod in indentform
export const poststampindentdata = async (data) => {
    return await instance.post(`/stamp/insertInternalIndentDetails`,data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

//submit indent in dr to nodal
export const submitIndent = async (data) => {
    return await instance.post(`/stamp/submitIndent`,data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

// delete indent in dr to nodal
export const deleteIndent = async (data) => {
    return await instance.post(`/stamp/deleteRow`,data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

//generate doc id in stamps
export const generateDocumentId = async (data) => {
    return await instance.get(`/stamp/generateDocumentId?sr_code=${data}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

//get drcode with srcode in indentform
export const getDRcodefromsr = async (data) => {
    return await instance.get(`/stamp/getDRcode?FROM_OFFICE=${data}`)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

// stampname in indent form
export const getStampDetailsinIndent = async () => {
    return await instance.get('/stamp/getStampForIndent')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}

//save serial distribution page api 
export const closeDistributedIndent = async (data) => {
    return await instance.post(`/stamp/closeDistributedIndent`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: get(err, 'response.data.message', 'something went wrong')
            }
        })
}

// indentform pdf in sro citizendistribution  
export const getIndentPDF = async (data) => {
    return await instance.get(`/stamp/getPdfStampsPrint?FROM_OFFICE=${data.FROM_OFFICE}&REQUEST_ID=${data.RECEIPT_NO}&DATE=${data.DATE}`)
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "Refuse Details Fetch Failed"
        }
    })
}


export const UseVendorbalanceMainserialnoReport = async (data) => {
    return await instance.get(`/stamp/getVendorBalanceSerilaStampsReport3?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION + '&SNO_MAIN=' + data.SNO_MAIN + '&BUNDLE_NO=' + data.BUNDLE_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
 
            }
        })
}

export const UsebalanceVendorDenominationReport = async (data) => {
    return await instance.get(`/stamp/getVendorBalanceSerilaStampsReport2?FROM_OFFICE=` + data.FROM_OFFICE + '&DENOMINATION=' + data.DENOMINATION)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
 
            }
        })
}

export const UseSerialdistributionbakanceReport = async (data) => {
return await instance.get(`/stamp/getBalanceSerilaStampsReport?FROM_OFFICE=` + data.FROM_OFFICE + '&SNO_MAIN=' + data.SNO_MAIN+ '&SR_CODE=' + data.SR_CODE)
.then((res) => { return res.data })
.catch(e => {
return {
status: false,
message: e.message ? e.message : " getNodalDistriReport failed "
 
}
})
}

//vendorCreation
export const vendorCreation = async (data) => {
    return await instance.post("/stamp/vendorCreation", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stampvendor Creation Request Process Failed"
            }
        })
}


export const Tipendingesignlist = async (data: any) => {
    return await instance.get('/ti/pendingesignlist?SR_CODE=' + data.SR_CODE + '&REG_YEAR=' + data.REG_YEAR + '&BOOK_NO=' + data.BOOK_NO + '&DOCT_NO=' + data.DOCT_NO + '&esignstatus=' + data.esignstatus + '&code=' + data.code)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Tipendingesignlist Failed"
            }
        })
}

export const getnoSdistributionstampIndentRequest = async (data) => {
    return await instance.get(`/stamp/getInternalNONSerialIndent?FROM_OFFICE=${data.FROM_OFFICE}&REQUEST_ID=${data.REQUEST_ID}&INDENT_FOR=${data.INDENT_FOR}`)
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "Refuse Details Fetch Failed"
        }
    })
}
 
export const getdistributionstampIndentRequest = async (data) => {
    return await instance.get(`/stamp/getInternalSerialIndent?FROM_OFFICE=${data.FROM_OFFICE}&REQUEST_ID=${data.REQUEST_ID}&INDENT_FOR=${data.INDENT_FOR}`)
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "Refuse Details Fetch Failed"
        }
    })
}

//get venderlist in vendordeletion page  
export const usegetsroVenderlist = async (data:any) => {
    return await instance.get(`/stamp/getVenderlistforresurendr?FROM_OFFICE=${data.FROM_OFFICE}&RECEIVED_DATE=${data.RECEIVED_DATE}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Vender list getting failed"
            }
        })
}
 
//datelist in vendistribution deletion
export const UseDistributionDatelist= async (data) => {
    return await instance.get(`/stamp/getDistributedSerialVendorStampsDateList?FROM_OFFICE=` + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "get venderlist failed "
            }
        })
}
 
//serial partial deletion check
 
export const UseDistributionserialPartialDeletecheck = async (data) => {
    return await instance.post(`/stamp/VendorAvailableStampsCheckNew`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}
 
export const UseDistributionserialPartialDeleteforonlyvendor = async (data) => {
    return await instance.post(`/stamp/VendorRevertBack`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "Data has not Deleted"
            }
        })
}

//Over all SRO list
export const getAssignSroList = async () => {
    return await instance.get('/emp/sroList')
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "SRO List Fetch Failed"
            }
        })
    }

export const PPDenotifypendingesignlist = async (data: any) => {
    return await instance.post(`/prohibitedProperty/PPDenotifypendingesignlist`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "PPDenotifypendingesignlist Failed"
            }
        })
}
 
export const PPpendingesignlist = async (data: any) => {
    return await instance.post(`/prohibitedProperty/PPpendingesignlist`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "PPpendingesignlist Failed"
            }
        })
}

export const UseSerialdistributionbakanceReportVen = async (data) => {
    return await instance.get(`/stamp/getVendorBalancestockreport?FROM_OFFICE=` + data.FROM_OFFICE + '&SNO_MAIN=' + data.SNO_MAIN)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
 
            }
        })
}


export const UseGetVendoristbySR = async (DR: any) => {
    return await instance.get("/stamp/getVenderlistforaadharseed?FROM_OFFICE=" + DR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO List Fetch Failed"
            }
        })
}

export const vendorAadharUpdate = async (data) => {
    return await instance.post("/stamp/vendorAadharUpdate", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stampvendor Creation Request Process Failed"
            }
        })
}

export const getVendorAadhrOTP = async (data: any) => {
    console.log(data);
    // try{
    return await axios.post(`${process.env.AADHAR_URL2}` + "/generateOTPByAadharNumber", { "aadharNumber": data })
        .then((res) => {
            console.log(res, 'lkjhgfdsa');
            return res.data
        })
        .catch(e => {
            return { 'status': "Aadhaar api failed" }
        });
}

export const getCurrentTime = async () => {
    return await instance.get(`/cc/getCurrentTime`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getCurrentTime failed "
 
            }
        })
}


//edit accept reject verifyvendorIndentForm
export const UpdateVendorIndentVerifyStatus = async (data) => {
    return await instance.post(`/stamp/UpdateVendorIndentVerifyStatus`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.message ? err.message : "UpdateVendorIndentVerifyStatus failed"
            }
        })
}
 
//getverifyvendorIndentForm
export const usegetverifyvendorIndentForm = async (data) => {
    return await instance.get(`/stamp/getVerifyVENDERIndent?FROM_OFFICE=` + data.FROM_OFFICE + '&REQUEST_ID=' + data.REQUEST_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getIndentFormFromPdeNONSerial failed "
            }
        })
}
 
export const updateverifyvendorsave = async (data) => {
    return await instance.post(`/stamp/UpdateVendorIMainStatus`, data)
        .then(res => res.data)
        .catch(err => {
            return {
                status: false,
                message: err.response?.data?.message || err.message || "UpdateVendorIndentVerifyStatus failed"
            };
        });
};

export const UsegetSrSALEUnderDrReport = async (data) => {
    return await instance.get(`/stamp/getSrSaleUnderDrReport?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}
 
export const UsegetSrSALEUnderDrReportPdf = async (data) => {
    return await instance.get(`/stamp/getSrSaleUnderDrReportPdf?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE + '&TO_OFFICE=' + data.TO_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}

export const UsegetSrSALEUnderNodalReportPdf = async (data) => {
    return await instance.get(`/stamp/getSrSaleUnderNodalReportPdf?fromDate=` + data.fromDate + '&toDate=' + data.toDate + '&FROM_OFFICE=' + data.FROM_OFFICE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
            }
        })
}

export const UseNodalSerialAbstractReport = async (data) => {
    return await instance.get(`/stamp/getSrSaleUnderNodalReport?FROM_OFFICE=` + data.FROM_OFFICE + '&fromDate=' + data.fromDate +'&toDate='+data.toDate)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : " getNodalDistriReport failed "
 
            }
        })
}


export const TIDCOAadhaarCheck = async (data) => {
    return await instance.post(`/eKyc/getTidcoAadharWitness`,data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EKyctidcivalidation Check Fetch Failed"
            }
        })
 
         
}

export const getTidcovalidationCheck = async (data) => {
    return await instance.post(`/eKyc/getverifyTidcoZeroTwo`,data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "EKyctidcivalidation Check Fetch Failed"
            }
        })
 
}




export const grantDocumentPendingesignlist = async (data: any) => {
    return await instance.get('/grantapprove/pendingesignlist?SR_CODE=' + data.SR_CODE + '&EMPL_ID=' + data.EMPL_ID + '&esignstatus=' + data.esignstatus + '&APP_ID=' + data.APP_ID + '&eSignFor=' + data.eSignFor)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "grantDocumentPendingesignlist Failed"
            }
        })
}
 
 
export const getRejectcomments = async (data) => {
    return await instance.get("/grantapprove/Rejectcomments?APP_ID=" + data.APP_ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })
}
 
export const GrantpreviewPDF = async (data) => {
    return await instance.get("/grantapprove/grantpdfpreview?APP_ID=" + data.docNo + "&SR_CODE=" + data.SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Refuse Details Fetch Failed"
            }
        })
}
 
export const PPcheckstat = async (data) => {
    return await instance.post("/grantapprove/CheckPPstat", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Document Details Fetch Failed"
            }
        })
}
 
export const RejectedGrantapprove = async (data) => {
    return await instance.post("/grantapprove/RejectGrantApproval", data)
        .then((response) => {
            console.log(JSON.stringify(response.data));
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Rejected Grantapprove failed here"
            }
        })
}
 
export const Usegetgrantapprovalcoordinates = async (data) => {
    return await instance.post("/grantapprove/grantapprovalcoordinates", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "grantapprovalcoordinates List Fetch Failed"
            }
        })
}
 
export const UseGetDrGrantPendingRegistrationDoc = async (data) => {
    const srCodeQuery = data.sroCode ? `&srCode=${data.sroCode}` : '';
   return await instance.get(`/grantapprove/DRgrantapproveDoc?DR_CODE=${data.drcode}&status=${data.status}${srCodeQuery}`)
         .then((res) => { return res.data; })
         .catch(e => {
             return {
                 status: false,
                 message: e.message ? e.message : "Pending Registration List Fetch Failed"
             };
         });
 };
 
 export const GetRejectedList = async (data:any) => {
    return await instance.get(`/grantapprove/RejectList?APP_ID=${data.docNo}`)
            .then((res) => { return res.data; })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Get Rejected List Fetch Failed"
                };
            });
    };
    export const getgrantProhibDetails = async (data: any) => {
        return await instance.get(`/grantapprove/getgrantUrbanProhibDetails?APP_NO=${data.APP_NO}`)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EKyctidcivalidation Check Fetch Failed"
                }
            })
     
    }




export const getPaidDetails = async (data) => {
    return await instance.post("/cash/getCashPaidDetails", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getPaidDetails Fetch Failed"
            }
        })
}
 
export const insertSec16Data = async (data) => {
    return await instance.post("/cash/insertSec16", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "insertSec16Data Fetch Failed"
            }
        })
}
 
export const VerifySec16 = async (data) => {
    return await instance.get("/cash/VerifySec16?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "VerifySec16 failed "
            }
        })
}

    export const UseGet83_98Index = async (data:any) => {
        return await instance.get("/updatedocument/getEIODdetails?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&DOCT_NO=" + data.DOCT_NO)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EditIndex data Fetch Failed"
                }
            })
    }
    
    export const UseGetAll83_98Index = async (data:any) => {
        return await instance.get("/updatedocument/getEIODBASEdetails?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EditIndex data Fetch Failed"
                }
            })
    }
    
    export const UseParty83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/updateEIODPARTYDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EditIndex data Fetch Failed"
                }
            })
    }
    export const UsePartyndProperty83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/updateEIODetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EditIndex data Fetch Failed"
                }
            })
    }
    
    export const UseLinkDocs83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/updateEIODLINKetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "EditIndex data Fetch Failed"
                }
            })
    }
    export const UseSrtoDRRequest83_98 = async (data:any) => {
        return await instance.put("/updatedocument/requestEditEIODDoctDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message:e.response?.data?.message || e.message || "Failed"
                }
            })
    }
    export const UseGetSrandDRRequestData = async (data:any) => {
        return await instance.get("/updatedocument/getEIODBASEdetails?SR_CODE="+data.SR_CODE)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Failed"
                }
            })
    }
    
    export const UsePartydelete83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/deleteEIODPartyDetails",data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message:e.response?.data?.message || e.message || "Failed"
            }
        })
    }
    export const UseGetSrandDRRequestByStatus = async (data:any) => {
        return await instance.get("/updatedocument/getEIODBASEONSTATUSdetails?SR_CODE="+data.SR_CODE+"&STATUS="+data.STATUS)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Party Delete Fetch Failed"
                }
            })
    }
    
    export const UsePropertydelete83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/deleteEIODPropertyDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message:e.response?.data?.message || e.message || "Failed"
                }
            })
    }
    
    export const UseLinkdocdelete83_98Index = async (data:any) => {
        return await instance.put("/updatedocument/deleteEIODLinkDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Property Delete Fetch Failed"
                }
            })
    }
    
    export const UseUpdateStatusbyDRandSR_83_03 = async (data:any) => {
        return await instance.put("/updatedocument/UpdateDrStatusOnEIODDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Failed"
                }
            })
    }
    export const UseFreezDocsFor_83_03 = async (data:any) => {
        return await instance.put("/updatedocument/UpdateFreezeEIODDetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                window.alert(JSON.stringify(e))
                return {
                    status: false,
                    message: e.message ? e.message : "Failed"
                }
            })
    }
    export const UseGetSROPDFS = async (data:any) => {
        return await instance.put("/updatedocument/getEIODSRPDFdetails",data)
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "Party Delete Fetch Failed"
                }
            })
    }

export const UseGetMVForm1WardData = async (data) => {
    return await instance.get("/mvRevision/getForm1WardData?sro_code=" + data.SRO_CODE + "&habitation=" + data.HAB_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}
 
 
export const UseGetMVForm2WardData = async (data) => {
    return await instance.get("/mvRevision/getForm2WardData?sro_code=" + data.SRO_CODE + "&habitation=" + data.HAB_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}

export const UsegetIndentFormFromPdeNONSerial1 = async (data) => {
    return await instance.get(`/stamp/getIndentFormVENDERNonSerial?FROM_OFFICE=` + data.FROM_OFFICE + '&RECEIPT_NO=' + data.RECEIPT_NO)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getIndentFormFromPdeNONSerial failed "
            }
        })
}
export const getStampDetailswithoutvendor = async () => {
    return await instance.get('/stamp/getStampNamesnVendor')
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Scanned Fetch Failed"
            }
        })
}
export const sendStampDistributionwithoutSerialnoVendor = async (data) => {
    return await instance.post("/stamp/NodalDistriwithoutSForVendor", data)
        .then((response) => {
            return response.data;
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Stamp Request Process Failed"
            }
        })
}

export const getChallanReport = async (data: any) => {
    return await instance.get('/misHandle/getChallanReports?SR_CODE=' + data.SR_CODE + '&MONTH=' + data.MONTH + '&YEAR=' + data.YEAR + '&FILTER=' + data.FILTER)
        .then((res) => { 
            return res.data 
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Challan Report Details Fetch Failed"
	    }
	 })
}
 
export const getChallanReportsgeneratePDF = async (data: any) => {
    return await instance.post('/misHandle/getChallanReportsgeneratePDF',data)
        .then((res) => { 
            return res.data 
        })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Challan Report PDF Fetch Failed"
	    }
        })
}

export const getUrbanJurisdiction = async (data) => {
    return await instance.get(`/mvRevision/getUrbanJuri?habitation=` + data.VILL_CODE + '&sr_code=' + data.SRO_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Urban Jurisdiction List Fetch Failed"
            }
        })
}
 
        export const insertUrbanJurisdiction = async (data) => {
            return await instance.post(`/mvRevision/insertUrbanJuri`, data)
                .then((res) => { return res.data })
                .catch(e => {
                    if (e.response?.data?.message?.includes("ORA-00001")) {
                        return {
                            status: false,
                            message: "Data Already Exist"
                        };
                    }
                    return {
                        status: false,
                        message: e.message ? e.message : "Insert Urban Jurisdiction Failed"
                    }
                })
            }

  export const getSkipeSignStatus = async () => {
                return await instance.get('/stamp/getEsignSkipStatus')
                    .then((res) => { return res.data })
                    .catch(e => {
                        return {
                            status: false,
                            message: e.message ? e.message : "skip e-Sign status Fetch Failed"
                        }
                    })
            }
 
 
            export const updateEsignStatus = async (data) => {
                return await instance.put('/stamp/SkipOrEnableEsign', data)
                    .then((res) => { return res.data })
                    .catch(e => {
                        return {
                            status: false,
                            message: e.message ? e.message : "Updtae skip e-Sign status Fetch Failed"
                        }
                    })
            }
 
 
            export const getSkipeSignStatusDoc = async (data) => {
                return await instance.put('/stamp/getEsignSkipStatusDoc', data)
                    .then((res) => { return res.data })
                    .catch(e => {
                        return {
                            status: false,
                            message: e.message ? e.message : "skip e-Sign status Fetch Failed"
                        }
                    })
            }


export const AddSection89Details = async (data) => {
    return await instance.post("/assign/addSection89", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "EAddSection89Details"
            }
        })
}
 
export const UseGetSection89Details = async (data) => {
    return await instance.get("/assign/getSection89details?SR_CODE=" + data.SR_CODE + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO + "&REG_YEAR=" + data.REG_YEAR  )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Market Value Request Failed"
            }
        })
}


export const anywhereDocumentPreview = async (data) => {
    return await instance.post("/preRegistraion/previewAnywhereDocument", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "PDE Anywhere upload file fetch Failed"
            }
        })
}

export const getVerifyOTP = async (data) => {
    return await instance.post("/preRegistraion/verifyOTP", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Verify OTP failed"
            }
        })
}

//slot booking
export const UseslotQrParties = async (data: any) => {
    // return await axios.get(process.env.PDE_BACKEND_URL + "/pdeapi/v1/reports/" + link + data.docNo)
 
    return await axios.put(process.env.PDE_BACKEND_URL + "/pdeapi/v1/parties/isPresenterData", data)
 
    // return await pdeAxios.put("/parties/isPresenterData",data)
        .then((res) => {
             return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.response?.data.message
            }
        });
}
 
 
export const decryptWithAESPassPhrase = (ciphertext) => {
    if (ciphertext == null || ciphertext.length == 0) { return null; }
    const bytes = CryptoJS.AES.decrypt(ciphertext, cryptoKey);
    return bytes.toString(CryptoJS.enc.Utf8);
};
 
export const UseGetAadharOTP = async (data: any) => {
    // console.log(data);
    return await axios.post(`${process.env.AADHAR_URL2}` + "/generateOTPByAadharNumber", { "aadharNumber": data })
        .then((res) => {
 
            return res.data
        })
        .catch(e => {
            return { 'status': 'Failure' }
        });
}
 
export const UseGetslotAadharDetails = async (data: any) => {
    return await axios.post(`${process.env.AADHAR_URL2}` + "/aadharEKYCWithOTP", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', 'Aadhaar OTP validation failed')
            }
        });
}
 
 
export const UseSendingMobileOTP = async (data: any) => {
    return await axios.post(process.env.PDE_BACKEND_URL + "/pdeapi/v1/slots/mobile/sendOtp",data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', '')
            }
        });
}
 
export const UseAuthenticateUpdate = async (data: any) => {
    return await axios.put(process.env.PDE_BACKEND_URL + "/pdeapi/v1/documents/updateSlot",data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', '')
            }
        });
}
 
export const UseSlotVerify = async (data: any) => {
    return await axios.post(process.env.PDE_BACKEND_URL + "/pdeapi/v1/slots/mobile/verify",data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', '')
            }
        });
}
 
export const UseGetSlotsbyId = async (data: any) => {
    return await axios.get(process.env.PDE_BACKEND_URL + "/pdeapi/v1/slots/slotsByappId/" + `${data.applicationId}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.response.data.message
            }
        });
}
 
// export const UseSlotsLookDetails = async (data: any,type:any) => {
//     return await instance.get(`${type}/synced/` + `${data.sroOfcNum}?dateForSlot=${data.dateForSlot}`)
//         .then((res) => { return res.data })
//         .catch(e => {
//             // console.log(e.response.data);
//             return {
//                 status: false,
//                 message: e.response.data
//             }
//         });
// }

//QRSlotscanning
export const UsegetQRcode = async (data:any) => {
    return await instance.post("/stock/qrCode/generate",data)
        .then((res) => {
            return res.data})
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "QR Code Fetch Failed"
            }
        })

}

//Slotbooking changes
export const UseUpdateRemarks = async (data:any) => {
    return await instance.put("/preRegistraion/updateSlotBooking", data)
        .then((res) => {
             return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Remarks Update Failed"
            }
        })
}

export const UsegetHistory = async (APP_ID:any) => {
    return await instance.get("/preRegistraion/getSlotHistory?APP_NO=" + APP_ID)
        .then((res) => {
             return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Remarks Update Failed"
            }
        })
}

export const UseUpdateSlotstauts = async (data:any) => {
    return await instance.put("/stock/qrCode/updateSlotstatus", data)
        .then((res) => {
             return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Slot Status Update Failed"
            }
        })
}

export const UseGetSroBasedSlotBookingModuleStatus = async (SR_CODE) => {
    return await instance.get("/preRegistraion/slotEnableStatus?SR_CODE=" + SR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Slot Enable Status Fetch Failed"
            }
        })
}




export const UseGet47ADOC = async (data) => {
    return await instance.get("/section47A/" + data.role + "/getSRDoctDetails?SR_CODE=" + data.sroCode + "&REG_YEAR=" + data.regYear )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message:e?.response?.data?.message ? e?.response?.data?.message : "Pending Assign List Fetch Failed"
            }
        })
}
export const UseGetDR47ADOC = async (data) => {
    return await instance.get("/section47A/" + data.role + "/getSRDoctDetails?SR_CODE=" + data.sroCode + "&REG_YEAR=" + data.regYear )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Pending Assign List Fetch Failed"
            }
        })
}

export const UseSection47APdf = async (data) => {
    return await instance.post("/section47A/generateForm1PDF", data)
        .then((res) => { return res.data })
        .catch(e => {
            console.log(e);
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "EndrosementReport Fetch Failed"
            }
        })
}
export const UseSection47A2Pdf = async (data) => {
    return await instance.post("/section47A/generateForm2PDF", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "EndrosementReport Fetch Failed"
            }
        })
}
export const UseSection47A2Pdf2 = async (data) => {
    return await instance.post("/section47A/"+ data.role +"/" + data.form + "/getSection47APDF", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message: "EndrosementReport Fetch Failed"
            }
        })
}
export const UseGetDocStatus47ADOC = async (data) => {
    return await instance.get("/section47A/getSec47aStatus?SR_CODE=" + data.SR_CODE + "&REG_YEAR=" + data.REG_YEAR + "&BOOK_NO=" + data.BOOK_NO + "&DOCT_NO=" + data.DOCT_NO )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Data fetch failed"
            }
        })
}
export const Sec47DrProceedings = async (data) => {
    return await instance.put("/section47A/drAccept", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Accept Failed"
            }
        })
}
export const Sec47SrProceedings = async (data) => {
    return await instance.put("/section47A/srAccept", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Accept Failed"
            }
        })
}

export const getAnywhereDocStatus = async (data: any) => {
    return await instance.get('/misHandle/getAnywhereDocStatus?APP_ID=' + data.APP_ID + '&JURISDICTION=' + data.JURISDICTION + '&DR_CODE=' + data.DR_CODE)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Anywhere Document Status Fetch Failed"
            }
        })
}

export const getSlotsData = async (paramsObj:{ [key:string]: string }) => {
    return await instance.get("/slots/getslotsdashboarddata",
        {
            params: paramsObj
        }
    )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

// Vendor fetch function Franking
//start
export const fetchVendors = async (ddoCodeList) => {
    return await instance.post('/stock/getVendors', { ddoCodeList })
       .then((response) => { return response.data })
       .catch(e => {
           return {
               status: false,
               message: e.message ? e.message : "Vendors fetching failed"
           }
       })
   
   }
   
   
   export const CreateFund = async (data) => {
   return await instance.post(`/stock/saveFund`,data)
       .then((res) => { return res.data })
       .catch(e => {
           return {
               status: false,
               message: e.message ? e.message : "Saving Fund Failed"
           }
       })
   
   }
   
   export const UseGetFrankList = async (data) => {
   return await instance.get("/cash/getChallanFrank?days=" + data.days)
       .then((res) => { return res.data })
       .catch(e => {
           return {
               status: false,
               message: e.message ? e.message : "Frank Challan List Fetch Failed"
           }
       })
   }
   
   
   export const GetSRListforDDO = async (DR_CD: string) => {
       return await instance.get(`/emp/getSro?dR=${DR_CD}`)
           .then((res) => { return res.data })
           .catch(e => {
               return {
                   status: false,
                   message: e.message ? e.message : "SRO List Fetching Failed"
               }
           })
       }
   //end

export const SendmutationMail = async (data) => {
    return await instance.post("/autoMutation/MutationStatusMail", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable To sent Mail"
            }
        })
}
export const Mutationcount = async (data:any) => {
    return await instance.get(`/automutation/Mutationcount?srCode=${data}`)
        .then(res => res.data)
        .catch(err => {
            return {
                message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                status: false
            }
        })
}

export const Mutationclicked = async (data:any) => {    
     return await instance.get(`/automutation/Mutationcount?srCode=${data.SR_CODE}&mutated=${data.mutated}`)
         .then(res => res.data)
         .catch(err => {
             return {
                 message: get(err, 'response.data.message', get(err, 'message', SOMETHING_WENT_WRONG)),
                 status: false
             }
         })
}


 //Rescan APIs
 export const Rescanpendingesignlist = async (data) => {
    return await instance.get("/drJob/pendingesignlist?data=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get the signed document"
            }
        })
}

export const RescanpreviewPDF = async (data) => {
    return await instance.get("/drJob/rescanpdfpreview", {
        params: {
          "BOOK_NO": data.BOOK_NO,
          "DOCT_NO": data.DOCT_NO,
          "REG_YEAR": data.REG_YEAR,
          "SR_CODE": data.SR_CODE,
          "REQ_NO": data.REQ_ID
        },
        responseType: 'blob'
      })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get Rescan Request form "
            }
        })
}
export const rescanDrJob = async (data) => {
    return await instance.get("/drJob/rescanDrJob", {
        params: {BOOK_NO : data.BOOK_NO ,
            DOCT_NO : data.DOCT_NO ,
            REG_YEAR : data.REG_YEAR ,
            SR_CODE : data.SR_CODE ,
            EMPL_ID : data.EMPL_ID ,
            EMPL_SRCD : data.EMPL_SRCD ,
            REQ_NO : data.REQ_NO},
    }
)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get Rescan Request form "
            }
        })
}

export const saveScanrequestdetails = async (data) => {
    return await instance.post("/drJob/saverescanDrJob", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "save add request details Fetch Failed"
            }
        })
}
//Edit Index Esign functionality axioos//

/**
 * Fetches DR Job Status data from the backend based on SRO name, DR code, event type, and status.
 * proper error handling with a consistent fallback response structure.
 */

export const getDrJobStatusbySroNameForEditIdex = async (data) => {
    try {
        const response = await instance.get("/drJob/getDrJobStatusbySroNameForEditIdex", {
            params: {
                SR_NAME: data.SR_NAME,
                DR_CD: data.DR_CD,
                EVENT: data.EVENT,
                STATUS: data.STATUS,
            },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "DR JobStatus Request Failed",
        };
    }
};

/**
 * Fetches SRO Job Status data from the backend based on SRO code and status.
 * proper error handling with a consistent fallback response structure.
 */
export const UseGetSroJobStatusEditIndex = async (data) => {
    try {
        const response = await instance.get("/drJob/getSroJobStatusEditIndex", {
            params: {
                SR_CODE: data.SR_CODE,
                EVENT: data.EVENT
            },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "SRO JobStatus Request Failed"
        }
    }
}

/**
 * SRO esign document form PDF.
 * proper error handling with a consistent fallback response structure.
 */
export const UseGetEditIndexSROPDFS = async (data: any) => {
    try {
        const response = await instance.put("/updatedocument/getEditIndexSRPDFdetails", data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch Edit Index PDF details",
        };
    }
};

/**
 * SRO request form PDF.
 * proper error handling with a consistent fallback response structure.
 */
export const UseGetEditIndexRequestedForm = async (data: any) => {
    try {
        const response = await instance.post("/updatedocument/generateRequestEditIndexPDF", data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch requested Edit Index form",
        };
    }
};

/**
 * Fetches request document changes details.
 * proper error handling with a consistent fallback response structure.
 */
export const getPartpropertiesnames = async (data) => {
    try {
        const response = await instance.post('/updatedocument/fetchPartiesColNames', data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch party/property column names",
        };
    }
};

/**
 * Submits the Edit Index request form with the provided data.
 * proper error handling with a consistent fallback response structure.
 */
export const SubmitRequestForm = async (data) => {
    try {
        const response = await instance.post("/updatedocument/SubmitRequestFormEdit", data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to submit Edit Index request form",
        };
    }
};

/**
 * Document details based on 
 * proper error handling with a consistent fallback response structure.
 */
export const getMajorDir = async (data) => {
    try {
        const response = await instance.get("/updatedocument/getmajorDirdata", {
            params: {
                TRAN_MAJ_CODE: data.TRAN_MAJ_CODE,
                TRAN_MIN_CODE: data.TRAN_MIN_CODE,
            },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch major directory details",
        };
    }
};

/**
 * Updates or checks the eSign status for Edit Index entries based on the provided data.
 * proper error handling with a consistent fallback response structure.
 */
export const editIndexEsignStatus = async (data: any) => {
    try {
        const response = await instance.post(`/updatedocument/editIndexEsignStatus`, data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch or update eSign status",
        };
    }
};

/**
 * SRO signed document details for DR View.
 * proper error handling with a consistent fallback response structure.
 */
export const geteditIndexEsignDoct = async (data: any) => {
    try {
        const response = await instance.post(`/updatedocument/geteditIndexEsignDoct`, data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch eSign document for Edit Index",
        };
    }
};
 
/**
 * Initiates the eSign process for Edit Index based on user role and request data.
 * proper error handling with a consistent fallback response structure.
 */
export const editIndexEsign = async (data: any) => {
    try {
        const response = await instance.post(`/updatedocument/editIndexEsign/${data.ROLE}`, data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to initiate Edit Index eSign process",
        };
    }
};

/**
 * Retrieves newly added party/property details using the given reference ID.
 * Used for displaying or validating Edit Index data with proper error fallback.
 */
export const editIndexDoumentDetails = async (referenceId: number) => {
    try {
        const response = await pdeAxios.get(`/parties/getEditIndexDatabyID`, {
            params: { referenceId },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch Edit Index party/property details",
        };
    }
};

/**
 * Syncs newly added Edit Index data to the Oracle DB during the Add service workflow.
 * Ensures consistent error handling with a fallback response.
 */
export const addEditIndexData = async (data) => {
    try {
        const response = await instance.post(`/updatedocument/addEditIndexData`, data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to sync Edit Index data to Oracle DB",
        };
    }
};

/**
 * Retrieves the status details of a document based on various identifiers such as SR code,
 * book number, document number, registration year, and reference ID.
 * Ensures consistent error handling and fallback response structure in case of failure.
 */
export const getDocumentStatusDetails = async (data) => {
    try {
        const response = await instance.get(`/updatedocument/getDocumentStatusDetails`, {
            params: {
                SR_CODE: data.SR_CODE,
                BOOK_NO: data.BOOK_NO,
                DOCT_NO: data.DOCT_NO,
                REG_YEAR: data.REG_YEAR,
                REFERENCE_ID: data.REFERENCE_ID,
            },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch document status details",
        };
    }
};

/**
 * Generates the eSign document for Edit Index using the provided data.
 * Ensures proper error handling with a consistent fallback response structure.
 */
export const generateEditIndexDoc = async (data: any) => {
    try {
        const response = await instance.post("/updatedocument/generateEditIndexPDF", data);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to generate eSign document for Edit Index",
        };
    }
};
 
/**
 * Retrieves the MIS report for Edit Index documents based on provided parameters: SR code, date range, and status.
 * Ensures proper error handling and fallback response structure in case of failure.
 */
export const getEditIndexMisReportDetails = async (srCode: any, fromDate: any, toDate: any, DrCode:any) => {
    try {
        const response = await instance.get(`/updatedocument/getEditIndexMisReportInitial`, {
            params: {
                SR_CODE: srCode,
                FROM_DATE: fromDate,
                TO_DATE: toDate,
                DR_CODE: DrCode,
            },
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch Edit Index MIS report",
        };
    }
};

/**
 * Retrieves habitation details (rural or urban) based on the provided village code and type.
 * Ensures consistent error handling with a fallback response structure if the request fails.
 */
export const getRuralUrbanHabDetails = async (villageCode, type) => {
    try {
        const response = await instance.get(`/updatedocument/getHabitations/${type}/${villageCode}`);
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch habitation details",
        };
    }
};
 
/**
 * Retrieves list of rural villages for the given SR code.
 * Typically used for location selection in rural area-based document operations.
 */
export const getListVillagesRural = async (srCode) => {
    try {
        const response = await instance.get(`/updatedocument/getListVillagesR`, {
            params: { srCode }
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch rural villages list",
        };
    }
};

/**
 * Retrieves list of urban villages for the given SR code.
 * Used for populating location data in urban area-related document workflows.
 */
export const getListVillagesUrban = async (srCode) => {
    try {
        const response = await instance.get(`/updatedocument/getListVillagesU`, {
            params: { srCode }
        });
        return response.data;
    } catch (error) {
        return {
            status: false,
            message: error?.message || "Failed to fetch urban villages list",
        };
    }
};

    export const getSearchAssessmentNumberWithDoorNumber = async (data: any) => {
        try {
            const response = await instance.get("/misHandle/getassessmentnumberwithdoornumber", {
                params: {
                    ulbCode: data.ulbCode,
                    doorNo: data.doorNo
                }
            });
            return response.data;
        } catch (e) {
            return {
                status: false,
                message: e.message ? e.message : "Assessment number search fetch Failed"
            };
        }
    }
export const getUlbName  = async () => {
        return await instance.get('/misHandle/getulbname')
            .then((res) => { return res.data })
            .catch(e => {
                return {
                    status: false,
                    message: e.message ? e.message : "ULB Name's fetch Failed"
                }
            })
    }

    export const getEditIndexMisSummary = async (params: {
        SR_CODE: number;
        FROM_DATE?: string;
        TO_DATE?: string;
        STATUS?: string;
      }) => {
        return await instance.get("/updatedocument/getEditIndexMisReport", { params })
          .then((res) => res.data)
          .catch((e) => {
            return {
              status: false,
              message: e.message || "PDF Fetch Failed",
            };
          });
      };
      export const getEditIndexPdfReport = async (params: {
        SR_CODE: string;
        FROM_DATE?: string;
        TO_DATE?: string;
        STATUS?: string;
        REF_TYPE?: string;
        SHOW_SUMMARY?:string;
        DR_CODE?: string;
      }) => {
        return await instance.get("/updatedocument/getEditIndexPdfReport", { params })
          .then((res) => res.data)
          .catch((e) => {
            return {
              status: false,
              message: e.message || "PDF Fetch Failed",
            };
          });
      };
      
export const verifyApplicationExistance = async (applicationId, sr_code) =>{
    return await instance.get(`/refuseDoc/verifyDocExistance?ID=${applicationId}&SR_CODE=${sr_code}`)
        .then((res) => res.data)
        .catch(e =>{
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : ""
            }
        })
}
export const PartyExemptionCheck = async (applicationId, sr_code) =>{
    return await instance.get(`/docHandover/partyExemptionCheck?ID=${applicationId}&SR_CODE=${sr_code}`)
        .then((res) => res.data)
        .catch(e =>{
            return {
                status: false,
                message: e.message? e.message : ""
            }
        })
}

    export const getChallanbydoctNo = async (params : {SR_CODE : string; DOCT_NO : string; BOOK_NO : string; REG_YEAR : string}) => {
        try {
            const response = await instance.get(`/cash/getChallansByDoct`, { params });
            return response.data;
        } catch (error) {
            return {
                status: false,
                message: error?.response?.data?.message ? error?.response?.data?.message : "Challan fetch Failed"
            };
        }
    };
export const rejectDuplicateSurveyNoDoc = async (data) => {
    return await instance.put("/preRegistraion/rejectDuplicateSurveyNoDoc", data)
        .then((res) => { console.log(res);return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Document Rejection Failed"
            }
        })
}

//form60
export const UseGetdownloadeSignedFile = async (data: any) => {
    return await axios.post(process.env.PDE_BACKEND_URL + "/pdeapi/v1/parties/downloadForm60ById", data)
        .then((res) => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.response?.data || "An error occurred"
            }
        });
}

export const getPartyDetails = async (APP_ID: string) => {
    try {
        const res = await instance.get(`${process.env.PDE_BACKEND_URL}/pdeapi/v1/parties/getPartyDetails/id=${APP_ID}`);
        console.log(res,"pushpa")
        return res.data;
    } catch (e: any) {
        console.error("Party fetch error:", e);
        return {
            status: false,
            message: e?.response?.data?.message || e.message || "Party Details Fetch Failed"
        };
    }
};
 
export const reSubmitAnywhereDocument = async (data) => {
    return await instance.put("/preRegistraion/reSubmitAnywhereDocument", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "ReSubmission of anywhere document Failed"
            }
        })
}

export const sroSignDocument = async (data) => {
    return await instance.post("/drJob/sroSignDocument", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SRO sign for reSubmission anywhere document Failed"
            }
        })
}

export const drSignDocument = async (data :any) => {
    return await instance.post("/drJob/drSignDocument",  data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "DR sign for reSubmission anywhere document Failed"
            }
        })
}

 export const getResubmitSignedDocument = async (data) => {
    return await instance.get("/drJob/getResubmitSignedDocument?data=" + data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get the signed document"
            }
        })
}

export const getAnywhereeSignStatus = async (ID, SCHEDULE) => {
    return await instance.get(`/drJob/getAnywhereeSignStatus?ID=${ID}&SCHEDULE=${SCHEDULE}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get the status of signed document"
            }
        })
}

export const ResubmitPdfPreview = async (data) => {
    return await instance.get("/drJob/resubmitPdfPreview", {
        params: {
            "SR_CODE": data.SR_CODE,
            "APP_ID": data.APP_ID,
            "SCHEDULE" : data.SCHEDULE
        },
        responseType: 'blob'
      })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Unable to get Resubmit PDF "
            }
        })
}

export const getCashReceiptNumberWithAppId = async(appID) =>{
    return await instance.get(`/cash/getCashReceiptNumberWithAppId?id=${appID}`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "ReSubmission of anywhere document Failed"
            }
        })
}

export const getRuralDocument = async (params : {SR_CODE : string; DOCT_NO : string; BOOK_NO : string; REG_YEAR : string}) => {
    try {
        const response = await instance.get(`/automutation/getRuralDocuments`, { params });
        return response.data;
        } catch (error) {
            return {
                status: false,
                message: error?.response?.data?.message ? error?.response?.data?.message : "Rural documents fetch Failed"
            };
        }
    };

export const getMutationCertificate = async (params : {SR_CODE : string; DOCT_NO : string; BOOK_NO : string; REG_YEAR : string}) => {
    try {
        const response = await instance.get(`/esign/getMutationCertificate`, { params });
        return response.data;
        } catch (error) {
            return {
                status: false,
                message: error?.response?.data?.message ? error?.response?.data?.message : "getMutationCertificate fetch Failed"
            };
        }
    };

export const getStampsStockDistReport = async (data:any) => {
    return await instance.post(`/stamp/stampsDistStockReport`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SelectedDocumentwisePDF failed "
            }
        })
}

export const getStampsSrStockDistReport = async (data:any) => {
    return await instance.post(`/stamp/stampsSRdownload`, data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SelectedDocumentwisePDF failed "
            }
        })
}    

export const getDistlist = async (data:any) => {
    return await instance.get(`/misHandle/drlist`)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getDistlist failed "
            }
        })
} 

export const getSROlist = async (selectedDistrict:any) => {
    return await instance.get(`/misHandle/srocode?parameter=${selectedDistrict}`
      )
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getSROlist failed "
            }
        })
}

export const getMutationlist = async (data:any) => {
    return await instance.get( `/misHandle/mutation`, { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getMutationlist failed "
            }
        })
}
export const getData = async (data:any) => {
    return await instance.get(`/misHandle/getdata` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getdata failed "
            }
        })
}
export const getmisDrildown = async (data:any) => {    
    return await instance.get(`/misHandle/drillData` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getmisDrildown failed "
            }
        })
}
export const getDrildown = async (data:any) => {    
    return await instance.get(`/misHandle/anyDrilDown` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getDrildown failed "
            }
        })
}  
export const getAnywherecount = async (data:any) => {
    return await instance.get(`/misHandle/Anywhere` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getAnywherecount API failed "
            }
        })
}
export const getProhb = async (data:any) => {
    return await instance.get(`/misHandle/Prohb` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getProhb API failed "
            }
        })
}
export const getProhbData = async (data:any) => {
    return await instance.get(`/misHandle/dataProhb` , { params: data })
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "getProhbData API failed "
            }
        })
} 

export const UseDRGetSROEmployeeId = async (sroCode: any) => {
    return await instance.get("/emp/getDREmployeesDesignation?srCode=" + sroCode)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}


export const UseDRDesignationList = async () => {
    return await instance.get("/emp/getSRDesignationList")
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: get(e, 'response.data.message', get(e, 'message', SOMETHING_WENT_WRONG))
            };
        });
}

export const updateDrdesignationStatus = async (data) => {
    return await instance.put("/emp/updateDrdesignationStatus", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "USER Update Failed"
            }
        })
}

export const deleteTempLinkDocument = async (data) => {
    return await instance.delete("/updatedocument/deleteTempLinkDocument" , {
        params: {
            ROWID: data.ROWID
        }
    })
    .then((res) => { return res.data })
    .catch(e => {
        return {
            status: false,
            message: e.message ? e.message : "deleteTempLinkDocument Request Failed"
        }
    })
}
export const getClaimantDetails = async(ID) =>{
    return await instance.get("/preRegistraion/getClaimantDetails?ID=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "Claimant Details Fetch Failed"
            }
        })
}

export const SaveEkycClaimantDetails = async (data) => {
    return await instance.post("/preRegistraion/SaveEkycClaimantDetails", data)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "SaveEkycClaimantDetails Fetch Failed"
            }
        })
}

export const verifyNonJU = async (data: any) => {
    return await axios.get(process.env.PDE_BACKEND_URL + "/pdeapi/v1/documents/validateStamps?ID=" + data)
        .then((res) => res.data)
        .catch(e => {
            return {
                status: false,
                message: e.response?.data || "An error occurred"
            }
        });
}

export const rejectDuplicateStampDoc = async (data) => {
    return await instance.put("/preRegistraion/rejectDuplicateStampsDoc", data)
        .then((res) => { console.log(res);return res.data })
        .catch(e => {
            return {
                status: false,
                message: e?.response?.data?.message ? e?.response?.data?.message : "Document Rejection Failed"
            }
        })
}
export const getOCIParties = async(ID) =>{
    return await instance.get("/preRegistraion/getOCIParties?ID=" + ID)
        .then((res) => { return res.data })
        .catch(e => {
            return {
                status: false,
                message: e.message ? e.message : "OCI Parties Details Fetch Failed"
            }
        })
}

export const increasedSlotSize = async (data) => {
    try {
        const response = await instance.post("/slots/increaseSlotSize", data);
        console.log('response1', response);
        return response.data;
    } catch (error) {
       console.log("Error in increasedSlotSize:", error);
       return {
           status: false,
           message: error?.response?.data?.message || "Failed to Update Slot Size"
       };
   }
};

export const srSlotDetails = async (data) => {
    try {
        const response = await instance.post("/slots/srSlotDetails", data);
        console.log('response', response);
        return response.data;
    } catch (error) {
       console.log("Error in increasedSlotSize:", error);
       return {
           status: false,
           message: error?.response?.data?.message || "Failed to Fetch SRO Wise Slot Details."
       };
   }
};