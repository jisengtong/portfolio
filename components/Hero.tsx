import Image from "next/image"

export default function Hero() {
  return (
    <div className="mt-8 md:mt-20 grid gap-8 md:grid-cols-2 md:px-14 lg:px-20 items-center">
      <div className="order-1 md:-order-1" data-aos="fade-in">
        <h1 className="font-bold text-3xl md:text-5xl">
          Hi, I'm a Tong Ji Seng.
        </h1>
        <p className="mt-4 md:mt-6 text-gray-600">
          A full-stack web developer passionate on creating attractive and user-friendly web applications. I have 2 years of experience working in a fintech company, currently available for full-time opportunities. Let's build something impactful together!
        </p>
      </div>
      <div data-aos="fade-in" data-aos-delay="200">
        <Image src="https://placehold.co/600x400" alt="Profile Picture" width={400} height={400} className="mx-auto" />
      </div>
    </div>
  )
}

