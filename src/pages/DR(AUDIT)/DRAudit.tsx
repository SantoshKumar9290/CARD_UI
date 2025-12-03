
import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button, Col, Container, Form, Row, Alert, Modal, Nav, Table } from 'react-bootstrap';
import { CallingAxios, ShowAlert, Sort } from '../../GenericFunctions';
import { UseGetSROListbyDR, addAuditdata, getAuditDeatils, DeleteAuditdetails, getAuditPDFplanreport, usegetauditSRlist } from '../../axios';
import Head from "next/head";

const DRAudit = () => {
  const [formData, setFormData] = useState({
    sroName: '',
    srocode: '',
    dateOfAuditFrom: '',
    dateOfAuditTo: '',
    periodOfAuditFrom: '',
    periodOfAuditTo: '',
    nameOfAudit: '',
  });

  const [minDateForTo, setMinDateForTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [generatedAuditFileNo, setGeneratedAuditFileNo] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [editIndex, setEditIndex] = useState(-1);
  const router = useRouter();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const handleCloseSuccessModal = () => setShowSuccessModal(false);
  const [drcode, setDrcode] = useState<any>([]);
  const [srolist, setSrolist] = useState([]);
  const [tableaudit, setTableAudit] = useState([]);
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedDates, setSelectedDates] = useState([]);
  const [checkboxshow, setCheckboxdata] = useState(true);

  const [modalData, setModalData] = useState({
    sroName: '',
    srocode: '',
    dateOfAuditFrom: '',
    dateOfAuditTo: '',
    periodOfAuditFrom: '',
    periodOfAuditTo: '',
    nameOfAudit: '',
  });

  const totalPages = Math.ceil(tableaudit.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = tableaudit.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const changeItemsPerPage = (event) => {
    setItemsPerPage(Number(event.target.value));
    setCurrentPage(1); // Reset to the first page with new limit
  };


  useEffect(() => {
    const drcode = localStorage.getItem("loginDetails");
    setDrcode(JSON.parse(drcode));
    const data = JSON.parse(drcode)
    callgetsrlist(data.DR_CD);
    getAuditdatatable(data.DR_CD);
  }, []);

  const callgetsrlist = async (drCode) => {
    try {
      const response = await CallingAxios(usegetauditSRlist(drCode));
      if (response.status) {
        setSrolist(response.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const getAuditdatatable = async (drCode) => {
    try {
      const response = await CallingAxios(getAuditDeatils(drCode, '', ''));
      if (response.status) {
        // const filteredData = response.data.filter(item => item.STATUS === 'N');
        setTableAudit(response.data);

      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const currentDate = new Date().toISOString().split('T')[0];

  const today = new Date().toISOString().split('T')[0];

  const isOverlap = (start, end) => {
    return selectedDates.some(dateRange => {
      return (
        (start >= dateRange.start && start <= dateRange.end) ||
        (end >= dateRange.start && end <= dateRange.end) ||
        (start <= dateRange.start && end >= dateRange.end)
      );
    });
  };

  const dateFromRef = useRef(null);
  const dateToRef = useRef(null);


  const handleInputChangeupdate = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'dateOfAuditFrom') {

      setMinDateForTo(value);
    }

  };
  const handleDateClick = (ref) => {
    ref.current.showPicker();
  };


  const [data, setData] = useState({
    sroName: '',
    srocode: '',
    dateOfAuditFrom: '',
    dateOfAuditTo: '',
    periodOfAuditFrom: '',
    periodOfAuditTo: '',
    nameOfAudit: drcode.EMPL_NAME,
  })
  const [SroName, setSroName] = useState('');
  const [SroCODE, setSroCODE] = useState('');

  useEffect(() => {
    const [srName, srCode] = formData.sroName.split(/(\d+)/);
    setData({ ...data, sroName: srName, srocode: srCode });

  }, [formData]);
  // useEffect(() => {
  //   console.log();

  //   getAuditdatatable(drcode.DR_CD);
  // }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { dateOfAuditFrom, dateOfAuditTo, periodOfAuditFrom, periodOfAuditTo } = formData;
    const start = new Date(dateOfAuditFrom).getTime();
    const end = new Date(dateOfAuditTo).getTime();
    const periodStart = new Date(periodOfAuditFrom).getTime();
    const periodEnd = new Date(periodOfAuditTo).getTime();

    if (isOverlap(start, end)) {
      ShowAlert(false, 'The Audit Plan already created in these Dates', '');
      return;
    }

    setSelectedDates([...selectedDates, { start, end }, { start: periodStart, end: periodEnd }]);

    getAuditdatatable(drcode.DR_CD);
    if (!formData.sroName || !formData.dateOfAuditTo || !formData.periodOfAuditFrom || !formData.periodOfAuditTo || !formData.nameOfAudit) {
      ShowAlert(false, 'Please fill all mandatory fields.', '');
      return;
    }

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    let Yearfrom;
    let month;

    if (currentMonth <= 3) {
      Yearfrom = currentYear - 1;
      month = currentMonth + 9;

    } else {
      Yearfrom = currentYear;

      month = currentMonth - 3;

    }

    const toYear = Yearfrom + 1;
    const monthSuffix = submissions.filter(submission => {
      const submissionMonth = new Date(submission.dateOfAuditFrom).getMonth() + 1;
      const submissionYear = new Date(submission.dateOfAuditFrom).getFullYear();
      return submission.srocode === formData.srocode && submissionMonth === currentMonth && submissionYear === currentYear;
    }).length + 1;

    const auditFileNo = `IA/DR(MV-Audit),${drcode.OFFICE_NAME}/${month}-${monthSuffix}/${data.srocode}/${Yearfrom}-${toYear}`;

    setGeneratedAuditFileNo(auditFileNo);
    setShowAlert(true);

    const newSubmission = {
      ...data,
      ...formData,
      auditFileNo,
    };

    if (editIndex >= 0) {
      const updatedSubmissions = submissions.map((submission, index) =>
        index === editIndex ? newSubmission : submission
      );
      setSubmissions(updatedSubmissions);
      setEditIndex(-1);
    } else {
      setSubmissions([...submissions, newSubmission]);
    }

    handleReset();
    try {

      let postingData = {
        SR_CODE: data.srocode,
        SR_NAME: data.sroName,
        IAR_NUMBER: newSubmission.auditFileNo,
        FROM_DT_AUDIT: newSubmission.dateOfAuditFrom,
        TO_DT_AUDIT: newSubmission.dateOfAuditTo,
        FROM_AUDIT_PERIOD: newSubmission.periodOfAuditFrom,
        TO_AUDIT_PERIOD: newSubmission.periodOfAuditTo,
        DR_EMPL_ID: (drcode as any).EMPL_ID,
        DR_EMPL_NAME: newSubmission.nameOfAudit,
      }
      const response = CallingAxios(addAuditdata(postingData));

      ShowAlert(true, "Audit Plan Added Successfully", "")
      await getAuditdatatable(drcode.DR_CD);
      // setSubmitted(true)
    } catch (error) {
      console.error('Error submitting audit data:', error);

      throw error;
    }
  };


  const handleReset = () => {
    setFormData({
      sroName: '',
      srocode: '',
      dateOfAuditFrom: '',
      dateOfAuditTo: '',
      periodOfAuditFrom: '',
      periodOfAuditTo: '',
      nameOfAudit: '',
    });
    setEditIndex(-1);
    setErrorMessage('');
    setShowSuccessModal(true);
  };

  const handleCancel = () => {
    router.back();
  };
  const handleEdit = async (data, index) => {
    setFormData(submissions[index]);
    setEditIndex(index);
    setShowModal(true);

  };

  const handleDelete = (index, iarNumber, srCode,) => {
    // setSubmissions(submissions.filter((_, i) => i !== index));
    const isConfirmed = window.confirm('ARE YOU SURE WANT TO DELETE THIS AUDIT PLAN ? YOU MAY LOSE THE DATA.');
    if (isConfirmed) {
      const updatedTableAudit = tableaudit.filter((item, i) => i !== index);
      setTableAudit(updatedTableAudit);
      ShowAlert(true, `DELETED FILE NO :${iarNumber}`, "")
    }
    let postingdata = {
      SR_CODE: srCode,
      IAR_NUMBER: iarNumber,
    }
    CallingAxios(DeleteAuditdetails(postingdata))
      .then(() => {

        setSubmissions(submissions.filter((_, i) => i !== index));
        setTableAudit([]);

        getAuditdatatable(drcode.DR_CD);
      })
      .catch(error => {
        console.error("Error deleting audit details:", error);

      });

  };

  const handleCheckboxChange = (iarNumber) => {
    const updatedSelectedItems = new Set(selectedItems);
    if (updatedSelectedItems.has(iarNumber)) {
      updatedSelectedItems.delete(iarNumber);
    } else {
      updatedSelectedItems.add(iarNumber);
    }
    setSelectedItems(updatedSelectedItems);
  };

  const handleSubmitFinalbutton = async () => {
    try {

      setCheckboxdata(false);
      const iarNumbers = Array.from(selectedItems).map((iarNumber) => iarNumber);
      const result = iarNumbers.join(', ');
      const posteddata = {
        DR_CD: drcode.DR_CD,
        IAR_NUMBER: result
      };

      const response = await CallingAxios(getAuditPDFplanreport(posteddata));

      if (response.status && response.data) {
        const pdfData = response.data.pdf;

        if (pdfData) {
          // Convert base64 to binary
          const binaryData = atob(pdfData);
          const byteArray = new Uint8Array(binaryData.length);
          for (let i = 0; i < binaryData.length; i++) {
            byteArray[i] = binaryData.charCodeAt(i);
          }
          const blob = new Blob([byteArray], { type: 'application/pdf' });
          const blobUrl = URL.createObjectURL(blob);
          window.open(blobUrl, '_blank');
        } else {
          console.error('No valid PDF data found in the response');
        }
      } else {
        console.error('Error fetching PDF data:', response.error);
      }
    } catch (error) {
      console.error('Error fetching PDF data:', error);
    }
  }



  const PDF = useRef();
  // const generatePDE = useReactToPrint({
  //   content: () => PDF.current,
  //   documentTitle: "DR(AUDIT)",
  // });

  return (

    <div className="pageMainWrap innerpage">
      <Head>
        <title>DR (MV & A)</title>
        <meta name="description" content="login" />
        <link rel="icon" href="/igrsfavicon.ico" />
      </Head>
      <div className="mainWrapper  ">
        <div className="wrapperInner">
          <div className="acknowledgement">
            <h4>DR (MV & A) Create Audit Plan</h4>
          </div>
          <Container >

            {errorMessage && (
              <Alert variant="danger" className="mt-3">
                {errorMessage}
              </Alert>
            )}
            <Table className="table border border-3">
              <tbody>
                <Row className="justify-content-center">

                  <Col lg={8} md={10} sm={12}>
                    <Form onSubmit={handleSubmit}>
                      <Row className="mb-3 align-items-center">
                        <Col lg={3} md={4} sm={12} className="text-lg-end text-md-end text-sm-start">SRO Name :</Col>
                        <Col lg={6} md={8} sm={12}>
                          <Form.Select
                            name="sroName"
                            value={formData.sroName || ''}
                            onChange={handleInputChange}
                            style={{ width: '100%', height: '40px' }}
                          >
                            <option>Select SRO</option>
                            {srolist.map((item) => (
                              <option key={item.id} value={`${item.SR_NAME + item.SR_CODE}`}>{`${item.SR_NAME}-(${item.SR_CODE})`}</option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Row>

                      <Row className="mb-3 align-items-center">
                        <Col lg={3} md={4} sm={12} className="text-lg-end text-md-end text-sm-start">Date of Audit :</Col>
                        <Col lg={3} md={4} sm={12}>
                          <Col lg={3} md={4} sm={12}>From:</Col>
                          <Form.Control
                            type="date"
                            name="dateOfAuditFrom"
                            value={formData.dateOfAuditFrom}
                            onChange={handleInputChangeupdate}
                            min={today}
                            style={{ cursor: 'pointer', height: '35px', width: '100%' }}
                          />
                        </Col>
                        <Col lg={3} md={4} sm={12}>
                          <Col lg={3} md={4} sm={12}>To:</Col>
                          <Form.Control
                            type="date"
                            name="dateOfAuditTo"
                            value={formData.dateOfAuditTo}
                            onChange={handleInputChangeupdate}
                            min={minDateForTo || today}
                            style={{ cursor: 'pointer', height: '35px', width: '100%' }}
                          />
                        </Col>
                      </Row>
                      <Row className="mb-3 align-items-center">
                        <Col lg={3} md={4} sm={12} className="text-lg-end text-md-end text-sm-start">Period of Audit :</Col>
                        <Col lg={3} md={4} sm={12}>
                          <Form.Control
                            type="date"
                            name="periodOfAuditFrom"
                            value={formData.periodOfAuditFrom}
                            onChange={handleInputChange}
                            max={formData.periodOfAuditTo || currentDate}
                            style={{ cursor: 'pointer', height: '35px', width: '100%' }}
                          />
                        </Col>
                        <Col lg={3} md={4} sm={12}>
                          <Form.Control
                            type="date"
                            name="periodOfAuditTo"
                            value={formData.periodOfAuditTo}
                            onChange={handleInputChange}
                            min={formData.periodOfAuditFrom}
                            max={currentDate}
                            style={{ cursor: 'pointer', height: '35px', width: '100%' }}
                          />
                        </Col>
                      </Row>
                      <Row className="mb-3 align-items-center">
                        <Col lg={3} md={4} sm={12} className="text-lg-end text-md-end text-sm-start">Name of Auditor :</Col>
                        <Col lg={6} md={8} sm={12}>
                          <Form.Select
                            name="nameOfAudit"
                            value={formData.nameOfAudit}
                            onChange={handleInputChange}
                            style={{ width: '100%', height: '40px' }}
                          >
                            <option>Select</option>
                            <option value={drcode.EMPL_NAME}>{drcode.EMPL_NAME}</option>
                          </Form.Select>
                        </Col>
                      </Row>
                      <Row className="mt-3 justify-content-center">
                        <Col lg={3} md={4} sm={12} className="text-center">
                          <Button type="submit" className="px-5">
                            {editIndex >= 0 ? 'Update' : 'Add'}
                          </Button>
                        </Col>
                      </Row>
                    </Form>
                  </Col>
                </Row>
              </tbody>
            </Table>
            <Container>
              <Row className="mt-2">
                <Col>
                  <div className="table-responsive">
                    <Table className="table table-bordered text-align-middle">
                      <thead className='text-nowrap' style={{ backgroundColor: "#274c77", color: "white" }}>
                        <tr>
                          {checkboxshow && <th className="small">Select</th>}
                          <th className="small fw-bold">SRO Name</th>
                          <th className="small text-center fw-bold">Audit File No</th>
                          <th className="small fw-bold">Date of audit from</th>
                          <th className="small fw-bold">Date of audit to</th>
                          <th className="small fw-bold">Period of audit from</th>
                          <th className="small fw-bold">Period of audit to</th>
                          <th className="small fw-bold">Name of Auditor</th>
                          <th className="small fw-bold">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems.map((submission, index) => (
                          <tr key={index}>
                            {checkboxshow && (
                              <td>
                                <input
                                  className='mx-3 mt-2'
                                  style={{ width: '15px', height: '15px' }}
                                  type="checkbox"
                                  checked={selectedItems.has(submission.IAR_NUMBER)}
                                  onChange={() => handleCheckboxChange(submission.IAR_NUMBER)}
                                />
                              </td>
                            )}
                            <td style={{ fontSize: '0.875rem' }}>{submission.SR_NAME}</td>
                            <td style={{ fontSize: '0.875rem' }}>{submission.IAR_NUMBER}</td>
                            <td style={{ fontSize: '0.875rem' }}>{new Date(submission.FROM_DT_AUDIT).toLocaleDateString('en-GB')}</td>
                            <td style={{ fontSize: '0.875rem' }}>{new Date(submission.TO_DT_AUDIT).toLocaleDateString('en-GB')}</td>
                            <td style={{ fontSize: '0.875rem' }}>{new Date(submission.FROM_AUDIT_PERIOD).toLocaleDateString('en-GB')}</td>
                            <td style={{ fontSize: '0.875rem' }}>{new Date(submission.TO_AUDIT_PERIOD).toLocaleDateString('en-GB')}</td>
                            <td style={{ fontSize: '0.875rem' }}>{submission.DR_EMPL_NAME}</td>
                            <td className="small">
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleDelete(index, submission.IAR_NUMBER, submission.SR_CODE)}
                              >
                                Delete
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>

                  <Container className="mb-2 mt-2">
                    <Row className="justify-content-between align-items-center">
                      <Col md={6}>
                        <Button
                          disabled={selectedItems.size === 0}
                          onClick={handleSubmitFinalbutton}
                        >
                          Submit For Initial Proceeding
                        </Button>
                      </Col>
                      <Col md={6} className="d-flex justify-content-end align-items-center">
                        <Form.Select
                          className='mx-5'
                          aria-label="Select number of items per page"
                          onChange={changeItemsPerPage}
                          style={{ width: 'auto', height: '35px' }}
                          value={itemsPerPage}
                        >
                          {[5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((value) => (
                            <option key={value} value={value}>
                              {value} per page
                            </option>
                          ))}
                        </Form.Select>
                        <Nav>
                          <ul className="pagination mb-0">
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                              <Button className="page-link" onClick={() => paginate(currentPage - 1)}>&lt;</Button>
                            </li>
                            {Array.from({ length: totalPages }, (_, i) => (
                              <li key={i + 1} className="page-item" style={{ marginLeft: '5px' }}>
                                <Button className="page-link" onClick={() => paginate(i + 1)}>
                                  {i + 1}
                                </Button>
                              </li>
                            ))}
                            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`} style={{ marginLeft: '5px' }}>
                              <Button className="page-link" onClick={() => paginate(currentPage + 1)}>&gt;</Button>
                            </li>
                          </ul>
                        </Nav>
                      </Col>
                    </Row>
                  </Container>
                </Col>
              </Row>
            </Container>
          </Container>
        </div>
      </div>
    </div>
  );
};
export default DRAudit; 