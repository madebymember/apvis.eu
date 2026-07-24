"use strict";

const callsData = [
  {
    id: "kvietimas-001",
    title: "Saulės elektrinių įsirengimas individualiems namams",
    program: "Atsinaujinanti energetika",
    applicantType: "Fiziniai asmenys",
    status: "Aktyvus",
    funding: 3800,
    deadline: "2026-08-30",
    startDate: "2026-07-01",
    description: "Kvietimas skirtas gyventojams, planuojantiems įsirengti saulės elektrinę nuosavame gyvenamajame name.",
    url: "kvietimo-detales.html?id=kvietimas-001"
  },
  {
    id: "kvietimas-002",
    title: "Daugiabučių namų energinio efektyvumo didinimas",
    program: "Pastatų modernizavimas",
    applicantType: "Bendrijos ir administratoriai",
    status: "Aktyvus",
    funding: 250000,
    deadline: "2026-09-15",
    startDate: "2026-07-15",
    description: "Kvietimas skirtas daugiabučių namų atnaujinimo projektams, kurie mažina energijos naudojimą ir šildymo išlaidas.",
    url: "kvietimo-detales.html?id=kvietimas-002"
  },
  {
    id: "kvietimas-003",
    title: "Viešųjų pastatų atnaujinimas savivaldybėse",
    program: "Viešoji infrastruktūra",
    applicantType: "Savivaldybės",
    status: "Planuojamas",
    funding: 750000,
    deadline: "2026-10-20",
    startDate: "2026-08-05",
    description: "Kvietimas savivaldybėms, siekiančioms modernizuoti viešosios paskirties pastatus ir pagerinti jų energinį naudingumą.",
    url: "kvietimo-detales.html?id=kvietimas-003"
  },
  {
    id: "kvietimas-004",
    title: "Elektromobilių įkrovimo prieigų įrengimas",
    program: "Darnus judumas",
    applicantType: "Juridiniai asmenys",
    status: "Aktyvus",
    funding: 50000,
    deadline: "2026-08-12",
    startDate: "2026-06-20",
    description: "Kvietimas įmonėms ir organizacijoms, planuojančioms įrengti elektromobilių įkrovimo prieigas.",
    url: "kvietimo-detales.html?id=kvietimas-004"
  },
  {
    id: "kvietimas-005",
    title: "Nuotekų tvarkymo infrastruktūros gerinimas",
    program: "Aplinkos apsauga",
    applicantType: "Savivaldybės",
    status: "Pasibaigęs",
    funding: 300000,
    deadline: "2026-06-30",
    startDate: "2026-04-01",
    description: "Kvietimas skirtas nuotekų tvarkymo infrastruktūros plėtrai ir aplinkos taršos mažinimui.",
    url: "kvietimo-detales.html?id=kvietimas-005"
  },
  {
    id: "kvietimas-006",
    title: "Šilumos siurblių diegimas gyvenamuosiuose pastatuose",
    program: "Atsinaujinanti energetika",
    applicantType: "Fiziniai asmenys",
    status: "Aktyvus",
    funding: 6200,
    deadline: "2026-09-05",
    startDate: "2026-07-10",
    description: "Kvietimas gyventojams, norintiems pakeisti neefektyvius šildymo įrenginius į šilumos siurblius.",
    url: "kvietimo-detales.html?id=kvietimas-006"
  }
];

const importantDatesData = [
  {
    date: "2026-08-12",
    title: "Elektromobilių įkrovimo prieigų kvietimo pabaiga",
    description: "Paskutinė diena pateikti paraiškas pagal darnaus judumo kvietimą."
  },
  {
    date: "2026-08-30",
    title: "Saulės elektrinių kvietimo pabaiga",
    description: "Rekomenduojama dokumentus parengti anksčiau, kad liktų laiko patikrai."
  },
  {
    date: "2026-09-15",
    title: "Daugiabučių modernizavimo kvietimo pabaiga",
    description: "Iki šios datos turi būti pateikta užpildyta paraiška ir privalomi priedai."
  },
  {
    date: "2026-10-20",
    title: "Viešųjų pastatų kvietimo planuojama pabaiga",
    description: "Data gali būti tikslinama pagal patvirtintas kvietimo sąlygas."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedCalls();
  renderImportantDates();
  updateSummary();
  initializeHomeSearch();
  initializeBackToTop();
});

