import React, { useState } from "react";

const testimonialsData = [
  {
    id: 1,
    text: "Bu platforma menga katta yordam berdi. Hozir IT sohasida ishlayapman!",
    author: "— Javohir",
  },
  {
    id: 2,
    text: "Darslar juda tushunarli va amaliy misollar bilan to‘ldirilgan!",
    author: "— Dilnoza",
  },
  {
    id: 3,
    text: "Mentorlar juda yordamchi, savollarga tez javob berishadi!",
    author: "— Sardor",
  },
  {
    id: 4,
    text: "Men kursni tugatdim va hozir freelancerman.",
    author: "— Umid",
  },
];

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
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">DevPath</h1>
            <p className="hero-subtitle">
              Pullik kurslarni <span className="highlight">bepul</span> o‘rganing. Barcha bilimlar bir joyda.
            </p>
            <button className="hero-btn">Kurslarni ko‘rish</button>
          </div>
          <div className="hero-decoration">
            <div className="circle c1"></div>
            <div className="circle c2"></div>
            <div className="circle c3"></div>
          </div>
        </div>
      </section>

      <section className="courses">
        <div className="container">
          <h2>Populyar kurslar</h2>
          <div className="courses-grid">
            {displayedCourses.map((course) => (
              <div className="course-card" key={course.id}>
                <img src={course.img} alt={course.title} />
                <h3>{course.title}</h3>
                <p>Ustoz: {course.mentor}</p>
                <button className="btn-outline">Ko‘proq</button>
              </div>
            ))}
          </div>
          <button className="btn-show-more" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Kamroq ko‘rish" : "Barchasini ko‘rish"}
          </button>
        </div>
      </section>

      <section className="benefits">
        <div className="container">
          <h2>Nega biz?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">Sertifikatlar</div>
            <div className="benefit-item">Tajribali ustozlar</div>
            <div className="benefit-item">Onlayn o‘qish</div>
            <div className="benefit-item">24/7 qo‘llab-quvvatlash</div>
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className="container">
          <h2>Foydalanuvchi fikrlari</h2>

          <div className="testimonial-list">
            {(showAll ? testimonialsData : testimonialsData.slice(0, 1)).map(
              (item) => (
                <div className="testimonial-card" key={item.id}>
                  <p>"{item.text}"</p>
                  <span>{item.author}</span>
                </div>
              )
            )}
          </div>

          <button className="see-more" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Yopish" : "Barchasini ko‘rish"}
          </button>
        </div>
      </section>


    </div>
  );
}

export default App;