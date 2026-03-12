
function fakeBooking(){
alert("تم إرسال طلب الحجز بنجاح! سنقوم بالتواصل معك قريباً.");
return false;
}
function sendWhatsApp(){

let name = document.getElementById("name").value;
let phone = document.getElementById("phone").value;
let pack = document.getElementById("package").value;
let date = document.getElementById("date").value;
let notes = document.getElementById("notes").value;

let message =
`طلب حجز جديد في فندق الكلاب 🐶

الاسم: ${name}
الهاتف: ${phone}
الحزمة: ${pack}
التاريخ: ${date}
ملاحظات: ${notes}`;

let url =
"https://wa.me/962799023327?text=" + encodeURIComponent(message);

window.open(url, "_blank");

return false;
}