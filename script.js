const checkBtn = document.getElementById("checkBtn");
const dialog = document.getElementById("dialog");
const dialogText = document.getElementById("dialogText");
const closeBtn = document.getElementById("closeBtn");
const copyBtn = document.getElementById("copyBtn");
const accountId = document.getElementById("accountId");

checkBtn.addEventListener("click", () => {
    const value = accountId.value.trim();
    if (!value) {
        alert("الرجاء إدخال ID الحساب أو رابط الحساب!");
        return;
    }

    // تحقق شكلي بدون API
    const exists = Math.random() > 0.3; // 70% موجود، 30% غير موجود
    if (exists) {
        dialogText.innerHTML = `✅ الحساب موجود<br>📂 المجموعات: 12<br>🛡️ الحماية: آمنة<br>🌐 النوع: شخصي<br>📛 الاسم: مثال الحساب`;
    } else {
        dialogText.innerHTML = `❌ الحساب غير موجود`;
    }

    dialog.style.display = "block";
});

// زر اغلاق الديلوج
closeBtn.addEventListener("click", () => {
    dialog.style.display = "none";
});

// زر نسخ البيانات
copyBtn.addEventListener("click", () => {
    const temp = document.createElement("textarea");
    temp.value = dialogText.innerText;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    alert("تم نسخ البيانات للحافظة!");
});