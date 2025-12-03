import React, { useState, useEffect } from "react";
import { useAppSelector } from "../redux/hooks";
import "bootstrap/dist/css/bootstrap.min.css";
import { CallingAxios,ShowAlert, CheckStorageData} from '../GenericFunctions';
import { UseGetMoveToAssign, moveToAssign } from '../axios';
import Head from 'next/head';
import Button from '../components/Button';
import TableInputText from "../components/TableInputText";
import TableDropDown from "../components/TableDropDown";



const MoveToAssignDoc = () => {
  const initialLoginDetails = useAppSelector((state) => state.common.loginDetails);
  const [loginDetails, setLoginDetails] = useState(initialLoginDetails);
  const [csno, setCsno] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedBookNumber, setSelectedBookNumber] = useState("");
  const [isFormValid, setIsFormValid] = useState(false); 
  const [YearList, setYearList] = useState([{ label: "", value: "" }])
  const [BookList, setBookList] = useState([{ label: "", value: "" }])



  const getLoginDetails = () => {
    const details = localStorage.getItem('loginDetails');

    if (details) {
      return JSON.parse(details);
    }
    return null;
  }

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      YearListCreater();
      BookListCreator();
      const details = getLoginDetails();
      if (details) {
        setLoginDetails(details);
      }
    }
  }, [])



  const YearListCreater = () => {
    let FinalList: any = [];
    let CurrentYear = new Date().getFullYear()
    for (let i = Number(CurrentYear); i >= 2000; i--) {
      FinalList.push({ label: String(i) })
    }
    setYearList(FinalList);
  }
  const BookListCreator = () => {
    let FinalList: any = [];
    const books = ["Book 1", "Book 3", "Book 4"];
    const values = [1, 3, 4];
    for (let i = 0; i < books.length; i++) {
      FinalList.push({ label: books[i], value: values[i] });
    }
    setBookList(FinalList);
}


  

  useEffect(() => {
    const isValid = csno && selectedYear && selectedBookNumber;
    setIsFormValid(!isValid);
  }, [csno, selectedYear, selectedBookNumber]);
  if (!loginDetails) {
    return <div>Loading...</div>;
  }






  const generateID = async () => {
    console.log(selectedBookNumber);
    
    let data = {
      SR_CODE: loginDetails.SR_CODE, 
      BOOK_NO: selectedBookNumber, 
      REG_YEAR: selectedYear,
      DOCT_NO: csno,
    };
    console.log(data);
    
    const result = await CallingAxios(UseGetMoveToAssign(data));
    if (result && result.data.length == 0) {
        const result = await CallingAxios(moveToAssign(data));
        if(result.status) {
        setCsno("");
        setSelectedYear("")
        setSelectedBookNumber("");
        ShowAlert(true, "Data Inserted Successfully",'' );
        }
        else {
          ShowAlert(false,result.message, '');
        }
        } else{
          ShowAlert(false, "CS NO Already Existed", '');
        }
      }



  const onBookNumberChange = (event) => {
    setSelectedBookNumber(event.target.value);
    setCsno("");
    setSelectedYear("");
  };
  const onYearChange = (event) => setSelectedYear(event.target.value);
  const onCsnoChange = (e) => setCsno(e.target.value);
// const onCsnoChange = (e) => {
//     const input = e.target.value;
//     if (/^\d{0,6}$/.test(input) && !input.includes('e') && !input.includes('.')) {
//         setCsno(input);
//     }
// };



  return (
   
  <div className="pageMainWrap innerpage">
      <Head>
        <title>Move to Assign</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
        <div className="mainWrapper mt-0 mx-3"> 
      <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
         <div className="acknowledgement">
            <h4>Move to Assign</h4>
          </div>
      
        <div className="card">
          <div className="card-body">
            <form>
              <div className="row">
                <div className="col-md-4 mt-3">
                   <TableDropDown required={false}  onChange={onBookNumberChange} options={BookList} name={"books"} keyName={"label"} label={"Book"} errorMessage={""} value={selectedBookNumber} keyValue={"value"} />
                </div>
                <div className="col-md-4 mt-3">
                   <TableInputText type="number" name="CSNumber" label={"CS Number"} required={true} disabled={false} value={csno} onChange={onCsnoChange}  maxLength={6} errorMessage={""} />
                </div>
                <div className="col-md-4 mt-3">
                    <TableDropDown required={false} onChange={onYearChange} options={YearList} name={"year"} keyName={"label"} label={"Year"} errorMessage={""} value={selectedYear} keyValue={"label"} />
                </div>
             </div>
              <div className="d-flex justify-content-center mt-4">
                <Button type="button"  btnName={'Click Here To Move'}  onClick={generateID} disabled={isFormValid}/>
              </div>
            </form>
          </div>
        </div>
      </div>
      </div>
      </div>
  );
};

export default MoveToAssignDoc;

