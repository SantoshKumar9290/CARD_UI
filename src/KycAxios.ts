import axios from 'axios';
import {get} from 'lodash';
import { SOMETHING_WENT_WRONG } from './util/Constants';
import { store } from './redux/store';
import { setReleaseRDInfo } from './redux/KYCSlice';
// import $ from 'jquery';

export const UseCallRDService = async (port) => {
    let options = {
        method: "RDSERVICE",
        url: "http://127.0.0.1:" + String(port),
        data: {},
        Headers: {
            contentType: "text/xml; charset=utf-8",
            type: "RDSERVICE",
            async: false,
            crossDomain: true,
            cache: false,
            "Access-Control-Request-": "RDSERVICE"
        }
    }
    return await axios(options)
        .then((res) => {
            return {
                status: true,
                data: res.data
            }
        })
        .catch(e => {
            return {
                status: false,
                message: "Device detect Failed"
            }
        });
}

export const UseDeviceInfo = async (data) => {
    let options = {
        method: "DEVICEINFO",
        url: "http://127.0.0.1:" + String(data.Port) + data.DEVICEINFOPath,
        data: {},
        Headers: {
            contentType: "text/xml; charset=utf-8",
            type: "DEVICEINFO",
            async: false,
            crossDomain: true,
            cache: false,
            processData: false,
            "Access-Control-Request-": "DEVICEINFO"
        }
    }
    return await axios(options)
        .then((res) => {
            return {
                status: true,
                data: res.data
            }
        })
        .catch(e => {
            return {
                status: false,
                message: "Device Info Fetch Failed"
            }
        });
}

export const UseCapture = async (data) => {
    let options = {
        method: "CAPTURE",
        url: "http://127.0.0.1:" + String(data.Port) + data.CAPTUREPath,
        data: data.data,
        Headers: {
            contentType: "text/xml; charset=utf-8",
            type: "CAPTURE",
            async: false,
            crossDomain: true,
            cache: false,
            processData: false
        }
    }
    return await axios(options)
        .then((res) => {
            return {
                status: true,
                data: res.data
            }
        })
        .catch(e => {
            return {
                status: false,
                message: "Capture Finger Process Failed"
            }
        });
}

export const StarTekRDServiceInfo = async () => {
    let config = {
        method: 'rdservice',
        url: 'https://127.0.0.1:11200/?ts=1686803681881',
        headers: {
            'authority': '127.0.0.1:11103',
            'accept': '*/*',
            'accept-language': 'en-US,en;q=0.9,te;q=0.8',
            'origin': 'https://www.acpl.in.net',
            'referer': 'https://www.acpl.in.net/',
            'sec-ch-ua': '"Not.A/Brand";v="8", "Chromium";v="114", "Google Chrome";v="114"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'cross-site',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
        }
    };

    return await axios.request(config)
        .then((response) => {
            let d = response.data;
            if (d.includes(`="READY"`)) {
                return {
                    status: true,
                    data: d
                }
            } else {
                return {
                    status: false,
                    message: "Startek device detect failed"
                }
            }
        })
        .catch((error) => {
            return {
                status: false,
                message: get(error, 'message', SOMETHING_WENT_WRONG)
            }
        });
}

export const startekPIDService = async (details) => {
    store.dispatch(setReleaseRDInfo(1));
    let data = `<PidOptions> <Opts fCount="${details.fCount}" fType="${details.fType}" iCount="${details.iCount}" pCount="${details.pCount}" format="${details.format}" pidVer="${details.pidVer}" timeout="${details.timeout}" otp="" posh="${details.posh}" env="${details.env}" wadh="${details.wadh}" /> <Demo></Demo><CustOpts> <Param name="ValidationKey" value="" /> </CustOpts> </PidOptions>`;

    let config = {
        method: 'capture',
        maxBodyLength: Infinity,
        url: 'https://127.0.0.1:11200/rd/capture?ts=1686820295600',
        headers: {
            'authority': '127.0.0.1:11103',
            'accept': '*/*',
            'accept-language': 'en-US,en;q=0.9,te;q=0.8',
            'content-type': 'text/plain;charset=UTF-8',
            'origin': 'https://www.acpl.in.net',
            'referer': 'https://www.acpl.in.net/',
            'sec-ch-ua': '"Not.A/Brand";v="8", "Chromium";v="114", "Google Chrome";v="114"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'cross-site',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
        },
        data: data
    };

    return await axios.request(config)
        .then((response) => {
            let d = response.data;
            if (d.includes(`errCode="0"`)) {
                return {
                    status: true,
                    data: d
                }
            } else {
                return {
                    status: false,
                    message: "Startek PID capture failed"
                }
            }
        })
        .catch((error) => {
            return {
                status: false,
                message: get(error, 'message', SOMETHING_WENT_WRONG)
            }
        });
}

