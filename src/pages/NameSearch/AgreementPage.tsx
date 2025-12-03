import React, { useEffect, useState } from 'react';
import Head from "next/head";
import TableInputText from '../../components/TableInputText';
import TableInputRadio from '../../components/TableInputRadio';
import { generateRandomString } from '../../GenericFunctions';
import Image from 'next/image';
import { useRouter } from "next/router";
const AgreementPage = () => {
    const router = useRouter();
    const [Captcha, setCaptcha] = useState({ value1: "", value2: "" });

    useEffect(() => {
        ChangeCaptcha();
    }, [])


    const ChangeCaptcha = () => {
        let value = generateRandomString(6)
        // setCaptcha({ value1: value, value2: "" })
        // setCaptcha({ value1: value, value2: value }) // for development purpose bypass
        setCaptcha({ ...Captcha, value1: value }) // for development purpose bypass
    }
    return (
        <>
            <div className="pageMainWrap innerpage">
                <Head>
                    <title>Name Search</title>
                    <meta name="description" content="login" />
                    <link rel="icon" href="/card/images/APGovtLogo.png" />
                </Head>
                <div className="mainWrapper" style={{ width: '100%' }}>

                    <div className="otherMenuwrapperInner1" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                        <div className="acknowledgement">
                            <h4>Agreement of Access</h4>
                        </div>
                        <div className='main-content'>
                            <div className='tabContainer partiesContainer' style={{ display: 'flex', flexDirection: 'row' }}>
                                <div className='activeTabButton'>Agreement of Access<div></div></div>
                                <div className='inactiveTabButton slotButton' style={{ color: 'lightgray' }}>Search Document<div></div></div>
                                {/* <div className='inactiveTabButton slotButton' style={{ color: 'lightgray' }}>Search Result<div></div></div> */}
                                {/* <div className='inactiveTabButton slotButton'>Slot Booking<div></div></div> */}
                            </div>
                            <div>
                                <div className="card p-4 mx-auto mt-1 rounded-3 mb-lg-0 mb-md-3 border-0 shadow shadow-1" style={{ maxWidth: '50rem' }}>
                                    <div className="text-center">
                                        <div className="blockquote">
                                            <h4 className="text-primary">
                                                <span className="text-dark">Agreement</span>&nbsp;
                                                <span className="text-dark">of</span>&nbsp;
                                                <span className="text-dark">Access</span>&nbsp;
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="main-container">
                                        <div className="d-flex justify-content-center align-items-center container">
                                            <div>

                                                <input type="hidden" name="method" defaultValue="getInitialDetails" />
                                                <br />
                                                <table className="table table-borderless justify-content-center align-items-center" style={{ height: '10rem' }}>
                                                    <tbody>
                                                        <tr>
                                                            <td>

                                                                <ol>
                                                                    <li><span className="text-primary">Name search </span>
                                                                        purely depends upon the inputs given by user
                                                                    </li>
                                                                    <li>
                                                                        Search is <span className="text-primary">Word</span> and Spell
                                                                        sensitive.
                                                                    </li>
                                                                    <li>
                                                                        <span className="text-primary">Word</span> should consist of Minimum of
                                                                        <span className="text-primary"> 3</span> and Maximum of
                                                                        <span className="text-primary"> 40</span> alpha/numeric characters only.
                                                                    </li>
                                                                    <li>
                                                                        <span className="text-primary">Middlename</span> is mandatory when
                                                                        <span className="text-primary"> Surname</span> is entered.
                                                                    </li>
                                                                    <li>
                                                                        Entry Of all <span className="text-primary">3</span> words is recommended
                                                                        for precise and faster response.
                                                                    </li>
                                                                    <li>
                                                                        Entry of only <span className="text-primary">Middlename</span> is not
                                                                        recommended during peak hours.
                                                                    </li>
                                                                </ol>
                                                            </td>
                                                        </tr>
                                                    </tbody>

                                                </table>
                                                <br />
                                                <div className="d-flex justify-content-center align-items-center">
                                                    <button type="submit" className="btn btn-primary" onClick={() => {router.push('/NameSearch/SearchPage')}}>
                                                        SUBMIT
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div >
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}

export default AgreementPage;