import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/icons/ChatGPT Image 3 нояб. 2025 г., 15_17_21.png"
const validCodes = ["99", "98", "91", "90", "93", "94", "95", "97", "33"];
const uzCities = [
    "Toshkent", "Samarqand", "Buxoro", "Farg‘ona", "Andijon", "Namangan", "Qashqadaryo",
    "Surxondaryo", "Jizzax", "Navoiy", "Sirdaryo", "Xorazm", "Qoraqalpog‘iston", "Toshkent viloyati"
];

function formatPhoneDisplay(digits) {
    const s = digits.slice(0, 9);
    if (!s) return "";
    let out = "(" + s.slice(0, 2) + ")";
    if (s.length > 2) out += " " + s.slice(2, 5);
    if (s.length > 5) out += " " + s.slice(5, 7);
    if (s.length > 7) out += " " + s.slice(7, 9);
    return out;
}

const EyeOpen = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const EyeClosed = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M3 3l18 18"></path>
    </svg>
);

export default function Register() {
    const [step, setStep] = useState(1);
    const [rawPhone, setRawPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [city, setCity] = useState("");
    const [notification, setNotification] = useState(null);
    const phoneRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!notification) return;
        const t = setTimeout(() => setNotification(null), 3500);
        return () => clearTimeout(t);
    }, [notification]);

    const showNotif = (msg) => setNotification(msg);

    const onPhoneChange = (e) => {
        const input = e.target.value;
        const digitsOnly = input.replace(/\D/g, "").slice(0, 9);
        setRawPhone(digitsOnly);

        setTimeout(() => {
            if (!phoneRef.current) return;
            const inputEl = phoneRef.current;
            const formatted = formatPhoneDisplay(digitsOnly);

            const prevCursor = inputEl.selectionStart || 0;
            const prevValue = inputEl.value;

            inputEl.value = formatted;

            let newCursorPos = 0;
            let digitCount = 0;

            for (let i = 0; i < formatted.length && digitCount < digitsOnly.length; i++) {
                if (/\d/.test(formatted[i])) {
                    digitCount++;
                }
                if (digitCount >= prevCursor - (prevValue.length - digitsOnly.length) + 1) {
                    newCursorPos = i;
                    break;
                }
                newCursorPos = i + 1;
            }

            if (digitCount === digitsOnly.length) {
                newCursorPos = formatted.length;
            }

            inputEl.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
    };

    const nextStep = () => setStep(s => s + 1);

    const handleRegister = (e) => {
        e.preventDefault();
        const fullPhone = "+998" + rawPhone;

        if (step === 1) {
            if (rawPhone.length !== 9) return showNotif("Telefon raqam 9 xonali bo‘lishi kerak!");
            if (!validCodes.includes(rawPhone.slice(0, 2))) return showNotif("Telefon kodi noto‘g‘ri!");
            return nextStep();
        }

        if (step === 2) {
            if (password.length !== 6) return showNotif("Parol 6 ta belgi bo‘lishi kerak!");
            if (password !== confirm) return showNotif("Parollar mos emas!");
            return nextStep();
        }

        if (step === 3) {
            if (!name.trim()) return showNotif("Ism va familiya bo‘sh bo‘lishi mumkin emas!");
            return nextStep();
        }

        if (step === 4) {
            if (!age || age < 6 || age > 100) return showNotif("Yoshingiz 6-100 oralig‘ida bo‘lishi kerak!");
            if (!city) return showNotif("Shahar tanlanmagan!");

            const users = JSON.parse(localStorage.getItem("users")) || [];
            if (users.find(u => u.phone === fullPhone)) {
                showNotif("Bu raqam allaqachon ro‘yxatdan o‘tgan!");
                setTimeout(() => navigate("/login"), 1800);
                return;
            }

            users.push({ phone: fullPhone, password, name, age: Number(age), city });
            localStorage.setItem("users", JSON.stringify(users));
            setTimeout(() => navigate("/home"), 1800);
        }
    };

    return (
        <div className="auth-page">
            {notification && (
                <div className="notification">
                    <div className="notification-text">{notification}</div>
                    <button className="notification-close" onClick={() => setNotification(null)}>×</button>
                </div>
            )}
            <div className="auth-card">
            <img className="img1" width={100} src={Logo} alt="" />
                <h2>Ro‘yxatdan o‘tish</h2>

                <form onSubmit={handleRegister} className="auth-form">
                    {step === 1 && (
                        <>
                            <label className="label">Telefon raqam</label>
                            <div className="phone-row">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Uzbekistan.svg" alt="UZ" className="uz-flag" />
                                <span className="prefix">+998</span>
                                <input
                                    ref={phoneRef}
                                    type="tel"
                                    className="tel-nomer"
                                    placeholder="(XX) XXX XX XX"
                                    value={formatPhoneDisplay(rawPhone)}
                                    onChange={onPhoneChange}
                                    maxLength={15}
                                    autoComplete="tel"
                                />
                            </div>
                            <button type="submit" className="primary-btn" disabled={rawPhone.length !== 9}>
                                Keyingi
                            </button>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <label className="label">Parol (6 ta belgi)</label>
                            <div className="password-row">
                                <input
                                    type={showPass ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (val.length <= 6) setPassword(val);
                                    }}
                                    maxLength={6}
                                    required
                                />
                                <button type="button" className="eye-btn" onClick={() => setShowPass(s => !s)}>
                                    {showPass ? <EyeClosed /> : <EyeOpen />}
                                </button>
                            </div>

                            <label className="label">Parolni tasdiqlang</label>
                            <div className="password-row">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    value={confirm}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (val.length <= 6) setConfirm(val);
                                    }}
                                    maxLength={6}
                                    required
                                />
                                <button type="button" className="eye-btn" onClick={() => setShowConfirm(s => !s)}>
                                    {showConfirm ? <EyeClosed /> : <EyeOpen />}
                                </button>
                            </div>

                            <button type="submit" className="primary-btn" disabled={password.length !== 6 || password !== confirm}>
                                Keyingi
                            </button>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <label className="label">Ism va familiya</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ism Familiya"
                                autoFocus
                            />
                            <button type="submit" className="primary-btn" disabled={!name.trim()}>
                                Keyingi
                            </button>
                        </>
                    )}

                    {step === 4 && (
                        <>
                            <label className="label">Yosh</label>
                            <input
                                type="number"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                placeholder="Yosh"
                                min={6}
                                max={100}
                                autoFocus
                            />
                            <label className="label">Shahar</label>
                            <select value={city} onChange={(e) => setCity(e.target.value)}>
                                <option value="">Tanlang</option>
                                {uzCities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <button type="submit" className="primary-btn" disabled={!age || !city}>
                                Ro‘yxatdan o‘tish
                            </button>
                            <p className="small">
                                Akkaunt bormi? <span className="link" onClick={() => navigate("/login")}>Kirish</span>
                            </p>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
}