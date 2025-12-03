import React, { useState,useEffect } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import TableInputText from '../components/TableInputText'
import TableInputLongText from '../components/TableInputLongText'
import { CaptureFingerPrint, CallDeviceInfo, ConnectDevice, ShowAlert, discoverRDService, setMachineDetails } from '../GenericFunctions'
import { UseCallRDService, UseCapture, UseDeviceInfo } from '../KycAxios'
import { useAppDispatch, useAppSelector } from '../redux/hooks'

const KycTest = () => {
    const MachineDetails = useAppSelector(state=>state.KYC.MachineDetails)
    const DeviceStatus = useAppSelector(state=>state.KYC.DeviceStatus)
    const InitialMachineDetails = {...MachineDetails}
    const onChange = (e: any) => {
        let AddName = e.target.name;
        let AddValue = e.target.value;
        let TempDetails = { ...MachineDetails }
        setMachineDetails({ ...TempDetails, [AddName]: AddValue });
    }

    const Reset = ()=>{
        setMachineDetails(InitialMachineDetails);
    }

    // useEffect(() => {ConnectDevice(MachineDetails);}, [])
    

    return (
        <div className="pageSapcing">
            <Container>
                <Row>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.FCount} onChange={onChange} name={'FCount'} label={'FCount'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.Ftype} onChange={onChange} name={'Ftype'} label={'FType'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.Format} onChange={onChange} name={'Format'} label={'Format'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.PidVer} onChange={onChange} name={'PidVer'} label={'PidVer'} errorMessage={''} />
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.TimeEnd} onChange={onChange} name={'TimeEnd'} label={'Timeout'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.ENV} onChange={onChange} name={'ENV'} label={'env'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.LockingKey} onChange={onChange} name={'LockingKey'} label={'Locking Key'} errorMessage={''} />
                    </Col>
                    <Col lg={3}>
                        <TableInputText type={'text'} value={MachineDetails.FingerPosition} onChange={onChange} name={'FingerPosition'} label={'Finger Position'} errorMessage={''} />
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col lg={6}>
                        <TableInputText type={'text'} value={MachineDetails.Pid} onChange={onChange} name={'Pid'} label={'Pid Options'} errorMessage={''} />
                    </Col>
                    <Col lg={6}>
                        {/* <TableDropDown required={false} onChange={onChange} options={undefined} name={'AvRDService'} keyName={''} label={'AvRDService'} errorMessage={''} keyValue={''} /> */}
                        <TableInputText type={'text'} value={MachineDetails.AvRDService} onChange={onChange} name={'AvRDService'} label={'AvRDService(Port)'} errorMessage={''} />
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col lg={4}>
                        <Button className='w-100' onClick={() => { discoverRDService(MachineDetails); }}>Discover RDService</Button>
                    </Col>
                    <Col lg={2}>
                        <Button className='w-100' onClick={()=>{CallDeviceInfo(MachineDetails);}}>Device Info</Button>
                    </Col>
                    <Col lg={2}>
                        <Button className='w-100' onClick={()=>{CaptureFingerPrint(MachineDetails);}} >Capture</Button>
                    </Col>
                    <Col lg={2}>
                        <Button className='w-100' onClick={()=>{Reset()}}>Reset</Button>
                    </Col>
                    <Col lg={2}>
                        <Button className='w-100' onClick={()=>{ConnectDevice(MachineDetails)}}>Connect Device</Button>
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col lg={12}>
                        <label>RDService Info</label>
                        <TableInputLongText placeholder={'RDService Info'} required={false} value={MachineDetails.RDServiceInfo} onChange={onChange} name={'RDServiceInfo'} />
                    </Col>
                </Row>
                <Row className='mt-3'>
                    <Col lg={12}>
                        <label>Device Info</label>
                        <TableInputLongText placeholder={'Device Info'} required={false} value={MachineDetails.DeviceInfo} onChange={onChange} name={'DeviceInfo'} />
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col lg={12}>
                        <label>Pid Data</label>
                        <TableInputLongText placeholder={'Pid Data'} required={false} value={MachineDetails.PidRes} onChange={onChange} name={'PidRes'} />
                    </Col>
                </Row>
            </Container>
            {/* <pre>{JSON.stringify(MachineDetails, null, 2)}</pre> */}
            {/* <pre>{JSON.stringify(DeviceStatus,null,2)}</pre> */}
        </div>
    )
}

export default KycTest;