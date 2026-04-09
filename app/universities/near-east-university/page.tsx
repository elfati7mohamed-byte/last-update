"use client";

import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { Microscope } from 'lucide-react';

const NearEastUniversityPage = () => {
  // FIXED Image Paths - Removing /public/ prefix for Next.js
  const universityImages = [
    "/universities/Near east 4.jpg",
    "/universities/near east 3.jpg",
    "/universities/near eas-2.jpg",
    "/Near east 3.jpg",
    "/Near east 4.jpg",
  ];

  const stats = [
    { label: "Students", val: "55,000+", icon: "solar:users-group-rounded-bold" },
    { label: "Programs", val: "20+", icon: "solar:notebook-bold" },
    { label: "Global Rank", icon: "solar:ranking-bold", val: "Top 1252" },
    { label: "Living Cost", val: "€900+", icon: "solar:wallet-money-bold" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest" style={{ color: '#00719c' }}>
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">NEU Nicosia</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
              Near East <span style={{ color: '#00719c' }}>University</span>
            </h1>
            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="w-6 h-6" style={{ color: '#00719c' }} />
              Nicosia, Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-blue-100 border border-blue-50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#f0f9ff' }}>
                  <Icon icon="solar:medal-star-bold" className="w-7 h-7" style={{ color: '#00719c' }} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Academic Status</p>
                  <p className="font-extrabold text-lg uppercase" style={{ color: '#00719c' }}>Global Excellence</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image
              src={universityImages[0]}
              alt="NEU Campus Main"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Grand Library & Campus Center</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="NEU Facilities" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="NEU Labs" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 rounded-full" style={{ backgroundColor: '#00719c' }}></span>
                University details
              </h2>
              <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
                Near East University is a popular destination for international students thanks to its
                <span className="font-bold" style={{ color: '#00719c' }}> English-taught programs</span>, world-class facilities, and
                a warm Mediterranean lifestyle. As a leading institution in Nicosia, it offers a multicultural
                environment and high-standard academic resources including the largest library in the region.
              </p>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "Student friendly", d: "Large international student communities and many English-taught programs.", i: "solar:users-group-rounded-bold" },
                { t: "Affordable lifestyle", d: "Lower living costs compared to many EU destinations.", i: "solar:wallet-money-bold" },
                { t: "Grand Library", d: "Access to millions of resources in one of the world's most modern libraries.", i: "solar:library-bold" },
                { t: "Climate", d: "Warm weather, beaches, and a relaxed lifestyle year-round.", i: "solar:sun-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-blue-50 shadow-sm flex gap-5 hover:border-sky-200 transition-all">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon icon={item.i} className="w-8 h-8" style={{ color: '#00719c' }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
                    <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <Universityprice
              name="Near East University"
              color="#00719c"
              icon={<Microscope />}
              scholarshipLabel="-"
              rows={[
                { program: "Medicine", fiftyPrice: "10,925€", fiftyScholarship: "10,925€", oneHundredPrice: "21,850€", oneHundredScholarship: "1,250€" },
                { program: "Dentistry", fiftyPrice: "10,135€", fiftyScholarship: "10,135€", oneHundredPrice: "20,270€", oneHundredScholarship: "1,250€" },
                { program: "Pharmacy or Veterinary", fiftyPrice: "3,886€", fiftyScholarship: "3,886€", oneHundredPrice: "7,772€", oneHundredScholarship: "750€" },
                { program: "Engineering and other program", fiftyPrice: "2,705€", fiftyScholarship: "2,705€", oneHundredPrice: "5,410€", oneHundredScholarship: "750€" },
              ]}
            />

            {/* Map Area */}
            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
               <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3260.123456789!2d33.3303!3d35.2267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDEzJzM2LjEiTiAzM8KwMTknNDkuMSJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="rounded-[2.2rem]"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Sidebar */}
          <div className="lg:col-span-4">
            <div className="p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8" style={{ backgroundColor: '#00719c', borderBottomColor: '#005a7d', color: 'white' }}>
              <h3 className="text-2xl font-bold mb-8 tracking-tight">University Highlights</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <Icon icon={s.icon} className="text-white w-6 h-6" />
                      </div>
                      <span className="text-white/90 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/20">
                <p className="text-white/80 text-sm italic">
                  I found my university path in Cyprus through this platform. The process was smooth and the housing options helped a lot.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-white">EJ</div>
                  <div>
                    <p className="font-bold text-sm">Emily & John Smith</p>
                    <p className="text-xs text-white/60 uppercase tracking-tighter">Student & Guardian</p>
                  </div>
                </div>
              </div>

              <a
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-white hover:bg-gray-100 font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
                style={{ color: '#00719c' }}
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

export default NearEastUniversityPage;




// "use client";

// import React from 'react';

// import { Icon } from '@iconify/react';

// import Image from 'next/image';

// import Link from 'next/link';

// import Universityprice from '@/components/ui/Universityprice';

// import { Microscope } from 'lucide-react';



// const NearEastUniversityPage = () => {

//   // FIXED Image Paths - Removing /public/ prefix for Next.js

//   const universityImages = [

//     "/universities/Near east 4.jpg",

//     "/universities/near east 3.jpg",

//     "/universities/near eas-2.jpg",

   

//     "/Near east 3.jpg",

//     "/Near east 4.jpg",

//   ];



//   const stats = [

//     { label: "Students", val: "55,000+", icon: "solar:users-group-rounded-bold" },

//     { label: "Programs", val: "20+", icon: "solar:notebook-bold" },

//     { label: "Global Rank", icon: "solar:ranking-bold", val: "Top 1252" },

//     { label: "Living Cost", val: "€900+", icon: "solar:wallet-money-bold" },

//   ];



//   return (

//     <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">

//       <div className="max-w-7xl mx-auto px-6">

       

//         {/* --- Header Section (Navy & Gold Theme) --- */}

//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">

//           <div className="space-y-2">

//             <div className="flex items-center gap-2 text-sm font-bold text-amber-900 uppercase tracking-widest">

//               <Link href="/universities" className="hover:underline">Universities</Link>

//               <span>/</span>

//               <span className="text-gray-400">NEU Nicosia</span>

//             </div>

//             <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">

//               Near East <span className="text-amber-800">University</span>

//             </h1>

//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">

//               <Icon icon="solar:map-point-wave-bold" className="text-amber-800 w-6 h-6" />

//               Nicosia, Northern Cyprus

//             </div>

//           </div>

         

//           <div className="hidden md:block">

//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-blue-100 border border-blue-50 flex items-center gap-4">

//                 <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center">

//                   <Icon icon="solar:medal-star-bold" className="text-amber-800 w-7 h-7" />

//                 </div>

//                 <div>

//                   <p className="text-xs font-bold text-gray-400 uppercase">Academic Status</p>

//                   <p className="text-amber-950 font-extrabold text-lg uppercase">Global Excellence</p>

//                 </div>

//              </div>

//           </div>

//         </div>



//         {/* --- Hero Gallery Grid --- */}

//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">

//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">

//             <Image

//               src={universityImages[0]}

//               alt="NEU Campus Main"

//               fill

//               className="object-cover transition-transform duration-700 group-hover:scale-105"

//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent flex items-end p-10">

//               <p className="text-white text-2xl font-bold">Grand Library & Campus Center</p>

//             </div>

//           </div>

//           <div className="md:col-span-4 grid grid-rows-2 gap-4">

//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">

//               <Image src={universityImages[1]} alt="NEU Facilities" fill className="object-cover" />

//             </div>

//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">

//               <Image src={universityImages[2]} alt="NEU Labs" fill className="object-cover" />

//             </div>

//           </div>

//         </div>



//         {/* --- Main Content --- */}

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

         

//           <div className="lg:col-span-8 space-y-12">

//             <div className="prose prose-lg max-w-none">

//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">

//                 <span className="w-1.5 h-8 bg-amber-500 rounded-full"></span>

//                 University details

//               </h2>

//               <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">

//                 Near East University is a popular destination for international students thanks to its

//                 <span className="text-amber-800 font-bold"> English-taught programs</span>, world-class facilities, and

//                 a warm Mediterranean lifestyle. As a leading institution in Nicosia, it offers a multicultural

//                 environment and high-standard academic resources including the largest library in the region.

//               </p>

//             </div>



//             {/* Features Section */}

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//               {[

//                 { t: "Student friendly", d: "Large international student communities and many English-taught programs.", i: "solar:users-group-rounded-bold" },

//                 { t: "Affordable lifestyle", d: "Lower living costs compared to many EU destinations.", i: "solar:wallet-money-bold" },

//                 { t: "Grand Library", d: "Access to millions of resources in one of the world's most modern libraries.", i: "solar:library-bold" },

//                 { t: "Climate", d: "Warm weather, beaches, and a relaxed lifestyle year-round.", i: "solar:sun-bold" },

//               ].map((item, i) => (

//                 <div key={i} className="bg-white p-6 rounded-3xl border border-blue-50 shadow-sm flex gap-5 hover:border-amber-200 transition-all">

//                   <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">

//                     <Icon icon={item.i} className="text-amber-800 w-8 h-8" />

//                   </div>

//                   <div>

//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>

//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>

//                   </div>

//                 </div>

//               ))}

//             </div>

//               <Universityprice

//         name="Near East University"

//         color="#92400e"

//         icon={<Microscope />}

//         scholarshipLabel="-"

//         rows={[

//           { program: "Medicine", fiftyPrice: "10,925€", fiftyScholarship: "10,925€", oneHundredPrice: "21,850€", oneHundredScholarship: "1,250€" },

//           { program: "Dentistry", fiftyPrice: "10,135€", fiftyScholarship: "10,135€", oneHundredPrice: "20,270€", oneHundredScholarship: "1,250€" },

//           { program: "Pharmacy or Veterinary", fiftyPrice: "3,886€", fiftyScholarship: "3,886€", oneHundredPrice: "7,772€", oneHundredScholarship: "750€" },

//           { program: "Engineering and other program", fiftyPrice: "2,705€", fiftyScholarship: "2,705€", oneHundredPrice: "5,410€", oneHundredScholarship: "750€" },

//         ]}

//       />

//             {/* Map Area */}

//             <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">

//                <iframe

//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3260.123456789!2d33.3303!3d35.2267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDEzJzM2LjEiTiAzM8KwMTknNDkuMSJF!5e0!3m2!1sen!2s!4v1234567890"

//                 width="100%"

//                 height="100%"

//                 style={{ border: 0 }}

//                 allowFullScreen

//                 loading="lazy"

//                 className="rounded-[2.2rem]"

//               ></iframe>

//             </div>

//           </div>



//           {/* Right Side: Navy Sticky Sidebar */}

//           <div className="lg:col-span-4">

//             <div className="bg-amber-800 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-amber-500">

//               <h3 className="text-2xl font-bold mb-8 tracking-tight">University Highlights</h3>

//               <div className="space-y-6">

//                 {stats.map((s, i) => (

//                   <div key={i} className="flex items-center justify-between group">

//                     <div className="flex items-center gap-4">

//                       <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">

//                         <Icon icon={s.icon} className="text-white-400 w-6 h-6" />

//                       </div>

//                       <span className="text-White-100 font-medium">{s.label}</span>

//                     </div>

//                     <span className="text-xl font-black text-white">{s.val}</span>

//                   </div>

//                 ))}

//               </div>



//               <div className="mt-10 pt-8 border-t border-amber-900">

//                 <p className="text-white-300 text-sm italic">

//                   I found my university path in Cyprus through this platform. The process was smooth and the housing options helped a lot.

//                 </p>

//                 <div className="mt-4 flex items-center gap-3">

//                   <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center font-bold text-white-950">EJ</div>

//                   <div>

//                     <p className="font-bold text-sm">Emily & John Smith</p>

//                     <p className="text-xs text-white-400 uppercase tracking-tighter">Student & Guardian</p>

//                   </div>

//                 </div>

//               </div>



//               <a

//                 href="/#contact"

//                 target="_blank"

//                 className="mt-8 w-full py-4 bg-amber-500 hover:bg-amber-400 text-blue-950 font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"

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



// export default NearEastUniversityPage;








// "use client";
// import React from 'react';
// import { Icon } from '@iconify/react';
// import Image from 'next/image';
// import Link from 'next/link';
// import Universityprice from '@/components/ui/Universityprice';
// import { Microscope } from 'lucide-react';

// const NearEastUniversityPage = () => {
//   const universityImages = [
//     "/universities/Near east 4.jpg",
//     "/universities/near east 3.jpg",
//     "/universities/near eas-2.jpg",
//     "/Near east 3.jpg",
//     "/Near east 4.jpg",
//   ];

//   const stats = [
//     { label: "Students", val: "55,000+", icon: "solar:users-group-rounded-bold" },
//     { label: "Programs", val: "20+", icon: "solar:notebook-bold" },
//     { label: "Global Rank", icon: "solar:ranking-bold", val: "Top 1252" },
//     { label: "Living Cost", val: "€900+", icon: "solar:wallet-money-bold" },
//   ];

//   return (
//     // الخلفية بلمسة زرقاء منعشة
//     <div className="bg-[#2563eb]/5 min-h-screen pt-28 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* --- Header Section (Royal Blue Theme) --- */}
//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
//           <div className="space-y-2">
//             <div className="flex items-center gap-2 text-sm font-bold text-[#2563eb] uppercase tracking-widest">
//               <Link href="/universities" className="hover:underline">Universities</Link>
//               <span>/</span>
//               <span className="text-gray-400">NEU Nicosia</span>
//             </div>
//             <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
//               Near East <span className="text-[#2563eb]">University</span>
//             </h1>
//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
//               <Icon icon="solar:map-point-wave-bold" className="text-[#2563eb] w-6 h-6" />
//               Nicosia, Northern Cyprus
//             </div>
//           </div>
          
//           <div className="hidden md:block">
//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-[#2563eb]/10 border border-[#2563eb]/5 flex items-center gap-4">
//                 <div className="w-12 h-12 bg-[#2563eb]/10 rounded-2xl flex items-center justify-center">
//                   <Icon icon="solar:medal-star-bold" className="text-[#2563eb] w-7 h-7" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase">Academic Status</p>
//                   <p className="text-gray-950 font-extrabold text-lg uppercase">Global Excellence</p>
//                 </div>
//              </div>
//           </div>
//         </div>

//         {/* --- Hero Gallery Grid --- */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
//             <Image 
//               src={universityImages[0]} 
//               alt="NEU Campus Main" 
//               fill 
//               className="object-cover transition-transform duration-700 group-hover:scale-105" 
//             />
//             {/* التدرج اللوني فوق الصورة بالأزرق الملكي */}
//             <div className="absolute inset-0 bg-gradient-to-t from-[#1d4ed8]/80 via-transparent to-transparent flex items-end p-10">
//               <p className="text-white text-2xl font-bold">Grand Library & Campus Center</p>
//             </div>
//           </div>
//           <div className="md:col-span-4 grid grid-rows-2 gap-4">
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[1]} alt="NEU Facilities" fill className="object-cover" />
//             </div>
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[2]} alt="NEU Labs" fill className="object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* --- Main Content --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
//           <div className="lg:col-span-8 space-y-12">
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
//                 <span className="w-1.5 h-8 bg-[#2563eb] rounded-full"></span>
//                 University details
//               </h2>
//               <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
//                 Near East University is a popular destination for international students thanks to its 
//                 <span className="text-[#2563eb] font-bold"> English-taught programs</span>, world-class facilities, and 
//                 a warm Mediterranean lifestyle.
//               </p>
//             </div>

//             {/* Features Section */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {[
//                 { t: "Student friendly", d: "Large international student communities and many English-taught programs.", i: "solar:users-group-rounded-bold" },
//                 { t: "Affordable lifestyle", d: "Lower living costs compared to many EU destinations.", i: "solar:wallet-money-bold" },
//                 { t: "Grand Library", d: "Access to millions of resources.", i: "solar:library-bold" },
//                 { t: "Climate", d: "Warm weather and relaxed lifestyle year-round.", i: "solar:sun-bold" },
//               ].map((item, i) => (
//                 <div key={i} className="bg-white p-6 rounded-3xl border border-[#2563eb]/10 shadow-sm flex gap-5 hover:border-[#2563eb]/30 transition-all">
//                   <div className="w-14 h-14 bg-[#2563eb]/5 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon icon={item.i} className="text-[#2563eb] w-8 h-8" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
            
//             <Universityprice 
//               name="Near East University" 
//               color="#2563eb" 
//               icon={<Microscope />}
//               rows={[
//                 { program: "Medicine", fiftyPrice: "10,925€", fiftyScholarship: "10,925€", oneHundredPrice: "21,850€", oneHundredScholarship: "1,250€" },
//                 { program: "Dentistry", fiftyPrice: "10,135€", fiftyScholarship: "10,135€", oneHundredPrice: "20,270€", oneHundredScholarship: "1,250€" },
//                 { program: "Pharmacy or Veterinary", fiftyPrice: "3,886€", fiftyScholarship: "3,886€", oneHundredPrice: "7,772€", oneHundredScholarship: "750€" },
//                 { program: "Engineering", fiftyPrice: "2,705€", fiftyScholarship: "2,705€", oneHundredPrice: "5,410€", oneHundredScholarship: "750€" },
//               ]}
//             />
//           </div>

//           {/* Right Side: Sticky Sidebar (Solid Blue) */}
//           <div className="lg:col-span-4">
//             <div className="bg-[#2563eb] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#1e40af]">
//               <h3 className="text-2xl font-bold mb-8 tracking-tight">University Highlights</h3>
//               <div className="space-y-6">
//                 {stats.map((s, i) => (
//                   <div key={i} className="flex items-center justify-between group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
//                         <Icon icon={s.icon} className="text-white w-6 h-6" />
//                       </div>
//                       <span className="text-white/80 font-medium">{s.label}</span>
//                     </div>
//                     <span className="text-xl font-black text-white">{s.val}</span>
//                   </div>
//                 ))}
//               </div>

//               <a 
//                 href="/#contact"
//                 target="_blank"
//                 className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#2563eb] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

// export default NearEastUniversityPage;







// "use client";
// import React from 'react';
// import { Icon } from '@iconify/react';
// import Image from 'next/image';
// import Link from 'next/link';
// import Universityprice from '@/components/ui/Universityprice';
// import { Activity } from 'lucide-react';

// const UniversityOfKyreniaPage = () => {
//   const universityImages = [
//     "/universities/keyrenia.jpg",
//     "/universities/Kyrenia.webp",
//     "/universities/keyrenia-1.jpg"
//   ];

//   const stats = [
//     { label: "Students", val: "5,000+", icon: "solar:users-group-rounded-bold" },
//     { label: "Programs", val: "20+", icon: "solar:notebook-bold" },
//     { label: "Location", icon: "solar:map-point-bold", val: "Kyrenia Coast" },
//     { label: "Focus", val: "Aviation/Sea", icon: "solar:plain-bold" },
//   ];

//   return (
//     // التغيير هنا: الخلفية العامة بلمسة زرقاء خفيفة وجميلة
//     <div className="bg-[#5c7fa3]/5 min-h-screen pt-28 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* --- Header Section --- */}
//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
//           <div className="space-y-2">
//             {/* التغيير هنا: نصوص باللون الأزرق الجديد الأغنى */}
//             <div className="flex items-center gap-2 text-sm font-bold text-[#5c7fa3] uppercase tracking-widest">
//               <Link href="/universities" className="hover:underline">Universities</Link>
//               <span>/</span>
//               <span className="text-gray-400">UoK Kyrenia</span>
//             </div>
//             <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
//               University of <span className="text-[#5c7fa3]">Kyrenia</span>
//             </h1>
//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
//               <Icon icon="solar:map-point-wave-bold" className="text-[#5c7fa3] w-6 h-6" />
//               Kyrenia (Girne), Northern Cyprus
//             </div>
//           </div>
          
//           <div className="hidden md:block">
//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-[#5c7fa3]/10 border border-[#5c7fa3]/10 flex items-center gap-4">
//                 <div className="w-12 h-12 bg-[#5c7fa3]/10 rounded-2xl flex items-center justify-center">
//                   <Icon icon="solar:buildings-bold" className="text-[#5c7fa3] w-7 h-7" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase">Specialization</p>
//                   <p className="text-gray-900 font-extrabold text-lg uppercase">Maritime & Aviation</p>
//                 </div>
//              </div>
//           </div>
//         </div>

//         {/* --- Hero Gallery Grid --- */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
//             <Image 
//               src={universityImages[0]} 
//               alt="UoK Campus" 
//               fill 
//               className="object-cover transition-transform duration-700 group-hover:scale-105" 
//             />
//             {/* التدرج اللوني فوق الصورة تم تعديله للون الأزرق الجديد الأجمل */}
//             <div className="absolute inset-0 bg-gradient-to-t from-[#5c7fa3]/80 via-transparent to-transparent flex items-end p-10">
//               <p className="text-white text-2xl font-bold">Seafront Campus & Modern Labs</p>
//             </div>
//           </div>
//           <div className="md:col-span-4 grid grid-rows-2 gap-4">
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[1]} alt="UoK Education" fill className="object-cover" />
//             </div>
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[2]} alt="UoK Student Life" fill className="object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* --- Main Content --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
//           <div className="lg:col-span-8 space-y-12">
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
//                 <span className="w-1.5 h-8 bg-[#5c7fa3] rounded-full"></span>
//                 University Details
//               </h2>
//               <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
//                 The University of Kyrenia is the first university in Cyprus specializing in 
//                 <span className="text-[#5c7fa3] font-bold"> Maritime and Aviation studies</span>. 
//                 Located along the beautiful coast of Girne, it offers students a unique Mediterranean lifestyle 
//                 combined with high-tech simulation centers and a focus on practical, career-ready education.
//               </p>
//             </div>

