export default function Navbar() {
  return (
    
    <nav className="w-full px-[5%] py-4 bg-white/5 border-b border-white/10 backdrop-blur-lg mb-8 flex justify-end items-center">

      <div className="text-2xl font-bold text-violet-600 tracking-wide font-display mr-auto">
        SUBHASH PAINGORIYA
      </div>

      <ul className="flex gap-20 list-none mr-[30px]">
        <li>
            <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-violet-600 hover:rounded-xl  transition-1 duration-300" href="#">
                Home
            </a>
        </li>
        <li>
            <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-violet-600 hover:rounded-xl transition-1 duration-300" href="#">
                About
            </a>
        </li>
        <li>
            <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-violet-600 hover:rounded-xl transition-1 duration-300" href="#">
                Projects
            </a>
        </li>
        <li>
            <a className="relative text-[1.05rem] px-3 py-1 font-medium text-slate-200 no-underline hover:bg-violet-600 hover:rounded-xl transition-1 duration-300" href="#">
                Contact
            </a>
        </li>
      </ul>

    </nav>
  )
}