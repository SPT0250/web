
document.getElementById("loginForm").addEventListener("submit", async function(event) {

    // ป้องกันหน้าเว็บรีเฟรช
    event.preventDefault();

    // รับค่าจากช่องกรอกข้อมูล
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // อ่านข้อมูลสมาชิก
    const members = JSON.parse(localStorage.getItem("bookMembers")) || [];

    // ค้นหาสมาชิกจากชื่อผู้ใช้งาน
    const member = members.find(
        user => user.username.toLowerCase() === username.toLowerCase()
    );

    // ตรวจสอบว่ามีบัญชีหรือไม่
    if (!member) {
        message.style.color = "red";
        message.textContent = "ไม่พบบัญชีผู้ใช้งาน กรุณาสมัครสมาชิกก่อน";
        return;
    }

    try {

        // เข้ารหัสรหัสผ่านที่กรอกเพื่อเปรียบเทียบ
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);

        const passwordHash = Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        // ตรวจสอบรหัสผ่าน
        if (member.password !== passwordHash) {
            message.style.color = "red";
            message.textContent = "รหัสผ่านไม่ถูกต้อง";
            return;
        }

        // บันทึกสถานะผู้ใช้งาน
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("currentUser", member.username);

        message.style.color = "green";
        message.textContent = "เข้าสู่ระบบสำเร็จ";

        // ไปหน้าหลัก
        setTimeout(function() {
            window.location.href = "home.html";
        }, 1000);

    } catch (error) {
        message.style.color = "red";
        message.textContent = "เกิดข้อผิดพลาด กรุณาลองใหม่";
    }

});
