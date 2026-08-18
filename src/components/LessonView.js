import React, { useState } from 'react';

function LessonView({ lesson, onBack }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(true);

  // Sample words for the lesson (in a real app, this would come from props/lesson)
  const words = lesson?.words || [
    {
      chinese: '你好',
      pinyin: 'nǐ hǎo',
      persian: 'سلام'
    },
    {
      chinese: '好',
      pinyin: 'hǎo',
      persian: 'خوب'
    },
    {
      chinese: '谢谢',
      pinyin: 'xiè xie',
      persian: 'متشکرم'
    }
  ];

  const currentWord = words[currentWordIndex];

  const handleNext = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1);
    }
  };

  const speakWord = () => {
    // In a real app, this would use Web Speech API or audio files
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.chinese);
      utterance.lang = 'zh-CN';
      speechSynthesis.speak(utterance);
    } else {
      alert('مرورگر شما از پخش صدا پشتیبانی نمی‌کند');
    }
  };

  if (!lesson) {
    return null;
  }

  return (
    <div className="main-content fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <button 
          className="btn btn-secondary"
          onClick={onBack}
          style={{ color: 'white', background: 'rgba(255,255,255,0.2)' }}
        >
          ← بازگشت
        </button>
      </div>

      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: lesson.color, marginBottom: '0.5rem' }}>
            {lesson.icon} {lesson.title}
          </h1>
          <p style={{ color: '#666' }}>{lesson.description}</p>
        </div>

        {/* Word Card */}
        <div className="word-card">
          <div className="chinese-character">{currentWord.chinese}</div>
          <div className="pinyin">{currentWord.pinyin}</div>
          {showTranslation && (
            <div className="persian-meaning">{currentWord.persian}</div>
          )}
          
          <button 
            className="audio-button"
            onClick={speakWord}
          >
            🔊 پخش تلفظ
          </button>
        </div>

        {/* Navigation */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '2rem'
        }}>
          <button 
            className="btn btn-secondary"
            onClick={handlePrev}
            disabled={currentWordIndex === 0}
            style={{ opacity: currentWordIndex === 0 ? 0.5 : 1 }}
          >
            ← قبلی
          </button>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
              {currentWordIndex + 1} از {words.length}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>
              کلمه
            </div>
          </div>
          
          <button 
            className="btn btn-primary"
            onClick={handleNext}
            disabled={currentWordIndex === words.length - 1}
            style={{ opacity: currentWordIndex === words.length - 1 ? 0.5 : 1 }}
          >
            بعدی →
          </button>
        </div>

        {/* Progress Dots */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '0.5rem',
          marginTop: '2rem'
        }}>
          {words.map((_, index) => (
            <div
              key={index}
              style={{
                width: index === currentWordIndex ? '30px' : '10px',
                height: '10px',
                borderRadius: '5px',
                background: index === currentWordIndex ? lesson.color : '#e0e0e0',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Practice Section */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>📝 تمرین نوشتن</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          سعی کنید کاراکتر چینی را با دنبال کردن ترتیب خطوط بنویسید
        </p>
        <div style={{ 
          border: '2px dashed #ccc', 
          borderRadius: '10px', 
          padding: '2rem',
          textAlign: 'center',
          fontSize: '4rem',
          color: '#999'
        }}>
          {currentWord.chinese}
        </div>
        <div style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
          ترتیب خطوط: {currentWord.strokes?.join(' → ') || 'N/A'}
        </div>
      </div>

      {/* Phrases Section */}
      {lesson.phrases && lesson.phrases.length > 0 && (
        <div style={{ 
          background: 'rgba(255,255,255,0.95)', 
          borderRadius: '15px', 
          padding: '2rem'
        }}>
          <h2 style={{ marginBottom: '1rem', color: '#333' }}>💬 عبارات کاربردی</h2>
          {lesson.phrases.map((phrase, index) => (
            <div 
              key={index}
              style={{ 
                background: '#f5f5f5', 
                padding: '1rem', 
                borderRadius: '10px',
                marginBottom: '1rem'
              }}
            >
              <div style={{ fontSize: '1.5rem', color: '#333', marginBottom: '0.5rem' }}>
                {phrase.chinese}
              </div>
              <div style={{ color: '#667eea', marginBottom: '0.5rem', direction: 'ltr' }}>
                {phrase.pinyin}
              </div>
              <div style={{ color: '#666' }}>
                {phrase.persian}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LessonView;
