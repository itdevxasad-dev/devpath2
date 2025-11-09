import React, { useState } from "react";

const coursesData = [
  { id: 1, title: "Frontend Dasturlash", mentor: "Ali", img: "https://via.placeholder.com/300x180" },
  { id: 2, title: "Ingliz Tili", mentor: "Nodir", img: "https://via.placeholder.com/300x180" },
  { id: 3, title: "Graphic Design", mentor: "Madina", img: "https://via.placeholder.com/300x180" },
  { id: 4, title: "Backend Dasturlash", mentor: "Sanjar", img: "https://via.placeholder.com/300x180" },
  { id: 5, title: "Data Science", mentor: "Dilshod", img: "https://via.placeholder.com/300x180" },
  { id: 6, title: "UI/UX Design", mentor: "Sardor", img: "https://via.placeholder.com/300x180" },
];

function App() {
  const [showAll, setShowAll] = useState(false);

  const displayedCourses = showAll ? coursesData : coursesData.slice(0, 3);

  return (
    <div className="app">

      <header className="hero">
        <div className="hero-text">
          <h1>O'z bilimingizni oshiring onlayn kurslar bilan</h1>
          <p>IT, Ingliz tili, Dizayn va boshqa kurslar bilan o'zingizni rivojlantiring.</p>
          <button className="btn-primary">Kurslarni ko'rish</button>
        </div>
        <div className="hero-image">
          <img src="https://via.placeholder.com/500x350" alt="Online Learning" />
        </div>
      </header>

      <section className="courses">
        <h2>Populyar kurslar</h2>
        <div className="courses-grid">
          {displayedCourses.map(course => (
            <div className="course-card" key={course.id}>
              <img src={course.img} alt={course.title} />
              <h3>{course.title}</h3>
              <p>Ustoz: {course.mentor}</p>
              <button className="btn-secondary">Ko'proq ma'lumot</button>
            </div>
          ))}
        </div>
        <button className="btn-show" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Kamroq kurslar" : "Barchasini ko'rish"}
        </button>
      </section>

      <section className="benefits">
        <h2>Nega biz?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">🎓 Sertifikatlar</div>
          <div className="benefit-card">👨‍🏫 Tajribali ustozlar</div>
          <div className="benefit-card">💻 Onlayn o'qish</div>
          <div className="benefit-card">📱 Har joyda qo'llab-quvvatlash</div>
        </div>
      </section>

      <section className="testimonial">
        <h2>Foydalanuvchi fikrlari</h2>
        <div className="testimonial-card">
          <p>"Bu kurslar menga katta yordam berdi, hozir men IT sohasida ishlayapman!"</p>
          <span>- Javohir</span>
        </div>
      </section>

    </div>
  );
}

export default App;
