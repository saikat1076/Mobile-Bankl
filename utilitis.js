
function inputTextById(id){

    const inputValue = document.getElementById(id).value;
    const value = parseFloat(inputValue)
    return value;

}

function clickFormById(id){
    document.getElementById('sendMoneyForm').classList.add('hidden')
    document.getElementById('addMoneyForm').classList.add('hidden')
    document.getElementById('payBillForm').classList.add('hidden')
    document.getElementById('txln-history').classList.add('hidden')
    document.getElementById(id).classList.remove('hidden')
}
 function clickButtonById(id){
    document.getElementById('addMoney').classList.remove(
  'bg-indigo-500/30',
  'transition'
);
    document.getElementById('sendMoney').classList.remove(
  'bg-indigo-500/30',
  'transition'
);
    document.getElementById('payBill').classList.remove(
  'bg-indigo-500/30',
  'transition'
);
    document.getElementById('txnHistory').classList.remove(
  'bg-indigo-500/30',
  'transition'
);
    document.getElementById(id).classList.add(
  'bg-indigo-500/30',
  'transition'
);
 }