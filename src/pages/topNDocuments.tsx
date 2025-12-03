import React, { useState, useEffect, useRef, useMemo } from 'react'
import TableDropDown from '../components/TableDropDown';
import TableSelectDate from '../components/TableSelectDate';
import TableInputText from '../components/TableInputText';
import Select from 'react-select';
import { getDistrictDetails, getTopNDocumentsData, getTopNDocumentsDetailData, getSelectedDocumentDetails } from '../axios';
import { Loading, ShowAlert, CallingAxios, CheckStorageData } from '../GenericFunctions';
import moment from 'moment';
import Image from "next/image";
import Button from '../components/Button';
import { Table } from 'react-bootstrap';
import { useReactToPrint } from 'react-to-print'

const Allocation = () => {

  const PDF = useRef();
  const [districts, setDistricts] = useState([]);
  const [fetchdata, setFetchData] = useState([]);
  const [fetchdataOne, setFetchDataOne] = useState([]);
  const [fetchdataTwo, setFetchDataTwo] = useState([]);

  const [inputValues, setInputValues] = useState({});

  const [showTable, setShowTable] = useState({
    showTable1: true,
    showTable2: false,
    showTable3: false,
    showTable4: false
  });

  const [formData, setFormData] = useState({
    district: "",
    fromDate: "",
    toDate: "",
    countOfDoucuments: ''
  });

  // useEffect(() => {
  //     (async () => {
  //         Loading(true)
  //         let result = await getDistrictDetails();
  //         Loading(false)
  //         if (!result.status) {
  //             ShowAlert(false, result.message, '');
  //         } else {
  //             const mappedData = result.data.map(item => ({
  //                 id: item.DR_CD,
  //                 name: item.DR_NAME
  //             }));
  //             setDistricts(mappedData);
  //         }
  //     })()
  // }, [])


  useEffect(() => {
    const checkLoginDetails = async () => {
      let memory = CheckStorageData(["loginDetails"]);
      if (!memory[0]) {
        ShowAlert(false, "Invalid Login", "/", "4000");
      } else {
        let result = await CallingAxios(getDistrictDetails());
        if (!result.status) {
          ShowAlert(false, result.message, '');
        } else {
          const mappedData = result.data.map(item => ({
            id: item.DR_CD,
            name: item.DR_NAME
          }));
          setDistricts(mappedData);
        }
      }
    };

    checkLoginDetails();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    const isNumericField = ["countOfDoucuments"].includes(name);
    const numericValue = isNumericField ? /^\d*$/.test(value) ? value : formData[name] : value;
    if (name === 'fromDate') {
      setFormData({
        ...formData,
        [name]: numericValue,
        toDate: ''
      });
    } else {
      setFormData({
        ...formData,
        [name]: numericValue
      });
    }
  };


  const handleInput = (e, index) => {
    const { name, value } = e.target;
    if (/^\d*$/.test(value) || value === '') {
      setInputValues(prevState => ({
        ...prevState,
        [index]: {
          ...prevState[index],
          [name]: value
        }
      }));
    }
  };



  const handleSubmit = async () => {
    try {
      let data = {
        DR_CD: formData.district,
        FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
        TO_DATE: moment(formData.toDate).format("DD-MM-YYYY")
      };

      const result = await CallingAxios(getTopNDocumentsData(data));
      if (result.status) {
        if (result.data.length > 0) {
          setFetchData(result.data);
          setShowTable({
            ...showTable,
            showTable1: false,
            showTable2: true
          });
          setCurrentPage(1);
          setPageSize(5);
        }
        else {
          ShowAlert(false, "No Data Found", "");
          setFetchData([]);
        }
      } else {
        ShowAlert(false, result.message, "");
        setFetchData([]);
      }
    } catch (error) {
      console.error("Error fetching Top N Document details:", error);
      ShowAlert(false, error.message, "");
      setFetchData([]);
    }
  }


  const handleBack = () => {
    setShowTable({
      ...showTable,
      showTable1: true,
      showTable2: false,
      showTable3: false,
      showTable4: false
    });
    setFetchData([]);
    setFetchDataOne([]);
    setFetchDataTwo([]);
    setFormData({
      ...formData,
      district: '',
      fromDate: '',
      toDate: ''
    })
    setInputValues({});
    setCountValue('');
    setSelectAllChecked(false);
    setSelectedCheckboxes([]);
    setCurrentPage(1);
    setPageSize(5);
  }

  const handleBack1 = () => {
    setShowTable({
      ...showTable,
      showTable1: false,
      showTable2: true,
      showTable3: false,
      showTable4: false
    });
    setFetchDataOne([]);
    setFetchDataTwo([]);
    setInputValues({});
    setCountValue('');
    setSelectAllChecked(false);
    setSelectedCheckboxes([]);
    setCurrentPage1(1);
    setPageSize1(5);
  }

  const handleBack2 = () => {
    setShowTable({
      ...showTable,
      showTable1: false,
      showTable2: false,
      showTable3: true,
      showTable4: false
    });
    setFetchDataTwo([]);
    setInputValues({});
    setSelectAllChecked(false);
    setSelectedCheckboxes([]);
    setCurrentPage2(1); 
    setPageSize2(5);  
  }

  const [countValue, setCountValue] = useState('')


  const handleDocuments = async (item, index) => {
    try {
      if (((item.COUNT / 2) >= inputValues[index].inputValues) && inputValues[index].inputValues) {
        setCountValue(inputValues[index].inputValues)
        let data = {
          SR_CODE: item.SR_CODE,
          FROM_DATE: moment(formData.fromDate).format("DD-MM-YYYY"),
          TO_DATE: moment(formData.toDate).format("DD-MM-YYYY"),
          ROWS: inputValues[index].inputValues
        };
        const result = await CallingAxios(getTopNDocumentsDetailData(data));
        if (result.status) {
          if (result.data.length > 0) {
            setFetchDataOne(result.data);
            setShowTable({
              ...showTable,
              showTable1: false,
              showTable2: false,
              showTable3: true
            })
            setCurrentPage(1);
            setPageSize(5);
          }
          else {
            ShowAlert(false, "No Data Found", "");
            setFetchDataOne([]);
          }
        } else {
          ShowAlert(false, result.message, "");
          setFetchDataOne([]);
        }
      } else {
        ShowAlert(false, "Number should not be greater than the 50% of resulted documents", "");
      }
    } catch (error) {
      console.error("Error fetching Top N Document details:", error);
      ShowAlert(false, error.message, "");
      setFetchDataOne([]);
    }
  }

  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);

  const handleCheckboxChange = (index) => {
    const updatedSelectedCheckboxes = { ...selectedCheckboxes };
    console.log(updatedSelectedCheckboxes,'single');
    const currentPageSelected = updatedSelectedCheckboxes[currentPage1] || [];
    currentPageSelected[index] = !currentPageSelected[index];
    updatedSelectedCheckboxes[currentPage1] = currentPageSelected;
    setSelectedCheckboxes(updatedSelectedCheckboxes);
  };

  // const handleSelectAllChange = (e) => {
  //   const isChecked = e.target.checked;
  //   setSelectAllChecked(isChecked);
  //   const updatedSelectedCheckboxes = fetchdataOne.map(() => isChecked);
  //   console.log(updatedSelectedCheckboxes);
  //   setSelectedCheckboxes(updatedSelectedCheckboxes);
  // }; 
  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked;
    setSelectAllChecked(isChecked);
    const updatedSelectedCheckboxes = [];
    for (let i = 1; i <= totalPages1; i++) {
      updatedSelectedCheckboxes[i] = Array(PageSize1).fill(isChecked);
    }
    console.log(updatedSelectedCheckboxes);
    setSelectedCheckboxes(updatedSelectedCheckboxes);
  };


  const handleSubmitData = async () => {
    try {
      // let selectedData = fetchdataOne.filter((item, index) => selectedCheckboxes[index]);
      let selectedData = [];
      Object.keys(selectedCheckboxes).forEach(page => {
        const pageIndex = parseInt(page);
        const startIndex = (pageIndex - 1) * PageSize1;
          selectedCheckboxes[page].forEach((isSelected, index) => {
            if(isSelected && fetchdataOne[startIndex + index]) {
                selectedData.push(fetchdataOne[startIndex + index])
            }
          })
      })
      console.log(selectedData);
      let responseArray = selectedData.map((dataItem) => {
        return CallingAxios(getSelectedDocumentDetails(dataItem));
      });
      let responses = await Promise.all(responseArray);
      let dataArray = [];
      for (let i = 0; i < responses.length; i++) {
        try {
          if (responses[i].data && responses[i].data.length > 0) {
            for (let j = 0; j < responses[i].data.length; j++) {
              dataArray.push(responses[i].data[j]);
            }
          }
        } catch (error) {
          console.error(`Error processing response data for index ${i}:`, error);
        }
      }
      console.log(dataArray.length);
      if (dataArray.length > 0) {
        setShowTable({
          ...showTable,
          showTable1: false,
          showTable2: false,
          showTable3: false,
          showTable4: true
        })
        setFetchDataTwo(dataArray);
        setCurrentPage1(1);
        setPageSize1(5);
      }
      else {
        ShowAlert(false, "No Data Found", "");
      }
    } catch (error) {
      console.error('Error handling data submission:', error);
      ShowAlert(false, error.message, "");
    }
  };


  const generatePDE = useReactToPrint({
    content: () => PDF.current,
    documentTitle: "Top N Documents Report"
  })



  const [currentPage, setCurrentPage] = useState(1);
  const [PageSize, setPageSize] = useState(5);
  const totalPages = Math.ceil(fetchdata.length / PageSize);
  const fetcheddata = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return fetchdata.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, PageSize, fetchdata]);

  //fetchdataOne
  const [currentPage1, setCurrentPage1] = useState(1);
  const [PageSize1, setPageSize1] = useState(5);
  const totalPages1 = Math.ceil(fetchdataOne.length / PageSize1);
  const fetcheddata1 = useMemo(() => {
    const firstPageIndex1 = (currentPage1 - 1) * PageSize1;
    const lastPageIndex1 = firstPageIndex1 + PageSize1;
    return fetchdataOne.slice(firstPageIndex1, lastPageIndex1);
  }, [currentPage1, PageSize1, fetchdataOne]);

  //fetchdataTwo
  const [currentPage2, setCurrentPage2] = useState(1);
  const [PageSize2, setPageSize2] = useState(5);
  const totalPages2 = Math.ceil(fetchdataTwo.length / PageSize2);
  const fetcheddata2 = useMemo(() => {
    const firstPageIndex2 = (currentPage2 - 1) * PageSize2;
    const lastPageIndex2 = firstPageIndex2 + PageSize2;
    return fetchdataTwo.slice(firstPageIndex2, lastPageIndex2);
  }, [currentPage2, PageSize2, fetchdataTwo]);

  return (
    <div className={`pageMainWrap innerpage`}>
      <div className="mainWrapper">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>Top N Document Reports</h4>
          </div>
          {showTable.showTable1 && <div>
            <div className="row m-0 mx-5">
              <p className="text-danger fs-6 fw-bold">
                [Top documents registered having highest chargeable value]
                <span className="text-dark"></span>
              </p>
              <p className="text-danger fs-6 fw-bold text-center"></p>
              <div className="row text-dark">
                <div className='col-lg-4'>
                  <TableDropDown multi={true} required={true} keyName='' keyValue='' label="District" errorMessage='' value={formData.district} name="district" options={districts} onChange={handleChange} />
                </div>
                <div className="col-lg-4">
                  <TableSelectDate name={"fromDate"} label={"From Date"} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={formData.fromDate} disabled={false} onChange={handleChange} placeholder={''} required={true} />
                </div>
                <div className="col-md-4">
                  <TableSelectDate name={"toDate"} label={"To Date"} min={formData.fromDate} max={(moment(moment().toDate())).format("YYYY-MM-DD")} errorMessage={""} value={formData.toDate} disabled={false} onChange={handleChange} placeholder={''} required={true} />
                </div>
              </div>
            </div>
            <div className="mt-3 d-flex justify-content-center ">
              <Button type="button" btnName={'Submit'} onClick={handleSubmit} disabled={!(formData.fromDate && formData.toDate && formData.district)} />
            </div>
          </div>}

          {
            showTable.showTable2 && <div className='mx-5'>
              <div className='d-flex justify-content-between'>
                <div>
                  <p className="text-dark fs-6 fw-bold">
                    [Top documents registered having highest chargeable value]
                    <span className="text-danger"> District : {fetchdata[0].DR_NAME}</span>
                  </p>
                </div>
                <div>
                  <span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.toDate).format("DD-MM-YYYY")}
                </div>
              </div>
              <div>
                <Table className='TableviewData1 header mt-3'>
                  <thead style={{ backgroundColor: '#274c77' }}>
                    <tr className='text-white'>
                      <th style={{ width: '6%' }}>SL. NO.</th>
                      <th style={{ width: '30%' }}>SR CODE & SR NAME </th>
                      <th style={{ width: '20%' }}>NO. OF DOCUMENTS</th>
                      <th className='text-center'>Less than or equal to 50% of No. of documents</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      fetcheddata.map((item, index) => (
                        <tr key={index} style={{ verticalAlign: "middle" }}>
                          <td>{index + 1 + (currentPage - 1) * PageSize}</td>
                          <td>{item.SR_CODE + '-' + item.SR_NAME}</td>
                          <td>{item.COUNT}</td>
                          <td className='d-flex align-items-center justify-content-evenly'>
                            <div className='fw-bold'>top</div>
                            <div><TableInputText name={"inputValues"} label={""} errorMessage={""} value={inputValues[index] ? inputValues[index].countOfDoucuments : ""} type={''} onChange={(e) => handleInput(e, index)} autoComplete={false} /></div>
                            <div className='topNTable'><Button type="button" btnName={'DOCUMENTS'} onClick={() => { handleDocuments(item, index) }} /></div>
                          </td>
                        </tr>
                      ))
                    }
                    {fetchdata.length === 0 && <tr><td colSpan={5} className='text-danger fw-bold'>No data found</td></tr>}
                  </tbody>
                </Table>
              </div>
              <div className="pagination d-flex align-items-center justify-content-end">
                <div className="paginationMain ">
                  <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                    <li className="PageItems">
                      Items per page:{" "}
                      <select className='text-center'
                        value={PageSize}
                        onChange={(e) => {
                          setPageSize(Number(e.target.value));
                          setCurrentPage(1);
                          setInputValues([]);
                        }}
                      >
                        {[5, 10, 15, 20, 30, 40, 50].map((pageSize) => (
                          <option key={pageSize} value={pageSize}>
                            {pageSize}
                          </option>
                        ))}
                      </select>
                    </li>
                    <li className="pagesList ms-3 mb-3">
                      <a className="page-link">
                        Page {currentPage} of {Math.ceil(fetchdata.length / PageSize)}
                      </a>
                    </li>
                  </ul>
                </div>
                <div className='paginationMain d-flex ms-3'>
                  <ul className='pagination d-flex'>
                    <li className='paginationPrev pageNav'
                      onClick={() => {
                        setCurrentPage(currentPage > 1 ? currentPage - 1 : currentPage);
                        setInputValues([]);
                      }}
                    // disabled={currentPage === 1}
                    >
                      <a className="page-link mb-2">
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                      </a>
                    </li>
                    <li className='paginationNext pageNav'
                      onClick={() => {
                        setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages);
                        setInputValues([]);
                      }}
                    // disabled={currentPage === totalPages}
                    >
                      <a className="page-link mb-4 ms-2">
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                      </a>
                    </li>
                  </ul>
                </div>

              </div>
              <div className='text-end backBtn mb-3'>
                <Button type="button" btnName={'BACK'} onClick={handleBack} />
              </div>
            </div>
          }

          {
            showTable.showTable3 && <div className='mx-5'>
              <div className='text-center'>
                <div className='h3 fw-bold'>Report on top {countValue} documents</div>
                <div><span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.toDate).format("DD-MM-YYYY")}</div>
                <div className='fw-bold'>SRO : <span className='text-danger fw-bold'>{fetchdataOne[0].SR_NAME + '-' + fetchdataOne[0].SR_CODE}</span></div>
                <div>[Top {countValue} documents registered having highest chargeable value]</div>
              </div>
              {/* <div className='d-flex justify-content-between'>
                            <div>
                                <p className="text-dark fs-6 fw-bold">
                                    [Top documents registered having highest chargeable value]
                                    <span className="text-danger"> District : {fetchdata[0].DR_NAME}</span>
                                </p>
                            </div>
                            <div>
                                <span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.fromDate).format("DD-MM-YYYY")}
                            </div>
                        </div> */}
              <div>
                <Table className='TableviewData header mt-3'>
                  <thead style={{ backgroundColor: '#274c77' }}>
                    <tr style={{ textAlign: 'center' }}>
                      <th style={{ width: '10%' }}>SL. NO.</th>
                      <th style={{ width: '30%' }}>DOCT. NO. / REG. YEAR</th>
                      <th style={{ width: '20%' }}>CHARGEABLE VALUE</th>
                      <th>NATURE OF DOCUMENT</th>
                      <th>SELECT ALL <input type='checkbox' onChange={handleSelectAllChange} checked={selectAllChecked} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      fetcheddata1.map((item, index) => (
                        <tr key={index}>
                          <td>{index + 1 + (currentPage1 - 1) * PageSize1}</td>
                          <td>{item.RDOCT_NO + '/' + item.RYEAR}</td>
                          <td>{item.FINAL_TAXABLE_VALUE}</td>
                          <td className=''>{item.OTHERS_DESC}</td>
                          <td><input type='checkbox' onChange={() => handleCheckboxChange(index)}  checked={selectedCheckboxes[currentPage1]?.[index]  || false}  /></td>                        </tr>
                      ))
                    }
                    {fetchdataOne.length === 0 && <tr><td colSpan={5} className='text-danger fw-bold'>No data found</td></tr>}
                  </tbody>
                </Table>
              </div>
              <div className="pagination d-flex align-items-center justify-content-end">
                <div className="paginationMain mb-4">
                  <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                    <li className="PageItems">
                      Items per page:{" "}
                      <select className='text-center'
                        value={PageSize1}
                        onChange={(e) => {
                          setPageSize1(Number(e.target.value));
                          setCurrentPage1(1);
                          setSelectAllChecked(false);
                          setSelectedCheckboxes([]);
                        }}
                      >
                        {[5, 10, 15, 20, 30, 40, 50].map((pageSize1) => (
                          <option key={pageSize1} value={pageSize1}>
                            {pageSize1}
                          </option>
                        ))}
                      </select>
                    </li>
                    <li className="pagesList  ms-3 mb-3">
                      <a className="page-link">
                        Page {currentPage1} of {Math.ceil(fetchdataOne.length / PageSize1)}
                      </a>
                    </li>
                  </ul>
                </div>
                <div className='paginationMain d-flex ms-3 mb-3'>
                  <ul className='pagination d-flex'>
                    <li className='paginationPrev pageNav' onClick={() => setCurrentPage1(currentPage1 > 1 ? currentPage1 - 1 : currentPage1)}
                    // disabled={currentPage === 1}
                    >
                      <a className="page-link mb-2"  >
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                      </a>
                    </li>
                    <li className='paginationNext pageNav ' onClick={() => setCurrentPage1(currentPage1 < totalPages1 ? currentPage1 + 1 : totalPages1)}
                    // disabled={currentPage === totalPages}
                    >
                      <a className="page-link mb-4 ms-2">
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className='text-end d-flex justify-content-center'>
                <div className='me-4 mb-3'>
                  <Button type="button" btnName={'BACK'} onClick={handleBack1} />
                </div>
                <div><Button type="button" btnName={'SUBMIT'} onClick={handleSubmitData} />
                </div>
              </div>
            </div>
          }

          {
            showTable.showTable4 && <div className='mx-5'>
              <div ref={PDF}>
                <div className='text-center'>
                  <div className='h3 fw-bold'>Report on top {countValue} documents</div>
                  <div><span className='fw-bold'>Period : </span>{moment(formData.fromDate).format("DD-MM-YYYY")} <span className='fw-bold'>to</span> {moment(formData.toDate).format("DD-MM-YYYY")}</div>
                  <div className='fw-bold'>SRO : <span className='text-danger fw-bold'>{fetchdataOne[0].SR_NAME + '-' + fetchdataOne[0].SR_CODE}</span></div>
                  <div className='text-danger'>[Top documents registered having highest chargeable value]</div>
                </div>
                <div>
                  <Table className='TableviewData header mt-3'>
                    <thead style={{ backgroundColor: '#274c77', verticalAlign: 'middle' }}>
                      <tr>
                        <th style={{ width: '6%' }}>SL. NO.</th>
                        <th style={{ width: '35%' }}>PROPERTY</th>
                        <th style={{ width: '15%' }}><div>SRCODE</div><div>DOCTNO</div><div>REGYEAR</div><div>SCHEDULE_NO</div><div>(Document_Id)</div></th>
                        <th><div>[NATURE]</div><div>[CHARGEABLE VALUE]</div><div>[REGISTRATION DATE]</div></th>
                        <th>NAME OF PARTIES</th>
                        <th>ADDRESS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        fetcheddata2.map((item, index) => (
                          <tr key={index}>
                            <td>{index + 1 + (currentPage2 - 1) * PageSize2}</td>
                            <td>{item.properties[0].LOC_HAB_NAME + `(${item.properties[0].WARD_NO + '-' + item.properties[0].BLOCK_NO})` + ' W-B:' + item.properties[0].WARD_NO + '-' + item.properties[0].BLOCK_NO + 'SURVEY: ' + item.properties[0].SURVEY_NO + `${item.properties[0].OLD_HOUSE_NO ? 'HOUSE:' + item.properties[0].OLD_HOUSE_NO : ''}` + 'EXTENT:' + item.properties[0].SURVEY_EXT + 'Acres BUILT: ' + item.properties[0].TOTAL_PLINTH + ' Sft Boundaries: [N]: ' + item.properties[0].NORTH + '[S]: ' + item.properties[0].SOUTH + '[E]: ' + item.properties[0].EAST + '[W]: ' + item.properties[0].WEST}</td>
                            <td><div>{item.SR_CODE}</div><div>{item.RDOCT_NO}</div><div>{item.RYEAR}</div><div>{item.properties[0].SCHEDULE_NO}</div></td>
                            <td className=''><div>{item.OTHERS_DESC}({item.TRAN_MAJ_CODE + item.TRAN_MIN_CODE})</div><div>{item.FINAL_TAXABLE_VALUE}</div><div>{moment(item.TIME_STAMP).format("DD-MM-YYYY")}</div></td>
                            <td>{item.parties.map((item: { CODE: any; NAME: string; }, index: React.Key) => (
                              <div key={index}>
                                <div>{`(${item.CODE})` + item.NAME}</div>
                              </div>
                            ))}
                            </td>
                            <td>{item.parties.map((item: { ADDRESS1: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | React.ReactFragment | React.ReactPortal; }, index: React.Key) => (
                              <div key={index}>
                                <div>{item.ADDRESS1}</div>
                              </div>
                            ))}
                            </td>
                          </tr>
                        ))
                      }
                      {fetchdataTwo.length === 0 && <tr><td colSpan={6} className='text-danger fw-bold'>No data found</td></tr>}
                    </tbody>
                  </Table>
                </div>
              </div>
              <div className="pagination d-flex align-items-center justify-content-end">
                <div className="paginationMain mb-4">
                  <ul className="pagination d-flex align-items-center justify-content-end mb-4">
                    <li className="PageItems">
                      Items per page:{" "}
                      <select className='text-center'
                        value={PageSize2}
                        onChange={(e) => {
                          setPageSize2(Number(e.target.value));
                          setCurrentPage2(1);
                        }}
                      >
                        {[5, 10, 15, 20, 30, 40, 50].map((pageSize2) => (
                          <option key={pageSize2} value={pageSize2}>
                            {pageSize2}
                          </option>
                        ))}
                      </select>
                    </li>
                    <li className="pagesList ms-3 mb-3 ">
                      <a className="page-link">
                        Page {currentPage2} of {Math.ceil(fetchdataTwo.length / PageSize2)}
                      </a>
                    </li>
                  </ul>
                </div>
                <div className='paginationMain d-flex ms-3 mb-3'>
                  <ul className='pagination d-flex'>
                    <li className='paginationPrev pageNav' onClick={() => setCurrentPage2(currentPage2 > 1 ? currentPage2 - 1 : currentPage2)}
                    // disabled={currentPage === 1}
                    >
                      <a className="page-link mb-2"  >
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-prev.jpg" />
                      </a>
                    </li>
                    <li className='paginationNext pageNav ' onClick={() => setCurrentPage2(currentPage2 < totalPages2 ? currentPage2 + 1 : totalPages2)}
                    // disabled={currentPage === totalPages}
                    >
                      <a className="page-link mb-4 ms-2">
                        <Image alt='Image' width={15} height={18} src="/card/images/pagination-next.jpg" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          }
          {
            showTable.showTable4 && <div className='text-end d-flex justify-content-center'>
              <div className='me-4 mb-3'>
                <Button type="button" btnName={'BACK'} onClick={handleBack2} />
              </div>
              <div>
                <Button type="button" btnName={'PRINT PDF'} onClick={generatePDE} />
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Allocation
