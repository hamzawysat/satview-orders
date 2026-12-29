/* Shared seasonal header used by SATVIEW service pages. */
(function(){
  function applySatviewBrand(){
    document.body.classList.add('theme-newyear');
    var wrap=document.querySelector('.wrap');
    if(!wrap||wrap.querySelector('.sv-promo-banner'))return;
    var banner=document.createElement('div');
    banner.className='sv-promo-banner';
    banner.textContent='✨ ساتڤيو تتمنى لكم عاماً جديداً سعيداً 2027 🎉';
    wrap.insertBefore(banner,wrap.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',applySatviewBrand,{once:true});
  else applySatviewBrand();
})();