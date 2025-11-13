import Image from "next/image"
import Letter from "@/public/images/t-letter.png"

export default function Header() {
  return (
    <header className="p-4 shadow-lg bg-white rounded-lg flex justify-between items-center">
      <div className="font-bold flex items-center gap-1">
        <Image src={Letter} alt="T Letter Image" width={40} height={40} />
         <span className="text-sm sm:text-base">TONG JI SENG</span>
      </div>
      <a href="#contacts" className="text-sm py-2 px-4 rounded-full bg-black text-white transition duration-300 hover:bg-gray-200 hover:text-black">Contact Me</a>
    </header>
  )
}

