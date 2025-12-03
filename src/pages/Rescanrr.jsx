import Head from "next/head";
import { useEffect, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import TableInputText from "../components/TableInputText";
import MyTab from "../components/MyTab";
import MyVTab from "../components/MyVTab";
import { CallUpdateCashApplicationStatus, CallingAxios, CheckStorageData, ShowAlert, b64toBlob } from "../GenericFunctions";
import styles from '../styles/components/PDFViewer.module.scss';
import styles2 from '../styles/pages/ekyc.module.scss';
import { Loading } from '../GenericFunctions';
import { UploadScanDoc } from "../axios";
import Script from 'next/script';
import { Modal } from "react-bootstrap";
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

const ReScan = () => {
    const [SelectedScanDetails, setSelectedScanDetails] = useState({ DOCT_NO: "", REG_YEAR: "", BOOK_NO: "", SR_CODE: "", REG_DOC1: "", REG_DOC2: "", DATE: "", P_DATE: "", RDOCT_NO: "", DOC_COR: '' })
    const [scanClicked, setScanClicked] = useState(false);
    const [LoginData, setLoginData] = useState({})
    const [PDFDATA, setPDFDATA] = useState("")
    const [reshow, setReShow] = useState(0);
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = (val) => setShow(val);
    
    useEffect(()=> {
        if(PDFDATA){
                console.log(PDFDATA);
                const blob1 = b64toBlob(PDFDATA, 'application/pdf');
                const blobUrl = URL.createObjectURL(blob1);
                // window.open(blobUrl, '_blank');
                let ifr = document.getElementById('base64ID');
                if(ifr){
                    ifr.src= blobUrl;
                } else {
                    ShowAlert(false, "Iframe not found", "");
                }
        }
    }, [PDFDATA, reshow]);
    useEffect(() => {
        let Memory = CheckStorageData(["loginDetails", "SelectedPendingAssign"])
        if (!Memory[0]) {
            ShowAlert(false, "Invalid Login", "/", "4000");
        }
        else {
            setLoginData(Memory[0]);
            if (!Memory[1]) {
                ShowAlert(false, "Please Select Application", "/assigningVerification")
            }
            else {
                let data = Memory[1];
                if (data) { setSelectedScanDetails(data); }
            }
        }
    }, [])

    function scanToPdfWithThumbnails() {
        setPDFDATA("")
        setScanClicked(false)
        Loading(true)
        scanner.scan(displayImagesOnPage,
            {
                "output_settings": [
                    {
                        "type": "return-base64",
                        "format": "pdf",
                        "pdf_text_line": "By ${USERNAME} on ${DATETIME}"
                    },
                ]
            }
        );
    }

    /** Processes the scan result */
    function displayImagesOnPage(successful, mesg, response) {
        Loading(false);
        if (!successful) { // On error
            console.error('Failed: ' + mesg);
            return;
        }
        if (successful && mesg != null && mesg.toLowerCase().indexOf('user cancel') >= 0) { // User cancelled.
            console.info('User cancelled');
            return;
        }
        var scannedImages = scanner.getScannedImages(response, true, false); // returns an array of ScannedImage
        console.log(scannedImages);
        for (var i = 0; (scannedImages instanceof Array) && i < scannedImages.length; i++) {
            var scannedImage = scannedImages[i];
            setScanClicked(true);
            setPDFDATA(scannedImage.src);

            // processOriginal(scannedImage);
        }
        var thumbnails = scanner.getScannedImages(response, false, true); // returns an array of ScannedImage
        for (var i = 0; (thumbnails instanceof Array) && i < thumbnails.length; i++) {
            var thumbnail = thumbnails[i];
            processThumbnail(thumbnail);
        }
    }

    /** Images scanned so far. */
    var imagesScanned = [];

    /** Processes an original */
    function processOriginal(scannedImage) {
        imagesScanned.push(scannedImage);
    }

    /** Processes a thumbnail */
    function processThumbnail(scannedImage) {
        var elementImg = scanner.createDomElementFromModel({
            'name': 'img',
            'attributes': {
                'class': 'scanned',
                'src': scannedImage.src
            }
        });
        document.getElementById('images').appendChild(elementImg);
    }

    /** Upload scanned images by submitting the form */
    function submitFormWithScannedImages() {
        if (scanner.submitFormWithImages('form1', imagesScanned, function (xhr) {
            if (xhr.readyState == 4) { // 4: request finished and response is ready
                document.getElementById('server_response').innerHTML = "<h2>Response from the server: </h2>" + xhr.responseText;
                document.getElementById('images').innerHTML = ''; // clear images
                imagesScanned = [];
            }
        })) {
            document.getElementById('server_response').innerHTML = "Submitting, please stand by ...";
        } else {
            document.getElementById('server_response').innerHTML = "Form submission cancelled. Please scan first.";
        }
    }

    const CallUploadScanDoc = async (pdf) => {
        let data = {
            sroCode: SelectedScanDetails.SR_CODE,
            bookNo: SelectedScanDetails.BOOK_NO,
            documentNo: SelectedScanDetails.DOCT_NO,
            registedYear: SelectedScanDetails.REG_YEAR,
            scanBy: LoginData.EMPL_ID,
            scannedDocument: pdf,
        }
        let result = await CallingAxios(UploadScanDoc(data))
        if (result.status) {
            // ShowAlert(true, "Document Uploaded Sucessesfully", "/scanLanding")
            await CallUpdateCashApplicationStatus(SelectedScanDetails, "Document Upload Failed", "RB", "Document Uploaded Sucessesfully", "/RequestForRescan");

        }
        else {
            ShowAlert(false, result.message, "")
        }
    }

    useEffect(() => {
        if(show){
            window.open(`${process.env.FILES_URL}/files/${SelectedScanDetails.SR_CODE}/${SelectedScanDetails.BOOK_NO}/${SelectedScanDetails.DOCT_NO}/${SelectedScanDetails.REG_YEAR}/${show === 1 ? 'signedEndorsementDocument' : 'signedCertificateOfRegistration'}.pdf`, '_blank');
            setTimeout(() => {
                handleClose()
            }, 0);
        }

    }, [show])


    const addTextToPdf = async (pdfBase64) => {
        try {
            const pdfUint8Array = Uint8Array.from(Buffer.from(pdfBase64, 'base64'));
            const pdfDoc = await PDFDocument.load(pdfUint8Array);
            const page = pdfDoc.getPages()[0];
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
            const fontSize = 8;
            const { width, height } = page.getSize();
            const textX = 480; 
            const textY = 800; 
            const text = 'IGRSAPCR';
            page.drawText(text, { x: textX, y: height - textY, font, size: fontSize, color: rgb(0, 0, 0) });
            const modifiedPdfBytes = await pdfDoc.save();
            const modifiedPdfBase64 = Buffer.from(modifiedPdfBytes).toString('base64');
            return modifiedPdfBase64;
        } catch (error) {
            console.error('Error adding text to PDF:', error);
            return null;
        }
    }
    const UpdatePDF = (base64PdfInput) => {
        addTextToPdf(base64PdfInput)
            .then((modifiedPdfBase64) => {
                if (modifiedPdfBase64) {
                    console.log('Modified PDF as base64:', modifiedPdfBase64);
                    CallUploadScanDoc(modifiedPdfBase64);
                } else {
                    console.log('Failed to modify PDF.');
                }
            })
            .catch((error) => console.error('Error:', error));
    }
    return (
        <div style={{ display: 'flex', width: '100%' }}>
            {/* <Modal show={show} onHide={handleClose} size="xl" centered={false} className={styles2.modalDiv}>
                    <Modal.Header closeButton>
                        <Modal.Title>Signed Document</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {
                            show ? <iframe src={`${process.env.FILES_URL}/files/${SelectedScanDetails.SR_CODE}/${SelectedScanDetails.BOOK_NO}/${SelectedScanDetails.DOCT_NO}/${SelectedScanDetails.REG_YEAR}/signedEndorsementDocument.pdf`} /> : ''
                        }
                    </Modal.Body>
                </Modal> */}
            <Script src="https://cdn.asprise.com/scannerjs/scanner.js" type="text/javascript"></Script>
            {/* <MyVTab /> */}
            <div style={{ width: '100%' }}>
                {/* <MyTab /> */}
                <div className="pageMainWrap innerpage" style={{ marginTop: '4%', marginLeft: '3%' }}>
                    <Head>
                        <title>Scan - CARD</title>
                        <meta name="description" content="login" />
                        <link rel="icon" href="/card/images/APGovtLogo.png" />
                    </Head>
                    <div className="mainWrapper TabWrapper">
                        <div className="wrapperInner">
                            <div className="acknowledgement">
                                <button className="active partyDetails">ReScan</button>
                            </div>
                            <div className="pageTableContainer mt-4">
                                <Row className="mb-4">
                                    <Col lg={3} md={3} xs={12} className="mb-2">
                                        <TableInputText type="number" name="CSNumber" label={"CS Number"} required={false} disabled={true} value={SelectedScanDetails.DOCT_NO} onChange={() => { }} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={4} xs={12} className="mb-2">
                                        <TableInputText type="number" name="BookNo" label={"Book No."} required={false} disabled={true} value={SelectedScanDetails.BOOK_NO} onChange={() => { }} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={4} xs={12} className="mb-2">
                                        <TableInputText type="number" name="Year" label={"R Year"} required={false} disabled={true} value={SelectedScanDetails.REG_YEAR} onChange={() => { }} errorMessage={""} />
                                    </Col>
                                    <Col lg={3} md={4} xs={12} className="mb-2">
                                        <TableInputText type="number" name="BookNo" label={"R Doc No."} required={false} disabled={true} value={SelectedScanDetails.RDOCT_NO} onChange={() => { }} errorMessage={""} />
                                    </Col>
                                </Row>
                            </div>

                            {!scanClicked && (
                                <div className="pageNextBtn d-flex justify-content-center">
                                    <button className="next" onClick={scanToPdfWithThumbnails}>ReScan</button> &ensp;
                                    {/* <button className={styles2.btnstyle} onClick={() => handleShow(1)}>Esign Preview</button>
                                    {
                                        SelectedScanDetails.DOC_COR === 'Y' && <button className={styles2.btnstyle} onClick={() => handleShow(2)}>COR Preview</button>
                                    } */}
                                </div>)}

                            {PDFDATA != "" ? <div style={{ width: "90%", height: "50%" }}>
                                {/* <object typeof={"application/pdf"} data={``} height="100%" width="100%"></object> */}
                                <iframe className={styles.popupPDFBody} id="base64ID" title="hellopdf" height="100%" width="100%"></iframe>
                            </div> : null}

                            <div className="pageTableContainer">
                                <div className="pageNextBtn p-0 d-flex justify-content-end">
                                    {scanClicked && (
                                        <div className="my-4">
                                            <button className="clear" onClick={scanToPdfWithThumbnails}>Re-Scan</button>
                                            {/* <button className="clear" onClick={() => {
                                                setReShow(reshow + 1);
                                            }} >Scanned Document Preview</button> */}
                                            <button className="next" onClick={() => UpdatePDF(PDFDATA.substring(28))}>Save</button>
                                            <button className="next ms-2" onClick={() => { setScanClicked(false); setPDFDATA("") }}>Clear</button>
                                        </div>)}
                                </div>
                                {/* <button onClick={() => UpdatePDF(pdfText)}>add text</button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ReScan;
