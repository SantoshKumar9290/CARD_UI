import instance, { webLand } from './api';
import { get } from "lodash";
import { ShowAlert, compareResponse, encryptWithAES } from '../GenericFunctions';

const SetUp = () => {
    webLand.interceptors.request.use(
        function (config) {
            const token = localStorage.getItem("weblandToken");
            config.headers["Authorization"] = 'Bearer ' + token;
            return config;
        },
        function (error) {
            return Promise.reject(error);
        }
    );

    webLand.interceptors.response.use(async (response) => {
        return response;
    }, async (error) => {
        const originalConfig = error.config;
        if (error && error.response && error.response.status === 401) {
            try {

            } catch (err) {

            }
        }
        return Promise.reject(error);
    });

    instance.interceptors.request.use(
        function (config) {
            const data = localStorage.getItem("loginDetails");
            let parsedData;
            try {
                parsedData = JSON.parse(data);
                if (parsedData && parsedData.access_token && parsedData.access_token.token) {
                    config.headers["Authorization"] = 'Bearer ' + parsedData.access_token.token;
                    // config.headers ["X-Frame-Options"] = "DENY";

                }
                if (config.url.includes("documents/uplods/")) {
                    config.headers["Content-Type"] = "multipart/form-data";
                }
                // if(config.data){
                //     let d = JSON.parse(JSON.stringify(config.data));
                //     if(!['PHOTO', 'FINGER', 'PP_DOC', 'MV_DOC', 'OTHER_DOC', 'IMAGE'].some(k => Object.keys(d).includes(k)) && typeof d === 'object' && !Array.isArray(d)){
                //         let hash = encryptWithAES(JSON.stringify(config.data));
                //         config.data = {...d, hash};
                //     }
                // }
            } catch(err) { parsedData = false; }
            return config;
        },
        function (error) {
            return Promise.reject(error);
        }
    );

    instance.interceptors.response.use(async (response) => {
        try {
            let data = JSON.parse(JSON.stringify(response.data));
            if (typeof data == 'object' && !Array.isArray(data) && Object.keys(data).includes('hash')) {
                let hash = data.hash;
                delete data.hash;
                if (compareResponse(hash, data)) {
                    return response;
                } else {
                    throw new Error("API response got tampered");
                }
            } else {
                return response;
            }
        } catch (err) {
            return Promise.reject(err);
        }

    }, 
    async (error) => {
        const originalConfig = error.config;
        if (error && error.response && error.response.status === 401 && !originalConfig._retry) {
            originalConfig._retry = true;
            try {
                const g = localStorage.getItem("loginDetails");
                let parsedData;
                try {
                    parsedData = JSON.parse(g);
                    if (parsedData && parsedData.token) {
                        const rs = await instance.get('/users/token/');

                        if (get(rs, 'data.data.token', '')) {
                            parsedData.token = rs.data.data.token;
                            localStorage.setItem("LoginDetails", JSON.stringify(parsedData));
                            return instance(originalConfig)
                        }
                        else {
                            // console.log('token not found');
                            // localStorage.clear();
                            ShowAlert(false, "Session Expired", "/", "5000");
                            setTimeout(() => {
                                window.location.href = "/card";
                            }, 0)
                        }
                    } else {
                        // console.log('token not found');
                        localStorage.clear();
                        ShowAlert(false, "Session Expired", "/", "5000");

                        setTimeout(() => {
                            window.location.href = "/card";
                        }, 0)
                    }
                } catch (_error1) {
                    // console.log(' refresh token api failed')
                    // localStorage.clear();
                    ShowAlert(false, 'Refresh Token Failed', "/");
                    // setTimeout(() => {window.location.href = "/";}, 0)
                    return Promise.reject(_error1);
                }
                // const rs = await instance.get(`/`)
                // const rs = await instance.get(`/token/${auth.getUserDetails().loginId}`);
                //     if(get(rs, 'data.data.token.token', '')){
                //         localStorage.setItem("access_token", get(rs, 'data.data.token.token', ''))
                //         return instance(originalConfig);
                //       }
                //       else{
                //         localStorage.clear();
                // setTimeout(() => {
                //     window.location.href = "/"
                // }, 0)
                //       }
            } catch (_error) {
                // console.log(' error exception')
                localStorage.clear();
                setTimeout(() => { window.location.href = "/card"; }, 0)
                return Promise.reject(_error);
            }
        }
        else if (error.response.status === 401) {
            // console.log(' refresh token 2nd time failed')
            ShowAlert(false, 'Refresh Token Failed.', "/");
            // localStorage.clear();
            setTimeout(() => { window.location.href = "/card"; }, 0)
        }
        return Promise.reject(error);
    });
}

export default SetUp;