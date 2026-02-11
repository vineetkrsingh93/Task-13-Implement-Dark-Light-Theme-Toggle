const btn = document.getElementById("toggleBtn");

/* LOAD SAVED THEME */
if(localStorage.getItem("theme")==="dark"){
  document.body.classList.add("dark");
}

/* TOGGLE */
btn.addEventListener("click",()=>{
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("theme","dark");
  }else{
    localStorage.setItem("theme","light");
  }
});
