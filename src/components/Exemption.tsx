import React, { useEffect, useState } from 'react';
import styles from '../styles/components/Exemption.module.scss';
import { CallingAxios, ShowAlert } from '../GenericFunctions';
import { getPartyDetails, UseGetdownloadeSignedFile } from '../axios';
import { useRouter } from 'next/router';
import { get } from 'lodash';
import { Table } from 'react-bootstrap';
import { useAppSelector } from '../redux/hooks';

interface PropTypes {
    selectedIds: any,
    onChange: any,
    list: any,
    tran_major: string,
    tran_minor: string,
    disabled: boolean,
    removeMargin?: boolean
};

const Exemption = ({ selectedIds, onChange, list = [], tran_major = '', tran_minor = '', disabled = false, removeMargin = false }: PropTypes) => {
    const router = useRouter();
    const [filteredList, setFilteredList] = useState([]);
    const [partyData, setpartyData] = useState<any>([]);
    let Loader = useAppSelector((state) => state.common.Loading);

    useEffect(() => {
        let ar = list.filter(l => l[1].includes('For all'));
        let filteredEx = list.filter(l => l[1] === tran_major && l[2] === tran_minor);
        if (filteredEx.length) {
            ar = [...ar, ...filteredEx];
        }
        setFilteredList([...ar]);
    }, []);

    // useEffect(() => {
    //     const storedPartyDetailsStr = localStorage.getItem("partyDetails");
    //     const storedPartyDetails = JSON?.parse(storedPartyDetailsStr);
    //     setpartyData(storedPartyDetails.response)
    //     console.log(":::::storedPartyDetails::::::", storedPartyDetailsStr);
    // }, []);


    // useEffect(() => {
    //     const storedPartyDetailsStr = localStorage.getItem("partyDetails");

    //     if (storedPartyDetailsStr) {
    //         try {
    //             const storedPartyDetails = JSON.parse(storedPartyDetailsStr);
    //             console.log(":::::storedPartyDetails::::::", storedPartyDetails);

    //             if (storedPartyDetails?.response) {
    //                 setpartyData(storedPartyDetails.response);


    //                 const representParties = storedPartyDetails.response.filter(
    //                     (party) => Array.isArray(party.represents) && party.represents.length > 0
    //                 );

    //                 if (representParties.length > 0) {
    //                     console.log(":::::Represent Details Found::::::", representParties);

    //                 }
    //             } else {
    //                 console.warn("No 'response' data found in partyDetails.");
    //             }
    //         } catch (e) {
    //             console.error("Error parsing partyDetails from localStorage:", e);
    //         }
    //     } else {
    //         console.warn("No partyDetails found in localStorage.");
    //     }
    // }, []);


    const downloadeSignFile = async (txnId: string) => {
        try {
            const data = { txnId };
            const response = await CallingAxios(UseGetdownloadeSignedFile(data));
            const pdfBase64 = response?.data?.data;
            const innerStatus = response?.data?.status;
            if (innerStatus === "Success" && pdfBase64) {
                processAndOpenPdf(pdfBase64);
            } else {
                const errorMessage = response?.data?.message || "Failed to download file";
                ShowAlert(false, errorMessage, "");
            }
        } catch (error) {
            console.error("Error downloading signed file:", error);
            ShowAlert(false, "An error occurred while downloading the file", "");
        }
    };


    const processAndOpenPdf = (base64Data: string) => {
        try {
            const binaryData = atob(base64Data);
            const byteArray = new Uint8Array(binaryData.length);
            for (let i = 0; i < binaryData.length; i++) {
                byteArray[i] = binaryData.charCodeAt(i);
            }
            const blob = new Blob([byteArray], { type: 'application/pdf' });
            const blobUrl = URL.createObjectURL(blob);
            window.open(blobUrl, '_blank');
            setTimeout(() => {
                URL.revokeObjectURL(blobUrl);
            }, 60000);
        } catch (error) {
            console.error("Error processing PDF:", error);
            ShowAlert(false, "Error processing the downloaded file", "");
        }
    }

    const redirectToPage = (location: string) => {
        router.push({
            pathname: location,
        })
    }

    return (
        <div className={`${styles.Box} ${removeMargin ? styles.rmMG : ''}`}>
            <div className={styles.title}>EXEMPTIONS:</div>
            {
                filteredList.map((f, index) => {
                    return (
                        <div className={styles.MT4} key={index}>
                            <div className={styles.GOBOX}><span>G.O. : </span>{f[3]}</div>
                            <div className={styles.cBox}><input type='checkbox' checked={selectedIds.includes(f[0])} disabled={disabled} onChange={() => onChange(f[0])} /><label>{f[4]}</label></div>
                        </div>
                    )
                })
            }    
        </div>
    )
};

export default Exemption;
