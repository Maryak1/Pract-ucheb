import { campaigns as defaultCampaigns, templates, segments } from "./data.js";
import {
    renderCampaignRow,
    renderCampaignCard,
    renderTemplateCard,
    renderSegmentCard,
    renderStatCard,
    renderList
} from "./renderer.js";

let campaigns = JSON.parse(localStorage.getItem("commu_campaigns")) || defaultCampaigns;
let sortColumn = "";
let sortOrder = "asc";

// 1. Темы и цвет акцента
function changeTheme(themeName) {
    document.documentElement.setAttribute("data-theme", themeName);
    localStorage.setItem("commu_theme", themeName);

    const btns = document.querySelectorAll("[data-theme-value]");
    for (let i = 0; i < btns.length; i++) {
        if (btns[i].dataset.themeValue === themeName) {
            btns[i].classList.add("is-active");
        } else {
            btns[i].classList.remove("is-active");
        }
    }
}

function changeAccent(color) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);

    document.documentElement.style.setProperty("--accent", color);
    document.documentElement.style.setProperty("--accent-rgb", r + ", " + g + ", " + b);
    localStorage.setItem("commu_accent", color);
}

changeTheme(localStorage.getItem("commu_theme") || "light");

const savedAccent = localStorage.getItem("commu_accent");
const colorPicker = document.querySelector("#accent-picker");
if (savedAccent) {
    changeAccent(savedAccent);
    if (colorPicker) {
        colorPicker.value = savedAccent;
    }
}

const themeButtons = document.querySelectorAll("[data-theme-value]");
for (let i = 0; i < themeButtons.length; i++) {
    themeButtons[i].addEventListener("click", function () {
        changeTheme(themeButtons[i].dataset.themeValue);
    });
}

if (colorPicker) {
    colorPicker.addEventListener("input", function () {
        changeAccent(colorPicker.value);
    });
}

// 2. Всплывающие уведомления (Toast)
function showToast(text) {
    const box = document.querySelector("#toast-container");
    if (!box) {
        return;
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = text;
    box.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 3000);
}

// 3. Вкладки с переключением стрелками и мобильное меню
const tabs = document.querySelectorAll('[role="tab"]');

function openPage(pageId) {
    const pages = document.querySelectorAll("main > section");
    for (let i = 0; i < pages.length; i++) {
        if (pages[i].id === pageId) {
            pages[i].hidden = false;
        } else {
            pages[i].hidden = true;
        }
    }

    for (let i = 0; i < tabs.length; i++) {
        const isCurrent = tabs[i].dataset.section === pageId;
        if (isCurrent) {
            tabs[i].classList.add("active");
            tabs[i].setAttribute("aria-selected", "true");
            tabs[i].tabIndex = 0;
        } else {
            tabs[i].classList.remove("active");
            tabs[i].setAttribute("aria-selected", "false");
            tabs[i].tabIndex = -1;
        }
    }
}

for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
        openPage(tabs[i].dataset.section);
        document.querySelector(".sidebar").classList.remove("is-open");
        document.querySelector("#nav-overlay").hidden = true;
    });

    tabs[i].addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            const nextIndex = (i + 1) % tabs.length;
            tabs[nextIndex].focus();
            openPage(tabs[nextIndex].dataset.section);
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            const prevIndex = (i - 1 + tabs.length) % tabs.length;
            tabs[prevIndex].focus();
            openPage(tabs[prevIndex].dataset.section);
        }
    });
}

const burger = document.querySelector("#burger-btn");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector("#nav-overlay");

if (burger && sidebar && overlay) {
    burger.addEventListener("click", function () {
        const nowOpen = !sidebar.classList.contains("is-open");
        if (nowOpen) {
            sidebar.classList.add("is-open");
            overlay.hidden = false;
            burger.setAttribute("aria-expanded", "true");
        } else {
            sidebar.classList.remove("is-open");
            overlay.hidden = true;
            burger.setAttribute("aria-expanded", "false");
        }
    });

    overlay.addEventListener("click", function () {
        sidebar.classList.remove("is-open");
        overlay.hidden = true;
        burger.setAttribute("aria-expanded", "false");
    });
}

// 4. Модальные окна и делегирование кликов
const detailDialog = document.querySelector("#detail-modal");
const createDialog = document.querySelector("#campaign-modal");

function showDetails(type, id) {
    let list = campaigns;
    if (type === "template") {
        list = templates;
    }
    if (type === "segment") {
        list = segments;
    }

    let found = null;
    for (let i = 0; i < list.length; i++) {
        if (String(list[i].id) === String(id)) {
            found = list[i];
            break;
        }
    }
    if (!found || !detailDialog) {
        return;
    }

    document.querySelector("#detail-modal-title").textContent = found.title;
    const body = document.querySelector("#detail-modal-body");
    body.textContent = "";

    const lines = [];
    if (type === "campaign") {
        lines.push("Статус: " + found.status);
        lines.push("Аудитория: " + found.audience);
        lines.push("Отправлено: " + found.stats.sent + " | Открыто: " + found.stats.opened);
        lines.push(found.description);
    } else if (type === "template") {
        lines.push("Категория: " + found.category);
        lines.push("Тема: " + found.subject);
        lines.push(found.description);
    } else {
        lines.push("Участников: " + found.customerCount);
        lines.push("Правило: " + found.rule);
        lines.push(found.description);
    }

    for (let i = 0; i < lines.length; i++) {
        const p = document.createElement("p");
        p.textContent = lines[i];
        body.appendChild(p);
    }
    detailDialog.showModal();
}

