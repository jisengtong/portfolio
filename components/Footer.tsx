import Image from "next/image"
import Nextjs from "@/public/images/next-js.png"
import Tailwindcss from "@/public/images/tailwindcss.png"

export default function Footer() {
  return (
    <div className="mt-8 flex items-center justify-between shadow-lg bg-white rounded-lg p-4 flex-col sm:flex-row gap-4 sm:gap-0">
      <div>
        <span className="font-bold">Website made with:</span>
        <div className="flex gap-2 items-center justify-center sm:justify-normal">
          <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer"><Image src={Nextjs} alt="Next.js Image" /></a>
          <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer"><Image src={Tailwindcss} alt="TailwindCSS Image" /></a>
        </div>
      </div>
      <span className="text-sm">Created in 2025.</span>
    </div>
  )
}

