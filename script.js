function scrollDiseases(){

document
.getElementById('diseases')
.scrollIntoView({
behavior:'smooth'
});

}

function searchDisease(){

let input =
document
.getElementById('searchInput')
.value
.toLowerCase();

let cards =
document
.getElementsByClassName('card');

for(let i=0;i<cards.length;i++){

let title =
cards[i]
.getElementsByTagName('h2')[0]
.innerText
.toLowerCase();

if(title.includes(input)){

cards[i].style.display='block';

}else{

cards[i].style.display='none';

}

}

}

function calculateBMI(){

let weight =
document
.getElementById('weight')
.value;

let height =
document
.getElementById('height')
.value;

let result =
document
.getElementById('result');

if(weight==='' || height===''){

result.innerHTML =
'Please enter values';

return;

}

let bmi =
weight / (height * height);

if(bmi < 18.5){

result.innerHTML =
'BMI: '
+ bmi.toFixed(1)
+ ' (Underweight)';

}

else if(bmi < 25){

result.innerHTML =
'BMI: '
+ bmi.toFixed(1)
+ ' (Normal)';

}

else if(bmi < 30){

result.innerHTML =
'BMI: '
+ bmi.toFixed(1)
+ ' (Overweight)';

}

else{

result.innerHTML =
'BMI: '
+ bmi.toFixed(1)
+ ' (Obese)';

}

}

document
.getElementById('appointmentForm')

.addEventListener(

'submit',

function(e){

e.preventDefault();

let name =
document
.getElementById('name')
.value;

alert(
'Appointment submitted successfully for '
+ name
);

document
.getElementById('appointmentForm')
.reset();

}

);