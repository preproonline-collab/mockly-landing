const TrendingRoles = () => {
    const roles = [
        { role: "Product Manager", seniority: "Director / VP / Chief Product Officer", comp: "Around 300K–350K USD in large tech; some top CPO roles higher" },
        { role: "Data Scientist", seniority: "Principal / Head of Data Science", comp: "Up to about 2M USD in extreme top cases; 400K–800K common top-band" },
        { role: "AI / ML Engineer", seniority: "Senior / Staff / Principal ML Engineer", comp: "Often 300K+ USD; can exceed 500K USD at big-tech with equity" },
        { role: "GenAI Engineer / LLM Eng", seniority: "Senior / Staff GenAI, similar to ML", comp: "Similar to high-end ML roles, frequently 300K–500K+ USD" },
        { role: "DevOps / SRE", seniority: "Senior / Staff DevOps / SRE", comp: "Up to ~300K–350K USD in top US companies" },
        { role: "Software Engineer", seniority: "Senior / Staff / Principal SWE", comp: "Frequently 300K+ USD; some staff/principal roles much higher with equity" },
        { role: "Cloud Architect / Engineer", seniority: "Senior Cloud / Solutions Architect", comp: "Often 250K–350K USD in leading markets" },
        { role: "Cybersecurity Engineer", seniority: "Senior Security / Security Architect", comp: "Commonly 200K–300K+ USD in top US firms" },
        { role: "Project Manager", seniority: "Senior IT Project / Program Manager", comp: "Roughly 150K–220K+ USD at large tech/consulting firms" },
        { role: "Marketing (Growth/PMM)", seniority: "Senior / Head of Marketing in tech", comp: "Often 200K–300K+ USD in large tech companies" },
        { role: "Data Engineer", seniority: "Senior / Staff Data Engineer", comp: "Frequently 250K–350K+ USD in big-tech hubs" },
        { role: "Operations / Supply Chain", seniority: "Senior Operations / Supply Chain Director", comp: "Commonly 200K–300K+ USD in large global firms" },
        { role: "Sales (AE / Enterprise)", seniority: "Senior Enterprise AE / Sales Director", comp: "With commission, 300K–500K+ USD is achievable in top roles" },
        { role: "Customer Success", seniority: "Senior CSM / Head of Customer Success", comp: "Roughly 180K–250K+ USD in large SaaS companies" }
    ];

    return (
        <section className="py-20 px-4 md:px-8 lg:px-12 bg-white rounded-[3.5rem] border border-border-soft mb-12 overflow-hidden" id="trending-roles">
            <div className="max-w-[1200px] mx-auto text-center mb-16">
                <span className="text-orange-600 font-bold tracking-wider uppercase text-xs bg-orange-50 px-3 py-1 rounded-full mb-3 inline-block border border-orange-100">Market Insights</span>
                <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-6">Trending Job Roles</h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto">Prepare for high-stakes interviews in these high-demand tracks. Mockly tracks the most competitive roles globally.</p>
            </div>

            <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="py-6 px-6 text-sm font-extrabold uppercase tracking-widest text-text-muted">Interview Type / Job Role</th>
                            <th className="py-6 px-6 text-sm font-extrabold uppercase tracking-widest text-text-muted">Example Seniority</th>
                            <th className="py-6 px-6 text-sm font-extrabold uppercase tracking-widest text-text-muted text-right">Typical Top Comp (Yearly)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {roles.map((item, index) => (
                            <tr key={index} className="group hover:bg-gray-50/50 transition-colors">
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-3">
                                        <div className="size-2 rounded-full bg-accent-orange opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <span className="font-bold text-text-main text-lg whitespace-nowrap">{item.role}</span>
                                    </div>
                                </td>
                                <td className="py-5 px-6 text-text-muted font-medium text-base min-w-[200px]">{item.seniority}</td>
                                <td className="py-5 px-6 text-right whitespace-nowrap">
                                    <span className="font-bold text-black bg-gray-100 px-4 py-1.5 rounded-full text-sm group-hover:bg-accent-orange transition-colors">
                                        {item.comp.split(';')[0]}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-12 text-center">
                <p className="text-xs text-text-muted font-bold uppercase tracking-widest opacity-60">Source: Market Data 2024-25 • Global Averages</p>
            </div>
        </section>
    );
};

export default TrendingRoles;
