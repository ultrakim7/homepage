import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode, icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 ease-in-out border border-slate-700">
        <div className="p-8">
            <div className="flex items-center mb-4">
                <div className="bg-blue-500/20 text-blue-300 rounded-full p-3 mr-4">
                    {icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-100">{title}</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
                {children}
            </p>
        </div>
    </div>
);

const GeminiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const LabsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 01-.517-3.86l-2.387-.477a2 2 0 01-.547-1.806l.477-2.387a6 6 0 013.86-.517l.318.158a6 6 0 003.86-.517l2.387-.477a2 2 0 011.806.547a2 2 0 01.547 1.806l-.477 2.387a6 6 0 01-3.86.517l-.318.158a6 6 0 00-3.86.517l-2.387.477a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 01-.517-3.86l-2.387-.477a2 2 0 01-.547-1.806l.477-2.387a6 6 0 013.86-.517l.318.158a6 6 0 003.86-.517l2.387-.477a2 2 0 011.806.547a2 2 0 01.547 1.806l-.477 2.387a6 6 0 01-3.86.517l-.318.158a6 6 0 00-3.86.517l-2.387.477a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 01-.517-3.86z" />
    </svg>
);


const Content: React.FC = () => {
    return (
        <section className="py-20 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                     <h2 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                        미래를 탐험하세요
                    </h2>
                    <p className="text-lg text-gray-400">세미나의 핵심 기술과 혁신에 대해 알아보세요.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                    <InfoCard title="제미나이 세미나에 대하여" icon={<GeminiIcon />}>
                        본 세미나에서는 Google의 가장 유능하고 유연한 AI 모델인 제미나이에 대해 심도 있게 다룹니다. 제미나이의 멀티모달 추론 능력, 고급 코딩 기술, 그리고 산업을 혁신할 잠재력을 탐구할 것입니다. 제미나이를 개발한 전문가들로부터 직접 배우고 그 응용 사례를 직접 확인하세요.
                    </InfoCard>
                    <InfoCard title="Google Labs에 대하여" icon={<LabsIcon />}>
                        Google Labs는 Google의 가장 야심차고 미래 지향적인 프로젝트들의 인큐베이터입니다. 새로운 아이디어를 실험하고, 기술의 한계를 넘어서며, 미래를 만들어가는 곳입니다. 이번 세미나는 Google Labs의 최신 혁신 성과를 선보이며, 앞으로 다가올 미래를 엿볼 수 있는 기회를 제공합니다.
                    </InfoCard>
                </div>
            </div>
        </section>
    );
};

export default Content;