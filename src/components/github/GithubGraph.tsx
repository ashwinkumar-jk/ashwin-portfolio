"use client"

import dynamic from "next/dynamic"

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false }
)

export default function GithubGraph() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-2">
        GitHub Activity
      </h2>

      <p className="text-gray-500 mb-10">
        Click the graph to view my GitHub profile
      </p>

      <div className="flex justify-center">
        <a
          href="https://github.com/ashwinkumar-jk"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-105 transition"
        >
          <GitHubCalendar
            username="ashwinkumar-jk"
            blockSize={15}
            blockMargin={5}
            fontSize={16}
          />
        </a>
      </div>
    </section>
  )
}