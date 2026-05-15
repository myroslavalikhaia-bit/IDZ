function showHistory(storageKey, elementId) {
    const data = localStorage.getItem(storageKey);
    const box = document.getElementById(elementId);

    box.style.display = "block";

    if (data) {
        box.innerHTML = data;
    } else {
        box.innerHTML = "<p>Для цього запиту ще немає збережених результатів.</p>";
    }
}

document.getElementById("incomeForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const date = document.getElementById("income_date").value;

    const response = await fetch("/api/income?date=" + encodeURIComponent(date));
    const data = await response.json();

    if (data.error) {
        alert(data.error);
        return;
    }

    const resultHtml = `
        <h3>Дохід станом на дату: ${data.date}</h3>
        <p><b>Загальний дохід:</b> ${data.totalIncome} грн</p>
    `;

    document.getElementById("incomeResult").innerHTML = resultHtml;

    localStorage.setItem("income_" + date, resultHtml);
});

document.getElementById("mileageForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const mileage = document.getElementById("mileage").value;

    const response = await fetch("/api/cars/mileage?mileage=" + encodeURIComponent(mileage));
    const data = await response.json();

    if (data.error) {
        alert(data.error);
        return;
    }

    let resultHtml = `
        <h3>Автомобілі з пробігом меншим за ${data.mileage} км</h3>
        <table>
            <tr>
                <th>Марка</th>
                <th>Рік випуску</th>
                <th>Пробіг</th>
                <th>Стан</th>
            </tr>
    `;

    if (data.cars.length === 0) {
        resultHtml += `
            <tr>
                <td colspan="4">Автомобілі не знайдені</td>
            </tr>
        `;
    } else {
        data.cars.forEach(function(car) {
            resultHtml += `
                <tr>
                    <td>${car.brand}</td>
                    <td>${car.year}</td>
                    <td>${car.mileage} км</td>
                    <td>${car.condition}</td>
                </tr>
            `;
        });
    }

    resultHtml += "</table>";

    document.getElementById("mileageResult").innerHTML = resultHtml;

    localStorage.setItem("mileage_" + mileage, resultHtml);
});

async function loadBrands() {
    const response = await fetch("/api/brands");
    const data = await response.json();

    if (data.error) {
        alert(data.error);
        return;
    }

    let resultHtml = `
        <h3>Наявні марки автомобілів</h3>
        <ul>
    `;

    data.brands.forEach(function(brand) {
        resultHtml += `<li>${brand}</li>`;
    });

    resultHtml += "</ul>";

    document.getElementById("brandsResult").innerHTML = resultHtml;

    localStorage.setItem("brands_all", resultHtml);
}

function showIncomeHistory() {
    const date = document.getElementById("income_date").value;

    if (!date) {
        alert("Спочатку оберіть дату");
        return;
    }

    showHistory("income_" + date, "incomeHistory");
}

function showMileageHistory() {
    const mileage = document.getElementById("mileage").value;

    if (!mileage) {
        alert("Спочатку введіть пробіг");
        return;
    }

    showHistory("mileage_" + mileage, "mileageHistory");
}

function showBrandsHistory() {
    showHistory("brands_all", "brandsHistory");
}