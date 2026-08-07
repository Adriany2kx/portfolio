import experience from '../data/experience.json'

export function Experience() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-10">Experience</h1>
      <div className="space-y-8">
        {experience.map((job, i) => (
          <article key={i} className="space-y-1">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-medium">{job.role}</h2>
              <span className="text-sm text-text-faint">
                {job.startDate} — {job.endDate}
              </span>
            </div>
            <p className="text-sm text-text-faint">{job.company}, {job.location}</p>
            <p className="text-text-muted pt-1">{job.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-14 pt-10 border-t border-border">
        <h2 className="text-xl font-semibold mb-6">Education</h2>
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-lg font-medium">BSc Computer Science</span>
            <span className="text-sm text-text-faint">2023 — 2026</span>
          </div>
          <p className="text-sm text-text-faint">University of East Anglia</p>
          <p className="text-text-muted pt-1">
            Dissertation: MentorHub (First Class, 70%). Secure Software Development (First Class, 75%). Database Systems (First Class, 70%).
          </p>
        </div>
      </div>
    </div>
  )
}
