function calculateLoan() {
    const loanValue = parseFloat(document.getElementById("Loan-amount").value);
    const interestRate = parseFloat(document.getElementById("Interest-rate").value);
    const permonth = parseInt(document.getElementById("Months-pay").value);

    const r = interestRate / 100 / 12;
    const n = permonth;

    let paymentMonth = 0;
    if (loanValue && interestRate && permonth) {
        paymentMonth = (loanValue * r) / (1 - Math.pow(1 + r, -n));
    }

    document.getElementById("result-pay").innerHTML = paymentMonth
        ? paymentMonth.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })
        : "";
}