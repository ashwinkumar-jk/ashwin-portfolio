import { projects } from "../../data/projects"

export default function ProjectCard(){

return(

<section className="py-20">

<h2 className="text-4xl font-bold text-center mb-10">
Projects
</h2>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

{projects.map((project,i)=>(

<div
key={i}
className="p-6 border rounded-xl hover:shadow-xl transition"
>

<h3 className="text-xl font-semibold">
{project.title}
</h3>

<p className="mt-4 text-gray-500">
<strong>Problem:</strong> {project.problem}
</p>

<p className="mt-3 text-gray-500">
<strong>Solution:</strong> {project.solution}
</p>

<p className="mt-3 text-gray-500">
<strong>Impact:</strong> {project.impact}
</p>

<div className="mt-4 flex flex-wrap gap-2">

{project.tech.map((t) => (

<span
key={t}
className="px-2 py-1 border rounded"
>
{t}
</span>

))}

</div>

</div>

))}

</div>

</section>

)

}