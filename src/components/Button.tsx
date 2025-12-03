import styles from '../styles/components/Button.module.scss';

interface PropTypes {
    btnName: string,
    disabled?: boolean,
    type: 'submit' | 'reset' | 'button',
    loading?: boolean,
    onClick?: any,
    color?: string,
    outlined?:boolean,
    id?:any,
}
const Button = ({btnName, disabled=false, type, loading, id,onClick=()=>{}, color='#274c77', outlined=false}: PropTypes) => {
    return (
        <button type={type} disabled={disabled || loading} onClick={onClick} id={id} style={outlined ? {border: `1px solid ${color}`, color, background: 'white', padding: '7px 22px'} : {background: color}} className={styles.button}>
            {loading && <span className={styles.loader}></span>}
            <span>{btnName}</span>
        </button>
    )
}

export default Button;