import { ArrowRight, MoveRight } from 'lucide-react';
import { useState } from 'react';

export function Footer({ language }: { language: 'EN' | 'CN' }) {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const content = {
    EN: {
      signUpTitle: 'SIGN UP FOR UPDATES',
      placeholder: 'Enter email here',
      copyright: '© 2022 PLBG',
      privacy: 'Privacy Policy & Cookies'
    },
    CN: {
      signUpTitle: '订阅更新',
      placeholder: '在此输入电子邮件',
      copyright: '© 2022 PLBG',
      privacy: '隐私政策与 Cookies'
    }
  };

  const { signUpTitle, placeholder, copyright, privacy } = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <footer className="border-t border-black/10 py-16 md:py-20" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}>
      <div className="px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row justify-between gap-12 w-full">
          {/* Left Column */}
          <div className="space-y-12 lg:w-[45%]">
            <div>
              <h3 
                className="mb-8"
                style={{ fontSize: '18px', fontFamily: 'Roboto', fontWeight: 400 }}
              >
                {signUpTitle}
              </h3>
              
              {/* Email Input */}
              <form onSubmit={handleSubmit} className="relative">
                <div className="flex items-center gap-4 pb-1 border-b border-black/20 transition-all">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent outline-none transition-all placeholder:text-black/40"
                    style={{ fontSize: '16px', fontFamily: 'Roboto', fontWeight: 400, color: '#000000' }}
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="transition-colors cursor-pointer group px-[0px] py-[8px] text-[15px] font-normal font-[Roboto]"
                    aria-label="Submit email"
                  >
                    <svg 
                      width="32" 
                      height="16" 
                      viewBox="0 0 32 16" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-black/40 group-hover:text-black group-active:text-black"
                    >
                      <path 
                        d="M0 8H30M30 8L24 2M30 8L24 14" 
                        stroke="currentColor" 
                        strokeWidth="1"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-4 opacity-60">
              <p style={{ fontSize: '12px', fontFamily: 'Roboto', fontWeight: 400 }}>{copyright}</p>
              <button 
                className="hover:opacity-100 transition-opacity underline cursor-pointer"
                style={{ fontSize: '12px', fontFamily: 'Roboto', fontWeight: 400 }}
              >
                {privacy}
              </button>
            </div>
          </div>

          {/* Right Column - Brand Links */}
          <div className="flex flex-col justify-start lg:items-end">
            <nav className="flex flex-col" style={{ lineHeight: '2.5' }}>
              <a
                href="https://jwpei.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-opacity hover:opacity-60 cursor-pointer"
                style={{ fontSize: '16px', fontFamily: 'Roboto', fontWeight: 400 }}
              >
                jwpei.com
              </a>
              <a
                href="https://danselente.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-opacity hover:opacity-60 cursor-pointer"
                style={{ fontSize: '16px', fontFamily: 'Roboto', fontWeight: 400 }}
              >
                danselente.com
              </a>
              <a
                href="https://lomonte-international.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-opacity hover:opacity-60 cursor-pointer"
                style={{ fontSize: '16px', fontFamily: 'Roboto', fontWeight: 400 }}
              >
                lomonte-international.com
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}