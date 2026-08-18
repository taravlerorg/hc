import React from 'react';

function Tones() {
  const tonesData = [
    {
      id: 1,
      name: 'تن اول',
      nameEn: 'First Tone',
      symbol: '¯',
      description: 'صدای بالا و ثابت - مانند وقتی که آواز می‌خوانید',
      example: 'mā (妈)',
      exampleMeaning: 'مادر',
      color: '#FF6B6B',
      icon: '➡️'
    },
    {
      id: 2,
      name: 'تن دوم',
      nameEn: 'Second Tone',
      symbol: '´',
      description: 'صدای صعودی - مانند وقتی که سوال می‌پرسید',
      example: 'má (麻)',
      exampleMeaning: 'کتان',
      color: '#4ECDC4',
      icon: '↗️'
    },
    {
      id: 3,
      name: 'تن سوم',
      nameEn: 'Third Tone',
      symbol: 'ˇ',
      description: 'صدای نزولی-صعودی - ابتدا پایین سپس بالا',
      example: 'mǎ (马)',
      exampleMeaning: 'اسب',
      color: '#45B7D1',
      icon: '↘️↗️'
    },
    {
      id: 4,
      name: 'تن چهارم',
      nameEn: 'Fourth Tone',
      symbol: '`',
      description: 'صدای نزولی قاطع - مانند دستور دادن',
      example: 'mà (骂)',
      exampleMeaning: 'سرزنش کردن',
      color: '#96CEB4',
      icon: '↘️'
    },
    {
      id: 5,
      name: 'تن خنثی',
      nameEn: 'Neutral Tone',
      symbol: '',
      description: 'صدای سبک و کوتاه - بدون تاکید خاص',
      example: 'ma (吗)',
      exampleMeaning: 'ذره سوالی',
      color: '#DDA0DD',
      icon: '⚪'
    }
  ];

  const practiceWords = [
    { chinese: '妈妈', pinyin: 'mā ma', meaning: 'مادر', tones: [1, 5] },
    { chinese: '爸爸', pinyin: 'bà ba', meaning: 'پدر', tones: [4, 5] },
    { chinese: '你好', pinyin: 'nǐ hǎo', meaning: 'سلام', tones: [3, 3] },
    { chinese: '谢谢', pinyin: 'xiè xie', meaning: 'متشکرم', tones: [4, 5] },
    { chinese: '再见', pinyin: 'zài jiàn', meaning: 'خداحافظ', tones: [4, 4] }
  ];

  const speakTone = (example) => {
    if ('speechSynthesis' in window) {
      const chinesePart = example.split(' ')[0];
      const utterance = new SpeechSynthesisUtterance(chinesePart);
      utterance.lang = 'zh-CN';
      speechSynthesis.speak(utterance);
    } else {
      alert('مرورگر شما از پخش صدا پشتیبانی نمی‌کند');
    }
  };

  return (
    <div className="main-content fade-in">
      <div style={{ textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎵 تن‌های چینی</h1>
        <p>یادگیری سیستم تنال زبان چینی ماندارین</p>
      </div>

      {/* Introduction */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#333', marginBottom: '1rem' }}>چرا تن‌ها مهم هستند؟</h2>
        <p style={{ color: '#666', lineHeight: '1.8', textAlign: 'justify' }}>
          در زبان چینی، هر هجا می‌تواند با تن‌های مختلف تلفظ شود و هر تن معنی متفاوتی ایجاد می‌کند. 
          برای مثال، کلمه "ma" با پنج تن مختلف می‌تواند به معانی مادر، کتان، اسب، سرزنش کردن یا ذره سوالی باشد.
          یادگیری صحیح تن‌ها برای صحبت کردن و فهمیدن زبان چینی ضروری است.
        </p>
      </div>

      {/* Tone Cards */}
      <div className="tone-grid">
        {tonesData.map((tone) => (
          <div key={tone.id} className="tone-card">
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '0.5rem' 
            }}>
              {tone.icon}
            </div>
            <div className="tone-symbol">{tone.symbol}</div>
            <h3 className="tone-name" style={{ color: tone.color }}>
              {tone.name}
            </h3>
            <div style={{ 
              color: '#999', 
              fontSize: '0.9rem', 
              marginBottom: '0.5rem',
              direction: 'ltr'
            }}>
              {tone.nameEn}
            </div>
            <p className="tone-description">{tone.description}</p>
            <div 
              className="tone-example"
              onClick={() => speakTone(tone.example)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ fontWeight: 'bold', color: tone.color }}>
                {tone.example}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>
                {tone.exampleMeaning}
              </div>
            </div>
            <button
              onClick={() => speakTone(tone.example)}
              style={{
                marginTop: '1rem',
                background: tone.color,
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              🔊 پخش صدا
            </button>
          </div>
        ))}
      </div>

      {/* Practice Section */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginTop: '2rem'
      }}>
        <h2 style={{ color: '#333', marginBottom: '1rem' }}>💬 تمرین با کلمات</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          روی هر کلمه کلیک کنید تا تلفظ آن را بشنوید
        </p>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {practiceWords.map((word, index) => (
            <div
              key={index}
              onClick={() => speakTone(word.pinyin)}
              style={{
                background: '#f5f5f5',
                padding: '1.5rem',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(-5px)';
                e.currentTarget.style.background = '#f0f0ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.background = '#f5f5f5';
              }}
            >
              <div>
                <div style={{ fontSize: '2rem', color: '#333', marginBottom: '0.5rem' }}>
                  {word.chinese}
                </div>
                <div style={{ color: '#667eea', direction: 'ltr' }}>
                  {word.pinyin}
                </div>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '1.2rem', color: '#666' }}>
                  {word.meaning}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#999' }}>
                  تن‌ها: {word.tones.map(t => t.toString()).join('-')}
                </div>
              </div>
              <div style={{ fontSize: '1.5rem' }}>🔊</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        borderRadius: '15px', 
        padding: '2rem',
        marginTop: '2rem'
      }}>
        <h2 style={{ color: '#333', marginBottom: '1rem' }}>💡 نکات طلایی</h2>
        <ul style={{ color: '#666', lineHeight: '2', paddingRight: '1.5rem' }}>
          <li>همیشه به تن‌ها توجه کنید، نه فقط به حروف پین‌یین</li>
          <li>تمرین روزانه حتی به مدت ۱۰ دقیقه بسیار موثر است</li>
          <li>از فایل‌های صوتی و ویدیوهای آموزشی استفاده کنید</li>
          <li>سعی کنید کلمات را در جمله تمرین کنید، نه به صورت تکی</li>
          <li>ضبط صدای خود و مقایسه با تلفظ اصلی کمک زیادی می‌کند</li>
        </ul>
      </div>
    </div>
  );
}

export default Tones;
