import { Github, Folder } from 'lucide-react';

export default function Projects() {
    const projects = [
        {
            title: "Microservices Architecture",
            description: "Designed and implemented scalable microservices using Spring Boot and Java 17. Integrated with AWS (S3, RDS, Lambda) for robust cloud deployment.",
            tech: ["Spring Boot", "Java 17", "AWS", "Microservices"],
            icon: "backend"
        },
        {
            title: "Responsive Web Applications",
            description: "Built high-performance, responsive user interfaces using React.js and TypeScript. Ensured seamless user experiences and cross-browser compatibility.",
            tech: ["React.js", "TypeScript", "HTML5", "CSS3"],
            icon: "frontend"
        },
        {
            title: "ETL & Data Processing",
            description: "Implemented efficient ETL processes and data quality checks using SQL and Python. Optimized data validation workflows for improved accuracy.",
            tech: ["SQL", "Python", "ETL", "Data Processing"],
            icon: "data"
        }
    ];

    return (
        <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-slate-200 mb-8 md:hidden">Projects</h3>
            <ul className="group/list space-y-12">
                {projects.map((project, index) => (
                    <li key={index} className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                        <div className="z-10 sm:col-span-2">
                            <div className="flex items-center justify-center h-20 w-32 rounded border border-slate-700 bg-slate-800/50">
                                <Folder size={32} className="text-slate-500" />
                            </div>
                        </div>
                        <div className="z-10 sm:col-span-6">
                            <h3>
                                <div className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base">
                                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                    <span>{project.title}</span>
                                </div>
                            </h3>
                            <p className="mt-2 text-sm leading-normal text-slate-400">
                                {project.description}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                                {project.tech.map(t => (
                                    <li key={t} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
