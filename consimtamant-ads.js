(() => {
  const key = "po_ads_consent_v1";
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied"
  });
  // Măsurăm o cerere doar după întoarcerea din formular, cu acordul vizitatorului.
  const pendingQuoteKey = "po_pending_quote_v1";
  const quoteMaxAge = 30 * 60 * 1000;
  document.addEventListener("submit", (event) => {
    if (choice !== "yes") return;
    const form = event.target;
    if (!form || form.tagName !== "FORM") return;
    try {
      const action = new URL(form.action, location.href);
      if (action.hostname === "formsubmit.co" &&
          form.querySelector('input[name="_next"]')?.value === "https://profesionalorchestra.ro/multumim.html") {
        sessionStorage.setItem(pendingQuoteKey, String(Date.now()));
      }
    } catch {}
  });
  function measureQuote(){
    if (choice !== "yes" || location.pathname !== "/multumim.html") return;
    try {
      const pending = Number(sessionStorage.getItem(pendingQuoteKey));
      sessionStorage.removeItem(pendingQuoteKey);
      const age = Date.now() - pending;
      if (pending > 0 && age >= 0 && age < quoteMaxAge) {
        gtag("event", "conversion", {
          send_to: "AW-18655436715/LKXmCP-wq9UdEKu_zb9F"
        });
      }
    } catch {}
  }
  let loaded = false;
  function enableAds(){
    if (loaded) return;
    loaded = true;
    gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "denied",
      analytics_storage: "denied"
    });
    gtag("set", "allow_ad_personalization_signals", false);
    gtag("js", new Date());
    gtag("config", "AW-18655436715", {send_page_view:false, allow_ad_personalization_signals:false});
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=AW-18655436715";
    document.head.appendChild(script);
    measureQuote();
  }
  if (choice === "yes") enableAds();
  const panel = document.createElement("section");
  panel.setAttribute("aria-label", "Preferințe cookie");
  panel.style.cssText = "position:fixed;bottom:16px;left:16px;right:16px;max-width:530px;margin:auto;z-index:99999;background:#151219;color:#fff;padding:18px;border:1px solid #aa925b;border-radius:12px;box-shadow:0 10px 30px #0006;font:15px/1.5 system-ui,sans-serif";
  panel.innerHTML = '<strong>Preferințe cookie</strong><p>Cu acordul tău, folosim tehnologia Google Ads pentru a măsura eficiența reclamelor. Google poate primi date despre interacțiunile tale. Poți continua și fără cookie-uri publicitare.</p><p><a href="https://policies.google.com/privacy?hl=ro" target="_blank" rel="noopener noreferrer" style="color:#e8d5a4">Confidențialitate Google</a></p>';
  const buttons = document.createElement("div");
  buttons.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  function button(label, fn){
    const b = document.createElement("button");
    b.type="button"; b.textContent=label;
    b.style.cssText="padding:10px 14px;background:#28232c;color:#fff;border:1px solid #bca56e;border-radius:7px;cursor:pointer;font:inherit";
    b.addEventListener("click",fn);
    return b;
  }
  function save(value){
    const previous=choice;
    choice=value;
    if(value!=="yes"){try{sessionStorage.removeItem(pendingQuoteKey);}catch{}}
    try{localStorage.setItem(key,value);}catch{}
    panel.hidden=true;
    panel.style.display="none";
    settings.style.display="block";
    if(value==="yes") enableAds();
    else if(previous==="yes" || loaded){
      gtag("consent","update",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"});
      for(const entry of document.cookie.split(";")){
        const name=entry.trim().split("=")[0];
        if(name.startsWith("_gcl")) {
          document.cookie=name+"=; Max-Age=0; Path=/";
          document.cookie=name+"=; Max-Age=0; Path=/; Domain=.profesionalorchestra.ro";
        }
      }
      location.reload();
    }
  }
  buttons.append(button("Accept măsurarea",()=>save("yes")),button("Refuz",()=>save("no")));
  panel.appendChild(buttons);
  const settings=button("Preferințe cookie",()=>{
    panel.hidden=false; panel.style.display="block"; settings.style.display="none";
  });
  settings.style.cssText+=";position:fixed;bottom:8px;left:8px;z-index:99998;padding:5px 8px;font-size:12px";
  document.body.append(panel,settings);
  if(choice==="yes"||choice==="no"){panel.hidden=true;panel.style.display="none";}
  else settings.style.display="none";
})();
