
import { useEffect, useState } from 'react';
import { getDistrictDetails, getSRODetailsAPI, getVillageDetailsAPI, getForm1Details, getMVURBANFORM1PdfGenerate, getMVURBANFORM2PdfGenerate, getMVRURALFORM4PdfGenerate, getMVRURALFORM3PdfGenerate, getForm2Details, getForm3Details, getForm4Details } from '../axios';
import TableDropDown from '../components/TableDropDown';
import Button from '../components/Button';
import { Col, Row, Table } from 'react-bootstrap';
import { CallingAxios, ShowAlert } from '../GenericFunctions';
import { CSVLink } from 'react-csv';
import moment from 'moment';
import ExcelJS from 'exceljs';

const ProhibitedProperty = () => {
    const [districtDetails, setDistrictDetails] = useState([]);
    const [sroDetails, setSroDetails] = useState([]);
    const [villageDetails, setVillageDetails] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [selectedSro, setSelectedSro] = useState('');
    const [selectedVillcode, setSelectedVillcode] = useState('');
    const [MarketValueDetails, setMarketValueDetails] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState('U');
    const [detailsButtonDisabled, setDetailsButtonDisabled] = useState(true);
    const [additionalOption, setAdditionalOption] = useState('');
    const [selectedVillageName, setSelectedVillageName] = useState('');




    useEffect(() => {
        getDistrictDetails()
            .then((response) => {
                setDistrictDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching district details:", error);
            });
    }, []);


    useEffect(() => {
        // Enable or disable the "Get Details" button based on whether all required selections are made
        if (selectedLocation === 'U') {
            setDetailsButtonDisabled(!selectedSro || !selectedVillcode || !additionalOption);
        } else {
            // For rural, also check if the district is selected
            setDetailsButtonDisabled(!selectedDistrict || !selectedSro || !selectedVillcode || !additionalOption);
        }
    }, [selectedLocation, selectedDistrict, selectedSro, selectedVillcode, additionalOption]);


    const handleDistrictChange = (e) => {
        let addvalue = e.target.value;
        setSelectedDistrict(addvalue);
        // Clear selected SRO, village, and prohibited details
        setSelectedSro('');
        setSelectedVillcode('');
        setVillageDetails([]);
        setMarketValueDetails([]);
        setAdditionalOption('');
        getSRODetailsAPI(addvalue)
            .then((response) => {
                setSroDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching SRO details:", error);
            });
    };

    const handleSroChange = (e) => {
        let addvalue1 = e.target.value;
        setSelectedSro(addvalue1);
        setSelectedVillcode('');
        setVillageDetails([]);
        setMarketValueDetails([]);
        setAdditionalOption('');
        getVillageDetailsAPI(addvalue1)
            .then((response) => {
                setVillageDetails(response.data);
            })
            .catch((error) => {
                console.error("Error fetching village details:", error);
            });
    };

    const handleVillagechange = (e) => {
        let addvalue2 = e.target.value;
        setSelectedVillcode(addvalue2);
        setMarketValueDetails([]);
        setAdditionalOption('');

        const selectedVillage = villageDetails.find(v => v.VILLAGE_CODE === addvalue2);
        if (selectedVillage) {
            setSelectedVillageName(selectedVillage.VILLAGE_NAME);
        }


    };

    const handleLocationChange = (e) => {
        setSelectedLocation(e.target.value);
        // Clear selected SRO, village, and prohibited details when location changes
        setSelectedSro('');
        setVillageDetails([]);
        setSroDetails([]);
        setSelectedVillcode('');
        setSelectedDistrict('');
        setMarketValueDetails([]);
        setAdditionalOption('');

    };

    const handleGetDetailsF1 = async () => {
        let result: any = await CallingAxios(getForm1Details(selectedSro, selectedVillcode));
        if (result.status) {
            setMarketValueDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No Data Found", undefined, undefined);
            }
        } else {
            ShowAlert(false, result.message, undefined, undefined);
        }
    };
    


    const handleGetDetailsF2 = async () => {
        let result: any = await CallingAxios(getForm2Details(selectedSro, selectedVillcode));
        if (result.status) {
            setMarketValueDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No Data Found", undefined, undefined);
            }
        }
        else { ShowAlert(false, result.message, ""); }
    }
    const handleGetDetailsF3 = async () => {
        let result: any = await CallingAxios(getForm3Details(selectedSro, selectedVillcode));
        if (result.status) {
            setMarketValueDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No Data Found", undefined, undefined);
            }
        }
        else { ShowAlert(false, result.message, ""); }
    }
    const handleGetDetailsF4 = async () => {
        let result: any = await CallingAxios(getForm4Details(selectedSro, selectedVillcode));
        if (result.status) {
            setMarketValueDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No Data Found", undefined, undefined);
            }
        }
        else { ShowAlert(false, result.message, ""); }
    }
     const generateExcelFromMarketValueDetails = async () => {

        if (!MarketValueDetails.length) {
            ShowAlert(false, "No data available", '');
            return;
        }
        const firstItem = MarketValueDetails[0];
        const sroCode = firstItem?.SRO_CODE || '-';
        const habitation = firstItem?.HABITATION || '-';

   
        

        const selectedFormLabel = (selectedLocation === 'U' ? urbanOptions : ruralOptions)
            .find(opt => opt.value === additionalOption)?.label || '';

        const selectedLocationLabel = selectedLocation === 'U' ? 'URBAN' : selectedLocation === 'R' ? 'RURAL' : '';
        const formHeaderLabel = `${selectedFormLabel} ${selectedLocationLabel} - MARKET VALUE REPORT`;

        try {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Market Value Report');


            const addHeader = (text, rowNumber, colSpan) => {
                const row = worksheet.getRow(rowNumber);
                const cell = row.getCell(1);
                cell.value = text;
                worksheet.mergeCells(rowNumber, 1, rowNumber, colSpan);
                cell.alignment = { horizontal: 'center' };
                return cell;
            };

            const getHeaderLabel = (uVal, rVal) => selectedLocation === 'U' ? uVal : (selectedLocation === 'R' ? rVal : '');

            const headers = [
                getHeaderLabel('Ward No - Block No', additionalOption === 'form3' ? 'Habitation' : 'Habitation'),
                getHeaderLabel(additionalOption === 'form1' ? 'Locality' : 'Door No', additionalOption === 'form3' ? 'Land Rate Rs.per Acre' : 'Survey No'),
                getHeaderLabel('Unit Rate', additionalOption === 'form3' ? 'Nature of Use' : 'Land Rate Rs.per Acre'),
                getHeaderLabel('Ground Floor', additionalOption === 'form3' ? 'Effective Date' : 'Nature of Use'),
                getHeaderLabel('First Floor', additionalOption !== 'form3' ? 'Effective Date' : ''),
                getHeaderLabel('Other Floor', ''),
                getHeaderLabel(additionalOption === 'form1' ? 'Classification' : 'Effective Date', ''),
                getHeaderLabel(additionalOption === 'form1' ? 'Effective Date' : '', ''),
                getHeaderLabel('Bi Number', ''),
                getHeaderLabel('Bi Word No', ''),
                getHeaderLabel('Bi Block No', '')
            ];
            addHeader('GOVERNMENT OF ANDHRA PRADESH', 1, headers.length).font = { size: 16, bold: true };
            addHeader(formHeaderLabel, 2, headers.length).font = { size: 12 };
            addHeader(`SRO-OFFICE:  (${sroCode || '-'})`, 3, headers.length).font = { size: 12 };
            addHeader(`HABITATION: ${selectedVillageName || '-'} - (${habitation || '-'})`, 4, headers.length).font = { size: 12 };
            addHeader(`Report Generated on ${moment().format("DD/MM/YYYY h:mm A")}`, 5, headers.length).font = { size: 12 };
            worksheet.columns = headers.map(() => ({ width: 20 }));

            const headerRow = worksheet.addRow(headers);
            headerRow.eachCell((cell) => {
                cell.font = { bold: true };
                cell.alignment = { horizontal: 'center' };
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FFE0E0E0' }
                };
            });

            MarketValueDetails.forEach((item) => {
                const safe = (val, def = '-') => val !== null && val !== undefined && val !== '' ? val : def;

                const data = [];

                if (selectedLocation === 'U') {
                    data.push(`'${safe(item.WARD_NO)}-${safe(item.BLOCK_NO)}'`);
                    data.push(additionalOption === 'form1' ? safe(item.LOCALITY_STREET) : safe(item.DOOR_NO));
                    data.push(additionalOption === 'form1' ? safe(item.UNIT_RATE_RES) : safe(item.UNIT_RATE));
                    data.push(additionalOption === 'form1' ? safe(item.UNIT_RATE_COM) : safe(item.COMM_RATE));
                    data.push(safe(item.COMP_FLOOR1));
                    data.push(safe(item.COMP_FLOOR_OTH));
                    data.push(additionalOption === 'form1' ? safe(item.CLAS) : item.EFFECTIVE_DATE ? moment(item.EFFECTIVE_DATE).format('DD-MM-YYYY') : '-');
                    data.push(additionalOption === 'form1' && item.EFFECTIVE_DATE ? moment(item.EFFECTIVE_DATE).format('DD-MM-YYYY') : '-');
                    data.push(safe(item.BI_NUMBER));
                    data.push(safe(item.BI_BLOCK));
                    data.push(safe(item.BI_WARD));
                } else if (selectedLocation === 'R') {
                    data.push(safe(item.LOCAL_BODY_NAME));
                    if (additionalOption === 'form3') {
                        data.push(safe(item.UNIT_RATE));
                        data.push(safe(item.CLAS));
                        data.push(item.EFFECTIVE_DATE ? moment(item.EFFECTIVE_DATE).format('DD-MM-YYYY') : '-');
                        data.push('');
                    } else {
                        const surveyNo = `'${safe(item.SURVEY_NO)}${item.SUB_SURVEY_NO && item.SUB_SURVEY_NO !== '/' ? '/' + item.SUB_SURVEY_NO : ''}'`;
                        data.push(surveyNo);
                        data.push(safe(item.UNIT_RATE));
                        data.push(safe(item.CLAS));
                        data.push(item.EFFECTIVE_DATE ? moment(item.EFFECTIVE_DATE).format('DD-MM-YYYY') : '-');
                    }
                    data.push('');
                    data.push('');
                    data.push('');
                    data.push('');
                }

                worksheet.addRow(data);
            });

            // Download the file
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Market Value Report.xlsx';
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error generating Excel:", error);
            ShowAlert(false, "Failed to generate Excel", '');
        }
    };


    const handleGetDetailsUPDF = async () => {
        try {
            let result;
            if (selectedLocation === 'U') {
                if (additionalOption === 'form1') {
                    result = await CallingAxios(getMVURBANFORM1PdfGenerate(selectedSro, selectedVillcode));
                } else if (additionalOption === 'form2') {
                    result = await CallingAxios(getMVURBANFORM2PdfGenerate(selectedSro, selectedVillcode));
                }
            } else if (selectedLocation === 'R') {
                if (additionalOption === 'form3') {
                    result = await CallingAxios(getMVRURALFORM3PdfGenerate(selectedSro, selectedVillcode));
                } else if (additionalOption === 'form4') {
                    result = await CallingAxios(getMVRURALFORM4PdfGenerate(selectedSro, selectedVillcode));
                }
            }

            if (result && result.status && result.data.pdf) {
                const binaryPdf = atob(result.data.pdf);
                // Convert binary to ArrayBuffer
                const arrayBuffer = new ArrayBuffer(binaryPdf.length);
                const uint8Array = new Uint8Array(arrayBuffer);
                for (let i = 0; i < binaryPdf.length; i++) {
                    uint8Array[i] = binaryPdf.charCodeAt(i);
                }

                // Create a Blob from ArrayBuffer
                const blob = new Blob([uint8Array], { type: "application/pdf" });

                // Create a URL for the Blob
                const url = URL.createObjectURL(blob);

                // Open the PDF in a new tab
                window.open(url);
            } else {
                ShowAlert(false, "No Data Found", '');
            }
        } catch (error) {
            console.error("Error in handleGetDetailsUPDF:", error);
            ShowAlert(false, error.message, "");
        }
    };


      const urbanOptions = [
        { label: 'Form 1', value: 'form1' },
        { label: 'Form 2', value: 'form2' }
    ];

    const ruralOptions = [
        { label: 'Form 3', value: 'form3' },
        { label: 'Form 4', value: 'form4' }
    ];

    const handleAdditionalOptionChange = (e) => {
      setAdditionalOption(e.target.value);
      setMarketValueDetails([]);

  };

  function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with leading zero if needed
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (add 1 as month is zero-indexed) and pad with leading zero if needed
    const year = date.getFullYear(); // Get full year
    return `${day}/${month}/${year}`; // Return formatted date string
  }

  const handleGetDetails = () => {
    if (selectedLocation === 'U') {
      if (additionalOption === 'form1') {
        handleGetDetailsF1();
      } else if (additionalOption === 'form2') {
        handleGetDetailsF2();
      }
    } else if (selectedLocation === 'R') {
      if (additionalOption === 'form3') {
        handleGetDetailsF3();
      } else if (additionalOption === 'form4') {
        handleGetDetailsF4();
      }
    }
  };

     
    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper ">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Market Value Reports</h4>
                    </div>
                    <div className="postMain ps-5">
                        <div className="postCon">
                        <form onSubmit={(e) => { e.preventDefault() }}>
            <Row className="mainHead">
                <Col lg={4} md={6} xs={12}>
                    <h5 className="d-flex align-items-center">
                        <input
                            type="radio"
                            id="urban"
                            name="location"
                            value="U"
                            checked={selectedLocation === 'U'}
                            onChange={handleLocationChange}
                        />
                        <label htmlFor="urban" className="mx-2">Urban</label>
                        <input
                            type="radio"
                            id="rural"
                            name="location"
                            value="R"
                            checked={selectedLocation === 'R'}
                            onChange={handleLocationChange}
                        />
                        <label htmlFor="rural" className="mx-2">Rural</label>
                    </h5>
                </Col>
            </Row>
            <Row className="mainHead1">
                <Col lg={3} md={6} xs={12}>
                    <TableDropDown
                        required={true}
                        name={"district"}
                        keyName={"DR_NAME"}
                        label={"Select District"}
                        errorMessage={""}
                        keyValue={"DR_CD"}
                        onChange={handleDistrictChange}
                        options={districtDetails}
                        value={selectedDistrict}
                    />
                </Col>
                <Col lg={3} md={6} xs={12}>
                    <TableDropDown
                        required={true}
                        name={"sro"}
                        keyName={"SR_NAME"}
                        label={"Select SRO"}
                        errorMessage={""}
                        keyValue={"SR_CD"}
                        onChange={handleSroChange}
                        options={sroDetails}
                        value={selectedSro}
                    />
                </Col>
                <Col lg={3} md={6} xs={12}>
                    <TableDropDown
                        required={true}
                        name={"village"}
                        keyName={"VILLAGE_NAME"}
                        label={"Select Village"}
                        errorMessage={""}
                        keyValue={"VILLAGE_CODE"}
                        onChange={handleVillagechange}
                        options={villageDetails}
                        value={selectedVillcode}
                    />
                </Col>
                <Col lg={3} md={6} xs={12}>
                    <TableDropDown
                        required={true}
                        name={"additionalOption"}
                        keyName={"label"}
                        label={"Select Form"}
                        errorMessage={""}
                        keyValue={"value"}
                        onChange={handleAdditionalOptionChange}
                        options={selectedLocation === 'U' ? urbanOptions : ruralOptions}
                        value={additionalOption}
                    />
                </Col>
            </Row>
            <Row className="mainHead">
                
            </Row>
            <div className="d-flex justify-content-center mt-1">
                <span className='m-1'>
                    <Button
                        type="button"
                        btnName={'Get Details'}
                        onClick={handleGetDetails}
                        disabled={detailsButtonDisabled}
                    />
                </span>
                {MarketValueDetails.length !== 0 && (
                    <span className='m-1'>
                        <Button type="button" btnName={'Download Pdf'} onClick={handleGetDetailsUPDF} />
                    </span>
                )}
                {MarketValueDetails.length > 0 && (
                    // <button className='print-excel-pp mt-1' style={{ backgroundColor: '#274c77' }} type="button">
                    //     <CSVLink data={generateCSVData()} filename="Market Value Report.csv">Print Excel</CSVLink>
                    // </button>
                    // <div>
                    // <CSVLink className='m-1' data={generateCSVData()} filename="Market Value Report.csv"><Button type="button" btnName={'Print Excel'} /></CSVLink>
                    <Button btnName={'Print Excel'} onClick={generateExcelFromMarketValueDetails} type={'button'} />
                    // </div>
                )}
            </div>
        </form>
                        </div>
                    </div>
                    {MarketValueDetails.length > 0 && (
    <div className='accountTableInfo ps-5'>
        <Table className='TableviewData header accountTable'>
            <thead style={{ backgroundColor: '#274c77' }}>
                <tr>
                    <th>Sl.No.</th>
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Ward No - Block No</th>}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Bi Number</th>}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Bi Ward No</th>}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Bi Block No</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Ward No - Block No</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Bi Number</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Bi Ward No</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Bi Block No</th>}
                    {selectedLocation === 'R' && additionalOption === 'form3' && <th>Habitation</th>}
                    {selectedLocation === 'R' && additionalOption === 'form4' && <th>Habitation</th>}
                    {/* <th>Ward No.</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Locality</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Door No</th>}
                    {/* {selectedLocation === 'R' && additionalOption === 'form3' && <th>Survey No</th>} */}
                    {selectedLocation === 'R' && additionalOption === 'form4' && <th>Survey No</th>}
                    {/* {selectedLocation === 'R' && additionalOption === 'form4' && <th>Plot No</th>} */}
                    {/* <th>Unit Rate</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Unit Rate</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Unit Rate</th>}
                    {/* {selectedLocation === 'R' && additionalOption === 'form3' && <th>Survey No</th>} */}
                    {/* {selectedLocation === 'R' && additionalOption === 'form4' && <th>Survey No</th>} */}

                    {/* <th>Ground Floor</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Ground Floor</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Ground Floor</th>}
                    {selectedLocation === 'R' && additionalOption === 'form3' && <th>Land Rate Rs. per Acre</th>}
                    {selectedLocation === 'R' && additionalOption === 'form4' && <th>Land Rate Rs. per Acre</th>}
                    {/* <th>First Floor	</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>First Floor</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>First Floor</th>}
                    {selectedLocation === 'R' && additionalOption === 'form3' && <th>Nature Of Use</th>}
                    {selectedLocation === 'R' && additionalOption === 'form4' && <th>Nature Of Use</th>}
                    {/* <th>Other Floor</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Other Floor</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Other Floor</th>}
                    {selectedLocation === 'R' && additionalOption === 'form3' && <th>Effective Date</th>}
                    {selectedLocation === 'R' && additionalOption === 'form4' && <th>Effective Date</th>}

                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Classification</th>}
                    {/* {selectedLocation === 'U' && additionalOption === 'form2' && <th>Classification</th>} */}
                    {/* {selectedLocation === 'R' && additionalOption === 'form3' && <th>Classification</th>} */}
                    {/* {selectedLocation === 'R' && additionalOption === 'form4' && <th>Classification</th>} */}
                    {/* <th>Classification</th> */}
                    {/* <th>Effective Date</th> */}
                    {selectedLocation === 'U' && additionalOption === 'form1' && <th>Effective Date</th>}
                    {selectedLocation === 'U' && additionalOption === 'form2' && <th>Effective Date</th>}
                    {/* {selectedLocation === 'R' && additionalOption === 'form3' && <th>Classification</th>} */}
                    {/* {selectedLocation === 'R' && additionalOption === 'form4' && <th>Effective Date</th>} */}

                </tr>
            </thead>
            <tbody>
                {MarketValueDetails.map((item, index) => (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.WARD_NO !== null && item.WARD_NO !== undefined ? item.WARD_NO : '-'}-{item.BLOCK_NO}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form1' && ( <td>{item.BI_NUMBER !== null && item.BI_NUMBER !== undefined ? item.BI_NUMBER : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form1' && ( <td>{item.BI_WARD !== null && item.BI_WARD !== undefined ? item.BI_WARD : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form1' && ( <td>{item.BI_BLOCK !== null && item.BI_BLOCK !== undefined ? item.BI_BLOCK : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.WARD_NO !== null && item.WARD_NO !== undefined ? item.WARD_NO : '-'}-{item.BLOCK_NO}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.BI_NUMBER !== null && item.BI_NUMBER !== undefined ? item.BI_NUMBER : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.BI_WARD !== null && item.BI_WARD !== undefined ? item.BI_WARD : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.BI_BLOCK !== null && item.BI_BLOCK !== undefined ? item.BI_BLOCK : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.LOCAL_BODY_NAME ? item.LOCAL_BODY_NAME : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.LOCAL_BODY_NAME ? item.LOCAL_BODY_NAME : '-'}</td>)}

                        {/* <td>{item.WARD_NO ? item.WARD_NO : '-'}</td> */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.LOCALITY_STREET ? item.LOCALITY_STREET : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.DOOR_NO ? item.DOOR_NO : '-'}</td>)}
                        {/* {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.SURVEY_NO ? item.SURVEY_NO : ''}{item.SUB_SURVEY_NO ? '/' + item.SUB_SURVEY_NO : ''}</td>)} */}
                        {selectedLocation === 'R' && additionalOption === 'form4' && (<td>{item.SURVEY_NO ? item.SURVEY_NO : ''}{item.SUB_SURVEY_NO === '/' ? '' : '/'+item.SUB_SURVEY_NO}</td>)}
                        {/* {selectedLocation === 'R' && additionalOption === 'form4' && (<td>{item.PLOT_NO ? item.PLOT_NO : ''}</td>)} */}


                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.UNIT_RATE_RES ? item.UNIT_RATE_RES : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.UNIT_RATE ? item.UNIT_RATE : '-'}</td>)}
                        {/* {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.UNIT_RATE ? item.UNIT_RATE : '-'}</td>)} */}
                        {/* {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.UNIT_RATE ? item.UNIT_RATE : '-'}</td>)} */}
                   
                        {/* <td>{item.UNIT_RATE_RES ? item.UNIT_RATE_RES : '-'}</td> */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.UNIT_RATE_COM ? item.UNIT_RATE_COM : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.COMM_RATE ? item.COMM_RATE : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.UNIT_RATE ? item.UNIT_RATE : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.UNIT_RATE ? item.UNIT_RATE : '-'}</td>)}
                   
                        {/* <td>{item.UNIT_RATE_COM ? item.UNIT_RATE_COM : '-'}</td>COMP_FLOOR1 */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.COMP_FLOOR1 ? item.COMP_FLOOR1 : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.COMP_FLOOR1 ? item.COMP_FLOOR1 : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.CLAS ? item.CLAS : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.CLAS ? item.CLAS : '-'}</td>)}
                   
                        {/* <td>{item.COMP_FLOOR1 ? item.COMP_FLOOR1 : '-'}</td> */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.COMP_FLOOR_OTH ? item.COMP_FLOOR_OTH : '-'}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.COMP_FLOOR_OTH ? item.COMP_FLOOR_OTH : '-'}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{formatDate(item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-')}</td>)}
                        {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{formatDate(item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-')}</td>)}
                   
                        {/* <td>{item.COMP_FLOOR_OTH ? item.COMP_FLOOR_OTH  : '-'}</td> */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{item.CLAS ? item.CLAS : '-'}</td>)}
                        {/* {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{item.CLAS ? item.CLAS : '-'}</td>)} */}
                        {/* {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : ''}</td>)} */}
                        {/* {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-'}</td>)} */}
                        {/* <td>{item.CLAS ? item.CLAS : '-'}</td> */}
                        {/* <td>{formatDate(item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-')}</td> */}
                        {selectedLocation === 'U' && additionalOption === 'form1' && (<td>{formatDate(item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-')}</td>)}
                        {selectedLocation === 'U' && additionalOption === 'form2' && ( <td>{formatDate(item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-')}</td>)}
                        {/* {selectedLocation === 'R' && additionalOption === 'form3' && ( <td>{item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : ''}</td>)} */}
                        {/* {selectedLocation === 'R' && additionalOption === 'form4' && ( <td>{item.EFFECTIVE_DATE ? item.EFFECTIVE_DATE : '-'}</td>)} */}
                    

                    </tr>
                ))}
            </tbody>
        </Table>
    </div>
)}

                </div>
            </div>
        </div>
    );
};

export default ProhibitedProperty;
