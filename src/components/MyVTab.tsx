import React, { useState, useEffect } from 'react'
import styles from '../styles/components/MyTab.module.scss';
import { useRouter } from "next/router";
import { CheckStorageData } from '../GenericFunctions';
import { useAppSelector } from '../redux/hooks';
const MyVTab = () => {
  const router = useRouter();
  const [SelectedTab, setSelectedTab] = useState("");
  let InitialLoginDetails = useAppSelector(state => state.common.loginDetails);
  const [LoginDetails, setLoginDetails] = useState(InitialLoginDetails);

  const [TabList, setTabList] = useState([
    { label: "Anywhere Authorization", location: "/AnywhereAuthorization", key: "ANY_AUTH" },
    { label: "Document Registration", location: "/pdeScrutinyList", key: "SCRUTINY" },
  ])
  useEffect(() => {
    let data = localStorage.getItem("Vtab");
    setSelectedTab(data ? data : TabList[0].label);
  })

  useEffect(() => {
    let Memory = CheckStorageData(["loginDetails"])
    let login = Memory[0]
    if (login) {
      setLoginDetails(login);
    }
  }, [InitialLoginDetails])

  const ActionOnClick = (tab) => {
    localStorage.setItem("Vtab", tab.label);
    setSelectedTab(tab.label);
    router.push(tab.location);
  }

  return (
    <div className='table-responsive tabRes' style={{ width: '4%', backgroundColor: "#f1f3f6" }}>
      <div className={styles.VtabContainer} >
        <div style={{ marginLeft: '5%' }}></div>
        {TabList.map((singTab, index) => {
          if (LoginDetails?.access && LoginDetails?.access[singTab.key] && !(LoginDetails?.Status === 'ITINER' && singTab.label === 'Anywhere Authorization')) {
            return (
              <div key={index} className={styles.VSingleTab}
              //  style={{ background: SelectedTab == singTab.label? '#274c77': null }}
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

export default MyVTab;