export const ReleaseStartekRDService = async () => {
    let config = {
        method: 'releasefm220',
        maxBodyLength: Infinity,
        url: 'https://127.0.0.1:11200/rd/releasefm220?ts=1687411704932',
        headers: { 
          'authority': '127.0.0.1:11200', 
          'accept': '*/*', 
          'accept-language': 'en-US,en;q=0.9', 
          'origin': 'null', 
          'sec-ch-ua': '"Not.A/Brand";v="8", "Chromium";v="114", "Google Chrome";v="114"', 
          'sec-ch-ua-mobile': '?0', 
          'sec-ch-ua-platform': '"Windows"', 
          'sec-fetch-dest': 'empty', 
          'sec-fetch-mode': 'cors', 
          'sec-fetch-site': 'cross-site', 
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
        }
      };
      
      return await axios.request(config)
      .then((response) => {
        let d = response.data;
        if(d.includes(`released="Y" Connected="Y" inUse="N"`)){
            if(store.getState().KYC.releaseRDInfo !== 2){
                store.dispatch(setReleaseRDInfo(2));
            }
            return {
                status: true,
                data: d
            }
        } else {
            return {
                status: false,
                message: "Please reconnect the device and refresh the page to continue.."
            }
        }
      })
      .catch((error) => {
        return {
            status: false,
            message: get(error, 'message', SOMETHING_WENT_WRONG)
        }
      });     
}

export const getStartekFingerPrint = async () => {
    let config = {
        method: 'get',
        url: 'http://127.0.0.1:8090/FM220/gettmpl',
        headers: {}
      };
      
      return await axios.request(config)
      .then((response) => {
        if(response.data.errorCode === 0){
            return {status: true, data: {...response.data, 'BMPBase64': response.data.bMPBase64, 'WSQImageSize': response.data.imageHeight, ImageQuality: 75}}
        } else {
            return {status: false, message: "Finger Print Capture Failed. Please try again."}
        }
      })
      .catch((error) => {
        return {
            status: false,
            message: get(error, 'message', SOMETHING_WENT_WRONG)
        }
      });
    // function getData(ajaxurl) { 
    //     return $.ajax({
    //       url: ajaxurl,
    //       type: 'GET',
    //     });
    //   };
    //   try {
    //     const response = await getData('http://127.0.0.1:8090/FM220/gettmpl')
    //     if(response.data.errorCode === 0){
    //                 return {status: true, BMPBase64: response.data.bMPBase64, WSQImageSize: response.data.imageHeight, ImageQuality: 75, ...response.data}
    //             } else {
    //                 return {status: false, message: "Finger Print Capture Failed. Please try again."}
    //             }      } 
    //             catch(err) {
    //     console.log(err);
    //     return {
    //                 status: false,
    //                 message: 'Server Error'
    //             }
    //   }
}

export const IRISScan = async(port) => {

let data = `<PidOptions ver="1.0"> <Opts fCount="0" fType="" iCount="1" iType = "0" wadh="8QSrHOmcQhlyjiSpIgCi7o2ugs78w+4jhckNk1jeIJg=" pCount="0" pgCount="2" format="0"   pidVer="2.0" timeout="10000" pTimeout="20000" posh="UNKNOWN" env="P" /> <CustOpts><Param name="mantrakey" value="" /></CustOpts> </PidOptions>`;
 

let config = {

  method: 'capture',

  maxBodyLength: Infinity,

  url: `http://127.0.0.1:${port}/rd/capture`,

  headers: {

    'Accept': '*/*',

    'Accept-Language': 'en-US,en;q=0.9',

    'Connection': 'keep-alive',

    'Content-Type': 'text/xml; charset=UTF-8',

    'Origin': 'http://rdtest.aadhaardevice.com',

    'Referer': 'http://rdtest.aadhaardevice.com/',

    'Sec-Fetch-Dest': 'empty',

    'Sec-Fetch-Mode': 'cors',

    'Sec-Fetch-Site': 'cross-site',

    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36',

    'sec-ch-ua': '"Chromium";v="116", "Not)A;Brand";v="24", "Google Chrome";v="116"',

    'sec-ch-ua-mobile': '?0',

    'sec-ch-ua-platform': '"Windows"'

  },

  data : data

};

 

return await axios.request(config)

.then(res => res.data)

.catch((error) => {

    return {

        status: false,

        message: get(error, 'response.data.message', "IRIS Scanning failed")

    }

});

}

export const IRISHIELDScan = async(port) => {
    let data = '<PidOptions ver="1.0"><Opts fCount="" fType="" iCount="1" iType="0" pCount="" pType="" format="0" pidVer="2.0" timeout="20000" otp="" wadh="8QSrHOmcQhlyjiSpIgCi7o2ugs78w+4jhckNk1jeIJg=" env="P"/><CustOpts><Param name="enable_preview" value="yes" /></CustOpts></PidOptions>';

    let config = {
      method: 'capture',
      maxBodyLength: Infinity,
      url: `http://127.0.0.1:${port}/rd/capture`,
      headers: { 
        'Accept': '*/*', 
        'Accept-Language': 'en-US,en;q=0.9', 
        'Connection': 'keep-alive', 
        'Content-Type': 'text/plain;charset=UTF-8', 
        'Origin': 'null', 
        'Sec-Fetch-Dest': 'empty', 
        'Sec-Fetch-Mode': 'cors', 
        'Sec-Fetch-Site': 'cross-site', 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36', 
        'sec-ch-ua': '"Chromium";v="116", "Not)A;Brand";v="24", "Google Chrome";v="116"', 
        'sec-ch-ua-mobile': '?0', 
        'sec-ch-ua-platform': '"Windows"'
      },
      data : data
    };
    return await axios.request(config)
    .then(res => res.data)
    .catch((error) => {
        return {
            status: false,
            message: get(error, 'response.data.message', "IRISHIELD Scanning failed")
        }
    });
}
