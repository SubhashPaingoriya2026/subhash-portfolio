// export default function Navbar() {
//   return (
    
//     <nav className="w-full px-[5%] py-4 bg-white/5 border-b border-white/10 backdrop-blur-lg mb-8 flex justify-end items-center">

//       <div className="text-2xl font-bold text-sky-400 tracking-wide font-display mr-auto">
//         SUBHASH PAINGORIYA
//       </div>

//       <ul className="flex gap-20 list-none mr-[30px]">
//         <li>
//             <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-sky-400 hover:rounded-xl hover:text-black transition-1 duration-300" href="#">
//                 Home
//             </a>
//         </li>
//         <li>
//             <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-sky-400 hover:rounded-xl hover:text-black transition-1 duration-300" href="#">
//                 About
//             </a>
//         </li>
//         <li>
//             <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-sky-400 hover:rounded-xl hover:text-black transition-1 duration-300" href="#">
//                 Projects
//             </a>
//         </li>
//         <li>
//             <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-sky-400 hover:rounded-xl hover:text-black transition-1 duration-300" href="#">
//                 Contact
//             </a>
//         </li>
//       </ul>

//     </nav>
//   )
// }

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-white/10 z-50">

      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-sky-400 tracking-wide">
          SUBHASH PAINGORIYA
        </h1>

        {/* Navigation */}
        <ul className="flex gap-10 text-gray-300">

          <li>
            <a className="hover:text-sky-400 transition">
              Home
            </a>
          </li>

          <li>
            <a className="hover:text-sky-400 transition">
              About
            </a>
          </li>

          <li>
            <a className="hover:text-sky-400 transition">
              Projects
            </a>
          </li>

          <li>
            <a className="hover:text-sky-400 transition">
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  )
}