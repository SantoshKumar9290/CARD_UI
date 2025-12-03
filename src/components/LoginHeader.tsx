import React, { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import styles from '../styles/components/header.module.scss';
import Image from "next/image";



const LoginHeader = () => {
  return (
    <header>
      {/* Head container */}
      <div className={styles.HeadingContainer}>
        <Container fluid>
          <Row className='mb-0'>
            <Col lg={4} md={4} xs={12} className="text-start">
              <div className={styles.leftHeadingContainer} >
              <Image alt='' width={55} height={55} src="/card/images/cm-img.svg" className={styles.cmImg} />
                <div className={styles.textContainer} style={{ textAlign: 'start' }}>
                  <p className={styles.titleText}>Sri.Nara Chandrababu Naidu</p>
                  <p className={styles.infoText}>{"Hon'ble Chief Minister"}</p>
                  <p className={styles.infoText}>Andhra Pradesh</p>
                </div>
              </div>
            </Col>
            <Col lg={4} md={4} xs={12} className="text-center">
              <div className={`${styles.leftHeadingContainer} ${styles.MiddleContainer}`}>
                <Image alt='' width={60} height={65} src="/card/images/APlogo.png" />
                <div className={` ${styles.textContainer} ${styles.RegtextContainer}`}>
                  <p className={`${styles.titleText} ${styles.govtitleText}`}>REGISTRATION & STAMPS DEPARTMENT</p>
                  <p className={`${styles.infoText} ${styles.govText}`}>GOVERNMENT OF ANDHRA PRADESH</p>
                </div>
              </div>
            </Col>
            <Col lg={4} md={4} xs={12} className="text-end">
            <div className={styles.leftHeadingContainer}>
              <div className={styles.textContainer}>
                <p className={styles.titleText}>Sri.Anagani Satya Prasad</p>
                <p className={styles.infoText}>{"Hon'ble Minister for Revenue,"}</p>
                <p className={styles.infoText}>Registration & Stamps</p>
              </div>
              <Image alt='' width={55} height={55} src="/card/images/minister_img.svg" className={styles.leftImg} />
            </div>
            </Col>
          </Row>
          <Row className='p-0'>
            <Col lg={12} md={12} xs={12} className='p-0'>
              <img src="/card/images/primmeImg.png" />
              {/* <img src={headerimage} width="100%" alt="header" /> */}
            </Col>
          </Row>
        </Container>
      </div>
    </header>
  )
}

export default LoginHeader;