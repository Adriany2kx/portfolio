import projects from '../data/projects.json'

export function Projects() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-10">Projects</h1>
      <div className="space-y-10">
        {projects.map((project) => (
          <article key={project.slug} className="space-y-2">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-medium">{project.name}</h2>
              <span className="text-sm text-text-faint">{project.year}</span>
            </div>
            <p className="text-text-muted">{project.description}</p>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-text-faint">
              {project.tech.map((t, i) => (
                <span key={t}>
                  {t}{i < project.tech.length - 1 && <span className="ml-2">/</span>}
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm pt-1">
              {project.link && (
                <a href={project.link} className="text-text-muted hover:text-text underline underline-offset-2">
                  Live
                </a>
              )}
              {project.github && (
                <a href={project.github} className="text-text-muted hover:text-text underline underline-offset-2">
                  Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
