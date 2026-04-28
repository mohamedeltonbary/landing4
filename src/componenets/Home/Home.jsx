

import React from 'react'
import photo1 from "../../assets/img1.jpg"
import photo2 from "../../assets/img2.jpg"
import photo3 from "../../assets/img3.jpg"
import photo4 from "../../assets/img4.jpg"
import photo5 from "../../assets/img5.jpg"
import photo6 from "../../assets/img6.jpg"
import photo7 from "../../assets/img7.jpg"
import photo8 from "../../assets/img8.jpg"
import photo9 from "../../assets/img9.jpg"
const Home = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-slate-900 overflow-hidden pt-20 pb-32">

      {/* إضاءة خلفية ناعمة */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] z-0"></div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* 1. الجانب الأيمن: الصور */}
        <div className="order-1 lg:order-2 pt-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border-2 border-slate-800 shadow-lg transform hover:-translate-y-2 transition-all duration-300">
              <img src={photo6} alt="Education 1" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-lg transform translate-y-8 hover:-translate-y-2 transition-all duration-300">
              <img src={photo2} alt="Education 2" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border-2 border-slate-800 shadow-lg transform -translate-y-4 hover:-translate-y-2 transition-all duration-300">
              <img src={photo3} alt="Education 3" className="w-full h-48 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border-2 border-slate-800 shadow-lg transform translate-y-4 hover:-translate-y-2 transition-all duration-300">
              <img src={photo4} alt="Education 4" className="w-full h-48 object-cover" />
            </div>
          </div>
        </div>

        {/* 2. الجانب الأيسر: النصوص والـ Stats */}
        <div className="order-2 lg:order-1 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 mb-3 mt-4">
            <span className="text-emerald-400 text-[11px] font-bold uppercase tracking-widest leading-none">مستقبلك يبدأ من هنا</span>
          </div>

          <h1 className="text-white text-4xl md:text-6xl font-black leading-tight mb-6">
            تعلم بذكاء <br />
            واصنع <span className="text-emerald-500">نجاحك</span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
            نقدم لك تجربة تعليمية فريدة تجمع بين التطبيق العملي ونظريات العلم الحديثة، لتصبح خبيراً في مجالك وتنافس في سوق العمل العالمي.
          </p>

          <div className="flex flex-row gap-4 mb-16">
            <button className="px-8 py-3.5 bg-emerald-500 text-slate-950 font-black rounded-lg hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 text-sm">
             تواصل معنا
            </button>
            <button className="px-8 py-3.5 bg-slate-800 text-white font-bold rounded-lg border border-slate-700 hover:bg-slate-700 transition-all text-sm">
              تصفح الكورسات
            </button>
          </div>

          {/* الجزء اللي شبه الفوتر (Stats Section) */}
          <div className="grid grid-cols-3 gap-6 border-t border-slate-800 pt-8 max-w-lg">
            <div>
              <h3 className="text-white text-2xl font-black">+12k</h3>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">طالب نشط</p>
            </div>
            <div className="border-l border-slate-800 pl-6">
              <h3 className="text-emerald-500 text-2xl font-black">99%</h3>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">نسبة النجاح</p>
            </div>
            <div className="border-l border-slate-800 pl-6">
              <h3 className="text-white text-2xl font-black">24/7</h3>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">دعم فني</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- زرار الواتساب العائم مع الكلمة الثابتة --- */}
      
    </section>
  )
}

export default Home