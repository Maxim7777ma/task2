// about.js — tap-to-reveal for About section

(function(){
  const PRESS_MS = 120;

  // Делегирование кликов
  document.addEventListener("click", (e) => {
    const card = e.target.closest('[data-toggle="about-detail"]');
    if(!card) return;
    toggleCard(card);
  });

  // Поддержка клавиатуры (Enter/Space)
  document.addEventListener("keydown", (e) => {
    if(e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest('[data-toggle="about-detail"]');
    if(!card) return;
    e.preventDefault();
    toggleCard(card);
  });

  function toggleCard(card){
    // «нажатие пальцем» — быстрый поп
    card.classList.add("press");
    setTimeout(()=>card.classList.remove("press"), PRESS_MS);

    const targetSel = card.getAttribute("data-target");
    if(!targetSel) return;

    const panel = document.querySelector(targetSel);
    if(!panel) return;

    const isOpen = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!isOpen));
    card.classList.toggle("is-open", !isOpen);

    if(isOpen){
      // закрываем
      panel.setAttribute("hidden", "");
      // анимируем высоту
      panel.style.maxHeight = "0px";
    }else{
      // раскрываем
      panel.removeAttribute("hidden");
      // чтобы сработал transition, сначала сброс
      panel.style.maxHeight = "0px";
      requestAnimationFrame(()=>{
        panel.style.maxHeight = panel.scrollHeight + "px";
      });
    }
  }
})();
