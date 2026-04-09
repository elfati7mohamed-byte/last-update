"use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { BookOpen } from 'lucide-react';

const EMUPage = () => {
  const universityImages = [
    "/universities/Easter Med3.jpg",
    "/universities/Easter Med4.jpg",
    "/universities/Easter Med.jpg",
    "/Near east 4.jpg",
  ];

  const stats = [
    { label: "Faculties", val: "12", icon: "solar:library-bold" },
    { label: "Programs", val: "141+", icon: "solar:notebook-bold" },
    { label: "Ranking", icon: "solar:ranking-bold", val: "World Top 600" },
    { label: "Students", val: "17,500+", icon: "solar:users-group-rounded-bold" },
  ];

  return (
    <div className="bg-[#00719c]/5 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#00719c] uppercase tracking-widest">
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">EMU Famagusta</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              Eastern Mediterranean <span className="text-[#00719c]">University</span>
            </h1>
            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="text-[#00719c] w-6 h-6" />
              Famagusta (Gazimağusa), Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-[#00719c]/10 border border-[#00719c]/10 flex items-center gap-4">
                <div className="w-12 h-12 bg-[#00719c]/10 rounded-2xl flex items-center justify-center">
                  <Icon icon="solar:globus-bold" className="text-[#00719c] w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Prestige</p>
                  <p className="text-gray-900 font-extrabold text-lg uppercase">State Institution</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image src={universityImages[0]} alt="EMU Main" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#00719c]/80 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Lala Mustafa Paşa Sports & Social Complex</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="EMU Campus" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="EMU Social" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            
            {/* Extended Info Section */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#00719c] rounded-full"></span>
                Academic Excellence & Global Reach
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed text-justify">
                <p>
                  Established in 1979 as a high technology institute, **Eastern Mediterranean University (EMU)** has evolved into the most prestigious 
                  <span className="text-[#00719c] font-bold"> state-funded university</span> in Northern Cyprus. It is the only university in the region 
                  to consistently appear in the Times Higher Education (THE) World University Rankings.
                </p>
                <p>
                  With a massive 2,200-acre campus, EMU offers a vibrant international atmosphere, hosting students from over **110 different countries**. 
                  All programs are accredited by internationally recognized bodies such as **ABET, AACSB, and TEDQUAL**, ensuring your degree is 
                  valid and respected globally.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "International Accreditations", d: "Programs certified by ABET, AACSB, and MÜDEK.", i: "solar:verified-check-bold" },
                { t: "Modern Social Life", d: "Over 50 student clubs and annual international festivals.", i: "solar:music-note-bold" },
                { t: "Research Pioneers", d: "Home to 30+ research centers focusing on energy and health.", i: "solar:test-tube-bold" },
                { t: "Strategic Location", d: "Located in Famagusta, blending modern education with history.", i: "solar:city-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-[#00719c]/10 shadow-sm flex gap-5 hover:border-[#00719c]/30 transition-all group">
                  <div className="w-14 h-14 bg-[#00719c]/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#00719c]/10 transition-colors">
                    <Icon icon={item.i} className="text-[#00719c] w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
                    <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <Universityprice
              name="Eastern Mediterranean University" 
              color="#00719c" 
              icon={<BookOpen />}
              scholarshipLabel="75%"
              rows={[
                { program: "Medicine", fiftyPrice: "7,823€", fiftyScholarship: "7,823€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
                { program: "Dentistry", fiftyPrice: "6,495€", fiftyScholarship: "6,495€", oneHundredPrice: "12,990€", oneHundredScholarship: "577€" },
                { program: "Pharmacy", fiftyPrice: "4,883€", fiftyScholarship: "4,883€", seventyFivePrice: "2,730€", seventyFiveScholarship: "2,730€", oneHundredPrice: "9,765€", oneHundredScholarship: "577€" },
              ]}
            />

            {/* --- University Map Section --- */}
            <div className="space-y-6">
               <h3 className="text-2xl font-bold text-gray-950 flex items-center gap-3">
                <Icon icon="solar:map-bold-duotone" className="text-[#00719c]" />
                University Campus Location
              </h3>
              <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.2758133595!2d33.90483837633219!3d35.14352995964998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14dfc949704e6d3d%3A0xc665780f2d4f208!2sEastern%20Mediterranean%20University!5e0!3m2!1sen!2s!4v1709800000000!5m2!1sen!2s"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  className="rounded-[2.2rem]"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Side: Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#00719c]">
              <h3 className="text-2xl font-bold mb-8 tracking-tight">University Snapshot</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                        <Icon icon={s.icon} className="text-[#00719c] w-6 h-6" />
                      </div>
                      <span className="text-slate-300 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800">
                <p className="text-slate-400 text-sm italic leading-relaxed">
                  "EMU provided me with a truly global perspective and a degree that opened doors for my career in Europe."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#00719c] rounded-full flex items-center justify-center font-bold text-white">MA</div>
                  <div>
                    <p className="font-bold text-sm text-white">Mehmet Ali</p>
                    <p className="text-xs text-[#00719c]">Computer Science Alumnus</p>
                  </div>
                </div>
              </div>

              <a 
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-[#00719c] hover:bg-[#00719c]/90 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                Apply Now
                <Icon icon="solar:arrow-right-up-linear" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EMUPage;

// "use client";
// import React from 'react';
// import { Icon } from '@iconify/react';
// import Image from 'next/image';
// import Link from 'next/link';
// import Universityprice from '@/components/ui/Universityprice';
// import { BookOpen } from 'lucide-react';

// const EMUPage = () => {
//   const universityImages = [
//     "/universities/Easter Med3.jpg", // Using your existing assets
//     "/universities/Easter Med4.jpg",
//     "/universities/Easter Med.jpg",
//     "/Near east 4.jpg",
//   ];

//   const stats = [
//     { label: "Faculties", val: "12", icon: "solar:library-bold" },
//     { label: "Programs", val: "141+", icon: "solar:notebook-bold" },
//     { label: "Ranking", icon: "solar:ranking-bold", val: "World Top 600" },
//     { label: "Students", val: "17,500+", icon: "solar:users-group-rounded-bold" },
//   ];

//   return (
//     <div className="bg-orange-50/40 min-h-screen pt-28 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* --- Header Section --- */}
//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
//           <div className="space-y-2">
//             <div className="flex items-center gap-2 text-sm font-bold text-orange-700 uppercase tracking-widest">
//               <Link href="/universities" className="hover:underline">Universities</Link>
//               <span>/</span>
//               <span className="text-gray-400">EMU Famagusta</span>
//             </div>
//             <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
//               Eastern Mediterranean <span className="text-orange-600">University</span>
//             </h1>
//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
//               <Icon icon="solar:map-point-wave-bold" className="text-orange-500 w-6 h-6" />
//               Famagusta (Gazimağusa), Northern Cyprus
//             </div>
//           </div>
          
//           <div className="hidden md:block">
//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 flex items-center gap-4">
//                 <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
//                   <Icon icon="solar:globus-bold" className="text-orange-600 w-7 h-7" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase">Prestige</p>
//                   <p className="text-gray-900 font-extrabold text-lg uppercase">State Institution</p>
//                 </div>
//              </div>
//           </div>
//         </div>

//         {/* --- Hero Gallery --- */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
//             <Image src={universityImages[0]} alt="EMU Main" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
//             <div className="absolute inset-0 bg-gradient-to-t from-orange-950/70 via-transparent to-transparent flex items-end p-10">
//               <p className="text-white text-2xl font-bold">Lala Mustafa Paşa Sports & Social Complex</p>
//             </div>
//           </div>
//           <div className="md:col-span-4 grid grid-rows-2 gap-4">
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[1]} alt="EMU Campus" fill className="object-cover" />
//             </div>
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[2]} alt="EMU Social" fill className="object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* --- Main Content --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
//           <div className="lg:col-span-8 space-y-12">
            
//             {/* Extended Info Section */}
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
//                 <span className="w-1.5 h-8 bg-orange-600 rounded-full"></span>
//                 Academic Excellence & Global Reach
//               </h2>
//               <div className="space-y-4 text-gray-700 text-lg leading-relaxed text-justify">
//                 <p>
//                   Established in 1979 as a high technology institute, **Eastern Mediterranean University (EMU)** has evolved into the most prestigious 
//                   <span className="text-orange-700 font-bold"> state-funded university</span> in Northern Cyprus. It is the only university in the region 
//                   to consistently appear in the Times Higher Education (THE) World University Rankings.
//                 </p>
//                 <p>
//                   With a massive 2,200-acre campus, EMU offers a vibrant international atmosphere, hosting students from over **110 different countries**. 
//                   All programs are accredited by internationally recognized bodies such as **ABET, AACSB, and TEDQUAL**, ensuring your degree is 
//                   valid and respected globally.
//                 </p>
//               </div>
//             </div>

//             {/* Features Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {[
//                 { t: "International Accreditations", d: "Programs certified by ABET, AACSB, and MÜDEK.", i: "solar:verified-check-bold" },
//                 { t: "Modern Social Life", d: "Over 50 student clubs and annual international festivals.", i: "solar:music-note-bold" },
//                 { t: "Research Pioneers", d: "Home to 30+ research centers focusing on energy and health.", i: "solar:test-tube-bold" },
//                 { t: "Strategic Location", d: "Located in Famagusta, blending modern education with history.", i: "solar:city-bold" },
//               ].map((item, i) => (
//                 <div key={i} className="bg-white p-6 rounded-3xl border border-orange-50 shadow-sm flex gap-5 hover:border-orange-200 transition-all">
//                   <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon icon={item.i} className="text-orange-600 w-8 h-8" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//               <Universityprice
//         name="Eastern Mediterranean University" 
//         color="#ea580c" 
//         icon={<BookOpen />}
//         scholarshipLabel="75%"
//         rows={[
//           { program: "Medicine", fiftyPrice: "7,823€", fiftyScholarship: "7,823€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
//           { program: "Dentistry", fiftyPrice: "6,495€", fiftyScholarship: "6,495€", oneHundredPrice: "12,990€", oneHundredScholarship: "577€" },
//           { program: "Pharmacy", fiftyPrice: "4,883€", fiftyScholarship: "4,883€", seventyFivePrice: "2,730€", seventyFiveScholarship: "2,730€", oneHundredPrice: "9,765€", oneHundredScholarship: "577€" },
//         ]}
//       />
//             {/* --- University Map Section --- */}
//             <div className="space-y-6">
//                <h3 className="text-2xl font-bold text-gray-950 flex items-center gap-3">
//                 <Icon icon="solar:map-bold-duotone" className="text-orange-500" />
//                 University Campus Location
//               </h3>
//               <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
//                  <iframe 
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.2758133595!2d33.90483837633219!3d35.14352995964998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14dfc949704e6d3d%3A0xc665780f2d4f208!2sEastern%20Mediterranean%20University!5e0!3m2!1sen!2s!4v1709800000000!5m2!1sen!2s"
//                   width="100%" 
//                   height="100%" 
//                   style={{ border: 0 }} 
//                   allowFullScreen 
//                   loading="lazy"
//                   className="rounded-[2.2rem]"
//                 ></iframe>
//               </div>
//             </div>
//           </div>

//           {/* Right Side: Sticky Sidebar */}
//           <div className="lg:col-span-4">
//             <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-orange-500">
//               <h3 className="text-2xl font-bold mb-8 tracking-tight">University Snapshot</h3>
//               <div className="space-y-6">
//                 {stats.map((s, i) => (
//                   <div key={i} className="flex items-center justify-between">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
//                         <Icon icon={s.icon} className="text-orange-400 w-6 h-6" />
//                       </div>
//                       <span className="text-slate-300 font-medium">{s.label}</span>
//                     </div>
//                     <span className="text-xl font-black text-white">{s.val}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 pt-8 border-t border-slate-800">
//                 <p className="text-slate-400 text-sm italic">
//                   EMU provided me with a truly global perspective and a degree that opened doors for my career in Europe.
//                 </p>
//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold text-slate-900">MA</div>
//                   <div>
//                     <p className="font-bold text-sm">Mehmet Ali</p>
//                     <p className="text-xs text-orange-400">Computer Science Alumnus</p>
//                   </div>
//                 </div>
//               </div>

//               <a 
//                 href="/#contact"
//                 target="_blank"
//                 className="mt-8 w-full py-4 bg-orange-500 hover:bg-orange-400 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
//               >
//                 Apply Now
//                 <Icon icon="solar:arrow-right-up-linear" />
//               </a>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default EMUPage;