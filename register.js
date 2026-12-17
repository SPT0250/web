
document.getElementById("registerForm").addEventListener("submit", async function(event) {

    // ป้องกันหน้าเว็บรีเฟรช
    event.preventDefault();

    // รับค่าจากช่องกรอกข้อมูล
    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    // ตรวจสอบว่ารหัสผ่านตรงกันหรือไม่
    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "รหัสผ่านไม่ตรงกัน";
        return;
    }

    // ตรวจสอบความยาวรหัสผ่าน
    if (password.length < 8) {
        message.style.color = "red";
        message.textContent = "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
        return;
    }

    // อ่านข้อมูลสมาชิกเดิม
    let members = JSON.parse(localStorage.getItem("bookMembers")) || [];

    // ตรวจสอบชื่อผู้ใช้งานซ้ำ
    const duplicateUsername = members.some(
        member => member.username.toLowerCase() === username.toLowerCase()
    );

    if (duplicateUsername) {
        message.style.color = "red";
        message.textContent = "ชื่อผู้ใช้งานนี้ถูกใช้แล้ว";
        return;
    }

    // ตรวจสอบอีเมลซ้ำ
    const duplicateEmail = members.some(
        member => member.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicateEmail) {
        message.style.color = "red";
        message.textContent = "อีเมลนี้ถูกใช้แล้ว";
        return;
    }

    try {

        // เข้ารหัสรหัสผ่านด้วย SHA-256
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);

        const passwordHash = Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        // สร้างข้อมูลสมาชิกใหม่
        const newMember = {
            id: Date.now(),
            fullname: fullname,
            username: username,
            email: email,
            password: passwordHash,
            role: "member"
        };

        // เพิ่มสมาชิกใหม่
        members.push(newMember);

        // บันทึกข้อมูล
        localStorage.setItem("bookMembers", JSON.stringify(members));

        message.style.color = "green";
        message.textContent = "สมัครสมาชิกสำเร็จ! กำลังไปหน้าเข้าสู่ระบบ";

        // กลับไปหน้า Login
        setTimeout(function() {
            window.location.href = "index.html";
        }, 1500);

    } catch (error) {
        message.style.color = "red";
        message.textContent = "ไม่สามารถสมัครสมาชิกได้ กรุณาลองใหม่";
    }

});
