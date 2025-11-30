var buttons = document.querySelectorAll('.shop-btn');
buttons.forEach(function(btn) {
btn.onclick = function() {
alert("Item added to cart!");
window.location.href = "cart page.html";
};
});
var myarrow = document.querySelector('.arrow');
if (myarrow) {
myarrow.onclick = function() {
alert("More Top Sellers coming soon!");
};
}
