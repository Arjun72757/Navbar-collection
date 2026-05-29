const togglebtn= document.querySelector('.toggle_btn')
const toggleicon= document.querySelector('.toggle_btn i')
const dropDown= document.querySelector('.dropdown')

togglebtn.onclick=function(){
    dropDown.classList.toggle('open')
    const isOpen =dropDown.classList.contains('open')

    toggleicon.classList=isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}
