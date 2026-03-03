let total = document.getElementById('total'); 
let thrivingCount = document.getElementById('thrivingCount'); 
let strugglingCount = document.getElementById('strugglingCount'); 

// all cards length
const allCardSection = document.getElementById('allCard');

// calculate function
function calculateCount(){
    total.innerText = allCardSection.children.length;
}

calculateCount();