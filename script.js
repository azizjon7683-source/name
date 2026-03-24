let input = document.querySelector('.input')
let qidirish = document.getElementById('qidir')
function Soat(){
    const soat = new Date()
    return soat.toLocaleDateString('uz-UZ',{
        weekday :'long',
        day : 'numeric',
        month: 'long',
        year :'numeric'
         
        
    })
}
function Qidirish(){
    let shahar =  input.value
    let kalit ='882611258dc8283040b97c27fee779fd';
    document.querySelector(`.loading`).classList.add(`show`)
    document.querySelector('.namuna').style.display = 'none'
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${shahar}&appid=${kalit}&units=metric`)
    .then(malumot => malumot.json())
    .then(data =>{
         console.log(data);
        document.querySelector('.shahar').innerText =`${data.name},${data.sys.country}`
        document.querySelector('.soat ').innerText = Soat()
        document.querySelector('.temp').innerHTML=`${Math.round(data.main.temp) } <sup>°C</sup>`

         document.querySelector('.loading').classList.remove('show')
         document.querySelector('.card').classList.add('show')
         
    })
}
qidir.addEventListener(`click`,Qidirish)