import React from 'react';
import CountdownTimer from './CountdownTimer';

const Hero: React.FC = () => {
  const seminarDate = new Date('2025-12-25T09:00:00');

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-slate-900 opacity-70 z-0"></div>
       <div className="absolute inset-0 z-[-1] bg-[radial-gradient(circle_500px_at_50%_200px,#3e62ff22,transparent)]"></div>

      <div className="relative z-10 p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Google 제미나이 세미나 2025
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          AI의 미래를 공개합니다. 차세대 인공지능을 탐험하는 특별한 이벤트에 참여하세요.
        </p>
        <CountdownTimer targetDate={seminarDate} />
      </div>
    </section>
  );
};

export default Hero;