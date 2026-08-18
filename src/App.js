import React, { useState } from 'react';
import Home from './components/Home';
import LessonView from './components/LessonView';
import Quiz from './components/Quiz';
import Tones from './components/Tones';
import Profile from './components/Profile';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLesson, setSelectedLesson] = useState(null);

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentPage('lesson');
  };

  const handleBackToHome = () => {
    setSelectedLesson(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onSelectLesson={handleSelectLesson} />;
      case 'lesson':
        return <LessonView lesson={selectedLesson} onBack={handleBackToHome} />;
      case 'quiz':
        return <Quiz />;
      case 'tones':
        return <Tones />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onSelectLesson={handleSelectLesson} />;
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span>🇨🇳</span>
            <span>چینی بیاموز</span>
          </div>
          <div className="user-stats">
            <div className="stat-badge">
              <span>🔥</span>
              <span>۵ روز</span>
            </div>
            <div className="stat-badge">
              <span>⭐</span>
              <span>۴۵۰</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <a 
          href="#home" 
          className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('home');
          }}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">خانه</span>
        </a>
        
        <a 
          href="#lessons" 
          className={`nav-item ${currentPage === 'lesson' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('home');
          }}
        >
          <span className="nav-icon">📚</span>
          <span className="nav-label">دروس</span>
        </a>
        
        <a 
          href="#quiz" 
          className={`nav-item ${currentPage === 'quiz' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('quiz');
          }}
        >
          <span className="nav-icon">📝</span>
          <span className="nav-label">آزمون</span>
        </a>
        
        <a 
          href="#tones" 
          className={`nav-item ${currentPage === 'tones' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('tones');
          }}
        >
          <span className="nav-icon">🎵</span>
          <span className="nav-label">تن‌ها</span>
        </a>
        
        <a 
          href="#profile" 
          className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('profile');
          }}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">پروفایل</span>
        </a>
      </nav>
    </div>
  );
}

export default App;
