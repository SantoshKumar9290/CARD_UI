import React, { useState } from 'react';
import { CallingAxios, ShowAlert } from '../GenericFunctions';
import { UseGetChallanNo } from '../axios';
import TableInputText from '../components/TableInputText';
import Button from '../components/Button';
import { useAppSelector } from '../redux/hooks';
import Head from 'next/head';
import { Col, Row } from 'react-bootstrap'
const ChallanaDetails = () => {
  const [challanaNo, setChallanNo] = useState('');
  const [challanData, setChallanData] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const Loading = useAppSelector((state) => state.common.Loading);
  const handleGetDetails = async () => {
    if (challanaNo.length === 14) {
      CallChallanaDetails();
      setShowTable(true); // Show the table when the button is clicked.
    } else {
      ShowAlert(false, `Please enter a valid Challan number.`, "");
      setShowTable(false); // Hide the table when there's an error.
    }
  };
  const CallChallanaDetails = async () => {
    let result = await CallingAxios(UseGetChallanNo(challanaNo));
    console.log(result);
    if (result.status) {
      const sortedData = result.data;
      setChallanData(sortedData);
    } else {
      ShowAlert(false, result.message, "");
      setChallanData([])
    }
  };
  const handleChallanaNoChange = (e) => {
    const input = e.target.value;
    if (/^\d{0,14}$/.test(input)) {
      setChallanNo(input);
    }
  };
  
  return (
    <div className="pageMainWrap innerpage" >
      <Head>
        <title>Challan Details - CARD</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
      <div className="mainWrapper mt-0 mx-3">
        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
          <div className="acknowledgement">
            <h4>Challan Details</h4>
          </div>
          <Row>
            <Col lg={2}></Col >
            <Col lg={5} className="mt-1">
              <TableInputText type={'text'} required={true} onChange={handleChallanaNoChange} value={challanaNo} name={'challanaNo'} label={'Challan Number'} errorMessage={''} /></Col>
            <Col lg={3} className="mt-2">
              <Button btnName={'Get Details'} type={'button'} onClick={handleGetDetails} disabled={challanaNo.length !== 14} />
            </Col>
          </Row>
          <div className="container gettabledetails mt-4">
            {showTable && Loading.enable == false ? (
              <div className='pageTableMain'>
                <div className='tableWithPagination'>
                  <table className="tableData listData tableheadBg table table-responsive text-center">
                    <thead>
                      <tr>
                        <th>Challan No</th>
                        <th>SR Code</th>
                        <th>Book No</th>
                        <th>Registration Year</th>
                        <th>CS No</th>
                        <th>Receipt NO</th>
                        <th>Receipt Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      {challanData.length > 0 ? (
                        challanData.map(item => (
                          <tr key={item.SR_CODE}>
                            <td>{item.CFMS_CHALLAN}</td>
                            <td>{item.SR_CODE}</td>
                            <td>{item.BOOK_NO}</td>
                            <td>{item.REG_YEAR}</td>
                            <td>{item.DOCT_NO}</td>
                            <td>{item.RCPTNO}</td>
                            <td>{item.RCPTYR}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="text-center text-danger">
                            <strong>No Data Found</strong>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ChallanaDetails;
