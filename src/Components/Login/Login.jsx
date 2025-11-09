import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/icons/ChatGPT Image 3 нояб. 2025 г., 15_17_21.pngnpm "
const validCodes = ["99", "98", "91", "90", "93", "94", "95", "97", "33"];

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

export default function Login() {
  const [rawPhone, setRawPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [notification, setNotification] = useState(null);
  const phoneRef = useRef(null);
  const pwdRef = useRef(null);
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

      const prevCursor = inputEl.selectionStart;
      const prevValue = inputEl.value;

      inputEl.value = formatted;

      let newCursorPos = 0;
      let digitIndex = 0;

      for (let i = 0; i < formatted.length && digitIndex < digitsOnly.length; i++) {
        if (/\d/.test(formatted[i])) {
          digitIndex++;
        }
        if (digitIndex > prevCursor - (prevValue.length - digitsOnly.length)) {
          newCursorPos = i;
          break;
        }
        newCursorPos = i + 1;
      }

      if (digitIndex === digitsOnly.length) {
        newCursorPos = formatted.length;
      }

      inputEl.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const fullPhone = "+998" + rawPhone;

    if (rawPhone.length !== 9) return showNotif("Telefon raqam 9 xonali bo‘lishi kerak!");
    if (!validCodes.includes(rawPhone.slice(0, 2))) return showNotif("Telefon kodi noto‘g‘ri!");
    if (password.length !== 6) return showNotif("Parol 6 ta belgi bo‘lishi kerak!");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.phone === fullPhone);
    if (!user) return showNotif("Bu raqam ro‘yxatdan o‘tmagan!");
    if (user.password !== password) return showNotif("Parol noto‘g‘ri!");

    localStorage.setItem("currentUser", JSON.stringify(user));
    setTimeout(() => navigate("/home"), 1500);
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
        <h2>Tizimga kirish</h2>

        <form onSubmit={handleLogin} className="auth-form">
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

          <label className="label">Parol (6 ta belgi)</label>
          <div className="password-row">
            <input
              ref={pwdRef}
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => {
                const val = e.target.value;
                if (val.length <= 6) setPassword(val);
              }}
              maxLength={6}
              minLength={6}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => {
                setShowPass(s => !s);
                setTimeout(() => pwdRef.current?.focus(), 0);
              }}
              onMouseDown={(e) => e.preventDefault()}
              aria-label={showPass ? "Parolni yashirish" : "Parolni ko‘rsatish"}
            >
              {showPass ? <EyeClosed /> : <EyeOpen />}
            </button>
          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={rawPhone.length !== 9 || password.length !== 6}
          >
            Kirish
          </button>

          <p className="small">
            Akkaunt yo‘qmi? <span className="link" onClick={() => navigate("/register")}>Ro‘yxatdan o‘tish</span>
          </p>
        </form>
      </div>
    </div>
  );
}