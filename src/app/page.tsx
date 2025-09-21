import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-8">
      {/* Left Side Text */}
      <div className="flex-1">
        <h2 className="text-4xl font-bold mb-4 text-green-500">Hi, I am Rizwan Hassan 👋</h2>
        <p className="text-lg mb-6">
          A passionate <span className="font-semibold text-blue-600">Web Developer</span> 
          who loves building modern, responsive, and user-friendly websites.
          I specialize in <strong>Next.js, TypeScript, and Tailwind CSS</strong>.
        </p>
        <a
          href="/about"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Learn More
        </a>
      </div>

      {/* Right Side Image */}
      <div className="flex-1">
        <Image
          src="/new.jpg"
          alt="Profile Picture"
          width={400}
          height={400}
          className="rounded-lg shadow-lg mx-auto"
        />
      </div>
    </div>
  );
}