function renderFeaturedCalls() {
  const container = document.querySelector("#featuredCallsContainer");

  if (!container) {
    return;
  }

  const featuredCalls = callsData
    .filter((call) => call.status === "Aktyvus" || call.status === "Planuojamas")
    .sort((first, second) => new Date(first.deadline) - new Date(second.deadline))
    .slice(0, 3);

  container.innerHTML = "";

  featuredCalls.forEach((call) => {
    const column = document.createElement("div");
    column.className = "col-md-6 col-lg-4";

    const article = document.createElement("article");
    article.className = "call-card";
    article.setAttribute("aria-labelledby", `${call.id}-title`);

    article.innerHTML = `
      <div class="call-card-header">
        <div>
          <span class="section-label">${escapeHtml(call.program)}</span>
          <h3 id="${call.id}-title">${escapeHtml(call.title)}</h3>
        </div>
        ${createStatusBadge(call.status)}
      </div>

      <p>${escapeHtml(call.description)}</p>

      <div class="call-meta">
        <span><strong>Pareiškėjas:</strong> ${escapeHtml(call.applicantType)}</span>
        <span><strong>Finansavimas iki:</strong> ${formatCurrency(call.funding)}</span>
        <span><strong>Terminas:</strong> ${formatDate(call.deadline)}</span>
      </div>

      ${call.url}Peržiūrėti kvietimą</a>
    `;

    column.appendChild(article);
    container.appendChild(column);
  });
}

function renderImportantDates() {
  const list = document.querySelector("#importantDatesList");

  if (!list) {
    return;
  }

  const sortedDates = [...importantDatesData].sort((first, second) => {
    return new Date(first.date) - new Date(second.date);
  });

  list.innerHTML = "";

  sortedDates.forEach((item) => {
    const date = new Date(item.date);
    const day = String(date.getDate()).padStart(2, "0");
    const month = new Intl.DateTimeFormat("lt-LT", { month: "short" }).format(date);

    const timelineItem = document.createElement("article");
    timelineItem.className = "timeline-item";

    timelineItem.innerHTML = `
      <div class="timeline-date" aria-hidden="true">
        <span>${day}</span>
        <small>${escapeHtml(month)}</small>
      </div>
      <div class="timeline-content">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div>
    `;

    list.appendChild(timelineItem);
  });
}

function updateSummary() {
  const activeCallsCount = document.querySelector("#activeCallsCount");
  const endingSoonCount = document.querySelector("#endingSoonCount");
  const nearestDeadline = document.querySelector("#nearestDeadline");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeCalls = callsData.filter((call) => call.status === "Aktyvus");
  const endingSoonCalls = activeCalls.filter((call) => {
    const deadline = new Date(call.deadline);
    const differenceInDays = getDifferenceInDays(today, deadline);
    return differenceInDays >= 0 && differenceInDays <= 30;
  });

  const nearestActiveCall = [...activeCalls]
    .filter((call) => new Date(call.deadline) >= today)
    .sort((first, second) => new Date(first.deadline) - new Date(second.deadline))[0];

  if (activeCallsCount) {
    activeCallsCount.textContent = String(activeCalls.length);
  }

  if (endingSoonCount) {
    endingSoonCount.textContent = String(endingSoonCalls.length);
  }

  if (nearestDeadline && nearestActiveCall) {
    nearestDeadline.innerHTML = `
      <strong>${escapeHtml(nearestActiveCall.title)}</strong>
      <span>${formatDate(nearestActiveCall.deadline)}</span>
      <p class="mb-0 mt-2">${escapeHtml(nearestActiveCall.program)}</p>
    `;
  }

  if (nearestDeadline && !nearestActiveCall) {
    nearestDeadline.textContent = "Šiuo metu artėjančių aktyvių terminų nėra.";
  }
}

function initializeHomeSearch() {
  const form = document.querySelector("#homeSearchForm");
  const input = document.querySelector("#homeSearchInput");

  if (!form || !input) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = input.value.trim();

    if (query.length === 0) {
      window.location.href = "kvietimai.html";
      return;
    }

    const targetUrl = `kvietimai.html?paieska=${encodeURIComponent(query)}`;
    window.location.href = targetUrl;
  });
}

function initializeBackToTop() {
  const button = document.querySelector("#backToTopButton");

  if (!button) {
    return;
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 420) {
      button.classList.add("is-visible");
    } else {
      button.classList.remove("is-visible");
    }
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

function createStatusBadge(status) {
  const normalizedStatus = String(status).toLowerCase();

  if (normalizedStatus === "aktyvus") {
    return `<span class="badge-status badge-active">Aktyvus</span>`;
  }

  if (normalizedStatus === "planuojamas") {
    return `<span class="badge-status badge-planned">Planuojamas</span>`;
  }

  return `<span class="badge-status badge-closed">Pasibaigęs</span>`;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("lt-LT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("lt-LT", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(value));
}

function getDifferenceInDays(startDate, endDate) {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  return Math.ceil((end - start) / millisecondsPerDay);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}