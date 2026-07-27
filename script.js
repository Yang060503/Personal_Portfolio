window.addEventListener("scroll", function() {
  const backToTop = this.document.getElementById("backToTop");
  if(this.window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display ="none";
  }
});

function scrollToTop(){
  window.scrollTo({
    top:0,
    behavior: 'smooth'
  }); 
}
    









