// === CSRF из cookie ===
function getCookie(name){
  const v = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return v ? v.pop() : "";
}

// === i18n helper (для JS-строк) ===
/* global gettext */
function t(s){ return (typeof gettext === 'function') ? gettext(s) : s; }

(function(){
  const $ = (sel) => document.querySelector(sel);

  // Поля формы
  const nameEl     = $("#cf-name");
  const emailEl    = $("#cf-email");
  const companyEl  = $("#cf-company");
  const msgEl      = $("#cf-message");
  const potEl      = $("#cf-website");      // honeypot
  const btn        = $("#cf-submit");
  const statusEl   = $("#cf-status");

  // Телефон
  const errName    = $("#err-name");
  const errEmail   = $("#err-email");
  const errPhone   = $("#err-phone");
  const phoneEl    = $("#cf-phone");
  const phoneCodeEl= document.getElementById("phoneCode"); // <span class="phone-code" data-code="+1">+1</span>

  if(!btn) return;

  // === Валидаторы ===
  function validateName(){
    const val = (nameEl?.value || "").trim();
    if(!val){
      errName.textContent = t("Required");
      nameEl?.classList.add("input-error");
      return false;
    }
    if(val.length < 2){
      errName.textContent = t("Too short");
      nameEl?.classList.add("input-error");
      return false;
    }
    errName.textContent = "";
    nameEl?.classList.remove("input-error");
    return true;
  }

  function validateEmail(){
    const val = (emailEl?.value || "").trim();
    // простая проверка
    if(!val || !val.includes("@") || val.startsWith("@") || val.endsWith("@")){
      errEmail.textContent = t("Invalid email");
      emailEl?.classList.add("input-error");
      return false;
    }
    errEmail.textContent = "";
    emailEl?.classList.remove("input-error");
    return true;
  }

  // E.164: +<country><digits 6..16>
  function validatePhone(){
    const dialDigits   = (phoneCodeEl?.dataset.code || "+1").replace(/\D+/g,"");
    const localDigits  = (phoneEl?.value || "").replace(/\D+/g,"");
    if(!localDigits){
      errPhone.textContent = t("Required");
      phoneEl?.classList.add("input-error");
      return false;
    }
    const totalLen = localDigits.length;
    if(totalLen < 6 || totalLen > 16){
      errPhone.textContent = t("Invalid phone");
      phoneEl?.classList.add("input-error");
      return false;
    }
    errPhone.textContent = "";
    phoneEl?.classList.remove("input-error");
    return true;
  }

  function validateAll(){
    const ok1 = validateName();
    const ok2 = validateEmail();
    const ok3 = validatePhone();
    return ok1 && ok2 && ok3;
  }

  // === Снятие ошибок на вводе + валидация на blur ===
  nameEl?.addEventListener("blur",  validateName);
  emailEl?.addEventListener("blur", validateEmail);
  phoneEl?.addEventListener("blur", validatePhone);

  [nameEl, emailEl, phoneEl].forEach((el) => {
    el?.addEventListener("input", () => {
      el.classList.remove("input-error");
      if(el === nameEl)  errName.textContent  = "";
      if(el === emailEl) errEmail.textContent = "";
      if(el === phoneEl) errPhone.textContent = "";
      statusEl.textContent = "";
      statusEl.classList.remove("success","error");
    });
  });

  // === UI: загрузка ===
  function setLoading(on){
    if(on){
      btn.setAttribute("data-label", btn.textContent);
      btn.textContent = t("Sending...");
      btn.disabled = true;
    }else{
      const prev = btn.getAttribute("data-label");
      if(prev) btn.textContent = prev;
      btn.disabled = false;
    }
  }

  // === Payload ===
  function buildPayloadBase(){
    return {
      name:       (nameEl?.value || "").trim(),
      work_email: (emailEl?.value || "").trim(),
      company:    (companyEl?.value || "").trim(),
      message:    (msgEl?.value || "").trim(),
      website:    (potEl?.value || "").trim(), // honeypot
    };
  }

  // === Сабмит ===
  btn.addEventListener("click", async () => {
    statusEl.textContent = "";
    statusEl.classList.remove("success","error");

    if(!validateAll()) return;

    // Базовый payload
    let payload = buildPayloadBase();

    // Хук доп. полей (страна, phone_e164 и т.д.)
    if (typeof window.__contact_build_payload__ === "function") {
      payload = window.__contact_build_payload__(payload);
    }

    // Контроль на E.164: если хук не дал нормальный phone_e164 — стоп
    if(!payload.phone_e164 || !/^\+\d{6,18}$/.test(String(payload.phone_e164).replace(/\s+/g,''))){
      errPhone.textContent = t("Invalid phone");
      phoneEl?.classList.add("input-error");
      return;
    }

    // honeypot — тихо игнорим
    if(payload.website){ return; }

    setLoading(true);
    try{
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if(res.ok && data.ok){
        statusEl.textContent = t("Message sent successfully ✔");
        statusEl.classList.remove("error");
        statusEl.classList.add("success");

        // очистка полей (код страны остаётся)
        if(nameEl)   nameEl.value = "";
        if(emailEl)  emailEl.value = "";
        if(companyEl)companyEl.value = "";
        if(msgEl)    msgEl.value = "";
        if(phoneEl)  phoneEl.value = "";

        // якорь
        window.location.hash = "#contact-success";
      }else if(res.status === 422 && data.errors){
        if(data.errors.name){
          errName.textContent = data.errors.name;
          nameEl?.classList.add("input-error");
        }
        if(data.errors.work_email){
          errEmail.textContent = data.errors.work_email;
          emailEl?.classList.add("input-error");
        }
        if(data.errors.phone){
          errPhone.textContent = data.errors.phone;
          phoneEl?.classList.add("input-error");
        }
        statusEl.textContent = t("Please fix the errors.");
        statusEl.classList.remove("success");
        statusEl.classList.add("error");
      }else{
        statusEl.textContent = t("Something went wrong. Try again.");
        statusEl.classList.remove("success");
        statusEl.classList.add("error");
      }
    }catch(e){
      statusEl.textContent = t("Network error. Try again.");
      statusEl.classList.remove("success");
      statusEl.classList.add("error");
    }finally{
      setLoading(false);
    }
  });
})();
