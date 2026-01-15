document.getElementById("login-btn").addEventListener('click', function(){
     
    const inputNumber = inputTextById('number');
    const inputPassword = inputTextById('password');
    
 if (inputNumber=== 1005 && inputPassword === 1234) {
    window.location.href = './main.html'
 }
 else{
    alert('You are a guy')
 }
});

