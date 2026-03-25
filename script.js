function submitForm(){
let name=document.getElementById("name").value;
let mobile=document.getElementById("mobile").value;

let upi="upi://pay?pa=xyz123@yespop&am=100&cu=INR";
window.location.href=upi;

setTimeout(()=>{
window.open("https://wa.me/919262579654?text=Name:"+name+" Mobile:"+mobile);
},3000);
}