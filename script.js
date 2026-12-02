const convertBtn = document.getElementById('convert-btn');
const resultText = document.getElementById('result');

// نرخ‌های پشتیبان در صورتی که اینترنت یا سرور در دسترس نباشد
const fallbackRates = {
    USD: { AFN: 70.5, EUR: 0.92, USD: 1 },
    EUR: { AFN: 76.5, USD: 1.09, EUR: 1 },
    AFN: { USD: 0.014, EUR: 0.013, AFN: 1 }
};

convertBtn.addEventListener('click', async () => {
    const amount = parseFloat(document.getElementById('amount').value);
    const fromCurrency = document.getElementById('from-currency').value;
    const toCurrency = document.getElementById('to-currency').value;

    if (!amount || amount <= 0) {
        resultText.innerText = 'لطفاً یک مبلغ معتبر وارد کنید.';
        return;
    }

    resultText.innerText = 'در حال دریافت نرخ زنده...';

    try {
        const response = await fetch(`https://exchangerate-api.com{fromCurrency}`);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        const rate = data.rates[toCurrency];
        const convertedAmount = (amount * rate).toFixed(2);

        resultText.innerText = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    } catch (error) {
        // استفاده از نرخ پشتیبان اگر اتصال به سرور برقرار نشد
        const rate = fallbackRates[fromCurrency][toCurrency];
        const convertedAmount = (amount * rate).toFixed(2);
        resultText.innerText = `${amount} ${fromCurrency} ≈ ${convertedAmount} ${toCurrency} (نرخ آفلاین)`;
    }
});