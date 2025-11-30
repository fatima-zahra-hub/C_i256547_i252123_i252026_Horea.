var b1 = document.querySelector('.category-box button');
var b2 = document.querySelectorAll('.category-box button')[1];
var b3 = document.querySelectorAll('.category-box button')[2];
b1.onclick = function() {
alert('You clicked Summer Collection');
};
b2.onclick = function() {
alert('You clicked Winter Collection');
};
b3.onclick = function() {
alert('You clicked Formals');
};
var myarrow = document.querySelector('.arrow');
if (myarrow) {
myarrow.onclick = function() {
alert("More categories are coming soon!");
};
}