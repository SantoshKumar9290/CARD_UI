import React from 'react';
import styles from "../styles/components/footer.module.scss";

import { Container, Col, Row } from "react-bootstrap";
import { useAppSelector } from '../redux/hooks';

const Footer = () => {
    const showDetails = useAppSelector(state => state.docUsers.showElements);

    return (
        <footer className={styles.footer_body} style={{display: showDetails ? 'block' : 'none'}}>
            <Container>
                <Row>
                    <div className={styles.footer_content}>
                        <p>Copyright © All rights reserved with Registration & Stamps Department, Government of Andhra Pradesh.</p>
                    </div>
                </Row>
            </Container>
        </footer>
    )
}

export default Footer