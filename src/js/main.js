//HamBurger Menu//
let menu_btn = document.querySelector(".navbar-toggler");

menu_btn.addEventListener('click', function(){
    menu_btn.classList.toggle('is-active');
  

})

//Header Scroll//
let nav = document.querySelector(".navbar");
window.onscroll = () => {
    if(document.documentElement.scrollTop > 100){
        nav.classList.add("header-scrolled");
    }else{
        nav.classList.remove("header-scrolled");
    }
}

//For Subscription//
let mainBtn = document.querySelector('.submit');
//let subs = document.querySelector('.sub');
mainBtn.addEventListener('click', ()=>{
    swal({
        title: "Thanks!",
        text: "For Your Subscription",
        icon: "success",
        button: "Okay",
      });
}) 

//For Nav Hide
let navBar = document.querySelectorAll(".nav-link");
let navCollapse = document.querySelector(".navbar-collapse.collapse");
navBar.forEach((a) => {
   
    a.addEventListener("click", () => {
        menu_btn.classList.remove('is-active');
        navCollapse.classList.toggle("show");
        
    })
})