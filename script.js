let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers   = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");
let check = document.getElementById("checkIcon")



//showing silder value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input',()=>{
    sliderValue.textContent = inputSlider.value;
});

genBtn.addEventListener('click', ()=>{
    passBox.value = generatePassword();
});


let lowerChar ="qwertyuioplkjhgfdsazxcvbnm"
let upperChar = "QWERTYUIOPLKJHGFDSAZXCVBNM"
let number = "012345689";
let symbol = "!@#$%^&*()_+";


//function to generate password
function generatePassword(){
    let genPassword = "";
    let allChar = "";

    allChar += lowercase.checked ? lowerChar: "";
    allChar += uppercase.checked ? upperChar : "";
    allChar += numbers.checked ? number :"";
    allChar += symbols.checked ? symbol :"";

    if(allChar == "" || allChar.length==0){
    return genPassword;
}

    let i = 1;
    while(i <= inputSlider.value){
        genPassword += allChar.charAt(Math.floor(Math.random()*allChar.length));
        i++;
    }
   // genPassword = allChar.charAt(Math.floor(Math.random()*allChar.length));
    return genPassword;
}

copyIcon.addEventListener('click',()=>{
    if (passBox.value != "" || passBox.value.length >=1) {
        navigator.clipboard.writeText(passBox.value);
        // copyIcon.innerHTML = "check";
        copyIcon.textContent = "check";
        copyIcon.title = "Password Copied";
        setTimeout(()=>{
        copyIcon.innerHTML = "content_copy";
        copyIcon.title="";
    },3000)
    }
});
