
const button=document.getElementById('search-button')
const input=document.getElementById('city-input')
const cityName=document.getElementById('city-name')
const cityTime=document.getElementById('city-time')
const cityTemp=document.getElementById('city-temp')



async function getData(cityName){
   const promise= await  fetch(
        `http://api.weatherapi.com/v1/current.json?key=f770f2a0b5344d78816112202260301&q=${cityName}&aqi=yes`


   );
 return await promise.json();
}


button.addEventListener("click",async( )=>{
    const value=input.value;
   const result=await getData(value);
 cityName.innerHTML=`${result.location.name}`;
 cityTime.innerHTML=`${result.location.localtime}`;
 cityTemp.innerHTML=`${result.current.temp_c}`;


});
//http://api.weatherapi.com/v1/current.json?key=f770f2a0b5344d78816112202260301&q=London&aqi=yes
