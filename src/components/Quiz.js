import React, { useState } from 'react';

function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions = [
    {
      id: 1,
      question: 'معنی کلمه "你好" چیست؟',
      options: ['خداحافظ', 'سلام', 'متشکرم', 'بله'],
      correctAnswer: 1
    },
    {
      id: 2,
      question: 'کدام گزینه عدد "سه" است؟',
      options: ['二', '四', '三', '五'],
      correctAnswer: 2
    },
    {
      id: 3,
      question: 'تلفظ صحیح "谢谢" کدام است؟',
      options: ['xiè xie', 'nǐ hǎo', 'zài jiàn', 'bú kè qì'],
      correctAnswer: 0
    },
    {
      id: 4,
      question: 'ترجمه فارسی "妈妈" چیست؟',
      options: ['پدر', 'مادر', 'برادر', 'خواهر'],
      correctAnswer: 1
    },
    {
      id: 5,
      question: 'عدد "八" به فارسی چیست؟',
      options: ['هفت', 'نه', 'هشت', 'شش'],
      correctAnswer: 2
    }
  ];

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionClick = (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setShowResult(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = (score / questions.length) * 100;
    let message = '';
    let emoji = '';
    
    if (percentage === 100) {
      message = 'عالی! همه سوالات را درست پاسخ دادید';
      emoji = '🏆';
    } else if (percentage >= 80) {
      message = 'خیلی خوب!';
      emoji = '🌟';
    } else if (percentage >= 60) {
      message = 'خوب است، اما می‌توانید بهتر شوید';
      emoji = '👍';
    } else {
      message = 'نیاز به تمرین بیشتر دارید';
      emoji = '📚';
    }

    return (
      <div className="main-content fade-in">
        <div className="quiz-container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>{emoji}</div>
          <h2 style={{ color: '#333', marginBottom: '1rem' }}>آزمون تکمیل شد!</h2>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>{message}</p>
          
          <div style={{ 
            background: '#f5f5f5', 
            padding: '2rem', 
            borderRadius: '15px',
            marginBottom: '2rem'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea' }}>
              {score} از {questions.length}
            </div>
            <div style={{ fontSize: '1.5rem', color: '#666' }}>
              {percentage}%
            </div>
          </div>

          <button 
            className="btn btn-primary"
            onClick={handleRestart}
            style={{ fontSize: '1.1rem', padding: '1rem 3rem' }}
          >
            🔄 شروع مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content fade-in">
      <div style={{ textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝 آزمون</h1>
        <p>دانش خود را محک بزنید</p>
      </div>

      <div className="quiz-container">
        {/* Progress Bar */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <span style={{ color: '#666' }}>
            سوال {currentQuestionIndex + 1} از {questions.length}
          </span>
          <span style={{ color: '#667eea', fontWeight: 'bold' }}>
            امتیاز: {score}
          </span>
        </div>

        <div style={{ 
          background: '#f0f0f0', 
          height: '8px', 
          borderRadius: '10px',
          marginBottom: '2rem',
          overflow: 'hidden'
        }}>
          <div style={{ 
            background: '#667eea',
            height: '100%',
            width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            transition: 'width 0.3s ease'
          }} />
        </div>

        {/* Question */}
        <div className="quiz-question">{currentQuestion.question}</div>

        {/* Options */}
        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => {
            let optionClass = 'quiz-option';
            
            if (showResult) {
              if (index === currentQuestion.correctAnswer) {
                optionClass += ' correct';
              } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                optionClass += ' incorrect';
              }
            } else if (selectedAnswer === index) {
              optionClass += ' selected';
            }

            return (
              <div
                key={index}
                className={optionClass}
                onClick={() => handleOptionClick(index)}
              >
                {option}
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          marginTop: '2rem'
        }}>
          {!showResult ? (
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              style={{ 
                fontSize: '1.1rem', 
                padding: '1rem 3rem',
                opacity: selectedAnswer === null ? 0.5 : 1
              }}
            >
              ثبت پاسخ
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleNext}
              style={{ fontSize: '1.1rem', padding: '1rem 3rem' }}
            >
              {currentQuestionIndex < questions.length - 1 ? 'سوال بعدی' : 'مشاهده نتایج'} →
            </button>
          )}
        </div>

        {/* Feedback */}
        {showResult && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '2rem',
            padding: '1rem',
            borderRadius: '10px',
            background: selectedAnswer === currentQuestion.correctAnswer 
              ? 'rgba(76, 175, 80, 0.1)' 
              : 'rgba(244, 67, 54, 0.1)'
          }}>
            <div style={{ 
              fontSize: '1.2rem',
              color: selectedAnswer === currentQuestion.correctAnswer 
                ? '#4CAF50' 
                : '#f44336'
            }}>
              {selectedAnswer === currentQuestion.correctAnswer 
                ? '✅ آفرین! پاسخ صحیح است' 
                : `❌ اشتباه بود. پاسخ صحیح: ${currentQuestion.options[currentQuestion.correctAnswer]}`
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;
