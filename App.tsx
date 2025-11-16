import React from 'react';
import Hero from './components/Hero';
import Content from './components/Content';
import Guestbook from './components/Guestbook';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="absolute top-0 left-0 p-6 z-10 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 mr-3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.88 2.3a1.5 1.5 0 0 0-1.76 0l-9 5.2a1.5 1.5 0 0 0 0 2.6l9 5.2a1.5 1.5 0 0 0 1.76 0l9-5.2a1.5 1.5 0 0 0 0-2.6l-9-5.2ZM4.26 8.35 12 12.9l7.74-4.55L12 3.8l-7.74 4.55Z"/>
          <path d="m12 14.53-7.74-4.55a1.5 1.5 0 0 0-1.52 1.3V16a1.5 1.5 0 0 0 .76 1.3l9 5.2a1.5 1.5 0 0 0 1.76 0l9-5.2a1.5 1.5 0 0 0 .76-1.3v-5.4a1.5 1.5 0 0 0-1.52-1.3L12 14.53Z"/>
        </svg>
        <span className="text-xl font-semibold text-gray-200">제미나이 세미나</span>
      </header>
      <main>
        <Hero />
        <Content />
        <Guestbook />
      </main>
      <footer className="text-center py-8 bg-slate-950">
        <p className="text-gray-500">&copy; 2024 Google Labs. 모든 권리 보유.</p>
      </footer>
    </div>
  );
};

export default App;