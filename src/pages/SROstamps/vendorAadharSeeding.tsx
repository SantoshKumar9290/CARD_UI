import { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import styles from '../../styles/Mixins.module.scss';
import stylesotp from '../../styles/Forms.module.scss';
import TableDropDown from '../../components/TableDropDown';
import TableInputRadio from '../../components/TableInputRadio';
import { get } from 'lodash';
import Table from 'react-bootstrap/Table';
import { useRouter } from 'next/router';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { getVendorAadhrOTP, UseGetAadharDetails, UseGetVendoristbySR, vendorAadharUpdate } from '../../axios';
import { AadharPopupAction, PopupAction } from '../../redux/commonSlice';
import Image from 'next/image';
import Head from 'next/head';
import { CallingAxios } from '../../GenericFunctions';
import TableText from '../../components/TableText';
import TableInput from '../../components/TableInputText';
import TableInputText from '../../components/TableInputText';
import TableInputLongText from '../../components/TableInputLongText';
import { encryptWithAES } from '../../GenericFunctions';

const VendorAadharSeeding = () => {
    const router = useRouter();
    const dispatch = useAppDispatch()
    const [activepage, setActivepage] = useState(false);
    const [balancelist, setbalancelist] = useState([]);
    const [DenominationsList, setDenominationsList] = useState<any>([]);
    const [SROOfficeList, setSROOfficeList] = useState([]);
    const [otp, setOTP] = useState('');
    const [payData, setPayData] = useState<any>({})
    const [show, setShow] = useState(false);
    const [showdata, setshowdata] = useState(false)
    const [showInputs, setShowInputs] = useState(false);
    const [selection, setSelection] = useState('');
    const [FormError, setFormError] = useState<any>('');

    const handleSelection = (e) => {
        setLoginDetails({ ...initialLoginDetails, payMode: e.target.value })
        setSelection(e.target.value);
    };

    let Categorylist = ['NON_JUDICIAL STAMPS']
    const initialLoginDetails = {
        email: '',
        mobile: '',
        aadhaar: '',
        aadhaarHash: '',
        loginMode: 'Email id',
        payMode: 'Yes',
        loginId: ''
    }

    const [publicdetals, setpublicdetails] = useState<any>([]);
    const [drcode, setDrcode] = useState<any>();
    const [nodalcode, setnodalcode] = useState<any>();
    const [loginname, setloginname] = useState<any>();

    useEffect(() => {
        const initializeData = async () => {
            const loginDetails = localStorage.getItem("LOGIN_DETAILS");
            const data = JSON.parse(loginDetails);
            setpublicdetails(data);

            const loginData = localStorage.getItem("loginDetails");
            const parsedData = JSON.parse(loginData);
            const drCode = parsedData.SR_CODE;
            const drName = parsedData.SR_NAME;

            setnodalcode(drCode);
            setloginname(drName);
            await CallSRList(drCode);

            if (selection === 'No') {
                const wantToExit = window.confirm('Do you want to download the requested Stamp indent?');
                if (wantToExit) {
                    // Handle redirection or PDF preview as needed
                    // redirectToPage('/ServiceLandingPage');
                    // handlePreviewPDF();
                } else {
                    setLoginDetails({ ...initialLoginDetails, payMode: 'No' });
                    setSelection('No');
                }
            }
        };

        initializeData();
    }, [selection]);

    const ShowAlert = (type, message) => { dispatch(PopupAction({ enable: true, type: type, message: message })); }
    const redirectToPage = (location: string) => {
        router.push({
            pathname: location,
        })
    }
    let [AadharNumberDetails, setAadharNumberDetails] = useState<any>({ type: "", aadharNumber: "", otp: "", wa: "", OTPResponse: { transactionNumber: "" }, KYCResponse: {} }); const [stampNos, setStampNos] = useState(null);
    const [TempMemory, setTempMemory] = useState({ AadharPresent: false })
    const [denominations, setDenominations] = useState(null)
    const [stampstypelist, setstampstypelist] = useState<any>([])
    const [relation, setrelation] = useState('');
    const [mobilenumber, setmobilenumber] = useState('');
    const [address, SetAddress] = useState('');
    const [address2, SetAddress2] = useState('');
    const [purchasefor, setpurchasefor] = useState('');
    const [purchaseforrelation, setpurchaseforrelation] = useState('');
    const [reqID, setReqID] = useState<any>()
    const [srname, setsrname] = useState();
    const [category, setCategory] = useState('');
    const [stamptype, setStamptype] = useState('')
    const [stampdetails, setStampdetails] = useState([]);
    const [srvalue, setSrvalue] = useState('');
    const [stampvalue, setStampvalue] = useState('');
    const [LoginDetails, setLoginDetails] = useState(initialLoginDetails);
    const [sentOTP, setSentOTP] = useState(false);
    const [aadhaarOTPResponse, setAadhaarOTPResponse] = useState<any>({});
    const [loading, setLoading] = useState(false);
    const [verifystatus, setVerifystatus] = useState(false);
    const onChange = (e, param) => {
        let name = e.target.name;
        let value = e.target.value
        if (name === 'stampsno') {
            if (value.startsWith('0')) {
                return
            }
            else {
                const result = balancelist.find(Denom => Denom.DENOMINATION === parseInt(denominations));
                if (value <= result.BALANCE) {
                    setStampNos(parseInt(value));
                }
                else {
                    ShowAlert(false, "No of stamps should be less than or equal to available stamps");
                    return
                }
            }
        }
        else if (name === 'denominations') {
            setDenominations(value)
        }
        else if (name === 'relation') {
            setrelation(value)
        }
        else if (name === 'address') {
            SetAddress(value)
        }
        else if (name === 'mobilenumber') {
            setmobilenumber(value)
        }
        else if (name === 'purchasefor') {
            setpurchasefor(value)
        }
        else if (name === 'purchaseforrelation') {
            setpurchaseforrelation(value)
        }
        else if (name === 'srooffice') {
            setsrooffice(value)
        }

        else if (name === 'SR_NAME') {
            setsrname(value)
            const result = SROOfficeList.find(sr => sr.SR_CD === parseInt(value));
            setSrvalue(result.SR_NAME)
            // getbalancelistfunc(value)
        }
        else if (name === 'category') {
            getstamplistfunc(value);
            setCategory(value);
        }
        else if (name === 'stamptype') {
            const result = stampstypelist.find(sr => sr.CODE === parseInt(value));
            setStampvalue(result.NAME)
            setStamptype(value);
            // getdenomlist(value)
        }
    }

    const getstamplistfunc = async (value) => {
        const data = {
            SR_CODE: srname,
            category: value
        }
    }
    const callvendorCreation = async () => {
        let data = {
            DR_CD: nodalcode,
            SR_CD: srooffice,
            VEN_NAME: AadharNumberDetails.KYCResponse?.name || '',
            RES_ADDRESS: address,
            VEN_ADDRESS: address,
            MOBILE_NO: mobilenumber,
            AADHAR: LoginDetails.aadhaar,

        };

        let result = await CallingAxios(vendorAadharUpdate(data));
        if (result.status) {
            ShowAlert(true, 'Vendor Aadhaar Updated successfully');
            // setmobilenumber('');
            // SetAddress('');
            // setsrooffice('');
            // setloginname('');
            // setrelation('')
            // setAadharNumberDetails('')
            // setSentOTP(true);
            // setVerifystatus(true);
            // setShow(false);
            // setOtpstat(false);
            // router.push("/DRstamps/AddVendor")
            window.location.reload();
        }
        else {
            ShowAlert(false, result.message);
        }

    }
    const Amount: any = denominations * stampNos;
    const onSubmit = async (e: any) => {
        e.preventDefault();
        let obj: any = {};
        if (LoginDetails.loginMode === 'Mobile Number') {
            obj.type = 'mobile';
            obj.loginMobile = LoginDetails.mobile;
        } else {
            obj.type = 'aadhar';
            obj.aadhar = encryptWithAES(`${LoginDetails.aadhaar}`);
            setLoading(true);
            let myAadhar = btoa(LoginDetails.aadhaar)
            console.log(myAadhar, "myAadhar");

            let result = await CallingAxios(getVendorAadhrOTP(myAadhar));

            if (result && result.status === 'Success') {
                setSentOTP(true);
                setAadhaarOTPResponse(result);
                ShowAlert(true, 'OTP Sent Successfully');

            } else {
                ShowAlert(false, get(result, 'message', "Aadhaar API failed"))
                // setAadhaarOTPResponse({});
            }
            setLoading(false);
        }
        // setSentOTP(true)
    }
    const onChangeotp = (e: any) => {
        let addName = e.target.name;
        let addValue = e.target.value;
        let TempDetails = { ...LoginDetails }
        if (e.target.name === 'loginMode') {
            TempDetails = { ...initialLoginDetails, loginMode: e.target.value, email: "", mobile: "", aadhaar: "", aadhaarHash: "" };
        }
        else if (addName === 'aadhaarHash') {
            addValue = addValue.replace(/[^0-9 x]/g, "");
            let value;
            if (TempDetails?.aadhaar?.length > addValue?.length) {
                value = "";
                addValue = "";
            } else if (addValue != "") {
                value = (TempDetails.aadhaar ? TempDetails.aadhaar : '') + addValue[addValue.length - 1];
            }
            addValue = addValue.replace(/\d(?=\d{3})/g, "x");
            TempDetails = { ...TempDetails, aadhaar: value }
        }
        else if (addName === 'mobile') {
            if ((addValue && (isNaN(addValue) || (['.', '-'].some(i => addValue.includes(i))))) || addValue.length > 10) {
                addValue = TempDetails.mobile
            }
        }
        setLoginDetails({ ...TempDetails, [addName]: addValue });
        if (FormError) {
            setFormError('');
        }
    }
    const [otpstat, setOtpstat] = useState(false)
    const onLogin = async (e) => {
        e.preventDefault();
        let result = await CallingAxios(UseGetAadharDetails({
            aadharNumber: btoa(LoginDetails.aadhaar),
            transactionNumber: aadhaarOTPResponse.transactionNumber,
            otp: otp
        }));
        if (result.status && result.status === 'Success') {
            ShowAlert(true, 'Aadhaar Verified Successfully');
            setOtpstat(true)
            let details = { ...AadharNumberDetails, KYCResponse: result.userInfo, type: "Public" }
            setAadharNumberDetails(details);
            const tempaddress = `${details.KYCResponse.house ? details.KYCResponse.house + ',' : ''}
            ${details.KYCResponse.street ? details.KYCResponse.street + ',' : ''}
            ${details.KYCResponse.loc && details.KYCResponse.loc + ','}
            ${details.KYCResponse.subdist && details.KYCResponse.subdist + ','}
            ${details.KYCResponse.dist ? details.KYCResponse.dist + ',' : ''}
            ${details.KYCResponse.pc ? details.KYCResponse.pc + ',' : ''}
            ${details.KYCResponse.country ? details.KYCResponse.country + ',' : ''}`;
            SetAddress(tempaddress)
            setrelation(details.KYCResponse?.co)
            setTempMemory({ AadharPresent: false });
            dispatch(AadharPopupAction({ enable: false, status: true, response: true, data: details }));
        }
        else {
            ShowAlert(false, "Please Enter Valid OTP");
        }
    }
    const backToLogin = () => {
        setLoginDetails({ ...initialLoginDetails });
        setOTP('');
        setSentOTP(false);
        setVerifystatus(false);
        setAadharNumberDetails('');
        setOtpstat(false);
        setrelation('');

    }
    const grandTotal = stampdetails.reduce((total, item) => total + parseFloat(item.AMOUNT), 0);
    const discountedTotal = grandTotal * 0.95;
    const [srooffice, setsrooffice] = useState('');
    const [OfficeList, setOfficeList] = useState([]);
    const CallSRList = async (nodalcode) => {
        let result = await CallingAxios(UseGetVendoristbySR(nodalcode));
        if (result && result.status) {
            result.data.map(x => {
                x.OFFICE_NAME = x.VEN_NAME;
                x.CODE = x.LICENSE_NO;
            })
            setOfficeList(result.data);
        }
        else {
            ShowAlert(false, result.message)
        }
    }


    return (
        // <div className="pageMainWrap innerpage" style={{ marginTop: '2%' }}>
        //     <Head>
        //         <title>Aadhar Feed</title>
        //     </Head>
        //     <div className="mainWrapper mt-5 mx-3">
        //         <div className="wrapperInner">
        //             <div className="AccountDetalis">
        //                 <h4>Aadhar Feed</h4>
        //             </div>
        //             <div className='accounttableInfo mx-4'>
        //                 <form >
        //                     <>
        //                         {!show && (
        //                             <Row className='mt-2'>
        //                                 <Col lg={sentOTP ? 12 : 6} md={6} xs={12} className=''>
        //                                     <Row className='mt-2'>
        //                                     <Col lg={4} md={4} xs={4}>
        //                                 <TableDropDown
        //                                     required={true}
        //                                     onChange={onChange}
        //                                     options={OfficeList.map(item => ({
        //                                         ...item,
        //                                         displayLabel: `${item.VEN_NAME} - [${item.LICENSE_NO}]`, // Combining VEN_NAME and LICENSE_NO
        //                                       }))}
        //                                     name={'srooffice'}
        //                                     value={srooffice}
        //                                     keyName={'displayLabel'}
        //                                     label={'Vendor'}
        //                                     disabled={sentOTP}
        //                                     errorMessage={''}
        //                                     keyValue={'LICENSE_NO'} />
        //                             </Col>
        //                                         {!sentOTP && !verifystatus && (
        //                                             <>
        //                                                 <Col lg={4} md={6} xs={12}>

        //                                                     <TableInputText
        //                                                         type='text' label={'Enter Aadhar Number'}
        //                                                         splChar={false} allowNeg={false} maxLength={12}
        //                                                         required={false}
        //                                                         errorMessage={''}
        //                                                         disabled={false}
        //                                                         name="aadhaarHash"
        //                                                         value={LoginDetails.aadhaarHash}
        //                                                         onChange={onChangeotp}
        //                                                     />
        //                                                 </Col>
        //                                                 <Col lg={4} md={6} xs={12}>
        //                                                     <Button onClick={onSubmit} size="sm">Get OTP</Button>
        //                                                 </Col>
        //                                             </>
        //                                         )}
        //                                     </Row>
        //                                     <Row>
        //                                         {sentOTP && !otpstat && (
        //                                             <>
        //                                                 <Row>
        //                                                     <Col>
        //                                                         <h2 className="p-0 mb-3">
        //                                                             <Button
        //                                                                 variant="link"
        //                                                                 className='p-0'
        //                                                                 onClick={backToLogin}
        //                                                                 type='button'
        //                                                             >
        //                                                                 <Image alt="Back Arrow" className='mt-1' height={30} width={28} src='/card/images/backarrow.svg' />

        //                                                             </Button>
        //                                                             <span className='fs-5'>Enter OTP</span>
        //                                                         </h2>
        //                                                     </Col>
        //                                                 </Row>
        //                                                 <Row>
        //                                                     <Col lg={6} md={6} xs={6}>
        //                                                         <TableInputText
        //                                                             type='text' label={'Enter OTP'}
        //                                                             maxLength={6} required={true}
        //                                                             splChar={false}
        //                                                             name='otp'
        //                                                             errorMessage={''}
        //                                                             value={otp}
        //                                                             onChange={(e) => setOTP(e.target.value)}
        //                                                         />
        //                                                     </Col>
        //                                                     <Col lg={6} md={6} xs={6}>
        //                                                         <Button onClick={onLogin} size="sm">Verify</Button>
        //                                                     </Col>
        //                                                 </Row>
        //                                                 <Row>
        //                                                     <Col lg={6} md={6} xs={6} className='flex-column align-items-center'>
        //                                                         <div className='text-center'>
        //                                                             <span className='text-danger'>Did not receive OTP?</span>
        //                                                             <div
        //                                                                 onClick={onSubmit}
        //                                                                 className='text-primary'
        //                                                                 style={{ cursor: 'pointer' }}
        //                                                             >
        //                                                                 Resend OTP
        //                                                             </div>
        //                                                         </div>
        //                                                     </Col>
        //                                                 </Row>
        //                                             </>
        //                                         )}
        //                                     </Row>
        //                                 </Col>
        //                                 <Row>
        //                                     <Col lg={4} md={4} xs={4} className='mt-2'>
        //                                         <TableInput
        //                                             required={true} disabled={true}
        //                                             name={"loginId"}
        //                                             value={AadharNumberDetails.KYCResponse?.name || ''}
        //                                             onChange={onChangeotp}
        //                                             type={'text'}
        //                                             label={'Name of the Vendor'}
        //                                             errorMessage={''} />
        //                                     </Col>
        //                                     <Col lg={4} md={4} sm={4} className='mt-2'>
        //                                         <TableInput
        //                                             required={true} disabled={true}
        //                                             name={"relation"}
        //                                             value={relation}
        //                                             onChange={onChange}
        //                                             type={'text'}
        //                                             label={'Relation'}
        //                                             errorMessage={''} />
        //                                     </Col>
        //                                     <Col lg={4} md={4} xs={2} className='mt-2'>
        //                                 <Button
        //                                     disabled={!relation || !address || !loginname}
        //                                     // disabled={undefined}
        //                                     type='button'
        //                                     onClick={() => callvendorCreation()}
        //                                     variant="primary"
        //                                     size="sm"
        //                                     className=' mb-2'
        //                                 >
        //                                     Save
        //                                 </Button>
        //                             </Col>
        //                                 </Row>

        //                             </Row>
        //                         )}
        //                         <Row className='mt-2'>
        //                             <Col lg={6} md={6} xs={6}></Col>

        //                             <Col lg={4}></Col>
        //                         </Row>
        //                     </>
        //                 </form>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <div className="pageMainWrap innerpage" style={{ marginTop: '2%' }}>
            <Head>
                <title>Aadhaar Feed</title>
            </Head>
            <div className="mainWrapper mt-5 mx-3">
                <div className="wrapperInner">
                    <div className="AccountDetalis">
                        <h4>Aadhaar Feed</h4>
                    </div>
                    <div className="accounttableInfo mx-4">
                        <form>
                            <>
                                {!show && (
                                    <Row className="mt-2">
                                        {/* First Section for Vendor and Aadhar Input */}
                                        <Col lg={sentOTP ? 8 : 6} md={6} xs={12}>
                                            <Row className="mt-2">
                                                <Col lg={6} md={4} xs={4}>
                                                    <TableDropDown
                                                        required={true}
                                                        onChange={onChange}
                                                        options={OfficeList.map((item) => ({
                                                            ...item,
                                                            displayLabel: `${item.VEN_NAME} - [${item.LICENSE_NO}]`, // Combining VEN_NAME and LICENSE_NO
                                                        }))}
                                                        name={'srooffice'}
                                                        value={srooffice}
                                                        keyName={'displayLabel'}
                                                        label={'Vendor'}
                                                        disabled={sentOTP}
                                                        errorMessage={''}
                                                        keyValue={'LICENSE_NO'}
                                                    />
                                                </Col>

                                                {!sentOTP && !verifystatus && (
                                                    <>
                                                        <Col lg={4} md={6} xs={12}>
                                                            <TableInputText
                                                                type="text"
                                                                label={'Enter Aadhaar Number'}
                                                                splChar={false}
                                                                allowNeg={false}
                                                                maxLength={12}
                                                                required={true}
                                                                errorMessage={''}
                                                                autoComplete={false}
                                                                disabled={false}
                                                                name="aadhaarHash"
                                                                value={LoginDetails.aadhaarHash}
                                                                onChange={onChangeotp}
                                                                onPaste={(e) => e.preventDefault()}
                                                            />
                                                        </Col>
                                                        <Col lg={2} md={6} xs={12}>
                                                            <Button onClick={onSubmit} size="sm" disabled={
                                                                !srooffice || LoginDetails.aadhaarHash.length !== 12}>Get OTP</Button>
                                                        </Col>
                                                    </>
                                                )}
                                            </Row>

                                            <Row>
                                                {sentOTP && !otpstat &&(
                                                    <>


                                                        <Row className="align-items-center d-flex">
                                                         
                                                            {/* Back to enter Aadhar Button */}
                                                            <div className="col-auto">
                                                                <Button
                                                                    variant="primary"
                                                                    className="mb-2"
                                                                    onClick={backToLogin}
                                                                    type="button"
                                                                    size="sm"
                                                                >
                                                                    Back to enter Aadhar
                                                                </Button>
                                                            </div>

                                                            {/* OTP Input and the "Resend OTP" part */}
                                                            <div className="col-auto d-flex flex-column mt-4">
                                                                <TableInputText
                                                                    type="text"
                                                                    label={'Enter OTP'}
                                                                    maxLength={6}
                                                                    required={true}
                                                                    splChar={false}
                                                                    allowNeg={false}
                                                                    name="otp"
                                                                    errorMessage={''}
                                                                    value={otp}
                                                                    onChange={(e) => {
                                                                        const inputValue = e.target.value;
                                                                        // Allow only numeric characters
                                                                        if (/^\d*$/.test(inputValue)) {
                                                                          setOTP(inputValue);
                                                                        }
                                                                      }}
                                                                />

                                                                {/* Resend OTP */}
                                                                <div className="d-flex justify-content-center mt-1">
                                                                    <span style={{ fontSize: '12px' }} className="text-danger me-1">Did not receive OTP?</span>
                                                                    <div
                                                                        onClick={onSubmit}
                                                                        className="text-primary"
                                                                        style={{ cursor: 'pointer', fontSize: '12px' }}
                                                                    >
                                                                        Resend OTP
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Verify Button */}
                                                            <div className="col-auto">
                                                                <Button onClick={onLogin} size="sm"  disabled={
                                                                otp.length !== 6}>Verify</Button>
                                                            </div>
                                                        </Row>

                                                    </>
                                                )}
                                            </Row>
                                        </Col>
                                        {relation && (
                                        <>
                                        <Row className="mt-2">
                                            <Col lg={4} md={4} xs={4} className="mt-2">
                                                <TableInput
                                                    required={true}
                                                    disabled={true}
                                                    name={"loginId"}
                                                    value={AadharNumberDetails.KYCResponse?.name || ''}
                                                    onChange={onChangeotp}
                                                    type={"text"}
                                                    label={"Name of the Vendor"}
                                                    errorMessage={''}
                                                />
                                            </Col>
                                            <Col lg={4} md={4} sm={4} className="mt-2">
                                                <TableInput
                                                    required={true}
                                                    disabled={true}
                                                    name={"relation"}
                                                    value={relation}
                                                    onChange={onChange}
                                                    type={"text"}
                                                    label={"Relation"}
                                                    errorMessage={''}
                                                />
                                            </Col>
                                            <Col lg={2} md={4} xs={2} className="mt-2">
                                                <Button
                                                    disabled={!relation || !address || !loginname}
                                                    variant="primary"
                                                    className="mb-2"
                                                    onClick={backToLogin}
                                                    type="button"
                                                    size="sm"
                                                >
                                                    Back
                                                </Button> <Button

                                                    disabled={!relation || !address || !loginname}
                                                    type="button"
                                                    onClick={() => callvendorCreation()}
                                                    variant="primary"
                                                    size="sm"
                                                    className="mb-2"
                                                >Save
                                                </Button>
                                            </Col>
                                            <Col lg={2} md={4} xs={2} className="mt-2">


                                            </Col>
                                        </Row>
</>)}

                                    </Row>
                                )}
                            </>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default VendorAadharSeeding;