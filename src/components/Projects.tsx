const projects = [
  {
    title: "Track and Trace",
    desc: "Commodity traceability platform tracking goods lifecycle from procurement to sales.",
    tech: "Vue.js, Node.js, Spring Boot"
  },
  {
    title: "OFIS",
    desc: "Farmer information management platform with geospatial integrations.",
    tech: "Spring Boot, PostgreSQL"
  },
  {
    title: "GeoDB",
    desc: "Geospatial database system storing and validating farmer plot polygon data.",
    tech: "Spring Boot, PostgreSQL"
  }
]

export default function Projects() {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <div key={i} className="p-6 border rounded-xl">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-gray-600">{p.desc}</p>
            <p className="mt-3 text-sm">{p.tech}</p>
          </div>
        ))}
      </div>
    </section>
  )
}