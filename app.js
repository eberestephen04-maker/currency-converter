const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

async function loadCurrency() {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const data = await res.json()
    const currencies = Object.keys(data.rates)

    currencies.forEach(cur => {
        fromCurrency.innerHTML += `<option value='${cur}'>${cur}</option>`;
        toCurrency.innerHTML += `<option value='${cur}'>${cur}</option>`;
    
    })
    fromCurrency.value = "USD"
    toCurrency.value = "NGN"
}

loadCurrency()

convertBtn.addEventListener("click", async() => {
    const base = fromCurrency.value;
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
    const data = await res.json();

    const rate = data.rates[toCurrency.value];
    const converted = amount.value * rate;

    result.textContent = `convertd value is = ${toCurrency.value} ${converted.toFixed(2)}`
})