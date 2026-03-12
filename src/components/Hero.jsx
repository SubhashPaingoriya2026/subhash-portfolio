// // export default function Hero() {
// //   return (
// //     <section className="bg-black text-white flex just items-center pt-24 pb-20">

// //       <div className="max-w-7xl px-10 flex items-center gap-16 ">

// //         {/* Profile Image */}
// //         <div className="w-64 h-64 rounded-full overflow-hidden border-[1.5px] border-sky-400">
// //           <img
// //             src='/image/profile.png'
// //             alt="profile"
// //             className="w-full h-full object-cover"
// //           />
// //         </div>

// //         {/* Text Content */}
// //         <div className="space-y-6">

// //           <p className="text-sky-400 tracking-[0.1em] text-5xl font-bold font-mono">
// //             <span className="text-white">Hi, I'm</span> SUBHASH PAINGORIYA
// //           </p>

// //           <h1 className="text-6xl font-bold text-white">
// //             SOFTWARE ENGINEER
// //           </h1>

// //           {/* Buttons */}
// //           <div className="flex gap-6 pt-4">

// //             <button className="bg-sky-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-sky-500 transition">
// //               GET IN TOUCH →
// //             </button>

// //             <button className="border border-sky-400 text-sky-400 px-6 py-3 rounded-lg font-medium hover:bg-sky-400 hover:text-black transition">
// //               DOWNLOAD RESUME ↓
// //             </button>

// //           </div>

// //         </div>

// //       </div>

// //     </section>
// //   )
// // }


// export default function Hero() {
//   return (
//     <section className="bg-black text-white pt-32 pb-24">

//       <div className="max-w-6xl mx-auto px-8 flex items-center gap-16">

//         {/* Profile Image */}
//         <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.4)] shrink-0">
//           <img
//             src="./image/profile.png"
//             alt="profile"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Text Content */}
//         <div className="space-y-6">

//           {/* Intro */}
//           <p className="text-sky-400 tracking-widest text-4xl text-white font-bold font-mono">
//             Hi, I'M
//           </p>

//           {/* Name */}
//           <h1 className="text-5xl md:text-6xl font-bold">
//             <span className="text-sky-400">SUBHASH PAINGORIYA</span>
//           </h1>

//           {/* Role */}
//           <h2 className="text-4xl font-bold text-white">
//             SOFTWARE ENGINEER
//           </h2>

//           {/* Tagline */}
//           <p className="text-gray-400 text-lg max-w-xl">
//             Frontend Developer specializing in React, Tailwind and modern UI systems.
//           </p>

//           {/* Buttons */}
//           <div className="flex gap-6 pt-4">

//             <button className="bg-sky-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-sky-500 hover:scale-105 transition">
//               GET IN TOUCH →
//             </button>

//             <button className="border border-sky-400 text-sky-400 px-6 py-3 rounded-lg font-medium hover:bg-sky-400 hover:text-black hover:scale-105 transition">
//               DOWNLOAD RESUME ↓
//             </button>

//           </div>

//           {/* Social Links */}
//           <div className="flex gap-6 pt-6 text-gray-400 text-lg">

//             <a 
//               href="https://github.com/" 
//               className="hover:text-sky-400 transition"
//               target="_blank"
//             >
//               GitHub
//             </a>

//             <a 
//               href="https://linkedin.com/" 
//               className="hover:text-sky-400 transition"
//               target="_blank"
//             >
//               LinkedIn
//             </a>

//             <a 
//               href="https://instagram.com/" 
//               className="hover:text-sky-400 transition"
//               target="_blank"
//             >
//               Instagram
//             </a>

//           </div>

//         </div>

//       </div>

//     </section>
//   )
// }


import { Github, Linkedin, Instagram } from "lucide-react"

export default function Hero() {
  return (
    <section className="bg-black text-white pt-40 pb-28">

      <div className="max-w-6xl mx-auto px-8 flex items-center gap-16">

        {/* Profile */}
        <div className="w-72 h-72 rounded-full overflow-hidden  border-sky-400 shadow-[0_0_40px_rgba(56,189,248,0.35)] shrink-0">

          <img
            src="/image/profile.png"
            alt="profile"
            className="w-full h-full object-cover"
          />

        </div>

        {/* Content */}
        <div className="space-y-6">

          <p className=" tracking-widest text-white">
            HI, I'M
          </p>

          <h1 className="text-6xl font-bold text-sky-400">
            SUBHASH PAINGORIYA
          </h1>

          <h2 className="text-4xl font-semibold">
            SOFTWARE ENGINEER
          </h2>

          <p className="text-gray-400 max-w-xl text-lg">
            Frontend Developer specializing in React, Tailwind and modern UI systems.
          </p>

          {/* Buttons */}
          <div className="flex gap-6 pt-4">

            <button className="bg-sky-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-sky-500 hover:scale-105 transition">
              GET IN TOUCH →
            </button>

            <button className="border border-sky-400 text-sky-400 px-6 py-3 rounded-lg font-medium hover:bg-sky-400 hover:text-black hover:scale-105 transition">
              DOWNLOAD RESUME ↓
            </button>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 pt-6 text-gray-400">

            <a className="hover:text-sky-400 transition">
              <Github size={40}/>
            </a>

            <a className="hover:text-sky-400 transition">
              <Linkedin size={40}/>
            </a>

            <a className="hover:text-sky-400 transition">
              <Instagram size={40}/>
            </a>

          </div>

        </div>

      </div>

    </section>
  )
}