
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        Hello, my name is James Aaron Asur!
      </h1>

      <p className="text-gray-700 mb-4">
        I am a student who enjoys learning about
        technology and web development.
        I want to improve my skills in creating websites.
      </p>

      <Link
        href="/projects"
        className="text-blue-600 underline"
      >
        See my projects
      </Link>
    </main>
  );
}
