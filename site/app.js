/* SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* SPDX-License-Identifier: AGPL-3.0-or-later */
const sel = document.getElementById("lang");
function setLang(lang) {
  document.documentElement.lang = lang;
  sel.value = lang;
  document.querySelectorAll("[data-es]").forEach(el => { el.textContent = el.dataset[lang]; });
  document.querySelectorAll("figure").forEach(f => { f.querySelector("img").alt = f.querySelector("h3").textContent; });
  try { localStorage.setItem("lang", lang); } catch {}
}
let saved;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(["es", "en", "fr"].includes(saved) ? saved : "es");
sel.addEventListener("change", () => setLang(sel.value));

const zoom = document.getElementById("zoom");
document.querySelectorAll("figure button").forEach(button => button.addEventListener("click", () => {
  const figure = button.closest("figure");
  const img = zoom.querySelector("img");
  img.src = figure.dataset.full;
  img.alt = figure.querySelector("h3").textContent;
  zoom.querySelector("p").textContent = figure.querySelector("p").textContent;
  zoom.showModal();
}));
