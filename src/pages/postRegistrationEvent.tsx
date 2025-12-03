import { useEffect, useState } from 'react';
import { CallingAxios, ShowAlert, CheckStorageData, ShowConfirmAlert, ClearConfirmAlert } from '../GenericFunctions';
import { getDeficitDetailsData, deleteDeficitDetailsData, getDocsDetailsData, insertDeficitDetailsData, updateDeficitDetailsData } from '../axios';
import TableDropDown from '../components/TableDropDown';
import TableInputText from '../components/TableInputText';
import TableSelectDate from '../components/TableSelectDate';
import Button from '../components/Button';
import styles from '../styles/pages/GetPahaniDetails.module.scss';
import { Table } from 'react-bootstrap';
import moment from 'moment';
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import Image from "next/image";

const PostRegistrationEvent = () => {
    
    const [isFormValid, setIsFormValid] = useState(false); 
    const [loginDetails, setLoginDetails] = useState<{}>({});
    const [selectedYear, setSelectedYear] = useState("");
    const [YearList, setYearList] = useState([{ label: "", value: "" }])
    const [fetchdata, setFetchData] = useState<any>([]);
    const [addDetails, setAddDetails] = useState(false);
    const [showdata, setShowdata] = useState(false);
    const [insertdata, setInsertData] = useState(false);
    const [updatedata, setUpdateData] = useState(false);
    let ConfirmPopup = useAppSelector(state => state.common.ConfirmPopupMemory);
    
    
    const [formdata, setFormData] = useState({
        srocode : (loginDetails as any).SR_CODE,
        bookno : '1',
        regyear : selectedYear,
        doctno : '',
        rdoctno : '',
        reg_year : '',
        jurisdiction : '',
        amountdue : '',
        proceedDate : '',
        drproceedno : '',
        sectionNo : '',
        actionflag : ''
    })
    

    const getLoginDetails = () => {
        const details = localStorage.getItem('loginDetails');
        if(details) {
            return JSON.parse(details)
        }
    }

    const onYearChange = (event) => {
        setSelectedYear(event.target.value);
        setAddDetails(false);
        setInsertData(false);
        setShowdata(false);
        setFormData({
            ...formdata,
            bookno : '1',
            doctno : '',
            rdoctno : '',
            reg_year : '',
            jurisdiction : '',
            amountdue : '',
            proceedDate : '',
            drproceedno : '',
            sectionNo : '',
            actionflag : ''
        })
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        const isNumericField = ["bookno", "doctno", "rdoctno", "ryear", "amountdue"].includes(name);
        const numericValue = isNumericField ? (name === "rdoctno" ? /^[\d-]*$/.test(value) : /^\d*$/.test(value)) ? value : formdata[name] : value; 
        if ((name === "amountdue" || name === "rdoctno") && parseFloat(numericValue) === 0) {
            return;
        }
        setFormData({
          ...formdata,
          [name]: numericValue
        });
      };


      useEffect(() => {
        const isValid =  selectedYear ;
        setIsFormValid(!isValid);
      }, [selectedYear]);

      useEffect(() => {
        if (ConfirmPopup.enable == false && ConfirmPopup.result == "YES" && ConfirmPopup.type == "Delete") {
            deleteDeficitDetails(JSON.parse(ConfirmPopup.passData));
            ClearConfirmAlert();
        }
      }, [ConfirmPopup])
      


    const addDetailsFunction = () => {
        setAddDetails(true);
        setShowdata(false);
    } 

    const YearListCreater = () => {
        let FinalList: any = [];
        let CurrentYear = new Date().getFullYear()
        for (let i = Number(CurrentYear); i >= 1983; i--) {
          FinalList.push({ label: String(i) })
        }
        setYearList(FinalList);
      }
    


      useEffect(() => {
        let Memory = CheckStorageData(["loginDetails"])
        if (!Memory[0]) {
          ShowAlert(false, "Invalid Login", "/", "4000");
        } else {
          YearListCreater();
          const details = getLoginDetails();
          if (details) {
            setLoginDetails(details);
          }
        }
      }, [])



      const getDeficitDetails = async () => {
        try {
            let data = {
                SR_CODE: (loginDetails as any).SR_CODE,  
                REG_YEAR: selectedYear,
            };
    
            const result = await CallingAxios(getDeficitDetailsData(data));
            if (result.status) {
                setFetchData(result.data);
                setAddDetails(false);
                setShowdata(true);
                setInsertData(false);
            } else {
                ShowAlert(false, result.message, "");
                setFetchData([]);
            }
        } catch (error) {
            console.error("Error fetching deficit details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    
    const getDocsDetails = async () => {
        try {
            const data = {
                SR_CODE: (loginDetails as any).SR_CODE,  
                RYEAR: selectedYear,
                RDOCT_NO: formdata.rdoctno,
                BOOK_NO: formdata.bookno
            };
            const result = await CallingAxios(getDocsDetailsData(data)); 
            if (result.status) {
                if(result.data.length > 0){
                    const response = result.data;
                    setFormData({
                        ...formdata,
                        doctno : response[0].DOCT_NO,
                        reg_year : response[0].REG_YEAR,
                        jurisdiction : response[0].JURISDICTION
                    })
                    setInsertData(true);
                    setShowdata(false);
                    setAddDetails(true);
                } else {
                    ShowAlert(false, "Details not found", "");
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error fetching document details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    
    const insertDeficitDetails = async () => {
        try {
            const data = {
                SR_CODE: (loginDetails as any).SR_CODE,  
                RYEAR: selectedYear,
                BOOK_NO: formdata.bookno,
                RDOCT_NO: formdata.rdoctno,
                REG_YEAR: formdata.reg_year,
                AMOUNT_DUE: formdata.amountdue,
                SECTION_NO: formdata.sectionNo,
                ENTERED_BY: (loginDetails as any).EMPL_NAME,
                DR_PROCEED_NO: `${formdata.drproceedno}`,
                PROCEED_DATE : moment(formdata.proceedDate).format("DD-MM-YYYY"),
                JURISDICTION : formdata.jurisdiction,
                CSNO : formdata.doctno,
                FLAG : formdata.actionflag ? formdata.actionflag : ''
            };
            const result = await CallingAxios(insertDeficitDetailsData(data));
            if (result.status) {
                ShowAlert(true,'Data Inserted Successfully',"");
                getDeficitDetails();
                setFormData({
                    ...formdata,
                    bookno : '1',
                    doctno : '',
                    rdoctno : '',
                    reg_year : '',
                    jurisdiction : '',
                    amountdue : '',
                    proceedDate : '',
                    drproceedno : '',
                    sectionNo : '',
                    actionflag : ''
                });
            }
            else if(!result.status) {
                    ShowAlert(false, result.message, "")
            }
        } catch (error) {
            console.error("Error inserting deficit details:", error);
            ShowAlert(false, error.message, "");
        }
    }


    const updateDeficitDetails = async () => {
        try {
            let numericFlag = '';
            switch (formdata.actionflag) {
                case 'Deficit amount':
                    numericFlag = '01';
                    break;
                case 'Court Cancel':
                    numericFlag = '02';
                    break;
                case 'Others':
                    numericFlag = '03';
                    break;
                default:
                    numericFlag = '';
            }
            const data = {
                SR_CODE: (loginDetails as any).SR_CODE,  
                RYEAR: selectedYear,
                BOOK_NO: formdata.bookno,
                RDOCT_NO: formdata.rdoctno,
                REG_YEAR: formdata.reg_year,
                AMOUNT_DUE: formdata.amountdue,
                SECTION_NO: formdata.sectionNo,
                ENTERED_BY: (loginDetails as any).EMPL_NAME,
                DR_PROCEED_NO: `${formdata.drproceedno}`,
                PROCEED_DATE : moment(formdata.proceedDate).format("DD-MM-YYYY"),
                JURISDICTION : formdata.jurisdiction,
                CSNO : formdata.doctno,
                FLAG : numericFlag
            };
            const result = await CallingAxios(updateDeficitDetailsData(data));
            if (result.status) {
                ShowAlert(true,'Data Updated Successfully',"");
                setUpdateData(false);
                getDeficitDetails();
                setFormData({
                    ...formdata,
                    bookno : '1',
                    doctno : '',
                    rdoctno : '',
                    reg_year : '',
                    jurisdiction : '',
                    amountdue : '',
                    proceedDate : '',
                    drproceedno : '',
                    sectionNo : '',
                    actionflag : ''
                });
            }
            else if(!result.status) {
                    ShowAlert(false, result.message, "")
            }
        } catch (error) {
            console.error("Error updating deficit details:", error);
            ShowAlert(false, error.message, "");
        }
    }

    const deleteConfirm = (item) => {
        ShowConfirmAlert("Are you sure want to delete?", ["YES", "NO"], "Delete", `${JSON.stringify(item)}`);    
    }
    
    const deleteDeficitDetails = async (item) => {
        try {
            const data = {
                SR_CODE: item.SR_CODE,  
                RYEAR: item.RYEAR,
                RDOCT_NO: item.RDOCT_NO,
                BOOK_NO: item.BOOK_NO,
                FLAG : item.FLAG
            };
            const result = await CallingAxios(deleteDeficitDetailsData(data));
            if (result.status) {
                if(result.data > 0) {
                    ShowAlert(true,'Data Deleted Successfully',"");
                    getDeficitDetails();
                }
                else {
                    ShowAlert(false,'Data delete failed',"");
                }
            } else {
                ShowAlert(false, result.message, "");
            }
        } catch (error) {
            console.error("Error deleting deficit details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }


    const handleUpdate = async (item) => {
        try {
            let actionFlagLabel = '';
            if (item.FLAG === '01') {
                actionFlagLabel = 'Deficit amount';
            } else if (item.FLAG === '02') {
                actionFlagLabel = 'Court Cancel';
            } else if (item.FLAG === '03') {
                actionFlagLabel = 'Others';
            }
            setFormData({
                srocode : (loginDetails as any).SR_CODE,
                bookno : item.BOOK_NO,
                regyear : selectedYear,
                doctno : item.CSNO,
                rdoctno : item.RDOCT_NO,
                reg_year : item.REG_YEAR,
                jurisdiction : item.JURISDICTION,
                amountdue : item.AMOUNT_DUE,
                proceedDate : moment(item.PROCEED_DATE).format("YYYY-MM-DD"),
                drproceedno : item.DR_PROCEED_NO,
                sectionNo : item.SECTION_NO,
                actionflag : actionFlagLabel
            });
            console.log(item);
            setAddDetails(true);
            setShowdata(false);
            setInsertData(true);
            setUpdateData(true);
        } catch (error) {
            console.error("Error deleting deficit details:", error);
            ShowAlert(false, error.message, "");
            setFetchData([]);
        }
    }
    


    const backtogetDetails = () => {
       setAddDetails(false);
        setInsertData(false);
        setShowdata(true);
        setFormData({
            ...formdata,
            bookno : '1',
            doctno : '',
            rdoctno : '',
            reg_year : '',
            jurisdiction : '',
            amountdue : '',
            proceedDate : '',
            drproceedno : '',
            sectionNo : '',
            actionflag : ''
        });
        setUpdateData(false);
    }

    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Post Registration Events</h4>
                    </div>
                    <div className="postMain">
                        <div className="postCon">
                            <form onSubmit = {(e) => {e.preventDefault()}} >
                                <div className="row mx-1">
                                    <div className="col-md-4 mt-3">
                                        <TableInputText name={"SROCODE"} label={"SRO CODE"} errorMessage={""} value={(loginDetails as any).SR_CODE} disabled={true} type={''} onChange={undefined} />
                                    </div>
                                    <div className="col-md-4 mt-3">
                                        <TableInputText type='' name="SRONAME" label={"SRO NAME"} required={true} disabled={true} value={(loginDetails as any).SR_NAME} errorMessage={""} onChange={undefined} />
                                    </div>
                                    <div className="col-md-4 mt-3">
                                        <TableDropDown required={false} onChange={onYearChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={selectedYear} keyValue={"label"} />
                                    </div>
                                </div>
                                {(!insertdata && !addDetails) &&
                                <div className="d-flex justify-content-center mt-3">
                                    <Button type="button"  btnName={'Get Details'} onClick={getDeficitDetails} disabled={isFormValid}/>
                                </div>
                                }
                            </form>
                        </div>
                    </div>
                    {showdata && <div className={styles.tabStyle} >
                        <Table className='TableviewData header text-center' >
                            <thead style={{backgroundColor : '#274c77'}}>
                                <tr>
                                    <th>SR CODE</th>
                                    <th>BOOK NO.</th>
                                    <th>CS. NO.</th>
                                    <th>REG. DOCT. NO.</th>
                                    <th>AMOUNT DUE</th>
                                    <th>SECTION NO.</th>
                                    <th>DR PROCEED NO.</th>
                                    <th>PROCEED DATE</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchdata.length > 0 ? 
                                    fetchdata.map((item, index) => (
                                        <tr key={index} className=''>
                                            <td>{item.SR_CODE}</td>
                                            <td>{item.BOOK_NO}</td>
                                            <td>{item.CSNO ? item.CSNO : '-'}</td>
                                            <td>{item.RDOCT_NO}</td>
                                            <td>{item.AMOUNT_DUE ? item.AMOUNT_DUE :'-'}</td>
                                            <td>{item.SECTION_NO}</td>
                                            <td className='text-wrap'>{item.DR_PROCEED_NO}</td>
                                            <td>{moment(item.PROCEED_DATE).format('DD-MM-YYYY')}</td>
                                            <td className={styles.actionItems} style={{ cursor: "pointer"}}>
                                                <div className='d-flex align-items-center justify-content-center'>
                                            <div className="me-2 tooltipPost" onClick={() => handleUpdate(item)} style={{ cursor: "pointer" }}>
                                                <Image alt="Image" width={22} height={22} src="/card/images/edit1.svg" />
                                                <span className='tooltiptextPost'>Edit</span>
                                            </div>
                                            <div className="tooltipPost" onClick={() => deleteConfirm(item)} style={{ cursor: "pointer" }}>
                                                <Image alt="Image" width={22} height={22} src="/card/images/delete-red.svg" />
                                                <span className='tooltiptextPost'>Delete</span>
                                            </div>
                                                </div>
                                                </td>
                                                {/* <Button type="button" btnName={'Update'} onClick={() => handleUpdate(item)}/><Button type="button" btnName={'Delete'} onClick={() => deleteConfirm(item)}/></td> */}
                                        </tr>
                                    )) : 
                                        <tr>
                                            <td colSpan={9} className='fw-bold text-center'>{fetchdata.length === 0 && 'No data available'}</td>
                                        </tr>
                                }
                            </tbody>
                        </Table>
                        <div className='d-flex justify-content-end'>
                            <Button type="button"  btnName={'Add Details'} onClick={addDetailsFunction}/>
                        </div>
                    </div> }                             
                    {addDetails && <div className={styles.tabStyle}>
                        <div style={{color : '#274c77'}}>
                            <h5 className='fw-bold'>Add Details</h5>
                        </div>
                        <Table className='TableviewData AdddataTable text-center'>
                            <thead style={{backgroundColor : '#274c77'}}>
                                <tr>
                                    <th>REG. DOCT NO.</th>
                                    <th>BOOK NO.</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className='serchInfo'>
                                    <td><TableInputText name={"rdoctno"} label={"REG DOCT NO"} errorMessage={""} value={formdata.rdoctno} disabled={insertdata ? true : false} maxLength={6} type={''} onChange={handleChange} autoComplete={false}/></td>
                                    <td><TableDropDown required={false} onChange={handleChange} options={[{ label: "Book 1", value : 1 }, { label: "Book 2", value : 2 }, { label: "Book 3", value : 3 }, { label: "Book 4", value : 4 }]} name={"bookno"} value={formdata.bookno} keyName={"label"} label={"BOOK NO."} errorMessage={""} keyValue={"value"} disabled={true} /></td>
                                    <td><Button type="button" btnName={'SEARCH'} onClick={getDocsDetails} disabled={!(formdata.rdoctno && formdata.bookno) || (insertdata ? true : false)}/></td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>}


                    {insertdata && <div className={styles.tabStyle}>
                        <Table className='TableviewData text-center'>
                            <thead style={{backgroundColor : '#274c77'}}>
                                <tr>
                                    <th>CS. NO.</th>
                                    <th>REG. YEAR</th>
                                    <th>AMOUNT DUE</th>
                                    <th>ACTION</th>
                                    <th>SECTION NO.</th>
                                    <th>DR PROCEED NO.</th>
                                    <th className='proceedCol'>PROCEED DATE</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className='addInfo'>
                                    <td><TableInputText name={"doctno"} label={"CS NO"} errorMessage={""} value={formdata.doctno} disabled={true} type={''} onChange={handleChange}/></td>
                                    <td><TableInputText name={"reg_year"} label={"REG YEAR"} errorMessage={""} value={formdata.reg_year} disabled={true} type={''} onChange={handleChange} /></td>
                                    <td><TableInputText name={"amountdue"} label={"AMOUNT DUE"} errorMessage={""} value={formdata.amountdue} maxLength={10} disabled={false} type={''} onChange={handleChange} autoComplete={false}/></td>
                                    <td><TableDropDown required={false} onChange={handleChange} options={[{ label: "Deficit amount", value : '01' }, { label: "Court Cancel", value : '02' }, { label: "Others", value : '03' }]} name={"actionflag"} value={formdata.actionflag} keyName={"label"} label={"Action"} errorMessage={""} keyValue={"value"} disabled={updatedata ? true : false}/></td>
                                    <td><TableInputText name={"sectionNo"} label={"SECTION NO"} errorMessage={""} value={formdata.sectionNo} disabled={false}  type={''} maxLength={30} onChange={handleChange} autoComplete={false}/></td>
                                    <td><TableInputText name={"drproceedno"} label={"PROCEED NO"} errorMessage={""} value={formdata.drproceedno} disabled={false} type={''} maxLength={100} onChange={handleChange} autoComplete={false}/></td>
                                    <td><TableSelectDate name={"proceedDate"} label={""} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={formdata.proceedDate} disabled={false} onChange={handleChange} placeholder={''} required={true}/></td>
                                    <td>
                                        { updatedata ? <Button type="button" btnName={'UPDATE'} onClick={updateDeficitDetails} disabled={!((formdata.actionflag == 'Deficit amount' ? formdata.actionflag && formdata.amountdue : formdata.actionflag) && formdata.sectionNo && formdata.proceedDate && formdata.drproceedno)}/> : <Button type="button" btnName={'ADD'} onClick={insertDeficitDetails} disabled={!((formdata.actionflag == '01' ? formdata.actionflag && formdata.amountdue : formdata.actionflag) && formdata.sectionNo && formdata.proceedDate && formdata.drproceedno)}/>}
                                    </td>
                                    </tr>
                                </tbody>
                            </Table>
                        </div>}
                        {addDetails &&
                            <div className='text-end backBtn'>
                                <Button type="button" btnName={'BACK'} onClick={backtogetDetails}/>
                            </div>
                        }
                </div>
            </div>
        </div>
    )
}

export default PostRegistrationEvent;