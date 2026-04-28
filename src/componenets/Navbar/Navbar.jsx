


import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // <nav className="fixed w-full z-50 top-0 left-0 bg-[slate-900] border-b border-slate-800">
    <nav className="fixed w-full z-50 top-0 left-0 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 md:px-12 h-20 flex justify-between items-center">

        {/* 1. شعار المنصة بلمسة خضراء */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="relative">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg rotate-12 absolute inset-0 opacity-20"></div>
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center relative">
              <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Edu<span className="text-emerald-500">Peak</span></span>
        </div>

        {/* 2. روابط التنقل بستايل Dark */}
        <div className="hidden lg:flex items-center gap-10">
          <a href="#" className="text-slate-400 hover:text-emerald-400 font-semibold transition-all relative group">
            المسارات التعليمية
            <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="text-slate-400 hover:text-emerald-400 font-semibold transition-all">الشهادات</a>
          <a href="#" className="text-slate-400 hover:text-emerald-400 font-semibold transition-all">الأساتذة</a>
          <a href="#" className="text-slate-400 hover:text-emerald-400 font-semibold transition-all">المجتمع</a>
        </div>

        {/* 3. أزرار الأكشن بتباين عالي */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-slate-300 font-bold hover:text-white transition-colors">دخول</button>
          <button className="bg-emerald-500 text-slate-950 px-8 py-3 rounded-lg font-black hover:bg-emerald-400 hover:-translate-y-0.5 transition-all shadow-lg shadow-emerald-500/20">
            ابدأ التعلم الآن
          </button>
        </div>

        {/* زرار الموبايل */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-300">
          <span className="text-3xl">{isOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* قائمة الموبايل بستايل Dark */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-right duration-300">
          <a href="#" className="text-slate-300 font-bold text-right text-lg">المسارات التعليمية</a>
          <a href="#" className="text-slate-300 font-bold text-right text-lg">الشهادات</a>
          <a href="#" className="text-slate-300 font-bold text-right text-lg">الأسعار</a>
          <button className="w-full bg-emerald-500 text-slate-900 py-4 rounded-xl font-black text-lg">سجل مجاناً</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;