//             {/* Features Section */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {[
//                 { t: "Student Friendly", d: "Dynamic international student community with global support.", i: "solar:users-group-rounded-bold" },
//                 { t: "Affordable Living", d: "Average cost of living ranges from €900 to €1,300 per month.", i: "solar:wallet-money-bold" },
//                 { t: "Specialized Training", d: "Home to advanced flight and marine bridge simulators.", i: "solar:rocket-bold" },
//                 { t: "Coastal Campus", d: "Warm weather and beach access just minutes away.", i: "solar:sun-bold" },
//               ].map((item, i) => (
//                 <div key={i} className="bg-white p-6 rounded-3xl border border-[#5c7fa3]/10 shadow-sm flex gap-5 hover:border-[#5c7fa3]/30 transition-all">
//                   <div className="w-14 h-14 bg-[#5c7fa3]/5 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon icon={item.i} className="text-[#5c7fa3] w-8 h-8" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
            
//             <Universityprice
//               name="University of Kyrenia" 
//               color="#5c7fa3" // تم تغيير اللون هنا في المكون
//               icon={<Activity />}
//               rows={[
//                 { program: "Medicine", fiftyPrice: "7,615€", fiftyScholarship: "7,615€", oneHundredPrice: "15,230€", oneHundredScholarship: "1,250€" },
//                 { program: "Dentistry", fiftyPrice: "5,935€", fiftyScholarship: "5,935€", oneHundredPrice: "11,870€", oneHundredScholarship: "1,250€" },
//                 { program: "Pharmacy + Veterinary", fiftyPrice: "4,300€", fiftyScholarship: "4,300€", seventyFivePrice: "1,400€", seventyFiveScholarship: "1,400€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
//               ]}
//             />

