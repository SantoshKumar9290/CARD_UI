import { Table } from 'react-bootstrap';
import styles from '../styles/components/PDFViewer.module.scss';
import Button from './Button';
import { useAppSelector } from '../redux/hooks';

const CardModal = (props:any) => {
    const loading = useAppSelector(state => state.common.Loading);
    return (
        <>
        {
            props.isOpen && <div className={styles.container}>
            <div className={`${styles.Messagebox} ${styles.autoHeight}`}>
                <div className={styles.header}>
                    <div className={styles.letHeader} >
                        <p className={styles.text}>{props.title}</p>
                    </div>
                </div>
            <div className={styles.modalBody}>
            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>Schedule Number</th>
                                        <th>Survey Number</th>
                                        <th>New Survey Number</th>
                                        <th>Khata Number</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        props.arr.map((a, i) => {
                                            return (
                                                <tr key={i} >
                                                    <td>{a.SCHEDULE_NO}</td>
                                                    <td>{a.SURVEY_NO}</td>
                                                    <td>{a.SUB_DIV_SURVEY}</td>
                                                    <td>{a.KATA_NO}</td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
            </Table>
            {
                !!props.messages.length && <div className={styles.msgBox}>
                    {
                        props.messages.map((m, i) => {
                            return (
                                <div key={i}>{i+ 1}.&nbsp;{m}</div>
                            )
                        })
                    }
                </div>
            }
            </div>
            <div className={`${styles.btnCenter}`}>
                {
                    props.buttons.map((b,index) => {
                        return (
                            <Button key={index} btnName={b.btnName} onClick={b.onClick} type='button' loading={index === 0 && b.btnName !== 'Close' ? loading.enable : false} disabled={loading.enable}/>
                        )
                    })
                }
            </div>
            </div>
</div>
        }
        </>
    )
} 

export default CardModal;