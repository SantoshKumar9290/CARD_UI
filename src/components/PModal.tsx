import { Table } from 'react-bootstrap';
import styles from '../styles/components/PDFViewer.module.scss';
import Button from './Button';
import { useAppSelector } from '../redux/hooks';
import { toBase64 } from '../util/CommonFunctions';

const CardModal = (props: any) => {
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
                            {
                                Array.isArray(props.arr) ?

                                    <Table striped bordered hover>
                                        <thead>
                                            <tr>
                                                <th>Schedule Number</th>
                                                <th>Village Code</th>
                                                <th>Survey Number</th>
                                                <th>Khata Number</th>
                                                <th>Total Extent</th>
                                                <th>Selling Extent</th>
                                                <th>Type</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                props.arr.map((r, index) => {
                                                    return (
                                                        <tr key={index}>
                                                            <td>{r.SCHEDULE_NO}</td>
                                                            <td>{r.VILLAGE_CODE}</td>
                                                            <td>{r.S_LP_NO}</td>
                                                            <td>{r.KHATA_NO}</td>
                                                            <td>{r.TOTAL_EXTENT ? Number(r.TOTAL_EXTENT) : '-'}</td>
                                                            <td>{r.SELLING_EXTENT ? Number(r.SELLING_EXTENT) : '-'}</td>
                                                            <td>{Number(r.SELLING_EXTENT) === Number(r.TOTAL_EXTENT) ? 'Full' : 'Partial'}</td>
                                                        </tr>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </Table>
                                    :
                                    <>
                                        {
                                            Object.keys(props.arr).map((k, index) => {
                                                if (k !== 'status') {
                                                    if (props.arr[k].length) {
                                                        let d = [];
                                                        if(k == 'surveyNo'){
                                                            props.arr[k].forEach(r => {
                                                                d = [...d, ...r.list]
                                                            });
                                                        }
                                                        return (
                                                            <>
                                                                <div key={k} className={styles.listHead}>{k == 'surveyNo' ? 'Survey number based schedules' : k == 'lpNo' ? 'LPM number based schedules' : 'Claimants'}</div>
                                                                {
                                                                    k == 'surveyNo' ?
                                                                        <Table striped bordered hover key={k}>
                                                                            <thead>
                                                                                <tr>
                                                                                    <th>Schedule Number</th>
                                                                                    <th>Village Code</th>
                                                                                    <th>Survey Number</th>
                                                                                    <th>Khata Number</th>
                                                                                    <th>Total Extent</th>
                                                                                    <th>Selling Extent</th>
                                                                                    <th>Type</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {
                                                                                    d.map((r, index) => {
                                                                                        return (
                                                                                            <tr key={index}>
                                                                                                <td>{r.SCHEDULE_NO}</td>
                                                                                                <td>{r.VILLAGE_CODE}</td>
                                                                                                <td>{r.S_LP_NO}</td>
                                                                                                <td>{r.KHATA_NO}</td>
                                                                                                <td>{r.TOTAL_EXTENT ? Number(r.TOTAL_EXTENT) : '-'}</td>
                                                                                                <td>{r.SELLING_EXTENT ? Number(r.SELLING_EXTENT) : '-'}</td>
                                                                                                <td>{Number(r.SELLING_EXTENT) === Number(r.TOTAL_EXTENT) ? 'Full' : 'Partial'}</td>
                                                                                            </tr>
                                                                                        )
                                                                                    })
                                                                                }
                                                                            </tbody>
                                                                        </Table>
                                                                        : k == 'lpNo' ?
                                                                            <Table striped bordered hover>
                                                                                <thead>
                                                                                    <tr>
                                                                                        <th>Schedule Number</th>
                                                                                        <th>LP Number</th>
                                                                                        <th>Khata Number</th>
                                                                                        <th>Total Extent</th>
                                                                                        <th>Selling Extent</th>
                                                                                        <th>Type</th>
                                                                                    </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                    {
                                                                                        props.arr[k].map((r, index) => {
                                                                                            return (
                                                                                                <tr key={index}>
                                                                                                    <td>{r.SCHEDULE_NO}</td>
                                                                                                    <td>{r.LP_NO}</td>
                                                                                                    <td>{r.KHATA_NO}</td>
                                                                                                    <td>{r.TOTAL_EXTENT ? Number(r.TOTAL_EXTENT) : '-'}</td>
                                                                                                    <td>{r.SELLING_EXTENT ? Number(r.SELLING_EXTENT) : '-'}</td>
                                                                                                    <td>{Number(r.SELLING_EXTENT) === Number(r.TOTAL_EXTENT) ? 'Full' : 'Partial'}</td>
                                                                                                </tr>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </tbody>
                                                                            </Table> :
                                                                            <Table striped bordered hover className={styles.clTable}>
                                                                                <thead>
                                                                                    <tr>
                                                                                        <th>Name</th>
                                                                                        <th>Relation Name</th>
                                                                                        <th>Mobile Number</th>
                                                                                        <th>Aadhaar</th>
                                                                                        <th>Photo</th>
                                                                                    </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                    {
                                                                                        props.arr[k].map((r, index) => {
                                                                                            return (
                                                                                                <tr key={index}>
                                                                                                    <td>{r.NAME}</td>
                                                                                                    <td>{r.R_NAME}</td>
                                                                                                    <td>{r.PHONE_NO}</td>
                                                                                                    <td>{r.AADHAR}</td>
                                                                                                    <td>

                                                                                                        <img src={`data:image/jpeg;base64,${toBase64(r.PHOTO.data)}`} />
                                                                                                    </td>
                                                                                                </tr>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </tbody>
                                                                            </Table>}
                                                            </>
                                                        )
                                                    } else {
                                                        return <></>
                                                    }
                                                } else {
                                                    return <></>
                                                }
                                            })
                                        }
                                    </>
                            }
                        </div>
                        <div className={`${styles.btnCenter}`}>
                            {
                                props.buttons.map((b, index) => {
                                    return (
                                        <Button key={index} btnName={b.btnName} onClick={b.onClick} type='button'
                                            // loading={index === 0 ? loading.enable : false} 
                                            disabled={loading.enable} />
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