const mainArea = document.querySelector("main");
if (mainArea) {
    mainArea.addEventListener("click", function (event) {
        const card = event.target.closest("[data-id]");
        if (card) {
            showDetails(card.dataset.type, card.dataset.id);
        }
    });

    mainArea.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            const card = event.target.closest("[data-id]");
            if (card) {
                showDetails(card.dataset.type, card.dataset.id);
            }
        }
    });
}

const closeButtons = document.querySelectorAll("[data-close-modal]");
for (let i = 0; i < closeButtons.length; i++) {
    closeButtons[i].addEventListener("click", function () {
        if (detailDialog && detailDialog.open) {
            detailDialog.close();
        }
        if (createDialog && createDialog.open) {
            createDialog.close();
        }
    });
}

const createBtn = document.querySelector("#create-campaign");
if (createBtn && createDialog) {
    createBtn.addEventListener("click", function () {
        createDialog.showModal();
    });
}

// 5. Проверка полей формы
const titleInput = document.querySelector("#field-title");
const emailInput = document.querySelector("#field-email");

function checkField(input) {
    const val = input.value.trim();
    let errEl = document.querySelector("#err-email");
    if (input.name === "title") {
        errEl = document.querySelector("#err-title");
    }

    let message = "";
    if (input.name === "title" && val.length < 3) {
        message = "Введите минимум 3 символа";
    }
    if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        message = "Введите правильный email";
    }

    if (message !== "") {
        input.classList.add("is-invalid");
    } else {
        input.classList.remove("is-invalid");
    }

    errEl.textContent = message;
    return message === "";
}

if (titleInput) {
    titleInput.addEventListener("blur", function () {
        checkField(titleInput);
    });
}
if (emailInput) {
    emailInput.addEventListener("blur", function () {
        checkField(emailInput);
    });
}

const form = document.querySelector("#campaign-form");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const okTitle = checkField(titleInput);
        const okEmail = checkField(emailInput);
        if (!okTitle || !okEmail) {
            return;
        }

        const today = new Date().toISOString().slice(0, 10);
        let chosenDate = document.querySelector("#field-date").value;
        if (!chosenDate) {
            chosenDate = today;
        }

        const newItem = {
            id: campaigns.length + 1,
            title: titleInput.value.trim(),
            audience: document.querySelector("#audience-select").value,
            status: document.querySelector("#field-status").value,
            date: chosenDate,
            channel: "Email",
            description: "Тест отправлен на " + emailInput.value.trim(),
            stats: { sent: 0, opened: 0, clicked: 0 }
        };

        campaigns.unshift(newItem);
        localStorage.setItem("commu_campaigns", JSON.stringify(campaigns));
        form.reset();
        createDialog.close();
        drawEverything();
        showToast("Рассылка добавлена");
    });
}

// 6. Фильтры, сортировка и отрисовка
const searchBox = document.querySelector("#filter-search");
const audienceBox = document.querySelector("#filter-audience");
const statusBoxes = document.querySelectorAll(".status-checkbox");

function updateCampaigns() {
    let text = "";
    if (searchBox) {
        text = searchBox.value.toLowerCase().trim();
    }

    let aud = "all";
    if (audienceBox) {
        aud = audienceBox.value;
    }

    const checkedStatuses = [];
    for (let i = 0; i < statusBoxes.length; i++) {
        if (statusBoxes[i].checked) {
            checkedStatuses.push(statusBoxes[i].value);
        }
    }

    const filtered = [];
    for (let i = 0; i < campaigns.length; i++) {
        const c = campaigns[i];
        const okName = c.title.toLowerCase().includes(text);
        const okAud = aud === "all" || c.audience === aud;
        const okStatus = checkedStatuses.includes(c.status);
        if (okName && okAud && okStatus) {
            filtered.push(c);
        }
    }

    if (sortColumn !== "") {
        filtered.sort(function (a, b) {
            let vA = a[sortColumn];
            let vB = b[sortColumn];

            if (sortColumn === "sent") {
                vA = a.stats.sent;
                vB = b.stats.sent;
            }
            if (sortColumn === "opened") {
                if (a.stats.sent > 0) {
                    vA = a.stats.opened / a.stats.sent;
                } else {
                    vA = 0;
                }
                if (b.stats.sent > 0) {
                    vB = b.stats.opened / b.stats.sent;
                } else {
                    vB = 0;
                }
            }

            if (vA < vB) {
                if (sortOrder === "asc") return -1;
                return 1;
            }
            if (vA > vB) {
                if (sortOrder === "asc") return 1;
                return -1;
            }
            return 0;
        });
    }

    renderList(document.querySelector("#campaign-table-body-copy"), filtered, renderCampaignRow, true);
    renderList(document.querySelector("#campaigns-cards-grid"), filtered, renderCampaignCard, false);
}

