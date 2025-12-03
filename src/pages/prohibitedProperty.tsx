import { useEffect, useState } from 'react';
import { getDistrictDetails, getSRODetailsAPI, getVillageDetailsAPI, getUrbanProhibDetails,getURBANProhbPdfGenerate,getRURALProhbPdfGenerate, getRuralProhibDetails } from '../axios';
import TableDropDown from '../components/TableDropDown';
import Button from '../components/Button';
import { Col, Row, Table } from 'react-bootstrap';
import { CallingAxios,ShowAlert } from '../GenericFunctions';
import { CSVLink } from 'react-csv';


const ProhibitedProperty = () => {
    const [districtDetails, setDistrictDetails] = useState([]);
    const [sroDetails, setSroDetails] = useState([]);
    const [villageDetails, setVillageDetails] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [selectedSro, setSelectedSro] = useState('');
    const [selectedVillcode, setSelectedVillcode] = useState('');
    const [prohibitedDetails, setProhibitedDetails] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState('U');
    const [detailsButtonDisabled, setDetailsButtonDisabled] = useState(true);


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
            setDetailsButtonDisabled(!selectedSro || !selectedVillcode);
        } else {
            // For rural, also check if the district is selected
            setDetailsButtonDisabled(!selectedDistrict || !selectedSro || !selectedVillcode);
        }
    }, [selectedLocation, selectedDistrict, selectedSro, selectedVillcode]);


    const handleDistrictChange = (e) => {
        let addvalue = e.target.value;
        setSelectedDistrict(addvalue);
        // Clear selected SRO, village, and prohibited details
        setSelectedSro('');
        setSelectedVillcode('');
        setVillageDetails([]);
        setProhibitedDetails([]);
        setSroDetails([]);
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
        setProhibitedDetails([]);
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
        setProhibitedDetails([]);

    };

    const handleLocationChange = (e) => {
        setSelectedLocation(e.target.value);
        // Clear selected SRO, village, and prohibited details when location changes
        setSelectedSro('');
        setSelectedVillcode('');
        setSelectedDistrict('');
        setSroDetails([]);
        setVillageDetails([]);
        setProhibitedDetails([]);
    };

    const handleGetDetailsU = async () => {
        let result: any = await CallingAxios(getUrbanProhibDetails(selectedSro, selectedVillcode));
        if (result.status) {
            setProhibitedDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No prohibited property details found for Given Details", undefined, undefined);
            }
        } else {
            ShowAlert(false, result.message, undefined, undefined);
        }
    };
    


    const handleGetDetailsR = async () => {
        let result: any = await CallingAxios ( getRuralProhibDetails(selectedSro, selectedVillcode));
        if (result.status) {
            setProhibitedDetails(result.data);
            if (result.data.length === 0) {
                ShowAlert(false, "No prohibited property details found for Given Details", undefined, undefined);
            }
        }
        else { ShowAlert(false, result.message, ""); }
    }

    const generateCSVData = () => {
        const csvData = [];
        // Set header labels based on selected location
        const headerLabel = selectedLocation === 'U' ? 'Door No.' : 'Survey No.';
        const headerLabel2 = selectedLocation === 'R' ? 'Plot No.' : ''; // Only applicable for 'R' location
        
        // Push headers
        const headers = [
            headerLabel,
            headerLabel2 ? headerLabel2 : null, // Conditionally include headerLabel2 only if it's relevant
            'Extent (SqYards/Acres)',
            'Notification Number',
            'Notification Date',
            'Other Reference',
            'Holder Name'
        ].filter(Boolean); // Remove any null/empty values from headers
        csvData.push(headers);
    
        // Loop through prohibited details
        prohibitedDetails.forEach((detail) => {
            // Determine the correct data for the first column (Door No. or Survey No.)
            const firstColumnValue = selectedLocation === 'U'
                ? (detail?.DOOR_NO || '-')
                : (detail?.SURVEY_NO ? `'${detail.SURVEY_NO}/${detail.SUB_SURVEY_NO || ''}'` : '-');
    
            // Determine the correct data for the second column (Plot No. if applicable)
            const secondColumnValue = selectedLocation === 'R'
                ? (detail?.PLOT_NO || '-')
                : '';
    
            // Push row data
            const row = [
                firstColumnValue,
                secondColumnValue || null, // Conditionally include secondColumnValue only if it's relevant
                detail?.EXTENT || '-',
                detail?.NOTI_GAZ_NO || '-',
                detail?.NOTI_GAZ_DT ? new Date(detail.NOTI_GAZ_DT).toLocaleDateString('en-GB') : '-',
                detail?.OTH_REF || '-',
                detail?.H_NAME || '-'
            ].filter(Boolean); // Remove any null/empty values from the row
            csvData.push(row);
        });
    
        return csvData;
    };
    


    const handleGetDetailsUPDF = async () => {
        try {

            let result;
            if (selectedLocation === 'U') {
                result = await CallingAxios(getURBANProhbPdfGenerate(selectedSro, selectedVillcode));
              } else {
                result = await CallingAxios(getRURALProhbPdfGenerate(selectedSro, selectedVillcode));

              }  if (result.status && result.data.pdf) {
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
          }
          else {
          ShowAlert(false, "No Data Found", '');
          }
        } catch (error) {
          console.error("Error in handleFormPdf:", error);
          ShowAlert(false, error.message, "");
        }
      };



     
    return (
        <div className={`pageMainWrap innerpage`}>
            <div className="mainWrapper">
                <div className="wrapperInner">
                    <div className="acknowledgement">
                        <h4>Prohibited Property Reports</h4>
                    </div>
                    <div className="postMain p-2">
                        <div className="postCon">
                            <form onSubmit={(e) => { e.preventDefault() }} >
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
                                <Row className="mainHead">
                                    <Col lg={4} md={6} xs={12}>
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
                                    <Col lg={4} md={6} xs={12}>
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
                                    <Col lg={4} md={6} xs={12}>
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
                                </Row>
                                <div className="d-flex justify-content-center mt-4">
                                    <span className='m-1'><Button type="button" btnName={'Get Details'} onClick={selectedLocation === 'U' ? handleGetDetailsU : handleGetDetailsR} disabled={detailsButtonDisabled}/></span>
                                    {prohibitedDetails.length !== 0 && (
                                    <span className='m-1'><Button type="button" btnName={'Download Pdf'} onClick={handleGetDetailsUPDF} /></span>)}
                                    {prohibitedDetails.length > 0 &&(
                                    // <button className=' print-excel-pp mt-1' style={{ backgroundColor: '#274c77' }} type="button">
                                    //   {/* <CSVLink data={generateCSVData()}   filename="Prohibited Property Report.csv">Print Excel</CSVLink></button> */}
                                        <CSVLink className='m-1' data={generateCSVData()} filename="Prohibited Property Report.csv"><Button type="button" btnName={'Print Excel'} /></CSVLink>
                                     )}
                                </div>
                            </form>
                        </div>
                    </div>
                    {prohibitedDetails.length > 0 && (
    <div className='accountTableInfo m-3'>
        <Table className='TableviewData header accountTable'>
            <thead style={{ backgroundColor: '#274c77' }}>
                <tr>
                    <th>S.No.</th>
                    {selectedLocation === 'U' ? (
                        <th>Door No.</th>
                    ) : (
                        <th>Survey No</th>
                    )}
                     {selectedLocation === 'R' ? (
                        <th>Plot No</th>
                    ) : ''}
                    <th>Extent(SqYards/Acres)</th>
                    <th>Notification Number</th>
                    <th>Notification Date</th>
                    <th>Other Reference</th>
                    <th>Holder Name</th>
                </tr>
            </thead>
            <tbody>
                {prohibitedDetails.map((item, index) => (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        {selectedLocation === 'U' ? (
                            <td>{item.DOOR_NO ? item.DOOR_NO : '-'}</td>
                        ) : (
                            <td>{item.SURVEY_NO ? item.SURVEY_NO : ''}{item.SUB_SURVEY_NO ? '/' + item.SUB_SURVEY_NO : ''}</td>
                        )}
                         {selectedLocation === 'R' ? (
                            <td>{item.PLOT_NO ? item.PLOT_NO : '-'}</td>
                        ) : ''}
                        <td>{item.EXTENT ? parseFloat(item.EXTENT).toFixed(4).replace(/\.?0+$/, '') : '-'}</td>
                        <td>{item.NOTI_GAZ_NO ? item.NOTI_GAZ_NO : '-'}</td>
                        <td>{item.NOTI_GAZ_DT ? new Date(item.NOTI_GAZ_DT).toLocaleDateString('en-GB') : '-'}</td>
                        <td>{item.OTH_REF ? item.OTH_REF : '-'}</td>
                        <td>{item.H_NAME ? item.H_NAME : '-'}</td>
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
