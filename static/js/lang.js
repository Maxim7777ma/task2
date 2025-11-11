// static/js/lang.js
(function(){
  function getCookie(name){
    const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
    return m ? m.pop() : '';
  }

  const dd = document.querySelector('.lang-dropdown');
  if(!dd) return;

  const btn = dd.querySelector('#langBtn');
  const menu = dd.querySelector('#langMenu');
  const setLangUrl = dd.dataset.setlangUrl || '/i18n/setlang/';

  function open(){ menu.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  function close(){ menu.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }

  btn.addEventListener('click', (e)=>{
    e.stopPropagation();
    menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', menu.classList.contains('open') ? 'true' : 'false');
  });

  document.addEventListener('click', (e)=>{
    if(!dd.contains(e.target)) close();
  });

  menu.addEventListener('click', async (e)=>{
    const item = e.target.closest('.lang-item');
    if(!item) return;
    const langCode = item.dataset.lang;
    try{
      await fetch(setLangUrl, {
        method: 'POST',
        headers: {
          'Content-Type':'application/x-www-form-urlencoded',
          'X-CSRFToken': getCookie('csrftoken')
        },
        body: new URLSearchParams({ language: langCode, next: window.location.pathname })
      });
      // Обновляем страницу на той же URL
      window.location.reload();
    }catch(err){
      console.error('set_language failed', err);
    }
  });
})();
