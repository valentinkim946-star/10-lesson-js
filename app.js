let form = document.querySelector('form')
let inpName = document.querySelector('.input1')
let inpPass = document.querySelector('.input2')
let btn = document.querySelector('button')

form.addEventListener('submit', function (evt){
    evt.preventDefault()

    if(inpName.value.includes('@gmail.com')){
        inpName.classList.remove('shadov-err')
        inpName.classList.add('shadov-ok')
    }else{
        inpName.classList.add('shadov-err')
        inpName.classList.remove('shadov-ok')        
    }

    if(inpPass.value.lenght < 8){
        inpPass.classList.add('shadov-err')
    }else{
        inpName.classList.remove('shadov-err')
        inpName.classList.add('shadov-ok')        
    }

})