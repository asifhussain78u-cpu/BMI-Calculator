document.getElementById("bmiform").addEventListener("submit", function(event){

    event.preventDefault();

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if(weight === "" || height === ""){
        document.getElementById("result").innerHTML = "Please enter valid values.";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    bmi = bmi.toFixed(2);

    let category = "";

    if(bmi < 18.5){
        category = "Underweight";
    }
    else if(bmi < 25){
        category = "Normal weight";
    }
    else if(bmi < 30){
        category = "Overweight";
    }
    else{
        category = "Obese";
    }

    document.getElementById("result").innerHTML =
    `Your BMI is <strong>${bmi}</strong> (${category})`;
});