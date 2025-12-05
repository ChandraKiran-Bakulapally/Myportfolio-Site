export default function Skills() {
    const skillCategories = [
        { name: "Languages", skills: ["Java (8-17)", "Python", "TypeScript", "JavaScript", "Node.js"] },
        { name: "Frontend", skills: ["React.js", "Angular 11", "HTML5", "CSS3", "Bootstrap", "jQuery"] },
        { name: "Backend", skills: ["Spring Boot", "Spring MVC", "Node.js"] },
        { name: "Cloud & DevOps", skills: ["AWS (EC2, S3, RDS, Lambda)", "GCP", "Docker", "Kubernetes", "Jenkins"] },
        { name: "Databases", skills: ["MongoDB", "PostgreSQL", "MySQL"] }
    ];

    return (
        <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-slate-200 mb-8 md:hidden">Skills</h3>

            <div className="space-y-8">
                {skillCategories.map((category) => (
                    <div key={category.name}>
                        <h4 className="text-sm font-semibold text-slate-200 mb-3">{category.name}</h4>
                        <div className="flex flex-wrap gap-2">
                            {category.skills.map(skill => (
                                <div key={skill} className="rounded-full bg-slate-800/50 px-3 py-1 text-xs text-slate-300 border border-slate-700/50 hover:border-teal-300/30 transition cursor-default">
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
