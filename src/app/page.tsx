'use client';

import React, { useState } from 'react';
import messagesEN from '@/../../messages/en/index.json';
import messagesRU from '@/../../messages/ru/index.json';
import messagesTJ from '@/../../messages/tj/index.json';

type Language = 'en' | 'ru' | 'tj';

const messages = {
  en: messagesEN,
  ru: messagesRU,
  tj: messagesTJ,
};

export default function Marketplace() {
  const [language, setLanguage] = useState<Language>('en');
  const t = messages[language];

  return (
    <div style={{ minHeight: '100vh', padding: '20px', backgroundColor: '#f5f5f5' }}>
      {/* Language Selector */}
      <div style={{ marginBottom: '30px', textAlign: 'right' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>
          Language:
        </label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          style={{
            padding: '8px 12px',
            fontSize: '16px',
            borderRadius: '4px',
            border: '2px solid #333',
            cursor: 'pointer',
            backgroundColor: 'white',
          }}
        >
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="tj">Тоҷикӣ</option>
        </select>
      </div>

      {/* Navigation */}
      <nav
        style={{
          backgroundColor: '#333',
          padding: '15px 20px',
          marginBottom: '30px',
          borderRadius: '4px',
        }}
      >
        <a
          href="#"
          style={{
            color: 'white',
            marginRight: '20px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          {t.nav.home}
        </a>
        <a
          href="#"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          {t.nav.about}
        </a>
      </nav>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Hero Section */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '8px',
            marginBottom: '30px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <h1 style={{ fontSize: '48px', marginBottom: '10px', color: '#333' }}>
            {t.home.title}
          </h1>
          <p style={{ fontSize: '20px', color: '#666', marginBottom: '20px' }}>
            {t.home.subtitle}
          </p>
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#555' }}>
            {t.home.description}
          </p>
          <button
            onClick={() => alert('Learn More clicked!')}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            {t.home.cta}
          </button>
        </div>

        {/* About Section */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '8px',
            marginBottom: '30px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <h2 style={{ fontSize: '36px', marginBottom: '10px', color: '#333' }}>
            {t.about.title}
          </h2>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
            {t.about.subtitle}
          </p>
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#555', marginBottom: '30px' }}>
            {t.about.description}
          </p>

          {/* Team Section */}
          <h3 style={{ fontSize: '24px', marginBottom: '20px', color: '#333' }}>
            {t.about.team}
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {[t.about.member1, t.about.member2, t.about.member3].map((member, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#f9f9f9',
                  padding: '20px',
                  borderRadius: '4px',
                  border: '1px solid #eee',
                }}
              >
                <p style={{ fontSize: '16px', color: '#333', margin: '0' }}>
                  {member}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#333',
          color: 'white',
          textAlign: 'center',
          padding: '20px',
          marginTop: '40px',
          borderRadius: '4px',
        }}
      >
        <p>{t.footer.rights}</p>
      </footer>
    </div>
  );
}
