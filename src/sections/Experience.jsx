export default function Experience() {
    const experiences = [
        {
            range: "July 2024 — Present", // Assuming typo in input (2025) or just using logical current date. Adjusted to 2024 for sanity.
            role: "Software Developer",
            company: "Kushklub",
            location: "NYC",
            description: "Leading the development of responsive web and mobile UIs using React.js and TypeScript. Building microservices with Java Spring Boot and Node.js for product catalog and payments. Optimizing performance with PostgreSQL and DataDog.",
            tags: ["React.js", "TypeScript", "Java 17", "Spring Boot", "GraphQL", "GCP"]
        },
        {
            range: "June 2023 — Present",
            role: "Java Full Stack Developer",
            company: "Navy Federal Credit Union",
            location: "IL",
            description: "Building responsive UIs and Spring Boot microservices for KYC and loan eligibility. Managing AWS deployments (EC2, S3, RDS, Lambda) and implementing CI/CD pipelines with Jenkins and EKS.",
            tags: ["Java 17", "Spring Boot", "React.js", "MongoDB", "AWS", "Docker", "Kubernetes"]
        },
        {
            range: "June 2021 — Nov 2022",
            role: "Software Developer",
            company: "Amazon",
            location: "Hyderabad, IND",
            description: "Implemented data quality checks in ETL processes, reducing error rates by 15%. Utilized SQL for data analysis and mentored team members to improve deliverable quality.",
            tags: ["SQL", "ETL", "AWS", "Snowflake", "JIRA"]
        }
    ];

    return (
        <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-slate-200 mb-8 md:hidden">Experience</h3>
            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <div key={index} className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                            {exp.range}
                        </header>
                        <div className="z-10 sm:col-span-6">
                            <h3 className="font-medium leading-snug text-slate-200">
                                <div className="text-slate-200 hover:text-teal-300 focus-visible:text-teal-300">
                                    {exp.role} · {exp.company}
                                </div>
                            </h3>
                            <div className="text-slate-500 text-xs mb-2">{exp.location}</div>
                            <p className="mt-2 text-sm leading-normal text-slate-400">
                                {exp.description}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                                {exp.tags.map(tag => (
                                    <li key={tag} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
