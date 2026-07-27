
"use strict";
const calls = [
  {title:"Grynųjų elektromobilių įsigijimo juridiniams ir viešiesiems juridiniams asmenims skatinimas", program:"Transportas", applicant:"Juridiniai asmenys, Viešieji juridiniai asmenys", status:"Planuojamas", period:"2026-07-30 – 2028-12-31", amount:"8 040 000 Eur", summary:"Kompensacijos naujiems ir naudotiems gryniesiems elektromobiliams juridiniams bei viešiesiems juridiniams asmenims.", file:"word/Grynųjų elektromobilių įsigijimo juridiniams ir viešiesiems juridiniams asmenims skatinimas.docx"},
  {title:"Grynųjų elektromobilių įsigijimo fiziniams asmenims skatinimas", program:"Transportas", applicant:"Fiziniai asmenys", status:"Planuojamas", period:"Planuojama nuo 2026-07-31", amount:"11 960 000 Eur", summary:"Kompensacijos fiziniams asmenims už naujus arba naudotus M1 klasės grynuosius elektromobilius.", file:"word/Grynųjų elektromobilių įsigijimo fiziniams asmenims skatinimas.docx"},
  {title:"Investicinė parama biometano gamybai ir (ar) biodujų išvalymui", program:"Energetika", applicant:"Juridiniai asmenys, Žemės ūkio subjektai", status:"Aktyvus", period:"2026-07-29 – 2026-11-27", amount:"16 000 000 Eur", summary:"Parama biometano gamybos ir biodujų išvalymo investicijoms, įskaitant naujus įrenginius ir plėtrą.", file:"word/Investicinė parama biometano gamybai ir (ar) biodujų išvalymui.docx"}
];

document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector("#callsList");
  const search = document.querySelector("#callsSearchInput");
  const applicant = document.querySelector("#applicantFilter");
  const status = document.querySelector("#statusFilter");
  const program = document.querySelector("#programFilter");
  const form = document.querySelector("#callsSearchForm");
  function render(){
    const q = (search.value || "").toLowerCase();
    const a = applicant.value;
    const s = status.value;
    const p = program.value;
    const filtered = calls.filter(c => (!q || (c.title + c.program + c.applicant + c.summary).toLowerCase().includes(q)) && (!a || c.applicant.includes(a)) && (!s || c.status===s) && (!p || c.program===p));
    list.innerHTML = filtered.map(c => `<div class="col-md-6 col-lg-4"><article class="kvietimas-card"><span class="section-label">${c.program}</span><h2>${c.title}</h2><p>${c.summary}</p><div class="kvietimas-meta"><span><strong>Pareiškėjai:</strong> ${c.applicant}</span><span><strong>Būsena:</strong> ${c.status}</span><span><strong>Laikotarpis:</strong> ${c.period}</span><span><strong>Suma:</strong> ${c.amount}</span></div><div class="kvietimas-actions"><a class="btn btn-primary btn-sm" href="${encodeURI(c.file)}">Atsisiųsti Word</a></div></article></div>`).join("") || '<div class="col-12"><div class="alert alert-warning">Pagal pasirinktus filtrus kvietimų nerasta.</div></div>';
  }
  form.addEventListener("submit", e => { e.preventDefault(); render(); });
  [search, applicant, status, program].forEach(el => el.addEventListener("input", render));
  render();
});
