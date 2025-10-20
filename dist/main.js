const h1 = document.getElementsByTagName("h1").item(0);
if (h1)
    h1.innerText = "Listado de Series de TV";
import { series } from "./data.js";
const tbody = document.getElementById("series-tbody");
const avgP = document.getElementById("seasons-average");
const detailCard = document.getElementById("detail-card");
const detailImg = document.getElementById("detail-img");
const detailTitle = document.getElementById("detail-title");
const detailText = document.getElementById("detail-text");
const detailLink = document.getElementById("detail-link");
if (tbody) {
    tbody.innerHTML = "";
    for (const s of series) {
        const tr = document.createElement("tr");
        const tdId = document.createElement("td");
        tdId.innerText = String(s.id);
        const tdName = document.createElement("td");
        const a = document.createElement("a");
        a.href = "#";
        a.innerText = s.name;
        a.onclick = (e) => { e.preventDefault(); showDetail(s); };
        tdName.appendChild(a);
        const tdChannel = document.createElement("td");
        tdChannel.innerText = s.channel;
        const tdSeasons = document.createElement("td");
        tdSeasons.innerText = String(s.seasons);
        tr.appendChild(tdId);
        tr.appendChild(tdName);
        tr.appendChild(tdChannel);
        tr.appendChild(tdSeasons);
        tr.onclick = () => showDetail(s);
        tbody.appendChild(tr);
    }
}
if (avgP) {
    const total = series.reduce((acc, s) => acc + Number(s.seasons), 0);
    avgP.innerText = `Seasons average: ${(total / series.length).toFixed(2)}`;
}
function showDetail(s) {
    if (!detailCard || !detailImg || !detailTitle || !detailText || !detailLink)
        return;
    detailTitle.innerText = s.name || "";
    detailText.innerText = s.description || "Sin descripción";
    detailLink.href = s.website || "#";
    detailImg.src = s.image;
    detailCard.classList.remove("d-none");
}
if (series.length)
    showDetail(series[0]);