//             {/* Map Area */}
//             <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
//                <iframe 
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3255.456!2d33.33!3d35.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDIwJzAwLjAiTiAzM8KwMTknNDguMCJF!5e0!3m2!1sen!2s!4v123456789"
//                 width="100%" 
//                 height="100%" 
//                 style={{ border: 0 }} 
//                 allowFullScreen 
//                 loading="lazy"
//                 className="rounded-[2.2rem]"
//               ></iframe>
//             </div>
//           </div>

//           {/* Right Side: Sticky Sidebar */}
//           <div className="lg:col-span-4">
//             {/* التغيير هنا: الشريط الجانبي باللون الأزرق الجديد الأجمل والأكثر وضوحاً */}
//             <div className="bg-[#5c7fa3] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#456180]">
//               <h3 className="text-2xl font-bold mb-8 tracking-tight">Quick Insights</h3>
//               <div className="space-y-6">
//                 {stats.map((s, i) => (
//                   <div key={i} className="flex items-center justify-between group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
//                         <Icon icon={s.icon} className="text-white w-6 h-6" />
//                       </div>
//                       <span className="text-white/80 font-medium">{s.label}</span>
//                     </div>
//                     <span className="text-xl font-black text-white">{s.val}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 pt-8 border-t border-white/10">
//                 <p className="text-white/70 text-sm italic">
//                   The process was smooth and the housing options helped a lot. Living in Kyrenia is like being on a permanent holiday.
//                 </p>
//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">ES</div>
//                   <div>
//                     <p className="font-bold text-sm">Emily Smith</p>
//                     <p className="text-xs text-white/50 uppercase tracking-tighter">Student</p>
//                   </div>
//                 </div>
//               </div>

//               {/* التغيير هنا: زر "Apply Now" بلون أبيض بارز ونص بلون الأزرق الجديد */}
//               <a 
//                 href="/#contact"
//                 target="_blank"
//                 className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#5c7fa3] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

// export default UniversityOfKyreniaPage;