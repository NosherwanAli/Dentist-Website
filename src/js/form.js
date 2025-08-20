let fillBtn = document.querySelector('.fill-btn');
let closeBtn = document.querySelector('.close-butt');
let form = document.querySelector('.container1');

fillBtn.addEventListener('click', () =>{
    form.classList.add('active');
    document.body.style.overflow = 'auto'
})
closeBtn.addEventListener('click', () =>{
    form.classList.remove('active');
    document.body.style.overflow = 'auto'
})

