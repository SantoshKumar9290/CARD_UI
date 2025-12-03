import { Col, Row, Form, Table} from "react-bootstrap"
import React,{ useEffect, useRef, useState } from "react";
import { Loading } from "../../GenericFunctions";
import { useRouter } from "next/router";
import { UseGetSearchDocDetails } from "../../axios";
import * as XLSX from 'xlsx';
import { useReactToPrint } from "react-to-print";
import CryptoJS from "crypto-js";

const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

};

interface GenerateDetailsProps {}

const SearchDetails: React.FC<GenerateDetailsProps> = () => {

    const [GeneratedDetailsData, setGeneratedDetailsData] = useState<any>(null);
    const router = useRouter();
    const [partyDetails, setpartyDetails] = useState<any>({});
    const PDF = useRef();
    const [pdf, setPdf] = useState('');
    const [searchMadeBy, setSearchMadeBy] = useState<string>();
    const [SroName, setSroName] = useState<string>();
    const [wrd, setWrd] = useState<string>();
    const [SroCode, setSroCode] = useState<string>();
    const [REQ_NO, setREQ_NO] = useState<string>();    

    const redirectToPage = (location: string) => {
        router.push({
          pathname: location,
        });
    };
   
    useEffect(() => {
        let selectedEncData = localStorage.getItem("selectedGenerateData");
        if(selectedEncData == undefined || selectedEncData == null) {
            redirectToPage("/");
        }else {
            if(GeneratedDetailsData==null){
                let key = "IGRS@1985$";
                const bytes = CryptoJS.AES.decrypt(selectedEncData, key);
                let selectedDecData = bytes.toString(CryptoJS.enc.Utf8);
                if (selectedDecData) {
                    let selectedGenDetails = JSON.parse(selectedDecData);
                    setGeneratedDetailsData(selectedDecData);
                    let searchSROResult = selectedGenDetails.searchSROResult;
                    let selectedSROCount = selectedGenDetails.selectedSROCount;
                    setSearchMadeBy(searchSROResult.searchMadeBy);
                    setWrd(searchSROResult.wrd);
                    setSroName(selectedSROCount.sroname);
                    setSroCode(selectedSROCount.srocode);
                    setREQ_NO(searchSROResult.req_no);
            
                    let data = {
                        "selectedList": selectedGenDetails.partyList,
                        "searchType": "GEN",
                        "searchMadeBy": searchSROResult.searchMadeBy,
                        "wrd": wrd
                    }
                    CallGetSearchDocDetails(data);
                }
            }
        }
    }, [GeneratedDetailsData]);
    
    const CallGetSearchDocDetails = async (data: any) => {
        Loading(true);
        let result = await UseGetSearchDocDetails(data);
        if (result.status) {
            setpartyDetails(result);
        }
        Loading(false);
    }
    const sanitizeString = (str: string) => {
        return str.replace(/<br\s*\/?>/gi, ' ');
    };
    const sanitizePartyNameString = (str: string) => {
        let partyArray = str.split("<br/>");
        return partyArray;
    };
    const removeLeadingSlash = (str: string) => {
        if (str.startsWith('/')) {
            return str.slice(1).trim();
        }
        return str;
    };
    const generatePDF = useReactToPrint({
        content: () => PDF.current,
        documentTitle: "SRO Name Search Report",
        //onAfterPrint: () => alert("Data saved in PDF"),
    });

    
    const ExportToExcel = (data) => {
        let partyList = data?.partyList;
        if (!Array.isArray(partyList)) {
            console.error('partyList is not defined or not an array');
            return;
        }
        try {
            const beforeHeaders = ["", "SRO : "+(data?.sroName),"SRO Code : "+(SroCode),  "Search Made By : "+(data?.searchMadeBy), "Search Word : "+(data?.wrd)];
            const mainSheet = XLSX.utils.aoa_to_sheet([beforeHeaders]);

            const headers = ["S.No", "Property Details", "Reg.Date/Exe.Date/Pres.Date","Transaction Code /Description", "Mkt.Value/Con.Value", "Executant(EX)Claimants(CL)", "CD No/Doct No/Year/Vol/Pg No"];
            XLSX.utils.sheet_add_aoa(mainSheet, [headers], { origin: "A2" });

            let columnDataFinalList = [];
            for(let i = 0;i<partyList.length;i++){
                let Party = partyList[i];
                let columnDataList = [];
                columnDataList.push(i+1);
                columnDataList.push(removeLeadingSlash(Party.prop));
                columnDataList.push(`${Party.regdate}/${Party.e_date}/${Party.p_date}`);
                columnDataList.push(`${Party.tr_cd}/${Party.trandesc}`);
                columnDataList.push(`${Party.mkt_val} /${Party.con_val}`);
                columnDataList.push(sanitizeString(Party.partyNames));
                columnDataList.push( `${Party.cd}/${Party.t_doct}/${Party.t_regyr}/${Party.t_book_no}`);
                columnDataFinalList.push(columnDataList);
            }
            XLSX.utils.sheet_add_aoa(mainSheet, columnDataFinalList, { origin: "A3" });
            const colWidths = [
                { wch: 5 },  // S.NO
                { wch: 30 }, // Property Details
                { wch: 30 }, // Reg.Date Exe.Date Pres.Date
                { wch: 30 }, //Transaction Code /Description
                { wch: 20 }, // Mkt.Value Con.Value
                { wch: 30 }, // Executant(EX)Claimants(CL)
                { wch: 30 }  // CD No/ Doct No/Year/ Vol/Pg No
            ];
            mainSheet['!cols'] = colWidths;

            // Create a new sheet for specified fields
        const sroHeaders = ["SRO Code", "Book No", "Document No", "Reg Year"];
        const sroData = partyList.map(Party => [
            data?.srocode,
            Party.t_book_no,
            Party.t_doct,
            Party.t_regyr
        ]); 
        const sroSheet = XLSX.utils.aoa_to_sheet([sroHeaders, ...sroData]);

            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, mainSheet, "PartyDetails");
            XLSX.utils.book_append_sheet(wb, sroSheet, "SRO Details");
             // Write the file
            XLSX.writeFile(wb, "NameSearchReport.xlsx");
        } catch (error) {
            console.log("Error exporting to Excel:", error);
        }
    };

    return (
        <div className="pageMainWrap innerpage searchInfo">
            <div
                className="card p-4 mx-auto mt-7 rounded-3 mb-lg-0 mb-md-3 fw-semibold border-0 shadow shadow-1"
                style={{
                    maxWidth: "85rem",
                    background:
                        "linear-gradient(to bottom right, #f5f7f9 50%, rgba(255, 255, 255, 0.863))",
                    fontWeight: 600,
                }}
            >
                <div ref={PDF}>
                    <div className="row text-dark mt-3  border-dark pb-3 ms-1 me-1">
                        <h6 className=" w-100 text-white text-center border-dark pb-3 p-3 fs-5" style={{ backgroundColor: "#274c77", color: "white" }}>NAME SEARCH REPORT</h6>
                        <div className="row">
                            <div className="col-md-6">
                                <label className="form-label">
                                    SEARCH BY :<span className="text-danger fs-6 fw-bold"> {searchMadeBy}</span>
                                </label>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">
                                    REQUEST NO : <span className="text-danger fs-6 fw-bold">{REQ_NO}</span>
                                </label>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <label className="form-label">
                                    Search Word : <span className="text-danger fs-6 fw-bold"> {wrd}</span>
                                </label>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">
                                    Selected SRO :<span className="text-danger fs-6 fw-bold"> {SroName}</span> , SRO Code: <span className="text-danger fs-6 fw-bold"> {SroCode}</span>
                                </label>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12">
                                <label className="form-label">
                                    Disclaimer : <span className="fw-bold">Name search purely depends upon the inputs given by user.</span>
                                </label>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12">
                                <div className="table-responsive">
                                    <Table bordered striped className="nameSerachTable">
                                        <thead style={{ backgroundColor: "#274c77", color: "white" }}>
                                            <tr className="text-center pb-2">
                                                <th style={{ width: "4%" }}>S No.</th>
                                                <th style={{ width: "28%" }}>Property Details</th>
                                                <th style={{ width: "10%" }}>Reg.Date/ Exe.Date/ Pres.Date</th>
                                                <th style={{ width: "10%" }}>Transaction Code/ Description</th>
                                                <th style={{ width: "10%" }}>Mkt.Value/ Con.Value</th>
                                                <th style={{ width: "28%" }}>Executant(EX)/ Claimants(CL)</th>
                                                <th style={{ width: "10%" }}>CD No/ Doct No/ Year/ Pg No</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {partyDetails?.data?.partyList?.map((Party, index) => (
                                                <tr key={index} className="text-left">
                                                    <td>{index + 1}</td>
                                                    <td>{removeLeadingSlash(Party.prop)}</td>
                                                    <td>{Party.regdate}<br/>{Party.e_date}<br/>{Party.p_date}</td>
                                                    <td>{Party.tr_cd} / {Party.trandesc}</td>
                                                    <td>{Party.mkt_val}<br/>{Party.con_val}</td>
                                                    <td>{sanitizePartyNameString(Party.partyNames).map((partyName, index) => (
                                                         <>{partyName}<br></br></>
                                                        ))}
                                                    </td>
                                                    <td>{Party.cd}/{Party.t_doct}/{Party.t_regyr}/{Party.t_book_no}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                        </div>
                        {pdf != "generatePDF" ?
                        <div className="mt-2" style={{ display: 'flex', justifyContent: 'right', alignItems: 'center', flexDirection: 'row', gap: '20px' }}>
                            <button className='digital-sign-btn-enable' style={{ width: '200px' }} onClick={()=>{redirectToPage("/NameSearch/SearchPage")}}>SEARCH AGAIN</button>
                            <button className='digital-sign-btn-enable' style={{ width: '200px' }} onClick={() => {
                                setPdf("generatePDF"); setTimeout(() => {
                                    generatePDF();
                                    setPdf('');
                                }, 0)
                            }} >DOWNLOAD PDF</button>
                            <button className='digital-sign-btn-enable' style={{ width: '200px' }} onClick={() => ExportToExcel(partyDetails?.data)}>EXPORT TO EXCEL</button>
                        </div> : null}
                    </div>

                </div>

            </div>
        </div>


    )
}
export default SearchDetails;