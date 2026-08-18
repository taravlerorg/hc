import React from 'react';

function Profile() {
  const userStats = {
    name: 'کاربر مهمان',
    level: 'مبتدی',
    xp: 450,
    xpToNextLevel: 1000,
    lessonsCompleted: 2,
    wordsLearned: 35,
    quizScore: 85,
    streak: 5,
    joinDate: '۱۴۰۳/۰۱/۱۵',
    lastActive: 'امروز'
  };

  const achievements = [
    { id: 1, title: 'اولین قدم', icon: '🎯', unlocked: true, description: 'تکمیل اولین درس' },
    { id: 2, title: 'یادگیرنده مشتاق', icon: '📚', unlocked: true, description: 'تکمیل ۵ درس' },
    { id: 3, title: 'استاد واژگان', icon: '🏆', unlocked: false, description: 'یادگیری ۵۰ کلمه' },
    { id: 4, title: 'کوئیز مستر', icon: '⭐', unlocked: false, description: 'پاسخ صحیح به ۲۰ سوال' },
    { id: 5, title: 'هفته طلایی', icon: '🔥', unlocked: true, description: '۷ روز متوالی' },
    { id: 6, title: 'ماه کامل', icon: '💎', unlocked: false, description: '۳۰ روز متوالی' }
  ];

  const weeklyActivity = [
    { day: 'شنبه', minutes: 30, completed: true },
    { day: 'یکشنبه', minutes: 45, completed: true },
    { day: 'دوشنبه', minutes: 20, completed: true },
    { day: 'سه‌شنبه', minutes: 60, completed: true },
    { day: 'چهارشنبه', minutes: 15, completed: true },
    { day: 'پنجشنبه', minutes: 0, completed: false },
    { day: 'جمعه', minutes: 0, completed: false }
  ];

  return (
    <div className="main-content fade-in">
      {/* Profile Header */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <div style={{ 
          width: '100px', 
          height: '100px', 
          borderRadius: '50%', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          color: 'white'
        }}>
          👤
        </div>
        <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>{userStats.name}</h2>
        <div style={{ 
          background: '#667eea', 
          color: 'white', 
          padding: '0.25rem 1rem', 
          borderRadius: '15px',
          display: 'inline-block',
          marginBottom: '1rem'
        }}>
          {userStats.level}
        </div>
        
        {/* XP Progress */}
        <div style={{ maxWidth: '300px', margin: '1rem auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ color: '#666' }}>امتیاز تجربه</span>
            <span style={{ color: '#667eea', fontWeight: 'bold' }}>
              {userStats.xp} / {userStats.xpToNextLevel}
            </span>
          </div>
          <div style={{ 
            background: '#f0f0f0', 
            borderRadius: '10px', 
            height: '10px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              height: '100%',
              width: `${(userStats.xp / userStats.xpToNextLevel) * 100}%`,
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{ 
          background: 'rgba(255,255,255,0.95)', 
          padding: '1.5rem', 
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📚</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
            {userStats.lessonsCompleted}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>دروس تکمیل شده</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.95)', 
          padding: '1.5rem', 
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
            {userStats.wordsLearned}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>کلمات یاد گرفته</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.95)', 
          padding: '1.5rem', 
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔥</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
            {userStats.streak}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>روز متوالی</div>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.95)', 
          padding: '1.5rem', 
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⭐</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
            {userStats.quizScore}%
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>میانگین آزمون</div>
        </div>
      </div>

      {/* Weekly Activity */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ color: '#333', marginBottom: '1.5rem' }}>📊 فعالیت هفتگی</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
          {weeklyActivity.map((day, index) => (
            <div key={index} style={{ textAlign: 'center' }}>
              <div style={{ 
                height: '100px', 
                background: day.completed 
                  ? 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)' 
                  : '#f0f0f0',
                borderRadius: '10px 10px 5px 5px',
                marginBottom: '0.5rem',
                opacity: day.completed ? 1 : 0.3
              }} />
              <div style={{ fontSize: '0.8rem', color: '#666' }}>{day.day}</div>
              <div style={{ fontSize: '0.7rem', color: '#999' }}>{day.minutes} دقیقه</div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ color: '#333', marginBottom: '1.5rem' }}>🏅 دستاوردها</h3>
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">
                {achievement.icon}
              </div>
              <div className="achievement-title">{achievement.title}</div>
              <div className="achievement-description">{achievement.description}</div>
              {!achievement.unlocked && (
                <div style={{ 
                  marginTop: '0.5rem', 
                  fontSize: '0.8rem', 
                  color: '#999' 
                }}>
                  🔒 قفل است
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem'
      }}>
        <h3 style={{ color: '#333', marginBottom: '1.5rem' }}>⚙️ تنظیمات</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>🔔 اعلان‌ها</span>
            <span>✓</span>
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>🌙 حالت شب</span>
            <span> خاموش</span>
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>🔊 صدا</span>
            <span> روشن</span>
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>📱 اشتراک‌گذاری پیشرفت</span>
            <span>→</span>
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>❓ راهنما و پشتیبانی</span>
            <span>→</span>
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
            <span>ℹ️ درباره برنامه</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* App Info */}
      <div style={{ 
        textAlign: 'center', 
        padding: '2rem', 
        color: 'rgba(255,255,255,0.8)' 
      }}>
        <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>چینی بیاموز 🇨🇳</div>
        <div style={{ fontSize: '0.9rem' }}>نسخه ۱.۰.۰</div>
        <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
          ساخته شده با ❤️ برای فارسی زبانان
        </div>
      </div>
    </div>
  );
}

export default Profile;
