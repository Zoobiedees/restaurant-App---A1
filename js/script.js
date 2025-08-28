// IntersectionObserver reveal
const revealEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
},{threshold:0.2});
revealEls.forEach(el=>obs.observe(el));

// Feedback stars
const ratingWrap = document.querySelector('.rating');
if(ratingWrap){
  const stars = ratingWrap.querySelectorAll('i');
  const input = document.getElementById('ratingInput');
  stars.forEach(star=>{
    star.addEventListener('mouseenter',()=> highlight(+star.dataset.val));
    star.addEventListener('click',()=> {
      input.value = +star.dataset.val;
      highlight(+star.dataset.val);
    });
  });
  function highlight(n){
    stars.forEach(s=> s.classList.toggle('active', +s.dataset.val <= n));
  }
}

// Reservation form + toast
(function(){
  const resForm = document.getElementById('reservationForm');
  if(resForm){
    resForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(!resForm.checkValidity()){
        e.stopPropagation();
      }else{
        const toast = new bootstrap.Toast(document.getElementById('reserveToast'));
        toast.show();
        resForm.reset();
      }
      resForm.classList.add('was-validated');
    }, false);
  }
})();

// Feedback form + toast
(function(){
  const fbForm = document.getElementById('feedbackForm');
  if(fbForm){
    fbForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(!fbForm.checkValidity()){
        e.stopPropagation();
      }else{
        const toast = new bootstrap.Toast(document.getElementById('feedbackToast'));
        toast.show();
        fbForm.reset();
      }
      fbForm.classList.add('was-validated');
    }, false);
  }
})();
