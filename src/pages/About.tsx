import MyImg from "../../public/MyImg.png";
export default function AboutPage() {
  const techStack = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ];

  const achievements = [
    {
      title: "Najot Ta'lim",
      description:
        "Frontend dasturlash yo'nalishi bo'yicha ta'lim olib, kursni muvaffaqiyatli tamomlaganman.",
    },
    {
      title: "Hashim School",
      description:
        "Qisqa muddat yordamchi ustoz sifatida faoliyat yuritib, o'quvchilarga ko'maklashish va bilimlarimni boshqalar bilan bo'lishish tajribasiga ega bo'lganman.",
    },
    {
      title: "Amaliy loyihalar",
      description:
        "O'z bilimlarim asosida mustaqil veb-loyihalar ishlab chiqib, frontend dasturlash bo'yicha amaliy tajribamni oshirib kelmoqdaman.",
    },
  ];

  return (
    <div className="container mx-auto px-6 py-16 md:py-28 overflow-hidden">
      <section className="space-y-12 md:space-y-16">
        {/* Sarlavha */}
        <div className="space-y-3 text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
            Men{" "}
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-600 bg-clip-text text-transparent">
              haqimda
            </span>
          </h1>

          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full mx-auto md:mx-0"></div>
        </div>

        {/* Asosiy ma'lumot */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Rasm */}
          <div className="flex-1 flex justify-center md:justify-start w-full">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-40 group-hover:opacity-80 transition duration-1000"></div>

              <div className="relative w-[280px] h-[340px] sm:w-[360px] sm:h-[440px] rounded-3xl overflow-hidden bg-slate-900 border-2 border-slate-700/50 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src={MyImg}
                  alt="Isfandiyor - About image"
                  sizes="(max-width: 768px) 280px, 360px"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>

          {/* Men haqimda */}
          <div className="flex-1 space-y-6 text-slate-300 text-lg sm:text-xl leading-relaxed font-light">
            <p>
              Salom! Mening ismim{" "}
              <span className="text-white font-semibold">Isfandiyor</span>. Men
              zamonaviy veb-texnologiyalar va dasturlashga qiziqaman. Doimiy
              ravishda yangi bilimlarni o'rganish va ularni amaliyotda
              qo'llashga intilaman.
            </p>

            <p>
              Asosiy yo'nalishim{" "}
              <span className="text-purple-400 font-semibold">
                Frontend Software Development
              </span>{" "}
              bo'lib, foydalanuvchilar uchun qulay, zamonaviy va sifatli
              interfeyslar yaratish ustida ishlayman.
            </p>

            <p>
              <span className="text-white font-semibold">Najot Ta'lim</span>{" "}
              o'quv markazida frontend dasturlash bo'yicha ta'lim olib, kursni
              muvaffaqiyatli tamomlaganman.
            </p>

            <p>
              Shuningdek,{" "}
              <span className="text-white font-semibold">Hashim School</span>
              da qisqa muddat yordamchi ustoz sifatida faoliyat yuritib,
              o'quvchilar bilan ishlash va bilimlarimni boshqalar bilan
              bo'lishish bo'yicha dastlabki tajribaga ega bo'lganman.
            </p>

            {/* Texnologiyalar */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">
                Ishlatadigan texnologiyalarim:
              </p>

              <div className="flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 text-sm font-mono text-purple-300 bg-slate-800/80 border border-slate-700/60 rounded-xl shadow-sm backdrop-blur-sm hover:border-purple-500/60 hover:text-white hover:scale-105 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tajriba va yutuqlar */}
        <div className="space-y-8 pt-8">
          <div className="space-y-3 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Tajriba va <span className="text-purple-400">yutuqlarim</span>
            </h2>

            <p className="text-slate-400 max-w-2xl mx-auto">
              Ta'lim davomida va undan keyin orttirgan bilimlarim hamda amaliy
              tajribalarim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {achievements.map((item, index) => (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 font-bold mb-5">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Maqsad */}
        <div className="max-w-3xl mx-auto text-center pt-6">
          <p className="text-base md:text-lg text-slate-400 italic border-l-2 border-purple-500/60 pl-4 text-left">
            "Maqsadim — bilim va tajribamni doimiy rivojlantirish, jamoa bilan
            ishlash hamda real loyihalarda sifatli va toza kod yozish orqali
            kuchli dasturchi bo'lib yetishish."
          </p>
        </div>
      </section>
    </div>
  );
}
