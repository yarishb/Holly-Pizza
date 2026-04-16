import styles from './back.module.scss';
import {useRouter} from "next/router";


export default function Back() {
    const router = useRouter()
    const handleBack = () => {
        console.log('hello, world!')
        return router.back()
    }

    return (
        <button onClick={() => handleBack()} className={styles.back}>&#8592; назад</button>
    )
}