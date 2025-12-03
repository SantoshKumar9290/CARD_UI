import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Head from 'next/head';
import { CSVLink } from 'react-csv';
import { Col, Container, Row, Table, Button, Form } from "react-bootstrap";
import { CallingAxios, ShowAlert } from '../../GenericFunctions';
import TableText from "../../components/TableText";
import { useRouter } from 'next/router';
import { RiFileExcel2Fill } from "react-icons/ri";
import { FaFilePdf } from "react-icons/fa6";
import { IoArrowBackCircle } from "react-icons/io5";
import { getStampsSrStockDistReport, getStampsStockDistReport } from "../../axios";
import instance from "../../redux/api";

const StampsReport = () => {
  const initializeDate = new Date();
  const [revdata, setRevData] = useState([]);
  const [show, setShow] = useState(false);
  const [SroCode, setSroCode] = useState([])
  const [SRO, setSRO] = useState([])
  const [count, setCount] = useState([]);
  const PDF = useRef(null);
  const [showbutton, setShowbutton] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [selectedDR, setSelectedDR] = useState('Select');
  const [dataToPrint, setDatatoprint] = useState([])
  const [stampType, setStampType] = useState('');
  const [stamp, setStamp] = useState([]);
  const router = useRouter();
  const [DR, setDR] = useState([])


  const handleTableRowClick = (DR_CD: any, DR_Name: any) => {
    const url = `${process.env.BACKEND_URL}/card2/v1/stamp/getStampAvilReportSro?stampType=${stampType}&DR_CD=${DR_CD}`;
    CallingAxios(instance.get(url))
      .then((response) => {
        if (response.data?.data?.length > 0) {
          setDatatoprint(response.data.data);
        } else {
          ShowAlert(false, 'No Data Found.', '')
        }
        setSelectedDR('');
        setDR(DR_Name)

      })
      .catch((error) => {
        console.error("Error fetching data from other API:", error);
      });
  };

  const handleSROPrint = async () => {
    try {
      const arrayToSend = Array.isArray(revdata) && revdata.length > 0 ? revdata : count;
      const data = {
        DR_NAME: DR,
        SRO: SRO,
        SroCode: SroCode,
        type: stampType,
        arrayData: arrayToSend
      };

      const result = await CallingAxios(getStampsSrStockDistReport(data));

      if (result.status && result.data?.pdf) {
        const binaryPdf = atob(result.data.pdf);
        const uint8Array = Uint8Array.from(binaryPdf, char => char.charCodeAt(0));
        const blob = new Blob([uint8Array], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        window.open(url);
      } else {
        ShowAlert(false, "No Data Found", "");
      }
    } catch (error) {
      console.error("Error fetching Selected Document PDF report:", error);
      ShowAlert(false, error.message, "");
    }
  };



  const handlePrint = async () => {
    try {
      const arrayToSend = dataToPrint.length > 0 ? dataToPrint : stamp;
      let data = {
        arrayData: arrayToSend,
        type: stampType
      };

      const result = await CallingAxios(getStampsStockDistReport(data));
      if (result.status && result.data && result.data.pdf) {

        const binaryPdf = atob(result.data.pdf);
        const arrayBuffer = new ArrayBuffer(binaryPdf.length);
        const uint8Array = new Uint8Array(arrayBuffer);
        for (let i = 0; i < binaryPdf.length; i++) {
          uint8Array[i] = binaryPdf.charCodeAt(i);
        }
        const blob = new Blob([uint8Array], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        window.open(url);
      } else {
        ShowAlert(false, "No Data Found", "");
      }
    } catch (error) {
      console.error("Error fetching Selected Document PDF report:", error);
      ShowAlert(false, error.message, "");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (stampType) {
      CallingAxios(instance.get(`${process.env.BACKEND_URL}/card2/v1/stamp/getStampAvilReportDist?stampType=${stampType}`))
        .then((response) => {
          if (response.data?.data?.length > 0) {
            setStamp(response.data.data);

          } else {
            ShowAlert(false, 'No Data Found', '')
          }
          setShowTable(true);
        })
        .catch((error) => {
          console.error("Error fetching stamp data:", error);
        });
    } else {
      console.error("Please select a stamp type.");
    }
  };

  const handleTableRowClicks = (sr_code: any, sr_name: any) => {
    CallingAxios(instance.get(`${process.env.BACKEND_URL}/card2/v1/stamp/getStampSroAvilReport?SR_code=${sr_code}&stampType=${stampType}`))
      .then((response) => {
        if (response.data?.data?.length > 0) {
          setRevData(response.data.data)
        } else {
          ShowAlert(false, 'No Data Found', '')
        }
        setShow(true)
        setShowTable(false)
        setSRO(sr_name)
        setSroCode(sr_code)
      })
      .catch((error) => {
        console.error("Error fetching data from other API:", error);
      });
  };

  const handleBack = () => {
    setDatatoprint([]);
    setSelectedDR('Select');
  }

  const Back2 = () => {
    if (dataToPrint.length != 0)
      setShowTable(true)
    setShow(false)
  }

  const Back = () => {
    router.reload();
  }

  const districtTotal = stamp.reduce((sum, item) => sum + Number(item.DR_WISE_AVAILABLE + item.SR_WISE_AVAILABLE), 0);
  const sroTotal = dataToPrint.reduce((sum, item) => sum + Number(item.BALANCE), 0);

  const isSROLevel = dataToPrint.length > 0;

  const formattedDistrictData = stamp.map((item) => ({
    "District Details": item.DR_NAME || "N/A",
    "Available Stock": Number(item.SR_WISE_AVAILABLE || 0) + Number(item.DR_WISE_AVAILABLE || 0),
  }));

  formattedDistrictData.push({
    "District Details": "Total",
    "Available Stock": stamp.reduce(
      (sum, item) =>
        sum +
        Number(item.SR_WISE_AVAILABLE || 0) +
        Number(item.DR_WISE_AVAILABLE || 0),
      0
    ),
  });

  const formattedSROData = dataToPrint.map((item) => ({
    "SRO Details": `${item.SR_NAME || "N/A"} (${item.SR_CODE || "N/A"})`,
    "Available Stock": Number(item.SR_WISE_AVAILABLE || item.BALANCE || 0),
  }));

  formattedSROData.push({
    "SRO Details": "Total",
    "Available Stock": dataToPrint.reduce(
      (sum, item) => sum + Number(item.SR_WISE_AVAILABLE || item.BALANCE || 0),
      0
    ),
  });


  type RevRow = {
    "S.No": number | null;
    "Stamp Name": string;
    "Denomination": string;
    "Available Stock": number;
  };

  const formattedRevData = revdata.map((item, index) => ({
    "S.No": index + 1,
    "Stamp Name": item.STAMP_NAME || "N/A",
    "Denomination": item.DENOMINATION || "N/A",
    "Available Stock": item.BALANCE || 0,
  }));

  formattedRevData.push({
    "S.No": null,
    "Stamp Name": "Total",
    "Denomination": "",
    "Available Stock": revdata.reduce((total, item) => total + (parseInt(item.BALANCE) || 0), 0),
  });




  return (
    <div className='pageContainer'>
      <Head>
        <title>Stamps Stock Report - IGRS</title>
        <meta name='description' content='login' />
        <link rel='icon' href='/igrs/igrsfavicon.ico' />
      </Head>
      {!showTable && !show &&
        <main className='main-wrap full-page-section'>
          <div className='page-inner-sec'>
            <div className='page-right-area'>
              <div className='page-right-inner'>
                {!show &&
                  <Container>
                    <Row>
                      <Col lg={12} md={12} xs={12}>
                        <div className='aboutIntro'>
                          <div className='d-flex justify-content-between page-breadcrumbs'>
                            <div className='left-breadcrumb'>
                            </div>
                          </div>
                          <div className='page-title text-center'>
                            <h1>Stamps Stock Report</h1>
                          </div>
                        </div>
                      </Col>
                    </Row>
                    <div className='finalReportInfo'>
                      <div className='certified-main '>
                        <div>
                          <div>
                            <Row className="mx-5">
                              <Col lg={4} md={6} sm={6} className="mt-1">
                                <TableText label={'Stamp Type'} required={true} LeftSpace={false} />
                                <Form.Select
                                  name="stampType"
                                  value={stampType}
                                  onChange={(e) => setStampType(e.target.value)}
                                  required
                                >
                                  <option value="">Select Stamp Type</option>
                                  <option value="Judicial">Judicial Stamps</option>
                                  <option value="Non-Judicial">Non-Judicial Stamps</option>
                                </Form.Select>
                              </Col>
                              <Col lg={4} md={6} sm={6} className="mt-4">
                                <Button type='button' onClick={handleSubmit}>Get Report</Button>
                              </Col>
                            </Row>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Container>
                }
              </div>
            </div>
          </div>
        </main>
      }
      <div>
        <div>
          {showTable && (
            <div className='mx-1'>
              <div className='row text-dark  mx-5 pb-3 mt-2'>
                <div ref={PDF} className='msTable'>
                  <div className='pageTable mx-4'>
                    <div className='page-inner-content mb-3'>
                      <div className='report-text'></div>
                      <div className='container'>
                        <Row className='justify-content-center mx-5'>
                          <Col xs={12}>
                            {dataToPrint.length === 0 ? (
                              <div>
                                <h5 className="text-center mb-3 mt-2" style={{ textDecoration: 'underline' }}>Stamps Stock Report</h5>
                                {!showbutton && (
                                  <Row className='justify-content-center mt-1 mx-2 pb-1 '>
                                    <Col lg={6} xs='auto'>
                                      {dataToPrint.length > 0 ? (
                                        <button className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }} onClick={handleBack}>
                                          < IoArrowBackCircle color="#ffffff" size={18} className="m-1" /> Back
                                        </button>
                                      ) : (
                                        <button className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }} onClick={Back}>
                                          < IoArrowBackCircle color="#ffffff" size={18} className="m-1" /> Back
                                        </button>
                                      )}
                                      <button onClick={handlePrint} className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }}>
                                        < FaFilePdf color="#ffffff" size={18} className="m-1" /> Print PDF
                                      </button>
                                      <CSVLink data={dataToPrint.length > 0 ? formattedSROData : formattedDistrictData} filename={dataToPrint.length > 0 ? 'SRO_Report.csv' : 'District_Report.csv'} className='printBtn btn btn-secondary' style={{ borderColor: '#55AD9B' }} >
                                        <RiFileExcel2Fill color="#ffffff" size={18} className="m-1" /> Print Excel
                                      </CSVLink>

                                    </Col>
                                    <Col lg={1}>
                                    </Col>
                                    <Col lg={5} className="mt-2">
                                      <h6>Stamp Type : <span style={{ color: 'red' }}>{stampType} Stamps</span></h6>
                                    </Col>
                                  </Row>
                                )}
                                <Table striped bordered hover responsive className='tableData listData tableheadBg text-center mb-1'>
                                  <thead style={{ backgroundColor: '#274c77', whiteSpace: 'nowrap' }}>
                                    <tr>
                                      <th style={{ border: '2px solid black' }}>S.NO</th>
                                      <th style={{ border: '2px solid black' }}>District</th>
                                      <th style={{ border: '2px solid black' }}>Available Stock</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {stamp.length > 0 ? (
                                      <>
                                        <tr className='finalreportrow'>
                                          <td style={{ border: '2px solid black' }}>1</td>
                                          <td style={{ color: 'blue', border: '2px solid black' }}>
                                            <a href="#" onClick={() => handleTableRowClick('SRO', 'ALL SROs')} className="print-link">ALL SROs</a>
                                          </td>
                                          <td style={{ border: '2px solid black' }}>
                                            {stamp.reduce((sum, item) => sum + Number(item.SR_WISE_AVAILABLE), 0)}</td>
                                        </tr>
                                        <tr className='finalreportrow'>
                                          <td style={{ border: '2px solid black' }}>2</td>
                                          <td style={{ color: 'blue', border: '2px solid black' }}>
                                            <a href="#" onClick={() => handleTableRowClick('DR', 'ALL DRs')} className="print-link">ALL DRs</a>
                                          </td>
                                          <td style={{ border: '2px solid black' }}>{stamp.reduce((sum, item) => sum + Number(item.DR_WISE_AVAILABLE), 0)}</td>
                                        </tr>
                                        {stamp.map((eachitem, index) => (
                                          <tr key={index + 1} className='finalreportrow'>
                                            <td style={{ border: '2px solid black' }}>{index + 3}</td>
                                            <td style={{ color: 'blue', border: '2px solid black' }}>
                                              <a href="#" onClick={() => handleTableRowClick(eachitem.DR_CD, eachitem.DR_NAME)} className="print-link">
                                                {eachitem.DR_NAME}
                                              </a>
                                            </td>
                                            <td style={{ border: '2px solid black' }}>{eachitem.SR_WISE_AVAILABLE + eachitem.DR_WISE_AVAILABLE}</td>
                                          </tr>
                                        ))}
                                      </>
                                    ) : (
                                      <tr>
                                        <td colSpan={3} className='text-danger text-center'>
                                          <strong>No data found.</strong>
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                  <tfoot>
                                    <tr>
                                      <td style={{ border: '2px solid black' }}></td>
                                      <td style={{ border: '2px solid black' }} className='text-center'><strong>Total</strong></td>
                                      <td style={{ border: '2px solid black' }}><strong>{districtTotal}</strong></td>
                                    </tr>
                                  </tfoot>
                                </Table>
                              </div>
                            ) : (
                              <div>
                                <div className=''>
                                  <h5 className="text-center mb-3 mt-3" style={{ textDecoration: 'underline' }}>Stamps Stock Report</h5>
                                </div>
                                {!showbutton && (
                                  <Row className='justify-content-center mt-1 mx-2 pb-1 '>
                                    <Col lg={6} xs='auto'>
                                      {dataToPrint.length > 0 ? (
                                        <button className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }} onClick={handleBack}>
                                          < IoArrowBackCircle color="#ffffff" size={18} className="m-1" /> Back
                                        </button>
                                      ) : (
                                        <button className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }} onClick={Back}>
                                          < IoArrowBackCircle color="#ffffff" size={18} className="m-1" /> Back
                                        </button>
                                      )}
                                      <button onClick={handlePrint} className='printBtn' style={{ borderColor: '#55AD9B', marginRight: '10px' }}>
                                        < FaFilePdf color="#ffffff" size={18} className="m-1" /> Print PDF
                                      </button>
                                      <CSVLink
                                        data={dataToPrint.length > 0 ? formattedSROData : formattedDistrictData}
                                        filename={dataToPrint.length > 0 ? 'SRO_Report.csv' : 'District_Report.csv'}
                                        className='printBtn btn btn-secondary'
                                        style={{ borderColor: '#55AD9B' }}
                                      >
                                        <RiFileExcel2Fill color="#ffffff" size={18} className="m-1" /> Print Excel
                                      </CSVLink>
                                    </Col>
                                    <Col lg={6} className="mt-2">
                                      <h6>District : <span style={{ color: 'red' }}>{DR} - {stampType} Stamps</span></h6>
                                    </Col>
                                  </Row>
                                )}
                                <Table striped bordered hover responsive className='tableData listData tableheadBg text-center' >
                                  <thead style={{ backgroundColor: '#274c77' }}>
                                    <tr>
                                      <th style={{ border: '2px solid black' }}>S.NO</th>
                                      <th style={{ border: '2px solid black' }}>SRO Name</th>
                                      <th style={{ border: '2px solid black' }}>Avilable Stock</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {dataToPrint.map((eachitem, index) => (
                                      <tr key={index} className='finalreportrow'>
                                        <td style={{ border: '2px solid black' }}>{index + 1}</td>
                                        <td style={{ color: 'blue', border: '2px solid black' }}>
                                          <a href="#" onClick={() => handleTableRowClicks(eachitem.SR_CODE, eachitem.SR_NAME)}>
                                            {eachitem.SR_NAME}-({eachitem.SR_CODE})
                                          </a>

                                        </td>
                                        <td style={{ border: '2px solid black', }}>{eachitem.BALANCE}</td>

                                      </tr>
                                    ))}
                                  </tbody>
                                  <tfoot>
                                    <tr>
                                      <td style={{ border: '2px solid black' }}></td>
                                      <td style={{ border: '2px solid black' }}><strong>Total</strong></td>
                                      <td style={{ border: '2px solid black' }}><strong>{sroTotal}</strong></td>
                                    </tr>
                                  </tfoot>
                                </Table>
                              </div>
                            )}
                          </Col>
                        </Row>
                        <div ref={PDF} style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {show &&
            <main className='main-wrap full-page-section printed-main-sec'>
              <div className='page-inner-sec'>
                <div className='page-right-area'>
                  <div className='page-right-inner'>
                    <div ref={PDF} className=''>
                      <Container>
                        <h5 className="text-center border-bottom ">Stamp Stock Report</h5>
                        <Row>
                          <Col lg={12} md={12} xs={12}>
                            <div>
                              <button className="printBtn mx-2" onClick={Back2}>
                                <IoArrowBackCircle color="#ffffff" size={18} className="m-1" /> Back
                              </button>
                              <button onClick={() => handleSROPrint()} className='printBtn'>
                                <FaFilePdf color="#ffffff" size={18} className="m-1" /> Print PDF
                              </button>
                              <CSVLink
                                data={formattedRevData}
                                filename="Stamp_Stock_Report.csv"
                                className='printBtn btn btn-secondary mx-2'
                                style={{ borderColor: '#55AD9B' }}
                              >
                                <RiFileExcel2Fill color="#ffffff" size={18} className="m-1" /> Print Excel
                              </CSVLink>
                            </div>
                            <div className='sroDetails'>
                              <Row className="align-items-center">
                                <Col lg={5} md={6} xs={12} className="text-start">
                                  <h6>District: {DR}</h6>
                                </Col>
                                <Col lg={4} md={6} xs={12} className="text-start">
                                  <h6>SRO: {SRO} - ({SroCode})</h6>
                                </Col>
                                <Col lg={3} md={6} xs={12} className="text-start">
                                  <h6>Stamp Type: {stampType} Stamps</h6>
                                </Col>
                              </Row>
                            </div>
                            <div className=' mb-5 table-responsive'>
                              <Table striped bordered className='tableData anyWhereTable'>
                                <thead className="text-white" style={{ backgroundColor: '#274c77', position: 'sticky', top: 0, zIndex: 1 }}>
                                  <tr style={{ whiteSpace: 'nowrap' }}>
                                    <th style={{ border: '2px solid black' }} className="text-center">S.No.</th>
                                    <th style={{ border: '2px solid black' }} className="text-center">Stamp Name(Code)</th>
                                    <th style={{ border: '2px solid black' }} className="text-center">Denomination</th>
                                    <th style={{ border: '2px solid black' }} className="text-center">Available Stock</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {revdata && Array.isArray(revdata) && revdata.length > 0 ? (
                                    <>
                                      {revdata.map((item, index) => (
                                        <tr key={index}>
                                          <td style={{ border: '2px solid black', textAlign: 'center' }}>{index + 1}</td>
                                          <td style={{ border: '2px solid black' }}>{item.STAMP_NAME}({item.STAMP_CODE})</td>
                                          <td style={{ whiteSpace: 'nowrap', border: '2px solid black', textAlign: 'center' }}>{item.DENOMINATION}</td>
                                          <td style={{ whiteSpace: 'nowrap', border: '2px solid black', textAlign: 'center' }}>{item.BALANCE}</td>
                                        </tr>
                                      ))}
                                      <tr style={{ fontWeight: 'bold', backgroundColor: '#e9ecef' }}>
                                        <td colSpan={1} style={{ border: '2px solid black' }} className="text-end"></td>
                                        <td style={{ border: '2px solid black' }} className="text-start">
                                          Total
                                        </td>
                                        <td style={{ border: '2px solid black' }}></td>
                                        <td style={{ border: '2px solid black' }} className="text-center">
                                          {
                                            revdata.reduce((total, item) => total + (parseInt(item.BALANCE) || 0), 0)
                                          }
                                        </td>
                                      </tr>

                                    </>
                                  ) : (
                                    <tr>
                                      <td style={{ border: '2px solid black' }} colSpan={4} className="text-center">No Data Found</td>
                                    </tr>
                                  )}
                                </tbody>
                              </Table>
                            </div>
                          </Col>
                        </Row>
                      </Container>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          }
        </div>
      </div>
    </div>
  );
};

export default StampsReport;