if (searchBox) {
    searchBox.addEventListener("input", updateCampaigns);
}
if (audienceBox) {
    audienceBox.addEventListener("change", updateCampaigns);
}
for (let i = 0; i < statusBoxes.length; i++) {
    statusBoxes[i].addEventListener("change", updateCampaigns);
}

const resetBtn = document.querySelector("#reset-filters");
if (resetBtn) {
    resetBtn.addEventListener("click", function () {
        if (searchBox) {
            searchBox.value = "";
        }
        if (audienceBox) {
            audienceBox.value = "all";
        }
        sortColumn = "";
        for (let i = 0; i < statusBoxes.length; i++) {
            statusBoxes[i].checked = true;
        }
        updateCampaigns();
        showToast("Фильтры сброшены");
    });
}

const viewRadios = document.querySelectorAll('input[name="view-mode"]');
for (let i = 0; i < viewRadios.length; i++) {
    viewRadios[i].addEventListener("change", function () {
        const isTable = viewRadios[i].value === "table";
        document.querySelector("#campaigns-table-panel").hidden = !isTable;
        document.querySelector("#campaigns-cards-grid").hidden = isTable;
    });
}

const sortHeaders = document.querySelectorAll("th.sortable");
for (let i = 0; i < sortHeaders.length; i++) {
    sortHeaders[i].addEventListener("click", function () {
        const col = sortHeaders[i].dataset.sort;
        if (sortColumn === col && sortOrder === "asc") {
            sortOrder = "desc";
        } else {
            sortOrder = "asc";
        }
        sortColumn = col;
        updateCampaigns();
    });
}

const topSearch = document.querySelector("#search-input");
if (topSearch) {
    topSearch.addEventListener("input", function () {
        const q = topSearch.value.toLowerCase().trim();
        const found = [];
        for (let i = 0; i < campaigns.length; i++) {
            if (campaigns[i].title.toLowerCase().includes(q)) {
                found.push(campaigns[i]);
            }
        }
        renderList(document.querySelector("#campaign-table-body"), found, renderCampaignRow, true);
    });
}

function runCounter(el, target, suffix) {
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 20));
    const timer = setInterval(function () {
        current = current + step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current + suffix;
    }, 25);
}

function drawEverything() {
    let sentTotal = 0;
    let openedTotal = 0;
    for (let i = 0; i < campaigns.length; i++) {
        sentTotal = sentTotal + campaigns[i].stats.sent;
        openedTotal = openedTotal + campaigns[i].stats.opened;
    }

    let avgOpen = 0;
    if (sentTotal > 0) {
        avgOpen = Math.round((openedTotal / sentTotal) * 100);
    }

    const statsBox = document.querySelector("#stats-list");
    if (statsBox) {
        statsBox.textContent = "";
        const c1 = renderStatCard("Всего рассылок", campaigns.length, "В базе CRM");
        const c2 = renderStatCard("Отправлено писем", sentTotal, "За всё время");
        const c3 = renderStatCard("Средний Open Rate", avgOpen + "%", "Открываемость");
        const c4 = renderStatCard("Активных сегментов", segments.length, "База клиентов");

        statsBox.appendChild(c1);
        statsBox.appendChild(c2);
        statsBox.appendChild(c3);
        statsBox.appendChild(c4);

        runCounter(c1.querySelector(".stat-value"), campaigns.length, "");
        runCounter(c2.querySelector(".stat-value"), sentTotal, "");
        runCounter(c3.querySelector(".stat-value"), avgOpen, "%");
    }

    renderList(document.querySelector("#campaign-table-body"), campaigns.slice(0, 8), renderCampaignRow, true);
    renderList(document.querySelector("#template-list"), templates, renderTemplateCard, false);
    renderList(document.querySelector("#segment-list"), segments, renderSegmentCard, false);
    updateCampaigns();
}

const createSelect = document.querySelector("#audience-select");
for (let i = 0; i < segments.length; i++) {
    if (audienceBox) {
        audienceBox.appendChild(new Option(segments[i].title, segments[i].title));
    }
    if (createSelect) {
        createSelect.appendChild(new Option(segments[i].title, segments[i].title));
    }
}

setTimeout(function () {
    const skel = document.querySelector("#dashboard-skeleton");
    const wrap = document.querySelector("#dashboard-table-wrap");
    if (skel) {
        skel.hidden = true;
    }
    if (wrap) {
        wrap.hidden = false;
    }
    drawEverything();
}, 400);