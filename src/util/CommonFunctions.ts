export const findAge = (birthdate, returnOnlyYear=false, date2=''): any => {
  const now = new Date(); //Todays Date   
  const birthday=birthdate.split("-").map(item => parseInt(item));  
  let dd, nowDay, nowMonth, nowYear; 
  if(date2){
    dd = date2.split("-").map(item => parseInt(item))
  }
  const dobMonth = birthday[1]; 
  const dobDay= birthday[0];
  const dobYear= birthday[2];

  if(!date2){
    nowDay= now.getDate();
    nowMonth = now.getMonth() + 1;  //jan = 0 so month + 1
    nowYear= now.getFullYear();
  } else {
    nowMonth = dd[1]; 
    nowDay= dd[2];
    nowYear= dd[0];
  }

  let ageyear = nowYear - dobYear;
  let agemonth = nowMonth - dobMonth;

    if (nowDay < dobDay) {
        agemonth--;
    }
    if (agemonth < 0) {
      ageyear--;
      agemonth = (12 + agemonth);
  }

  return returnOnlyYear ? ageyear : `${ageyear} years ${agemonth ? `${agemonth} months` : ''}`;
}

export function toBase64(arr) {
  //arr = new Uint8Array(arr) if it's an ArrayBuffer
  return btoa(
     arr.reduce((data, byte) => data + String.fromCharCode(byte), '')
  );
}

export const getYears = (min=1947, max=0) => {
const max2 = max ? max : new Date().getFullYear();
const years = [];
for (let i = max2; i >= min; i--) {
    years.push(i);
}
return years;
}

let fParty:any={},appId:"";
export const setPresenterData = async (data:any)=>{
data.map((party:any)=>{
  if(party.applicationId){
    appId = party.applicationId
  }
  if(party.isPresenter){
    fParty={
      applicationId:appId,
      isPresenter: party.isPresenter,
      name:party.name,
      aadhaar:party.aadhaar,
      phone:party.phone
    }
  }else if(party.represents){
    setPresenterData(party.represents);
  }
})
// window.alert(JSON.stringify(fParty));
return fParty;
}

/**
* Returns tomorrow's date formatted as 'YYYY-MM-DD' (e.g., '2025-05-24').
*
* This function uses the local system time to get the current date,
* and pads the month and day with leading zeros if necessary to ensure
* the correct ISO format (commonly used in HTML date inputs).
*
* @returns A string representing tomorrow's date in 'YYYY-MM-DD' format.
*
*/
export const getTomorrowDate = (): string => {
	const today = new Date();
	const tomorrow = new Date(today);
	tomorrow.setDate(today.getDate() + 1);
	const yyyy = tomorrow.getFullYear();
	const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
	const dd = String(tomorrow.getDate()).padStart(2, '0');
	return `${yyyy}-${mm}-${dd}`;
};

/**
 * Returns a date that is a specified number of months after the given date,
 * formatted as 'YYYY-MM-DD' (e.g., '2025-12-09').
 *
 * This function creates a new Date object from the provided date string,
 * adds the given number of months, and then converts it back to the ISO
 * date format. Note that JavaScript's Date will automatically adjust
 * overflowing days (e.g., adding 1 month to '2025-01-31' becomes
 * '2025-03-03'), so you may need to handle edge cases if you want
 * the result to stay within the intended month.
 *
 * @param date - The base date in 'YYYY-MM-DD' format.
 * @param months - The number of months to add.
 * @returns A string representing the calculated date in 'YYYY-MM-DD' format.
 */
export const addMonths = (date: string, months: number): string => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split("T")[0];
};