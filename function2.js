let totalAmount = document.getElementById("total-amount").innerText
let balance = parseFloat(totalAmount);



// add money function

document.getElementById("add-money").addEventListener('click', function (e) {
    e.preventDefault()
    const inputAmount = inputTextById("add-amount");
    const inputPassword = inputTextById('add-password');
    console.log(balance);
    if (inputPassword == 1234) {
        balance = balance + inputAmount;
        document.getElementById("total-amount").innerText = balance;


        const div = document.createElement('div');
        div.classList.add("my-3");

        div.innerHTML = `
        <div class="card bg-base-200 shadow-md border border-base-300">
            <div class="card-body">
                <h2 class="card-title text-success">Money Added</h2>
                <p class="text-lg font-semibold">Amount: <span class="text-primary">${inputAmount} ৳</span></p>
                <p>New Balance: <span class="font-bold">${balance} ৳</span></p>
                <p class="text-sm opacity-70">Time: ${new Date().toLocaleString()}</p>
            </div>
        </div>
        `;
        document.getElementById('txln-history').appendChild(div)

    } else {
        alert('check your amount and password')
    }

})

// send money function


document.getElementById("send-money").addEventListener('click', function (e) {
    e.preventDefault()
    const inputAmount = inputTextById("send-amount");
    const inputPassword = inputTextById("send-password");
    console.log(balance);
    console.log(inputAmount);
    console.log(typeof inputPassword);


    if (inputPassword === 1234 && inputAmount <= balance) {
        balance = balance - inputAmount;
        document.getElementById("total-amount").innerText = balance;

        const div = document.createElement('div');
        div.classList.add('my-3');
        div.innerHTML = `
           <div class="card bg-base-200 shadow-md border border-base-300">
            <div class="card-body">
                <h2 class="card-title text-success">Money send</h2>
                <p class="text-lg font-semibold">Amount: <span class="text-primary">${inputAmount} ৳</span></p>
                <p>New Balance: <span class="font-bold">${balance} ৳</span></p>
                <p class="text-sm opacity-70">Time: ${new Date().toLocaleString()}</p>
            </div>
        </div>
        `
        document.getElementById('txln-history').appendChild(div)
    } else {
        alert('check your amount and password')
    }
})

//  pay bill

document.getElementById("pay-bill").addEventListener('click', function (e) {
    e.preventDefault()

    const inputCategory = document.getElementById("bill-category").value
    const inputAmount = inputTextById("bill-amount");
    const inputPassword = inputTextById("bill-password");
   
    if (inputPassword === 1234 && inputAmount <= balance) {
        balance = balance - inputAmount;
        document.getElementById("total-amount").innerText = balance;

        const div = document.createElement('div');
        div.classList.add('my-3');
        div.innerHTML = `
           <div class="card bg-base-200 shadow-md border border-base-300">
            <div class="card-body">
                <h2 class="card-title text-success">Paid ${inputCategory}</h2>
                <p class="text-lg font-semibold">Amount: <span class="text-primary">${inputAmount} ৳</span></p>
                <p>New Balance: <span class="font-bold">${balance} ৳</span></p>
                <p class="text-sm opacity-70">Time: ${new Date().toLocaleString()}</p>
            </div>
        </div>
        `
        document.getElementById('txln-history').appendChild(div)
    } else {
        alert('check your amount and password')
    }
})



document.getElementById('addMoney').addEventListener('click', function () {
    clickFormById('addMoneyForm')
    clickButtonById('addMoney')

})
document.getElementById('sendMoney').addEventListener('click', function () {
    clickFormById('sendMoneyForm')
    clickButtonById('sendMoney')
})
document.getElementById('payBill').addEventListener('click', function () {
    clickFormById('payBillForm')
    clickButtonById('payBill')
})
document.getElementById('txnHistory').addEventListener('click', function () {
    clickFormById('txln-history')
    clickButtonById('txnHistory')
})

