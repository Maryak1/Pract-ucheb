function getStatusClass(status) {
    if (status === "Отправлена" || status === "Активен") {
        return "status-success";
    }
    if (status === "Запланирована" || status === "На проверке") {
        return "status-info";
    }
    if (status === "Черновик") {
        return "status-warning";
    }
    return "status-neutral";
}

function makeEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
        node.className = className;
    }
    if (text !== undefined) {
        node.textContent = text;
    }
    return node;
}

function makeCard(prefix, item, badgeText, badgeClass, extraText, metaLeft, type) {
    const card = makeEl("article", "item-card");
    card.tabIndex = 0;
    card.dataset.type = type;
    card.dataset.id = item.id;

    const head = makeEl("div", "card-header");
    const left = makeEl("div");
    left.appendChild(makeEl("span", "card-id", "#" + prefix + "-" + item.id));
    left.appendChild(makeEl("h3", "card-title", item.title));
    head.appendChild(left);
    head.appendChild(makeEl("span", "status " + badgeClass, badgeText));

    const body = makeEl("div", "card-body");
    body.appendChild(makeEl("p", "muted", item.description));
    body.appendChild(makeEl("p", "", extraText));

    const meta = makeEl("div", "card-meta");
    meta.appendChild(makeEl("span", "", metaLeft));
    meta.appendChild(makeEl("span", "", item.date));

    card.appendChild(head);
    card.appendChild(body);
    card.appendChild(meta);
    return card;
}

export function renderCampaignRow(c) {
    const tr = makeEl("tr");
    tr.tabIndex = 0;
    tr.dataset.type = "campaign";
    tr.dataset.id = c.id;

    let openPercent = 0;
    if (c.stats.sent > 0) {
        openPercent = Math.round((c.stats.opened / c.stats.sent) * 100);
    }

    const td1 = makeEl("td", "", c.title);
    td1.dataset.label = "Название";

    const td2 = makeEl("td");
    td2.dataset.label = "Статус";
    td2.appendChild(makeEl("span", "status " + getStatusClass(c.status), c.status));

    const td3 = makeEl("td", "", c.date);
    td3.dataset.label = "Дата";

    const td4 = makeEl("td", "", c.audience);
    td4.dataset.label = "Аудитория";

    const td5 = makeEl("td", "number", c.stats.sent);
    td5.dataset.label = "Отправлено";

    const td6 = makeEl("td", "number", openPercent + "%");
    td6.dataset.label = "Открытия";

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);
    tr.appendChild(td6);
    return tr;
}

export function renderCampaignCard(c) {
    let openPercent = 0;
    if (c.stats.sent > 0) {
        openPercent = Math.round((c.stats.opened / c.stats.sent) * 100);
    }
    const info = "Аудитория: " + c.audience + " | Открытия: " + openPercent + "%";
    return makeCard("CMP", c, c.status, getStatusClass(c.status), info, "Канал: " + c.channel, "campaign");
}

export function renderTemplateCard(t) {
    return makeCard("TPL", t, t.status, getStatusClass(t.status), "Тема: " + t.subject, "Категория: " + t.category, "template");
}

export function renderSegmentCard(s) {
    return makeCard("SEG", s, s.customerCount + " чел.", "status-info", "Правило: " + s.rule, "Статус: " + s.status, "segment");
}

export function renderStatCard(title, value, note) {
    const card = makeEl("article", "stat-card");
    card.appendChild(makeEl("p", "muted", title));
    card.appendChild(makeEl("strong", "stat-value", value));
    card.appendChild(makeEl("p", "stat-note", note));
    return card;
}

export function renderList(container, items, renderFn, isTable) {
    if (!container) {
        return;
    }
    container.textContent = "";

    if (items.length === 0) {
        if (isTable) {
            const tr = makeEl("tr");
            const td = makeEl("td", "empty-state", "📭 Ничего не найдено");
            td.colSpan = 6;
            tr.appendChild(td);
            container.appendChild(tr);
        } else {
            const box = makeEl("div", "empty-state");
            box.appendChild(makeEl("span", "empty-icon", "📭"));
            box.appendChild(makeEl("p", "", "Ничего не найдено"));
            container.appendChild(box);
        }
        return;
    }

    for (let i = 0; i < items.length; i++) {
        container.appendChild(renderFn(items[i]));
    }
}