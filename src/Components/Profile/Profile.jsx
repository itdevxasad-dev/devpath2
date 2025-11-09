import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VILOYATLAR = ["Toshkent", "Samarqand", "Buxoro", "Andijon", "Farg‘ona", "Namangan", "Qashqadaryo", "Surxondaryo", "Jizzax", "Sirdaryo", "Navoiy", "Xorazm", "Qoraqalpog‘iston"];

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({});
    const [newPassword, setNewPassword] = useState("");
    const [showPasswordChange, setShowPasswordChange] = useState(false);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser || !localStorage.getItem("isLoggedIn")) {
            navigate("/login");
            return;
        }

        const devices = JSON.parse(localStorage.getItem("devices") || "[]");
        const deviceId = currentUser.deviceId;
        if (!devices.includes(deviceId)) {
            alert("Bu qurilmadan kirish taqiqlangan! (Faqat 2 ta qurilma)");
            localStorage.clear();
            navigate("/login");
            return;
        }

        setUser(currentUser);
        setEditData({
            firstName: currentUser.firstName,
            lastName: currentUser.lastName,
            age: currentUser.age,
            region: currentUser.region
        });
    }, [navigate]);

    const handleSave = () => {
        if (!editData.firstName || !editData.lastName || !editData.age || !editData.region) {
            alert("Barcha maydonlarni to‘ldiring!");
            return;
        }

        const fullPhone = user.phone;
        let users = JSON.parse(localStorage.getItem("users") || "{}");
        users[fullPhone] = { ...users[fullPhone], ...editData };
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify({ ...user, ...editData }));

        setUser({ ...user, ...editData });
        setIsEditing(false);
    };

    const handlePasswordChange = () => {
        if (newPassword.length !== 6 || !/^\d+$/.test(newPassword)) {
            alert("Yangi parol 6 ta raqam bo‘lishi kerak!");
            return;
        }

        const fullPhone = user.phone;
        let users = JSON.parse(localStorage.getItem("users") || "{}");
        users[fullPhone].password = newPassword;
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify({ ...user, password: newPassword }));

        alert("Parol muvaffaqiyatli o‘zgartirildi!");
        setNewPassword("");
        setShowPasswordChange(false);
    };

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    if (!user) return null;

    return (
        <div className="mohirdev-profile">
            <div className="profile-header">
                <div className="profile-avatar-circle">
                    <span className="avatar-initials">
                        {user.firstName[0]}{user.lastName[0]}
                    </span>
                </div>
                <h1 className="profile-name">{user.firstName} {user.lastName}</h1>
            </div>

            <div className="profile-info-section">
                <div className="info-card">
                    <div className="info-label">Telefon raqam</div>
                    <div className="info-value phone">{user.phone}</div>
                </div>

                {isEditing ? (
                    <div className="edit Card">
                        <input value={editData.firstName} onChange={(e) => setEditData({ ...editData, firstName: e.target.value })} placeholder="Ism" />
                        <input value={editData.lastName} onChange={(e) => setEditData({ ...editData, lastName: e.target.value })} placeholder="Familiya" />
                        <input type="number" value={editData.age} onChange={(e) => setEditData({ ...editData, age: e.target.value })} placeholder="Yosh" />
                        <select value={editData.region} onChange={(e) => setEditData({ ...editData, region: e.target.value })}>
                            <option value="">Viloyat</option>
                            {VILOYATLAR.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <button onClick={handleSave} className="btn-primary">Saqlash</button>
                        <button onClick={() => setIsEditing(false)} className="btn-back">Bekor qilish</button>
                    </div>
                ) : (
                    <>
                        <div className="info-card">
                            <div className="info-label">Yosh</div>
                            <div className="info-value">{user.age}</div>
                        </div>
                        <div className="info-card">
                            <div className="info-label">Jins</div>
                            <div className="info-value">{user.gender === "male" ? "Erkak" : "Ayol"}</div>
                        </div>
                        <div className="info-card">
                            <div className="info-label">Viloyat</div>
                            <div className="info-value">{user.region}</div>
                        </div>

                        <button onClick={() => setIsEditing(true)} className="edit-profile-btn">
                            Ma'lumotlarni o'zgartirish
                        </button>

                        <button onClick={() => setShowPasswordChange(true)} className="change-password-btn">
                            Parolni o'zgartirish
                        </button>
                    </>
                )}

                {showPasswordChange && (
                    <div className="password-change">
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value.slice(0, 6).replace(/\D/g, ""))}
                            placeholder="Yangi parol (6 raqam)"
                            maxLength={6}
                        />
                        <button onClick={handlePasswordChange} className="btn-primary">O'zgartirish</button>
                        <button onClick={() => setShowPasswordChange(false)} className="btn-back">Bekor</button>
                    </div>
                )}
            </div>

            <button onClick={handleLogout} className="logout-btn-full">Chiqish</button>
        </div>
    );
};

export default Profile;