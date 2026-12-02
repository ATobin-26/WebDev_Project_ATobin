/*
2026-12-02 16:47
By Andrew
Fourm submission code
*/

function runSubmitRoutine() {
    document.getElementById("formFeedback").innerText  = "submited form";

    let nameString = document.getElementById("name");
    let emailString = document.getElementById("email");
    let phoneNumString = document.getElementById("phoneNum");
    let messageString = document.getElementById("message");
    let vaild = false;





}

function validateInputs() {
    validateName(nameString);
    validateEmail(emailString);
    
}

function validateName(string) {
    if (string.length > 1) {
        return true;
    }
    else{
        return false;
    }
}

function validateEmail(string){
    if (condition) {
        
    }
}