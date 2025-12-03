import React, { useState, useEffect } from 'react'
import styles from '../styles/components/MyTab.module.scss';
import { useRouter } from "next/router";
import { CallingAxios, CheckStorageData, ShowAlert } from '../GenericFunctions';
import { useAppSelector } from '../redux/hooks';
// import { Mutationcount } from '../axios';
const MyTab = () => {
  const router = useRouter();
  const [SelectedTab, setSelectedTab] = useState("");
  let InitialLoginDetails = useAppSelector(state => state.common.loginDetails);
  const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);
  // const [mutationcount, setMutationCount] = useState(0)

  const [TabList, setTabList] = useState([
    { label: "SCRUTINY", location: "/pdeScrutinyList", key: "SCRUTINY" },
    { label: "e-KYC", location: "/ekycLandingPage", key: "EKYC" },
    { label: "CASH RECEIPT", location: "/cashReceiptLanding", key: "CASH_RECEIPT" },
    { label: "ASSIGNING", location: "/assigningVerification", key: "ASSIGNING" },
    { label: "ENDORSEMENT & BUNDLING", location: "/endorsementLanding", key: "ENDORSEMENT_BUNDLING" },
    { label: "eSign", location: "/admissionofExecution", key: "E_SIGN" },
    {label: "COR", location: "/CORList", key: "E_SIGN"},
    { label: "SCAN", location: "/scanLanding", key: "SCAN" },
    // { label: "SUBDIVIDE", location: "/subDiv", key: "EKYC" },
    {label: "URBAN MUTATION", location: '/Mutation', key: "EKYC"},
    { label: "DIGITAL SIGN", location: "/SignList", key: "DIGITAL_SIGN" },
    // { label: "PAI-DIGITAL SIGN", location: "/PAISignList", key: "PAI_DIGITAL_SIGN" },
    { label: "DOCUMENT HANDOVER", location: "/documentHandoverLanding", key: "DOC_HANDOVER" }
  ])
  useEffect(() => {
    let data = localStorage.getItem("tab");
    setSelectedTab(data ? data : TabList[0].label);
  }, [])
  // let Mutationcountfinder=async(login:any)=>{
  //   let response: any= await CallingAxios(Mutationcount(login.SR_CODE));
  //   setMutationCount(response?.data[0]?.MUTATION_COUNT)
  //   if (response?.data[0]?.MUTATION_COUNT <= 10) {
  //    TabList.splice(10, 0, { label: "DIGITAL SIGN", location: "/SignList", key: "DIGITAL_SIGN" },
  //     { label: "PAI-DIGITAL SIGN", location: "/PAISignList", key: "PAI_DIGITAL_SIGN" },
  //    ); 
  //  }
    // }
  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    let login = Memory[0]
    if (login) {
      // Mutationcountfinder(login)
      setLoginDetails(login);
    }
  }, [InitialLoginDetails])

  const ActionOnClick = (tab) => {
    // Mutationcountfinder(LoginDetails);
    setSelectedTab(tab.label);
    // if(tab.label === 'DIGITAL SIGN' && mutationcount > 10){
    //   setSelectedTab(localStorage.getItem("tab"));
    //   ShowAlert(false, 'Mutation Document count should be less than or equal to 10. Please clear the records from Mutation','');
    //   localStorage.setItem("tab", localStorage.getItem("tab"));
    // }
    // else if(tab.label === 'PAI-DIGITAL SIGN'){
    //   setSelectedTab(localStorage.getItem("tab"));
    //   ShowAlert(false, 'This feature is for PAI Records only','');
    // }
    // else{
    localStorage.setItem("tab", tab.label);
    router.push(tab.location);
    //}
  }

  return (
    <div className='table-responsive tabRes'>
      <div className={styles.tabContainer} >
        <div style={{ marginLeft: '5%' }}></div>
        {router.pathname != "/AnywhereAuthorization" && TabList.map((singTab, index) => {
          if (LoginDetails?.access && LoginDetails?.access[singTab.key]) {
            return (
              <div key={index} className={styles.SingleTab} 
              // style={{ background: SelectedTab == singTab.label ? 'white' : null }}
              style={SelectedTab == singTab.label ? {background:"#274c77",color:"white"}:null}
               onClick={() => ActionOnClick(singTab)}>{singTab.label}</div>
            )
          }
        })}
        {/* <div className={styles.SingleTab} style={{background:SelectedTab=="hello world"?'white':null}} onClick={()=>setSelectedTab("hello world")}>hello world</div>
        <div className={styles.SingleTab} style={{background:SelectedTab=="bcd"?'white':null}}>hello world</div> */}
      </div>
    
    </div>
  )
}

export default MyTab;