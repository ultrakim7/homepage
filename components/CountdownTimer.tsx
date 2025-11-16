import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (targetDate: Date): TimeLeft | {} => {
  const difference = +targetDate - +new Date();
  let timeLeft: TimeLeft | {} = {};

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

const TimeBox: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center bg-slate-800/50 backdrop-blur-sm p-4 rounded-lg min-w-[80px] md:min-w-[100px] border border-slate-700 shadow-lg">
    <span className="text-3xl md:text-5xl font-bold text-emerald-400">{String(value).padStart(2, '0')}</span>
    <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest">{label}</span>
  </div>
);


const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | {}>(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents = Object.entries(timeLeft).length ? (
    <div className="flex justify-center items-center space-x-2 md:space-x-4">
      <TimeBox value={(timeLeft as TimeLeft).days} label="일" />
      <TimeBox value={(timeLeft as TimeLeft).hours} label="시간" />
      <TimeBox value={(timeLeft as TimeLeft).minutes} label="분" />
      <TimeBox value={(timeLeft as TimeLeft).seconds} label="초" />
    </div>
  ) : (
    <div className="text-2xl font-bold text-emerald-500">이벤트가 시작되었습니다!</div>
  );

  return <div className="mt-8">{timerComponents}</div>;
};

export default CountdownTimer;