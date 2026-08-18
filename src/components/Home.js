import React, { useState } from 'react';

function Home({ onSelectLesson }) {
  const [userStats] = useState({
    lessonsCompleted: 2,
    wordsLearned: 35,
    streak: 5,
    totalPoints: 450
  });

  const lessonsData = [
    {
      id: 1,
      title: 'سلام و احوالپرسی',
      titleFa: 'سلام و احوال‌پرسی',
      description: 'یاد بگیرید چگونه سلام کنید و احوالپرسی نمایید',
      level: 'مبتدی',
      color: '#4CAF50',
      icon: '👋',
      progress: 100,
      wordCount: 5
    },
    {
      id: 2,
      title: 'اعداد',
      titleFa: 'اعداد و ارقام',
      description: 'یادگیری اعداد از ۱ تا ۱۰',
      level: 'مبتدی',
      color: '#2196F3',
      icon: '🔢',
      progress: 80,
      wordCount: 10
    },
    {
      id: 3,
      title: 'خانواده',
      titleFa: 'اعضای خانواده',
      description: 'یادگیری اسامی اعضای خانواده',
      level: 'مبتدی',
      color: '#FF9800',
      icon: '👨‍👩‍👧‍👦',
      progress: 0,
      wordCount: 7
    },
    {
      id: 4,
      title: 'رنگ‌ها',
      titleFa: 'رنگ‌ها',
      description: 'یادگیری نام رنگ‌های مختلف',
      level: 'مبتدی',
      color: '#E91E63',
      icon: '🎨',
      progress: 0,
      wordCount: 8
    },
    {
      id: 5,
      title: 'غذا و نوشیدنی',
      titleFa: 'غذا و نوشیدنی',
      description: 'واژگان مربوط به غذا و رستوران',
      level: 'متوسط',
      color: '#9C27B0',
      icon: '🍜',
      progress: 0,
      wordCount: 12
    },
    {
      id: 6,
      title: 'سفر و حمل و نقل',
      titleFa: 'سفر و حمل و نقل',
      description: 'عبارات کاربردی برای سفر',
      level: 'متوسط',
      color: '#00BCD4',
      icon: '✈️',
      progress: 0,
      wordCount: 10
    }
  ];

  return (
    <div className="main-content fade-in">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'white', fontSize: '2rem', marginBottom: '0.5rem' }}>
          چینی بیاموز 🇨🇳
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem' }}>
          یادگیری زبان چینی ماندارین برای فارسی زبانان
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          backdropFilter: 'blur(10px)',
          padding: '1rem', 
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📚</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{userStats.lessonsCompleted}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>دروس تکمیل شده</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          backdropFilter: 'blur(10px)',
          padding: '1rem', 
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{userStats.wordsLearned}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>کلمات یاد گرفته</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          backdropFilter: 'blur(10px)',
          padding: '1rem', 
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔥</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{userStats.streak}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>روز متوالی</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          backdropFilter: 'blur(10px)',
          padding: '1rem', 
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⭐</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{userStats.totalPoints}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>امتیاز کل</div>
        </div>
      </div>

      {/* Lessons Grid */}
      <h2 style={{ color: 'white', marginBottom: '1rem' }}>دروس</h2>
      <div className="lessons-grid">
        {lessonsData.map((lesson) => (
          <div 
            key={lesson.id} 
            className="lesson-card"
            onClick={() => onSelectLesson(lesson)}
          >
            <div className="lesson-header">
              <div 
                className="lesson-icon"
                style={{ background: lesson.color }}
              >
                {lesson.icon}
              </div>
              <span className="lesson-level">{lesson.level}</span>
            </div>
            <h3 className="lesson-title">{lesson.title}</h3>
            <p className="lesson-description">{lesson.description}</p>
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
              {lesson.wordCount} کلمه
            </div>
            <div className="lesson-progress">
              <div 
                className="progress-bar"
                style={{ 
                  width: `${lesson.progress}%`,
                  background: lesson.color 
                }}
              />
            </div>
            <div style={{ 
              marginTop: '0.5rem', 
              fontSize: '0.8rem', 
              color: '#999',
              textAlign: 'left'
            }}>
              {lesson.progress}% تکمیل شده
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
