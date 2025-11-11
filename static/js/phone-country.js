// ====== Страны: ISO2, флаг (emoji), название EN, dial ======
(function(){

  const COUNTRIES = window.__COUNTRIES__ || [
  {iso2:"AF", flag:"🇦🇫", name:"Afghanistan", dial:"+93"},
  {iso2:"AL", flag:"🇦🇱", name:"Albania", dial:"+355"},
  {iso2:"DZ", flag:"🇩🇿", name:"Algeria", dial:"+213"},
  {iso2:"AD", flag:"🇦🇩", name:"Andorra", dial:"+376"},
  {iso2:"AO", flag:"🇦🇴", name:"Angola", dial:"+244"},
  {iso2:"AI", flag:"🇦🇮", name:"Anguilla", dial:"+1"},
  {iso2:"AG", flag:"🇦🇬", name:"Antigua and Barbuda", dial:"+1"},
  {iso2:"AR", flag:"🇦🇷", name:"Argentina", dial:"+54"},
  {iso2:"AM", flag:"🇦🇲", name:"Armenia", dial:"+374"},
  {iso2:"AU", flag:"🇦🇺", name:"Australia", dial:"+61"},
  {iso2:"AT", flag:"🇦🇹", name:"Austria", dial:"+43"},
  {iso2:"AZ", flag:"🇦🇿", name:"Azerbaijan", dial:"+994"},
  {iso2:"BS", flag:"🇧🇸", name:"Bahamas", dial:"+1"},
  {iso2:"BH", flag:"🇧🇭", name:"Bahrain", dial:"+973"},
  {iso2:"BD", flag:"🇧🇩", name:"Bangladesh", dial:"+880"},
  {iso2:"BB", flag:"🇧🇧", name:"Barbados", dial:"+1"},
  {iso2:"BY", flag:"🇧🇾", name:"Belarus", dial:"+375"},
  {iso2:"BE", flag:"🇧🇪", name:"Belgium", dial:"+32"},
  {iso2:"BZ", flag:"🇧🇿", name:"Belize", dial:"+501"},
  {iso2:"BJ", flag:"🇧🇯", name:"Benin", dial:"+229"},
  {iso2:"BT", flag:"🇧🇹", name:"Bhutan", dial:"+975"},
  {iso2:"BO", flag:"🇧🇴", name:"Bolivia", dial:"+591"},
  {iso2:"BA", flag:"🇧🇦", name:"Bosnia and Herzegovina", dial:"+387"},
  {iso2:"BW", flag:"🇧🇼", name:"Botswana", dial:"+267"},
  {iso2:"BR", flag:"🇧🇷", name:"Brazil", dial:"+55"},
  {iso2:"BN", flag:"🇧🇳", name:"Brunei", dial:"+673"},
  {iso2:"BG", flag:"🇧🇬", name:"Bulgaria", dial:"+359"},
  {iso2:"BF", flag:"🇧🇫", name:"Burkina Faso", dial:"+226"},
  {iso2:"BI", flag:"🇧🇮", name:"Burundi", dial:"+257"},
  {iso2:"KH", flag:"🇰🇭", name:"Cambodia", dial:"+855"},
  {iso2:"CM", flag:"🇨🇲", name:"Cameroon", dial:"+237"},
  {iso2:"CA", flag:"🇨🇦", name:"Canada", dial:"+1"},
  {iso2:"CV", flag:"🇨🇻", name:"Cape Verde", dial:"+238"},
  {iso2:"CF", flag:"🇨🇫", name:"Central African Republic", dial:"+236"},
  {iso2:"TD", flag:"🇹🇩", name:"Chad", dial:"+235"},
  {iso2:"CL", flag:"🇨🇱", name:"Chile", dial:"+56"},
  {iso2:"CN", flag:"🇨🇳", name:"China", dial:"+86"},
  {iso2:"CO", flag:"🇨🇴", name:"Colombia", dial:"+57"},
  {iso2:"KM", flag:"🇰🇲", name:"Comoros", dial:"+269"},
  {iso2:"CG", flag:"🇨🇬", name:"Congo", dial:"+242"},
  {iso2:"CD", flag:"🇨🇩", name:"Congo (Democratic Republic)", dial:"+243"},
  {iso2:"CR", flag:"🇨🇷", name:"Costa Rica", dial:"+506"},
  {iso2:"HR", flag:"🇭🇷", name:"Croatia", dial:"+385"},
  {iso2:"CU", flag:"🇨🇺", name:"Cuba", dial:"+53"},
  {iso2:"CY", flag:"🇨🇾", name:"Cyprus", dial:"+357"},
  {iso2:"CZ", flag:"🇨🇿", name:"Czech Republic", dial:"+420"},
  {iso2:"DK", flag:"🇩🇰", name:"Denmark", dial:"+45"},
  {iso2:"DJ", flag:"🇩🇯", name:"Djibouti", dial:"+253"},
  {iso2:"DM", flag:"🇩🇲", name:"Dominica", dial:"+1"},
  {iso2:"DO", flag:"🇩🇴", name:"Dominican Republic", dial:"+1"},
  {iso2:"EC", flag:"🇪🇨", name:"Ecuador", dial:"+593"},
  {iso2:"EG", flag:"🇪🇬", name:"Egypt", dial:"+20"},
  {iso2:"SV", flag:"🇸🇻", name:"El Salvador", dial:"+503"},
  {iso2:"GQ", flag:"🇬🇶", name:"Equatorial Guinea", dial:"+240"},
  {iso2:"ER", flag:"🇪🇷", name:"Eritrea", dial:"+291"},
  {iso2:"EE", flag:"🇪🇪", name:"Estonia", dial:"+372"},
  {iso2:"SZ", flag:"🇸🇿", name:"Eswatini", dial:"+268"},
  {iso2:"ET", flag:"🇪🇹", name:"Ethiopia", dial:"+251"},
  {iso2:"FJ", flag:"🇫🇯", name:"Fiji", dial:"+679"},
  {iso2:"FI", flag:"🇫🇮", name:"Finland", dial:"+358"},
  {iso2:"FR", flag:"🇫🇷", name:"France", dial:"+33"},
  {iso2:"GA", flag:"🇬🇦", name:"Gabon", dial:"+241"},
  {iso2:"GM", flag:"🇬🇲", name:"Gambia", dial:"+220"},
  {iso2:"GE", flag:"🇬🇪", name:"Georgia", dial:"+995"},
  {iso2:"DE", flag:"🇩🇪", name:"Germany", dial:"+49"},
  {iso2:"GH", flag:"🇬🇭", name:"Ghana", dial:"+233"},
  {iso2:"GR", flag:"🇬🇷", name:"Greece", dial:"+30"},
  {iso2:"GD", flag:"🇬🇩", name:"Grenada", dial:"+1"},
  {iso2:"GT", flag:"🇬🇹", name:"Guatemala", dial:"+502"},
  {iso2:"GN", flag:"🇬🇳", name:"Guinea", dial:"+224"},
  {iso2:"GW", flag:"🇬🇼", name:"Guinea-Bissau", dial:"+245"},
  {iso2:"GY", flag:"🇬🇾", name:"Guyana", dial:"+592"},
  {iso2:"HT", flag:"🇭🇹", name:"Haiti", dial:"+509"},
  {iso2:"HN", flag:"🇭🇳", name:"Honduras", dial:"+504"},
  {iso2:"HK", flag:"🇭🇰", name:"Hong Kong", dial:"+852"},
  {iso2:"HU", flag:"🇭🇺", name:"Hungary", dial:"+36"},
  {iso2:"IS", flag:"🇮🇸", name:"Iceland", dial:"+354"},
  {iso2:"IN", flag:"🇮🇳", name:"India", dial:"+91"},
  {iso2:"ID", flag:"🇮🇩", name:"Indonesia", dial:"+62"},
  {iso2:"IR", flag:"🇮🇷", name:"Iran", dial:"+98"},
  {iso2:"IQ", flag:"🇮🇶", name:"Iraq", dial:"+964"},
  {iso2:"IE", flag:"🇮🇪", name:"Ireland", dial:"+353"},
  {iso2:"IL", flag:"🇮🇱", name:"Israel", dial:"+972"},
  {iso2:"IT", flag:"🇮🇹", name:"Italy", dial:"+39"},
  {iso2:"JM", flag:"🇯🇲", name:"Jamaica", dial:"+1"},
  {iso2:"JP", flag:"🇯🇵", name:"Japan", dial:"+81"},
  {iso2:"JO", flag:"🇯🇴", name:"Jordan", dial:"+962"},
  {iso2:"KZ", flag:"🇰🇿", name:"Kazakhstan", dial:"+7"},
  {iso2:"KE", flag:"🇰🇪", name:"Kenya", dial:"+254"},
  {iso2:"KI", flag:"🇰🇮", name:"Kiribati", dial:"+686"},
  {iso2:"KW", flag:"🇰🇼", name:"Kuwait", dial:"+965"},
  {iso2:"KG", flag:"🇰🇬", name:"Kyrgyzstan", dial:"+996"},
  {iso2:"LA", flag:"🇱🇦", name:"Laos", dial:"+856"},
  {iso2:"LV", flag:"🇱🇻", name:"Latvia", dial:"+371"},
  {iso2:"LB", flag:"🇱🇧", name:"Lebanon", dial:"+961"},
  {iso2:"LS", flag:"🇱🇸", name:"Lesotho", dial:"+266"},
  {iso2:"LR", flag:"🇱🇷", name:"Liberia", dial:"+231"},
  {iso2:"LY", flag:"🇱🇾", name:"Libya", dial:"+218"},
  {iso2:"LI", flag:"🇱🇮", name:"Liechtenstein", dial:"+423"},
  {iso2:"LT", flag:"🇱🇹", name:"Lithuania", dial:"+370"},
  {iso2:"LU", flag:"🇱🇺", name:"Luxembourg", dial:"+352"},
  {iso2:"MO", flag:"🇲🇴", name:"Macao", dial:"+853"},
  {iso2:"MG", flag:"🇲🇬", name:"Madagascar", dial:"+261"},
  {iso2:"MW", flag:"🇲🇼", name:"Malawi", dial:"+265"},
  {iso2:"MY", flag:"🇲🇾", name:"Malaysia", dial:"+60"},
  {iso2:"MV", flag:"🇲🇻", name:"Maldives", dial:"+960"},
  {iso2:"ML", flag:"🇲🇱", name:"Mali", dial:"+223"},
  {iso2:"MT", flag:"🇲🇹", name:"Malta", dial:"+356"},
  {iso2:"MH", flag:"🇲🇭", name:"Marshall Islands", dial:"+692"},
  {iso2:"MR", flag:"🇲🇷", name:"Mauritania", dial:"+222"},
  {iso2:"MU", flag:"🇲🇺", name:"Mauritius", dial:"+230"},
  {iso2:"MX", flag:"🇲🇽", name:"Mexico", dial:"+52"},
  {iso2:"FM", flag:"🇫🇲", name:"Micronesia", dial:"+691"},
  {iso2:"MD", flag:"🇲🇩", name:"Moldova", dial:"+373"},
  {iso2:"MC", flag:"🇲🇨", name:"Monaco", dial:"+377"},
  {iso2:"MN", flag:"🇲🇳", name:"Mongolia", dial:"+976"},
  {iso2:"ME", flag:"🇲🇪", name:"Montenegro", dial:"+382"},
  {iso2:"MA", flag:"🇲🇦", name:"Morocco", dial:"+212"},
  {iso2:"MZ", flag:"🇲🇿", name:"Mozambique", dial:"+258"},
  {iso2:"MM", flag:"🇲🇲", name:"Myanmar", dial:"+95"},
  {iso2:"NA", flag:"🇳🇦", name:"Namibia", dial:"+264"},
  {iso2:"NP", flag:"🇳🇵", name:"Nepal", dial:"+977"},
  {iso2:"NL", flag:"🇳🇱", name:"Netherlands", dial:"+31"},
  {iso2:"NZ", flag:"🇳🇿", name:"New Zealand", dial:"+64"},
  {iso2:"NI", flag:"🇳🇮", name:"Nicaragua", dial:"+505"},
  {iso2:"NG", flag:"🇳🇬", name:"Nigeria", dial:"+234"},
  {iso2:"KP", flag:"🇰🇵", name:"North Korea", dial:"+850"},
  {iso2:"MK", flag:"🇲🇰", name:"North Macedonia", dial:"+389"},
  {iso2:"NO", flag:"🇳🇴", name:"Norway", dial:"+47"},
  {iso2:"OM", flag:"🇴🇲", name:"Oman", dial:"+968"},
  {iso2:"PK", flag:"🇵🇰", name:"Pakistan", dial:"+92"},
  {iso2:"PW", flag:"🇵🇼", name:"Palau", dial:"+680"},
  {iso2:"PS", flag:"🇵🇸", name:"Palestine", dial:"+970"},
  {iso2:"PA", flag:"🇵🇦", name:"Panama", dial:"+507"},
  {iso2:"PG", flag:"🇵🇬", name:"Papua New Guinea", dial:"+675"},
  {iso2:"PY", flag:"🇵🇾", name:"Paraguay", dial:"+595"},
  {iso2:"PE", flag:"🇵🇪", name:"Peru", dial:"+51"},
  {iso2:"PH", flag:"🇵🇭", name:"Philippines", dial:"+63"},
  {iso2:"PL", flag:"🇵🇱", name:"Poland", dial:"+48"},
  {iso2:"PT", flag:"🇵🇹", name:"Portugal", dial:"+351"},
  {iso2:"QA", flag:"🇶🇦", name:"Qatar", dial:"+974"},
  {iso2:"RO", flag:"🇷🇴", name:"Romania", dial:"+40"},
  {iso2:"RW", flag:"🇷🇼", name:"Rwanda", dial:"+250"},
  {iso2:"SA", flag:"🇸🇦", name:"Saudi Arabia", dial:"+966"},
  {iso2:"SN", flag:"🇸🇳", name:"Senegal", dial:"+221"},
  {iso2:"RS", flag:"🇷🇸", name:"Serbia", dial:"+381"},
  {iso2:"SC", flag:"🇸🇨", name:"Seychelles", dial:"+248"},
  {iso2:"SL", flag:"🇸🇱", name:"Sierra Leone", dial:"+232"},
  {iso2:"SG", flag:"🇸🇬", name:"Singapore", dial:"+65"},
  {iso2:"SK", flag:"🇸🇰", name:"Slovakia", dial:"+421"},
  {iso2:"SI", flag:"🇸🇮", name:"Slovenia", dial:"+386"},
  {iso2:"SB", flag:"🇸🇧", name:"Solomon Islands", dial:"+677"},
  {iso2:"SO", flag:"🇸🇴", name:"Somalia", dial:"+252"},
  {iso2:"ZA", flag:"🇿🇦", name:"South Africa", dial:"+27"},
  {iso2:"KR", flag:"🇰🇷", name:"South Korea", dial:"+82"},
  {iso2:"ES", flag:"🇪🇸", name:"Spain", dial:"+34"},
  {iso2:"LK", flag:"🇱🇰", name:"Sri Lanka", dial:"+94"},
  {iso2:"SD", flag:"🇸🇩", name:"Sudan", dial:"+249"},
  {iso2:"SR", flag:"🇸🇷", name:"Suriname", dial:"+597"},
  {iso2:"SE", flag:"🇸🇪", name:"Sweden", dial:"+46"},
  {iso2:"CH", flag:"🇨🇭", name:"Switzerland", dial:"+41"},
  {iso2:"SY", flag:"🇸🇾", name:"Syria", dial:"+963"},
  {iso2:"TW", flag:"🇹🇼", name:"Taiwan", dial:"+886"},
  {iso2:"TJ", flag:"🇹🇯", name:"Tajikistan", dial:"+992"},
  {iso2:"TZ", flag:"🇹🇿", name:"Tanzania", dial:"+255"},
  {iso2:"TH", flag:"🇹🇭", name:"Thailand", dial:"+66"},
  {iso2:"TL", flag:"🇹🇱", name:"Timor-Leste", dial:"+670"},
  {iso2:"TG", flag:"🇹🇬", name:"Togo", dial:"+228"},
  {iso2:"TO", flag:"🇹🇴", name:"Tonga", dial:"+676"},
  {iso2:"TT", flag:"🇹🇹", name:"Trinidad and Tobago", dial:"+1"},
  {iso2:"TN", flag:"🇹🇳", name:"Tunisia", dial:"+216"},
  {iso2:"TR", flag:"🇹🇷", name:"Turkey", dial:"+90"},
  {iso2:"TM", flag:"🇹🇲", name:"Turkmenistan", dial:"+993"},
  {iso2:"TV", flag:"🇹🇻", name:"Tuvalu", dial:"+688"},
  {iso2:"UG", flag:"🇺🇬", name:"Uganda", dial:"+256"},
  {iso2:"UA", flag:"🇺🇦", name:"Ukraine", dial:"+380"},
  {iso2:"AE", flag:"🇦🇪", name:"United Arab Emirates", dial:"+971"},
  {iso2:"GB", flag:"🇬🇧", name:"United Kingdom", dial:"+44"},
  {iso2:"US", flag:"🇺🇸", name:"United States", dial:"+1"},
  {iso2:"UY", flag:"🇺🇾", name:"Uruguay", dial:"+598"},
  {iso2:"UZ", flag:"🇺🇿", name:"Uzbekistan", dial:"+998"},
  {iso2:"VU", flag:"🇻🇺", name:"Vanuatu", dial:"+678"},
  {iso2:"VA", flag:"🇻🇦", name:"Vatican City", dial:"+379"},
  {iso2:"VE", flag:"🇻🇪", name:"Venezuela", dial:"+58"},
  {iso2:"VN", flag:"🇻🇳", name:"Vietnam", dial:"+84"},
  {iso2:"YE", flag:"🇾🇪", name:"Yemen", dial:"+967"},
  {iso2:"ZM", flag:"🇿🇲", name:"Zambia", dial:"+260"},
  {iso2:"ZW", flag:"🇿🇼", name:"Zimbabwe", dial:"+263"},
];
  const cpToggle = document.getElementById("cpToggle");
  const cpPanel  = document.getElementById("cpPanel");
  const cpSearch = document.getElementById("cpSearch");
  const cpList   = document.getElementById("cpList");
  const cpFlag   = document.getElementById("cpFlag");
  const cpName   = document.getElementById("cpName");
  const cpDial   = document.getElementById("cpDial");

  const hiddenName = document.getElementById("cf-country-name");
  const hiddenIso2 = document.getElementById("cf-country-iso2");
  const hiddenDial = document.getElementById("cf-dial-code");

  const phoneCodeEl = document.getElementById("phoneCode");
  const phoneInput  = document.getElementById("cf-phone");

  if(!cpToggle || !cpPanel || !cpList || !cpFlag || !cpName || !cpDial || !phoneCodeEl || !phoneInput){
    // форма на странице отсутствует — выходим тихо
    return;
  }

  // --- 3) Рендер списка и фильтр ---
  function renderList(items){
    cpList.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.forEach(c => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="c-flag">${c.flag}</span>
                      <span class="c-name">${c.name}</span>
                      <span class="c-dial">${c.dial}</span>`;
      li.addEventListener("click", () => chooseCountry(c));
      frag.appendChild(li);
    });
    cpList.appendChild(frag);
  }

  function openPanel(){
    cpPanel.hidden = false;
    cpSearch.value = "";
    renderList(COUNTRIES);
    // небольшой setTimeout чтобы Safari корректно фокусил после отрисовки
    setTimeout(() => cpSearch.focus(), 0);
  }
  function closePanel(){ cpPanel.hidden = true; }

  function doFilter(){
    const q = (cpSearch.value || "").trim().toLowerCase();
    if(!q){ renderList(COUNTRIES); return; }
    const qDigits = q.replace(/\D+/g, "");
    const res = COUNTRIES.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.iso2.toLowerCase().includes(q) ||
      c.dial.replace(/\D+/g, "").includes(qDigits)
    );
    renderList(res);
  }

  // --- 4) Выбор страны, жёсткий префикс для телефона ---
  function chooseCountry(c){
    cpFlag.textContent = c.flag;
    cpName.textContent = c.name;
    cpDial.textContent = c.dial;

    hiddenName.value = c.name;
    hiddenIso2.value = c.iso2;
    hiddenDial.value = c.dial;

    phoneCodeEl.dataset.code = c.dial;
    phoneCodeEl.textContent  = c.dial;

    // очищаем сам номер от всего, кроме цифр
    phoneInput.value = (phoneInput.value || "").replace(/\D+/g, "");
    closePanel();
  }

  function bindPhoneInput(){
    // блокируем буквы/символы на вводе
    phoneInput.addEventListener("beforeinput", (e) => {
      if(e.data && /\D/.test(e.data)) e.preventDefault();
    });
    // приводим к "только цифры", ограничение 15
    phoneInput.addEventListener("input", () => {
      let digits = (phoneInput.value || "").replace(/\D+/g, "");
      if(digits.length > 15) digits = digits.slice(0,15);
      phoneInput.value = digits;
    });
  }

  function initDefault(){
    const def = COUNTRIES.find(c => c.iso2 === "US") || COUNTRIES[0];
    chooseCountry(def);
  }

  // --- 5) Инициализация и события ---
  function init(){
    initDefault();
    bindPhoneInput();

    cpToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if(cpPanel.hidden) openPanel(); else closePanel();
    });

    cpSearch.addEventListener("input", doFilter);

    document.addEventListener("click", (e) => {
      if(!cpPanel.hidden && !cpPanel.contains(e.target) && !cpToggle.contains(e.target)){
        closePanel();
      }
    });

    // клавиатурная доступность
    cpToggle.addEventListener("keydown", (e) => {
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openPanel(); }
    });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  }else{
    init();
  }

  // --- 6) Хук в общий submit (чтобы отправлялся E.164 и поля страны) ---
  window.__contact_build_payload__ = (function(prev){
    return function(base){
      const dial = phoneCodeEl.dataset.code || "+1";
      const digits = (phoneInput.value || "").replace(/\D+/g, "");
      const e164 = dial + digits;
      const merged = {
        ...base,
        country_name: hiddenName.value,
        country_iso2: hiddenIso2.value,
        dial_code: dial,
        phone_e164: e164
      };
      return typeof prev === "function" ? prev(merged) : merged;
    };
  })(window.__contact_build_payload__);
})();