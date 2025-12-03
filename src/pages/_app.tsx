import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/global.scss';
import 'react-image-crop/src/ReactCrop.scss'
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import SetUp from '../redux/setUpInterceptors';
import Loader from '../components/Loader';
import ConfirmAlert from '../components/ConfirmAlert';
import PopupAlert from '../components/PopupAlert';
import FingerPrintCheck from '../components/FingerPrintCheck';
import InputPopup from '../components/InputPopup';
import {SSRProvider} from '@react-aria/ssr';
import { NextUIProvider } from '@nextui-org/react';
import { useSSR } from '@nextui-org/react'; 
import PDFViewer from '../components/PDFViewer';
import StarTekCheck from '../components/StarTekCheck';
import IrisCheck from '../components/IrisCheck';
import GrantApprovePopup from '../components/GrantApprovePopup';
import NotificationAlert from '../components/NotificationAlert';

const MyApp = ({ Component, pageProps }) => {
  // const { isBrowser } = useSSR()
  return(
    // isBrowser && (
    // <NextUIProvider>
    (    <Provider store={store}>
      <div className='MainContent'>
        <NotificationAlert/>
        <InputPopup/>
        <PopupAlert />
        <Loader />
        <PDFViewer/>
        <GrantApprovePopup/>
        <FingerPrintCheck />
        <StarTekCheck />
        <IrisCheck />
        <ConfirmAlert />
        {/* <HeaderMain /> */}
        <Header />
        <Component {...pageProps} />
        <Footer />
      </div>
    </Provider>
    // </NextUIProvider>
    )
  )
}
SetUp();
export default MyApp
