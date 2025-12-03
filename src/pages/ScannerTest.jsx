import React, { useEffect, useState } from 'react';
import styles from '../styles/components/PDFViewer.module.scss';
import { Loading } from '../GenericFunctions';
const ScannerTest = () => {

  const [PDFDATA, setPDFDATA] = useState("")
  //
  // Please read scanner.js developer's guide at: http://asprise.com/document-scan-upload-image-browser/ie-chrome-firefox-scanner-docs.html
  //

  /** Scan: output PDF original and JPG thumbnails */
  
  function scanToPdfWithThumbnails() {
    setPDFDATA("")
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
    Loading(false)
    if (!successful) { // On error
      console.error('Failed: ' + mesg);
      return;
    }

    if (successful && mesg != null && mesg.toLowerCase().indexOf('user cancel') >= 0) { // User cancelled.
      console.info('User cancelled');
      return;
    }

    var scannedImages = scanner.getScannedImages(response, true, false); // returns an array of ScannedImage
    for (var i = 0; (scannedImages instanceof Array) && i < scannedImages.length; i++) {
      var scannedImage = scannedImages[i];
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

  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '20px', flexDirection: 'column' }}>
      {/* <Script
        url="https://cdn.asprise.com/scannerjs/scanner.js"
        // onLoad={handleScriptLoad}
        type="text/javascript"
      /> */}
      <script src="https://cdn.asprise.com/scannerjs/scanner.js" type="text/javascript" async></script>
      <div>ScannerTest</div>
      <button style={{ width: '10%' }} onClick={scanToPdfWithThumbnails}>Scan</button>
      {PDFDATA!=""?<div style={{ width: "90%", height: "50%" }}>
        <iframe className={styles.popupPDFBody} src={PDFDATA} title="hellopdf" height="100%" width="100%"></iframe>
      </div>:null}
    </div>
  )
}

export default ScannerTest