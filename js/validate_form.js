document.addEventListener("DOMContentLoaded",()=>{
    const form = document.querySelector('form')
    const emailInput = document.querySelector('input')
    const errorText = document.querySelector('.validation_email')
    form.addEventListener('submit',(e)=>{
        const emailValue = emailInput.value;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
        if (!emailPattern.test(emailValue)){
            e.preventDefault()
            errorText.classList.add('error')
        }else{
            errorText.classList.remove('error')
        }
    })
})