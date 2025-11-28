import React from 'react';
import litsey2 from '../image/litsey2.jpg';
import line from '../image/Horizontal.png';

const Main = () => {
  return (
    <div className="w-full max-w-[1320px] mx-auto mt-16 px-4">
      <p className="text-blue-900 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 leading-snug">
        BUXORO MUXANDISLIK TEXNOLOGIYA INSTITUTI AKADEMIK LITSEYI
      </p>
        {/* SEO Keyword Variants Section */}
<div className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 mt-4 mb-8 shadow-sm">
  <h2 className="text-lg sm:text-xl font-semibold text-blue-900 mb-3">
    Buxoro Texnika Akademik Litseyi (BDTU AKL) haqida qidiruvdagi boshqa nomlar
  </h2>
  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
    Quyida litsey haqida turli platformalarda uchrashi mumkin bo‘lgan boshqa nomlar keltirilgan:
  </p>

  <ul className="list-disc pl-6 mt-3 space-y-1 text-gray-700 text-sm sm:text-base">
    <li>Buxoro davlat texnika universiteti AKL</li>
    <li>Buxoro Texnika universiteti AKL</li>
    <li>Buxoro Texnika Akademik litseyi</li>
    <li>Buxoro davlat texnika universiteti akademik litseyi</li>
    <li>Buxoro Texnika universiteti akademik litseyi</li>
    <li>Buxoro davlat Texnika Akademik litseyi</li>
    <li>Buxoro texnika akademik litseyi</li>
    <li>BDTU akl</li>
    <li>BDTU AKADEMIK LITSEYI</li>
    <li>bdtu akademik litseyi</li>
    <li>bdtu akl</li>
    <li>BDTU akademik litseyi</li>
    <li>Buxoro texnika universiteti akademik litseyi</li>
    <li>BUXORO DAVLAT TEXNIKA AKL</li>
    <li>BUXORO DAVLAT TEXNIKA UNIVERSITETI AKADEMIK LITSEYI</li>
    <li>БГТУ академический лицей</li>
    <li>Академический лицей при Бухарском государственном техническом университете</li>
    <li>BuxDTU akademik litsey</li>
    <li>BuxDTU AKL</li>
    <li>БухГТУ академический лицей</li>
    <li>Академический лицей при БГТУ</li>
  </ul>

  <p className="text-gray-600 text-xs sm:text-sm mt-3">
    Ushbu nomlarning barchasi bir xil ta’lim muassasasiga tegishli bo‘lib, foydalanuvchilar
    qidirganda chalkashmasligi uchun keltirilgan.
  </p>
</div>

      {/* Har doim yonma-yon bo‘ladi */}
      <div className="flex flex-row items-center gap-8">
        {/* MATN */}
        <div className="flex-1  min-w-0 text-gray-800 text-justify text-xs sm:text-sm md:text-base leading-tight  sm:leading-snug md:leading-relaxed space-y-3">
          <img src={line} alt="line" className="w-full max-w-[800px] h-0.5 my-1 sm:my-2" />
          <p>
            O‘zbekiston Respublikasi Oliy va o‘rta maxsus ta’lim vazirligi tasarrufidagi
            Buxoro Muhandislik-Texnologiya Instituti Akademik Litseyi 2023-yilda Buxoro
            shahrida faoliyat yuritmoqda.
          </p>
          <p>
            Litsey zamonaviy ta’lim talablariga javob beradigan o‘quv, sport va texnik
            inshootlarga ega bo‘lib, yosh avlodni chuqurlashtirilgan fanlar asosida tayyorlashga
            qaratilgan.
          </p>
          <p>
            Litseyda tashkil etilgan Axborot-resurs markazi o‘quvchilarning ilmiy va axborotga
            bo‘lgan ehtiyojlarini qondirishga xizmat qiladi. Bu markazda kutubxona, kompyuter
            texnikasi va internet tarmog‘i mavjud.
          </p>
          <p>
            Akademik litsey kutubxonasi turli mavzulardagi kitoblar, jurnallar va elektron
            resurslar bilan ta'minlangan. Kutubxonaning qulay muhiti o‘quvchilarni o‘qish va
            tadqiqot ishlari bilan shug‘ullanishga rag‘batlantiradi.
          </p>
          <img src={line} alt="line" className="w-full max-w-[800px] h-0.5 my-1 sm:my-2" />
        </div>

        {/* RASM */}
        <div className="flex-1 min-w-0 flex justify-end">
          <img
            src={litsey2}
            alt="Akademik litsey"
            className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-auto rounded-xl object-cover object-center filter brightness-110 contrast-110 saturate-125 shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Main;
