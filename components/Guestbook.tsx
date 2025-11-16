import React, { useState } from 'react';

const InputField: React.FC<{
    id: string;
    label: string;
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    icon: React.ReactNode;
}> = ({ id, label, type, value, onChange, icon }) => (
    <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            {icon}
        </div>
        <input
            type={type}
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            className="block w-full pl-10 pr-3 py-3 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder={label}
            required
        />
    </div>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);
const PhoneIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
);
const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2.003 5.884L10 2.5l7.997 3.384A2 2 0 0019 7.584V15a2 2 0 01-2 2H3a2 2 0 01-2-2V7.584a2 2 0 00.997-1.7zM11 11a1 1 0 10-2 0v2a1 1 0 102 0v-2z" />
    </svg>
);


const Guestbook: React.FC = () => {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const WEBHOOK_URL = 'https://kimsh7.app.n8n.cloud/webhook/guestbook';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const formData = new URLSearchParams();
            formData.append('name', name);
            formData.append('contact', contact);
            formData.append('email', email);

            await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData,
                mode: 'no-cors', // This will prevent CORS errors for this type of request
            });
            
            // Since we use 'no-cors', we can't check the response. 
            // We'll optimistically assume it was a success.
            setStatus('success');
            setMessage('감사합니다! 등록이 완료되었습니다.');
            setName('');
            setContact('');
            setEmail('');
        } catch (error) {
            setStatus('error');
            setMessage('죄송합니다. 등록 중 오류가 발생했습니다. 다시 시도해 주세요.');
            console.error('Submission Error:', error);
        }
    };

    return (
        <section className="py-20 bg-slate-950">
            <div className="container mx-auto px-6 max-w-2xl text-center">
                 <h2 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                    흔적을 남겨주세요
                </h2>
                <p className="text-lg text-gray-400 mb-8">
                    방명록에 서명하여 최신 소식을 받고 커뮤니티의 일원이 되어주세요. 이번 행사 및 향후 행사에 대한 정보를 계속 알려드리겠습니다.
                </p>
                <div className="bg-slate-800 p-8 rounded-lg shadow-2xl border border-slate-700">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField id="name" label="이름" type="text" value={name} onChange={(e) => setName(e.target.value)} icon={<UserIcon />} />
                        <InputField id="contact" label="연락처" type="tel" value={contact} onChange={(e) => setContact(e.target.value)} icon={<PhoneIcon />} />
                        <InputField id="email" label="이메일 주소" type="email" value={email} onChange={(e) => setEmail(e.target.value)} icon={<EmailIcon />} />
                        
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {status === 'loading' ? (
                                <>
                                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                제출 중...
                                </>
                            ) : (
                                '방문 확인'
                            )}
                        </button>
                    </form>
                    {message && (
                        <div className={`mt-4 text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Guestbook;