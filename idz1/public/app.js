const publisherSelect = document.getElementById("publisher");
const authorSelect = document.getElementById("author");
const resultDiv = document.getElementById("result");

async function loadPublishers() {
    const response = await fetch("/api/publishers");
    const data = await response.json();

    publisherSelect.innerHTML = "";

    data.forEach(item => {
        const option = document.createElement("option");
        option.value = item.PUBLISHER;
        option.textContent = item.PUBLISHER;
        publisherSelect.appendChild(option);
    });
}

async function loadAuthors() {
    const response = await fetch("/api/authors");
    const data = await response.json();

    authorSelect.innerHTML = "";

    data.forEach(item => {
        const option = document.createElement("option");
        option.value = item.NAME;
        option.textContent = item.NAME;
        authorSelect.appendChild(option);
    });
}

function showTable(title, headers, rows, fields) {
    if (rows.length === 0) {
        resultDiv.innerHTML = `
            <h3>${title}</h3>
            <p class="not-found">Нічого не знайдено</p>
        `;
        return;
    }

    let html = `<h3>${title}</h3>`;
    html += "<table>";
    html += "<thead><tr>";

    headers.forEach(header => {
        html += `<th>${header}</th>`;
    });

    html += "</tr></thead>";
    html += "<tbody>";

    rows.forEach(row => {
        html += "<tr>";

        fields.forEach(field => {
            html += `<td>${row[field] ?? ""}</td>`;
        });

        html += "</tr>";
    });

    html += "</tbody></table>";

    resultDiv.innerHTML = html;
}

document.getElementById("publisherForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const publisher = publisherSelect.value;

    const response = await fetch(`/api/publisher?publisher=${encodeURIComponent(publisher)}`);
    const data = await response.json();

    showTable(
        `Книги видавництва "${publisher}"`,
        ["Назва", "ISBN", "Рік", "Кількість"],
        data,
        ["NAME", "ISBN", "YEAR", "QUANTITY"]
    );
});

document.getElementById("periodForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const yearFrom = document.getElementById("year_from").value;
    const yearTo = document.getElementById("year_to").value;

    const response = await fetch("/api/period", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            year_from: yearFrom,
            year_to: yearTo
        })
    });

    const data = await response.json();

    showTable(
        `Видання за період від ${yearFrom} до ${yearTo}`,
        ["Назва", "Тип", "Видавництво", "Рік", "Кількість"],
        data,
        ["NAME", "LITERATE", "PUBLISHER", "YEAR", "QUANTITY"]
    );
});

document.getElementById("authorForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const author = authorSelect.value;

    const response = await fetch(`/api/author?author=${encodeURIComponent(author)}`);
    const data = await response.json();

    showTable(
        `Книги автора ${author}`,
        ["Назва", "Рік", "Видавництво"],
        data,
        ["NAME", "YEAR", "PUBLISHER"]
    );
});

loadPublishers();
loadAuthors();