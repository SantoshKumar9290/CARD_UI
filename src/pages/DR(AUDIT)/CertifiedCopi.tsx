import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { UseGetCC, useGetSroList,  } from '../../axios';
import { CallingAxios, CheckStorageData, Loading, ShowAlert } from '../../GenericFunctions';
import TableInputText from '../../components/TableInputText';
import Button from '../../components/Button';
import { toBase64 } from '../../util/CommonFunctions';
import styles from '../../../src/styles/pages/CC.module.scss'
import Head from 'next/head';
import { useAppSelector } from '../../redux/hooks';
import { Form } from 'react-bootstrap';

const CertifiedCopies = () => {
  const [formState, setFormState] = useState({
    selectedOption: null,
    selectedBookOption: null,
    registrationYear: '',
    documentNo: '',
    imageUrl: '',
    showImageAndDownload: false,
    pdfUrl: '',
    showdata: false,
    isLoading: false,
    showPopup: false,
    registrationYearError: '',
    options: [],
  });
  console.log(formState, "formState");
  const [formData, setFormData] = useState({
    sroName: '',
    srocode: '',
  });

  const [LoginDetails, setLoginDetails] = useState({ SR_NAME: "", EMPL_NAME: "", EMPL_Data: "", SR_CODE: "", DR_CD: "" });
  console.log(LoginDetails.DR_CD, "LoginDetails");

  const [showTable, setShowTable] = useState(false);
  const Loading = useAppSelector((state) => state.common.Loading);

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])


    if (!Memory[0]) {
      ShowAlert(false, "Invalid Login", "/", "4000");
    } else {
      setLoginDetails(Memory[0])
      CallPendingSRO()

    }
    



  }, [])

  const handleFetchData = (e) => {
    e.preventDefault();
    const { selectedBookOption, registrationYear, documentNo, } = formState;
    if (!selectedBookOption || !registrationYear || !documentNo) {
      window.alert('Please fill in all the details');
      return;
    }
    if (selectedBookOption && registrationYear && documentNo) {
      CallCertifiedCopy();
      setShowTable(true)
    } else {
      setShowTable(false)
    }
  };
  const CallPendingSRO = async () => {
    let result: any = await CallingAxios(useGetSroList());
    console.log(result, "result");

    if (result.status) {
      const fetchedOptions = result.data.map(item => ({
        value: `${item.SR_CD}`,
        label: `${item.SR_NAME}-(${item.SR_CD})`
      }))
      fetchedOptions.sort((a, b) => a.label.localeCompare(b.label));
      setFormState(prevState => ({
        ...prevState,
        options: fetchedOptions
      }));
    }
    else { ShowAlert(false, result.message, ""); }
  }
  const CallCertifiedCopy = async () => {
    setFormState((prevState) => ({
      ...prevState,
      imageUrl: '',
      pdfUrl: ''
    }));
    let data = {
      SR_CODE: formState.selectedOption.value,
      BOOK_NO: formState.selectedBookOption.value,
      REG_YEAR: formState.registrationYear,
      DOCT_NO: formState.documentNo,
    };
    console.log(formState.selectedOption.value, 'formState');

    let result = await CallingAxios(UseGetCC(data));
    if (result?.data) {
      if (result?.data[0]?.IMAGE) {
        const imageData = result.data[0].IMAGE.data;
        setFormState((prevState) => ({
          ...prevState,
          imageUrl: toBase64(imageData),
          showdata: true,
          showImageAndDownload: true,
          pdfUrl: '',
        }));
      } else if (result?.data?.dataBase64) {
        const decodedPdf = atob(result.data.dataBase64);
        const byteArray = new Uint8Array(decodedPdf.length);
        for (let i = 0; i < decodedPdf.length; i++) {
          byteArray[i] = decodedPdf.charCodeAt(i);
        }
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setFormState((prevState) => ({
          ...prevState,
          pdfUrl: url,
          showdata: false,
          showImageAndDownload: true,
        }));
        return () => {
          URL.revokeObjectURL(url);
        };
      }
      else if (result?.data?.database64 === null) {
        ShowAlert(false, "No Data Found", '');
      }
      else {
        ShowAlert(false, result?.message, '');
      }
    }
    else {
      ShowAlert(false, "No Data Found", '');
    }
  };
  const bookNoOptions = [
    { value: '1', label: 'Book 1' },
    { value: '3', label: 'Book 3' },
    { value: '4', label: 'Book 4' }
  ];
  const customFilterOption = (option, inputValue) => {
    if (inputValue.length === 1) {
      return option.label.toLowerCase().includes(inputValue.toLowerCase());
    }
    return true;
  };
  const resetFields = () => {
    setFormState(prevState => ({
      ...prevState,
      selectedBookOption: null,
      registrationYear: '',
      registrationYearError: '',
      documentNo: '',
      imageUrl: '',
      showImageAndDownload: false,
      pdfUrl: null,
    }));
  };
  const handleRegistrationYearChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,4}$/.test(value)) {
      setFormState((prevState) => ({
        ...prevState,
        registrationYear: value,
        registrationYearError: '',
      }));
    } else {
      setFormState((prevState) => ({
        ...prevState,
        registrationYearError: 'Please enter a valid 4-digit year.',
      }));
    }
  };
  const handleRegistrationYearBlur = () => {
    const enteredYear = parseInt(formState.registrationYear, 10);
    if (formState.registrationYear !== '' && (enteredYear < 1900 || enteredYear > currentYear)) {
      setFormState((prevState) => ({
        ...prevState,
        registrationYearError: `Please enter a year between 1900 and ${currentYear}.`,
      }));
    }
  };
  const currentYear = new Date().getFullYear();
  const areFieldsValid =
    !formState.registrationYearError &&
    formState.selectedBookOption &&
    /^[1-9]\d{3}$/.test(formState.registrationYear) &&
    // formState.registrationYear >= 1900 &&
    // formState.registrationYear <= currentYear &&
    /^-?[0-9]\d{0,6}$/.test(formState.documentNo);

  const maxInputLength = 20;
  const maxInputLengthBook = 8;
  const removeSpecialCharacters = (str) => {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  return (
    <div className="pageMainWrap innerpage">
      <Head>
        <title>Certified Copy - CARD</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/card/images/APGovtLogo.png" />
      </Head>
      <div className="mainWrapper mt-0 mx-3">
        <div className="wrapperInner" style={{ minHeight: `calc(100vh - 228px)` }}>
          <div className="acknowledgement">
            <h4>Certified Copy</h4>
          </div>
          <div className="container gettabledetails mt-4">
            <div className=" d-flex justify-content-center align-items-center vh-auto">
              <div className="col-lg-4 col-md-6 col-12">
                <div className='d-flex justify-content-center align-items-center'>
                  <div className='row col-lg-12 col-md-12 col-12 py-1 justify-content-center align-items-center'>
                    <div className='col-lg-5 col-md-5 col-4'>
                      <span style={{ fontWeight: '600' }} >SRO Code</span>
                    </div>
                    <div className='col-lg-7 col-md-7 col-7 px-0'>
                      <Select
                        value={formState.selectedOption}
                        onChange={(newValue) => {
                          setFormState(prevState => ({
                            ...prevState,
                            selectedOption: newValue
                          }));
                          resetFields();
                        }}
                        options={formState.options}
                        placeholder="Select sro"
                        isSearchable
                        onInputChange={(inputValue) => {
                          const sanitizedInput = removeSpecialCharacters(inputValue);
                          const truncatedInput = sanitizedInput.slice(0, maxInputLength);
                          return truncatedInput;
                        }}
                        filterOption={(option, inputValue) => {
                          const alphanumericInput = inputValue.toLowerCase().replace(/[^a-z0-9]/g, '');
                          const optionLabel = option.label.toLowerCase();
                          return optionLabel.includes(alphanumericInput);
                        }}
                      />
                    </div>
                    {/* <Form.Select
                            name="sroName"
                            value={formData.sroName || ''}
                            onChange={handleInputChange}
                            style={{ width: '100%', height: '40px' }}
                          >
                            <option>Select SRO</option>
                            {srolist.map((item) => (
                              <option key={item.id} value={`${item.SR_NAME + item.SR_CD}`}>{`${item.SR_NAME}-(${item.SR_CD})`}</option>
                            ))}
                          </Form.Select> */}
                  </div>
                </div>
                <div className='d-flex justify-content-center align-items-center'>
                  <div className='row col-lg-12 col-md-12 col-12 py-1 justify-content-center align-items-center'>
                    <div className='col-lg-5 col-md-5 col-4'>
                      <span style={{ fontWeight: '600' }} className='pt-2'>Book No</span>
                    </div>
                    <div className='col-lg-7 col-md-7 col-7 px-0' >
                      <Select
                        value={formState.selectedBookOption}
                        onChange={(newValue) => {
                          setFormState(prevState => ({
                            ...prevState,
                            selectedBookOption: newValue
                          }));
                          setFormState(prevState => ({
                            ...prevState,
                            registrationYear: '',
                            registrationYearError: '',
                            documentNo: '',
                            imageUrl: '',
                            showImageAndDownload: false,
                            pdfUrl: null,
                          }));
                        }}
                        onInputChange={(inputValue) => {
                          const sanitizedInput = removeSpecialCharacters(inputValue);
                          const truncatedInput = sanitizedInput.slice(0, maxInputLengthBook);
                          return truncatedInput;
                        }}
                        options={bookNoOptions}
                        placeholder="Select a book..."
                        isSearchable={true}
                        filterOption={customFilterOption}
                      />
                    </div>
                  </div>
                </div>
                <div className='d-flex justify-content-center align-items-center'>
                  <div className='row col-lg-12 col-md-12 col-12 py-1 justify-content-center align-items-center'>
                    <div className='col-lg-5 col-md-5 col-4'>
                      <span style={{ fontWeight: '600' }}>Document No</span>
                    </div>
                    <div className='col-lg-7 col-md-7 col-7 px-0' >
                      <TableInputText autoComplete={false} type={'text'} required={true} value={formState.documentNo}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^-?\d{0,6}$/.test(value)) {
                            setFormState(prevState => ({
                              ...prevState,
                              documentNo: value,
                            }));
                          }
                        }}
                        name={'registrationYear'} label={'Document Number'} errorMessage={''} />
                    </div>
                  </div>
                </div>
                <div className='d-flex justify-content-center align-items-center'>
                  <div className='row col-lg-12 col-md-12 col-12 py-1 justify-content-center align-items-center'>
                    <div className='col-lg-5 col-md-5 col-4'>
                      <span style={{ fontWeight: '600' }}>Registration Year</span>
                    </div>
                    <div className='col-lg-7 col-md-7 col-7 px-0' >
                      <TableInputText autoComplete={false} type={'text'} required={true} onChange={handleRegistrationYearChange} maxLength={4} name={'registrationYear'} value={formState.registrationYear} label={'Registration Year'} errorMessage={''} onBlurCapture={handleRegistrationYearBlur} />
                    </div>
                  </div>
                </div>

                <div className='d-flex justify-content-center col-12'>
                  <div className='d-flex justify-content-end my-2 col-12'>
                    <Button btnName={'Fetch Data'} type={'submit'} disabled={!areFieldsValid} onClick={handleFetchData} />
                  </div>
                </div>
                <div>
                  {formState.showdata && formState.showImageAndDownload && formState.imageUrl && (
                    <div className='text-center text-primary'>
                      <h6 className='mt-2 mb-5'>
                        <a href={`data:image/tiff;base64,${formState.imageUrl}`} className='text-decoration-underline' download={`Certified Copy-${LoginDetails.SR_CODE}-${formState.selectedBookOption.value}-${formState.documentNo}-${formState.registrationYear}.tiff`} >Click here to Download CC Image</a>
                      </h6>
                    </div>
                  )}
                  {formState.pdfUrl && formState.showImageAndDownload && (
                    <div>
                      <div className='font-weight-900'>
                        <a href={formState.pdfUrl} className="rounded mt-2" download={`Certified Copy-${LoginDetails.SR_CODE}-${formState.selectedBookOption.value}-${formState.documentNo}-${formState.registrationYear}.pdf`}><h6 className='mt-3 mb-5 text-center text-primary text-decoration-underline'>Click here to Download CC PDF</h6>
                        </a>
                      </div>
                    </div>
                  )}
                  {showTable && !formState.pdfUrl && !formState.imageUrl && !Loading.enable && (
                    <div>
                      <div className='font-weight-900'>
                        <h2 className={`text-center bg-image mt-1 ${styles.textGradient} pt-5`}>No Data Found</h2>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* {formState.pdfUrl && formState.showImageAndDownload && formState.pdfUrl && (
              <div>
                <div className='font-weight-900 mb-5'>
                  <iframe
                    src={formState.pdfUrl}
                    title="PDF Viewer"
                    width="100%"
                    height="500px" // You can adjust the height as needed
                  ></iframe>
                </div>
              </div>
            )} */}
            {/* <pre>{JSON.stringify(formState, null, 2)}</pre> */}
          </div>
        </div>
      </div>
    </div>
  );
}
export default CertifiedCopies;