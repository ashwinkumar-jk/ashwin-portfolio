export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-bold">
        Ashwin Kumar JK
      </h1>

      <p className="text-xl mt-4 text-gray-500">
        Full Stack Developer
      </p>

      <p className="mt-2">
        Java | Spring Boot | Vue.js | Node.js | PostgreSQL
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="https://github.com/ashwinkumar-jk"
          className="px-5 py-2 bg-black text-white rounded-lg"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/ashwinkumarjk/"
          className="px-5 py-2 border rounded-lg"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}