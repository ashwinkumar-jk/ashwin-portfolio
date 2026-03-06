export default function Skills() {

const skills = [
"Java",
"Spring Boot",
"Node.js",
"Vue.js",
"React",
"PostgreSQL",
"MongoDB",
"Docker",
"Jenkins",
"Azure"
]

return (
<section className="py-20 text-center">

<h2 className="text-3xl font-bold mb-10">
Tech Stack
</h2>

<div className="flex flex-wrap justify-center gap-4">
{skills.map(skill => (

<span
key={skill}
className="px-4 py-2 border rounded-full"
>
{skill}
</span>

))}
</div>

</section>
)
}