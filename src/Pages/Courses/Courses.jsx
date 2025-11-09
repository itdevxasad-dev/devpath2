import React, { useState } from 'react';

function Courses() {
  const [activeCourse, setActiveCourse] = useState('');

  const courses = [
    'Barchasi',
    'Frontend',
    'Backend',
    'Full Stack',
    'App Mobile',
    'Ingliz Tili',
    'Rus Tili'
  ];

  const courseContent = {
    Barchasi: {
      id:1,
      title: 'Barchasi',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuISWOuic3Pd7dmDSxqnKGjjjZOWLk9juZpQ&s',
      description: 'Barcha kurslar ro‘yxati.',
      teacher: 'Turli ustozlar'
    },
    Frontend: {
      id:2,
      title: 'Frontend',
      img: 'https://via.placeholder.com/150/007bff/ffffff',
      description: 'HTML, CSS, JavaScript, React.',
      teacher: 'John Doe'
    },
    Backend: {
      id:3,
      title: 'Backend',
      img: 'https://via.placeholder.com/150/28a745/ffffff',
      description: 'Node.js, Express, MongoDB.',
      teacher: 'Jane Smith'
    },
    'App Mobile': {
      id:4,
      title: 'App Mobile',
      img: 'https://via.placeholder.com/150/ffc107/ffffff',
      description: 'React Native, Flutter.',
      teacher: 'Alex Johnson'
    },
    'Ingliz Tili': {
      id:5,
      title: 'Ingliz Tili',
      img: 'https://via.placeholder.com/150/17a2b8/ffffff',
      description: 'Grammar, Speaking, Writing.',
      teacher: 'Emily Brown'
    },
    'Rus Tili': {
      id:6, 
      title: 'Rus Tili',
      img: 'https://via.placeholder.com/150/6f42c1/ffffff',
      description: 'Grammar, Speaking, Writing.',
      teacher: 'Ivan Ivanov'
    }
  };

  return (
    <div className="container">
      <div className="Kurslar-catalog">
        {courses.map((course) => (
          <button
            key={course}
            className={`course-btn ${activeCourse === course ? 'active' : ''}`}
            onClick={() => setActiveCourse(course)}
          >
            {course}
          </button>
        ))}
      </div>

      {activeCourse && (
        <div className="course-content">
          <img src={courseContent[activeCourse].img} alt={activeCourse} />
          <h3>{courseContent[activeCourse].title}</h3>
          <p><strong>Ustoz:</strong> {courseContent[activeCourse].teacher}</p>
          <p>{courseContent[activeCourse].description}</p>
        </div>
      )}
    </div>
  );
}

export default Courses;
