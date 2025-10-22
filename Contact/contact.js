document.addEventListener("DOMContentLoaded", function(){
  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");

  form.addEventListener("submit", function(e){
    e.preventDefault();
    status.textContent = "Sending...";
    setTimeout(()=>{
      status.textContent = "✅ Thank you! Your message has been received.";
      form.reset();
    }, 1200);
  });
});
