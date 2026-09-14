import { motion } from 'framer-motion';
import {
    ArrowRight,
    BriefcaseBusiness,
    CheckCircle2,
    Code2,
    Database,
    Globe2,
    Layers3,
    Mail,
    Menu,
    Server,
    X,
    Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
const navItems = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Expertise', '#expertise'],
    ['Stack', '#stack'],
    ['Projects', '#projects'],
    ['Services', '#services'],
    ['Contact', '#contact'],
];

const technologies = [
    {
        category: 'Frontend',
        icon: Globe2,
        items: ['React', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
    },
    {
        category: 'Backend',
        icon: Server,
        items: ['Laravel', 'PHP', 'Node.js', 'REST APIs'],
    },
    {
        category: 'Database',
        icon: Database,
        items: ['MySQL', 'SQLite', 'MariaDB'],
    },
    {
        category: 'Integration',
        icon: Zap,
        items: ['OLT / ONU', 'RADIUS', 'External APIs'],
    },
];



const services = [
    {
        number: '01',
        title: 'Full-Stack Development',
        description:
            'Modern web applications built with a strong connection between frontend experience, backend logic, and data.',
    },
    {
        number: '02',
        title: 'Business Systems',
        description:
            'Custom systems that transform complicated business processes into organized and maintainable digital workflows.',
    },
    {
        number: '03',
        title: 'API & System Integration',
        description:
            'Connect applications and external services through reliable APIs and structured integration workflows.',
    },
    {
        number: '04',
        title: 'Workflow Automation',
        description:
            'Reduce repetitive manual work by turning operational processes into practical software solutions.',
    },
];

const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
        },
    },
};

const revealScale = {
    hidden: {
        opacity: 0,
        y: 20,
        scale: 0.98,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
        },
    },
};

const revealLeft = {
    hidden: {
        opacity: 0,
        x: -24,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
        },
    },
};

const revealRight = {
    hidden: {
        opacity: 0,
        x: 24,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
        },
    },
};

export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
const [activeSection, setActiveSection] = useState('about');
const contactForm = useForm({
    name: '',
    email: '',
    subject: '',
    message: '',
});
useEffect(() => {
    const sections = navItems
        .map(([, href]) => document.querySelector(href))
        .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
        (entries) => {
            const visibleSection = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

            if (visibleSection?.target.id) {
                setActiveSection(`#${visibleSection.target.id}`);
            }
        },
        {
            rootMargin: '-20% 0px -65% 0px',
            threshold: [0, 0.1, 0.25, 0.5],
        },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
}, []);
    return (
        <main className="min-h-screen overflow-hidden bg-[#080D18] text-white">
            {/* Background */}
            <div className="pointer-events-none fixed inset-0 -z-0">
                <div className="absolute left-1/2 top-[-18rem] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

                <div className="absolute right-[-10rem] top-[35%] h-[25rem] w-[25rem] rounded-full bg-cyan-400/5 blur-[100px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                        backgroundSize: '48px 48px',
                    }}
                />
            </div>

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080D18]/75 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                    <a href="#" className="group flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] shadow-lg shadow-blue-500/5">
                            <span className="text-sm font-bold tracking-tight text-blue-400">
                                JS
                            </span>
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold tracking-wide text-white">
                                Jimuel Silvestre
                            </p>

                            <p className="text-xs text-slate-500">
                                Full-Stack Developer
                            </p>
                        </div>
                    </a>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navItems.map(([label, href]) => (
                            <a
                                key={label}
                                href={href}
                                className={`relative text-sm transition ${
                                    activeSection === href
                                        ? 'text-white'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {label}

                                {activeSection === href && (
                                    <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-400" />
                                )}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        <a
                            href="https://github.com/JimuelSilvestre"
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-blue-400/30 hover:bg-blue-400/5 hover:text-white"
                            aria-label="GitHub"
                        >
                            <Code2 className="h-4 w-4" />
                        </a>

                        <a
                            href="#contact"
                            className="ml-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#080D18] transition hover:bg-blue-100"
                        >
                            Let's Talk
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg border border-white/10 p-2.5 text-slate-300 md:hidden"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </div>

                {menuOpen && (
                    <div className="mx-6 mb-4 rounded-2xl border border-white/10 bg-[#0D1525]/95 p-4 backdrop-blur-xl md:hidden">
                        <nav className="flex flex-col gap-1">
                            {navItems.map(([label, href]) => (
                                <a
                                    key={label}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className="rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                                >
                                    {label}
                                </a>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            {/* Hero */}
  <section className="relative z-10 mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-6 pb-24 pt-16 lg:px-8">
    <div className="grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Hero Content */}
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: 0.08,
                    },
                },
            }}
        >
            {/* Availability */}
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-2 text-xs font-medium text-emerald-300"
                >   
                    <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                Available for opportunities
            </motion.div>

            {/* Intro */}
<motion.p
    variants={{
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0 },
    }}
    className="mb-5 text-sm font-medium uppercase tracking-[0.28em] text-slate-500"
>                Hello, I'm Jimuel
            </motion.p>

            {/* Main Heading */}
            <motion.h1
                variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0 },
                }}
                className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >                I build
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                    business systems that work.
                </span>
            </motion.h1>

            {/* Description */}
                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg"
                >                
                I'm a{' '}
                <span className="font-medium text-slate-200">
                    Full-Stack Developer
                </span>{' '}
                focused on building business applications, workflow
                systems, APIs, and real-world integrations using modern
                web technologies.
            </motion.p>

            {/* Professional Tags */}
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500"
                >   
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Full-Stack Development
                </div>

                <span className="hidden h-4 w-px bg-white/10 sm:block" />

                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Business Systems
                </div>

                <span className="hidden h-4 w-px bg-white/10 sm:block" />

                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    API Integration
                </div>
            </motion.div>

            {/* CTA Buttons */}
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    className="mt-9 flex flex-col gap-3 sm:flex-row"
                >  
                <a
                    href="#projects"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
                >
                    View My Work

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                    <Mail className="h-4 w-4" />

                    Let's Work Together
                </a>
            </motion.div>

            {/* Technology Strip */}
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: { opacity: 1, y: 0 },
                }}
                className="mt-12 flex flex-wrap items-center gap-5 text-sm text-slate-500"
            >
                <span className="h-px w-10 bg-white/10" />

                <span className="transition-colors hover:text-slate-300">
                    Laravel
                </span>

                <span className="transition-colors hover:text-slate-300">
                    React
                </span>

                <span className="transition-colors hover:text-slate-300">
                    TypeScript
                </span>

                <span className="transition-colors hover:text-slate-300">
                    Node.js
                </span>

                <span className="transition-colors hover:text-slate-300">
                    MySQL
                </span>
            </motion.div>
        </motion.div>

        {/* Hero Code Panel */}
        <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="relative hidden lg:block"
        >
            <div className="absolute -inset-8 rounded-[3rem] bg-blue-500/5 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1525]/80 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
                {/* Code Window */}
                <div className="rounded-2xl border border-white/10 bg-[#080D18] p-6">
                    {/* Window Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                            <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                            <div className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                        </div>

                        <span className="font-mono text-[10px] text-slate-600">
                            developer.ts
                        </span>
                    </div>

                    {/* Code */}
                    <div className="space-y-4 font-mono text-sm">
                        <p className="text-slate-600">
                            <span className="text-blue-400">
                                const
                            </span>{' '}
                            developer = {'{'}
                        </p>

                        <p className="pl-5 text-slate-400">
                            name:{' '}
                            <span className="text-cyan-300">
                                'Jimuel Silvestre'
                            </span>
                            ,
                        </p>

                        <p className="pl-5 text-slate-400">
                            role:{' '}
                            <span className="text-cyan-300">
                                'Full-Stack Developer'
                            </span>
                            ,
                        </p>

                        <p className="pl-5 text-slate-400">
                            focus:{' '}
                            <span className="text-cyan-300">
                                'Business Systems'
                            </span>
                            ,
                        </p>

                        <p className="pl-5 text-slate-400">
                            stack: [
                        </p>

                        <p className="pl-10 text-blue-300">
                            'Laravel',
                        </p>

                        <p className="pl-10 text-blue-300">
                            'React',
                        </p>

                        <p className="pl-10 text-blue-300">
                            'TypeScript',
                        </p>

                        <p className="pl-10 text-blue-300">
                            'Node.js',
                        </p>

                        <p className="pl-5 text-slate-400">
                            ],
                        </p>

                        <p className="pl-5 text-slate-400">
                            mindset:{' '}
                            <span className="text-cyan-300">
                                'Build. Integrate. Improve.'
                            </span>
                        </p>

                        <p className="text-slate-600">
                            {'}'}
                        </p>
                    </div>
                </div>

                {/* Technology Cards */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                        ['Laravel', 'Backend'],
                        ['React', 'Frontend'],
                        ['Node.js', 'Runtime'],
                        ['MySQL', 'Database'],
                    ].map(([title, subtitle]) => (
                        <div
                            key={title}
                            className="group rounded-xl border border-white/5 bg-white/[0.025] p-3 transition hover:border-blue-400/20 hover:bg-blue-400/[0.04]"
                        >
                            <p className="text-xs font-medium text-slate-300">
                                {title}
                            </p>

                            <p className="mt-1 text-[10px] text-slate-600">
                                {subtitle}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    </div>
</section>
<section className="relative border-y border-white/10 bg-white/[0.02]">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
            {[
                {
                    value: 'Full-Stack',
                    label: 'Development',
                    description: 'Frontend to backend',
                },
                {
                    value: 'Business',
                    label: 'Systems',
                    description: 'Built around real workflows',
                },
                {
                    value: 'API',
                    label: 'Integration',
                    description: 'Connected systems & services',
                },
                {
                    value: 'Modern',
                    label: 'Technology',
                    description: 'Laravel • React • TypeScript',
                },
            ].map((item) => (
                <div
                    key={item.label}
                    className="group px-5 py-8 sm:px-7 sm:py-10 lg:px-10"
                >
                    <div className="text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-300 sm:text-2xl">
                        {item.value}
                    </div>

                    <div className="mt-1 text-sm font-medium text-slate-300">
                        {item.label}
                    </div>

                    <p className="mt-2 text-xs leading-5 text-slate-600">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    </div>
</section>

            {/* About */}
            <motion.section
                id="about"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
            >
                <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
                    <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                                About
                            </p>

                            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                Building software around real problems.
                            </h2>
                        </div>

                        <div className="space-y-6 text-base leading-8 text-slate-400">
                            <p>
                                I build full-stack applications and business
                                systems designed to make complicated
                                operational processes easier to manage.
                            </p>

                            <p>
                                My work focuses on connecting thoughtful
                                frontend experiences with reliable backend
                                systems, databases, APIs, and external
                                services.
                            </p>

                            <div className="grid gap-4 pt-4 sm:grid-cols-2">
                                {[
                                    'Full-Stack Web Development',
                                    'Business System Development',
                                    'API & System Integration',
                                    'Workflow Automation',
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4"
                                    >
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                                        <span className="text-sm text-slate-300">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>
                        {/* Experience */}
<motion.section
    id="experience"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            {/* Left */}
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Experience
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Building systems from the ground up.
                </h2>

                <p className="mt-5 max-w-md leading-7 text-slate-400">
                    Over the past 1 year and 4 months, I've been involved in
                    developing and continuously improving a real-world CRM
                    platform used to manage business operations, subscribers,
                    network services, and field workflows.
                </p>
            </div>

            {/* Timeline */}
            <div className="relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />

                <div className="space-y-10">
                    {/* Experience Item */}
                    <div className="relative pl-10">
                        <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-[#080D18] bg-blue-400 shadow-[0_0_0_4px_rgba(96,165,250,0.12)]" />

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="text-xl font-semibold text-white">
                                    Full-Stack Developer
                                </h3>

                                <p className="mt-1 text-sm text-blue-400">
                                    CRM & Business Systems Development
                                </p>
                            </div>

                            <span className="font-mono text-xs text-slate-500">
                                1 year 4 months
                            </span>
                        </div>

                        <p className="mt-5 text-sm leading-7 text-slate-400">
                            Developed and maintained a full-stack business
                            platform using Laravel, React, Inertia.js,
                            TypeScript, and relational databases. Worked
                            across frontend interfaces, backend logic,
                            database architecture, integrations, automation,
                            and operational workflows.
                        </p>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {[
                                'CRM & Subscriber Management',
                                'Multi-Tenant Architecture',
                                'OLT / ONU Integration',
                                'RADIUS Provisioning',
                                'Job Order Management',
                                'Task Monitoring',
                                'Network Status Monitoring',
                                'Workflow Automation',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.025] px-3.5 py-3"
                                >
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />

                                    <span className="text-xs text-slate-400">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</motion.section>
            {/* Expertise */}
            <motion.section
                id="expertise"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="relative z-10"
            >
                <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                            Expertise
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            More than writing code.
                        </h2>

                        <p className="mt-5 leading-7 text-slate-400">
                            I focus on building complete systems where the
                            interface, application logic, database, APIs, and
                            business workflows work together.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                number: '01',
                                title: 'Full-Stack Engineering',
                                description:
                                    'Building complete web applications from responsive interfaces to backend logic, database structure, and application workflows.',
                                icon: Code2,
                                points: [
                                    'React & TypeScript interfaces',
                                    'Laravel backend development',
                                    'Reusable application components',
                                ],
                            },
                            {
                                number: '02',
                                title: 'Business Systems',
                                description:
                                    'Turning real operational requirements into organized software systems that teams can actually use every day.',
                                icon: BriefcaseBusiness,
                                points: [
                                    'CRM & subscriber management',
                                    'Job order & task workflows',
                                    'Operational dashboards',
                                ],
                            },
                            {
                                number: '03',
                                title: 'System Integration',
                                description:
                                    'Connecting applications with external services and infrastructure through structured APIs and integration workflows.',
                                icon: Globe2,
                                points: [
                                    'REST API integration',
                                    'OLT / ONU communication',
                                    'RADIUS provisioning',
                                ],
                            },
                            {
                                number: '04',
                                title: 'Database Architecture',
                                description:
                                    'Designing structured data models that support reliable application workflows and long-term maintainability.',
                                icon: Database,
                                points: [
                                    'MySQL database design',
                                    'Relationships & migrations',
                                    'Multi-tenant data structures',
                                ],
                            },
                            {
                                number: '05',
                                title: 'Workflow Automation',
                                description:
                                    'Replacing repetitive manual processes with software-driven workflows that make operations faster and more consistent.',
                                icon: Zap,
                                points: [
                                    'Automated provisioning',
                                    'Status synchronization',
                                    'Process-driven applications',
                                ],
                            },
                            {
                                number: '06',
                                title: 'System Thinking',
                                description:
                                    'Looking beyond individual features and considering how different parts of a system should communicate and work together.',
                                icon: Layers3,
                                points: [
                                    'Frontend to backend flow',
                                    'Service integration',
                                    'Scalable application structure',
                                ],
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.number}
                                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1525]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-[#101A2C]"
                                >
                                    <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-500/5 blur-3xl transition group-hover:bg-blue-500/10" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-blue-400/5 text-blue-400">
                                                <Icon className="h-5 w-5" />
                                            </div>

                                            <span className="font-mono text-xs text-slate-600">
                                                {item.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-6 text-lg font-semibold text-white">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-400">
                                            {item.description}
                                        </p>

                                        <div className="mt-5 space-y-2.5">
                                            {item.points.map((point) => (
                                                <div
                                                    key={point}
                                                    className="flex items-start gap-2.5 text-xs text-slate-500"
                                                >
                                                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400/70" />

                                                    <span>{point}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </motion.section>

            {/* Stack */}
            <motion.section
                id="stack"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="relative z-10"
            >
                <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                            Technology
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Tools I use to build reliable systems.
                        </h2>

                        <p className="mt-5 leading-7 text-slate-400">
                            A practical stack focused on maintainability,
                            performance, and solving the actual requirements
                            of a project.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-5 md:grid-cols-2">
                        {technologies.map((technology) => {
                            const Icon = technology.icon;

                            return (
                                <div
                                    key={technology.category}
                                    className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/20 hover:bg-white/[0.04]"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-blue-400/5 text-blue-400">
                                            <Icon className="h-5 w-5" />
                                        </div>

                                        <h3 className="font-semibold text-white">
                                            {technology.category}
                                        </h3>
                                    </div>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {technology.items.map((item) => (
                                            <span
                                                key={item}
                                                className="rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2 text-xs text-slate-400"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </motion.section>

{/* Featured Project / CRM Case Study */}
<motion.section
    id="projects"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-blue-400" />

                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                        Featured Project
                    </p>
                </div>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Business CRM & Network
                    <span className="block text-slate-400">
                        Operations Platform.
                    </span>
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                    A full-stack, multi-tenant business platform built to
                    centralize subscriber management, operational workflows,
                    network provisioning, field operations, and service
                    monitoring in a single system.
                </p>
            </div>

            <div className="shrink-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-2 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Real-world system
                </span>
            </div>
        </div>

        {/* Main Case Study */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#0D1525]/80 shadow-2xl shadow-black/20">
            {/* Top */}
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                {/* Project Overview */}
                <div className="border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r">
                    <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/5 text-blue-400">
                            <Layers3 className="h-5 w-5" />
                        </div>

                        <span className="font-mono text-xs text-slate-600">
                            CASE STUDY / 01
                        </span>
                    </div>

                    <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">
                        From business workflows to network infrastructure.
                    </h3>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
                        The platform evolved from a business management system
                        into an integrated operational solution connecting
                        frontend applications, backend services, databases,
                        APIs, network provisioning, and field operations.
                    </p>

                    {/* Technology */}
                    <div className="mt-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                            Core Stack
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {[
                                'Laravel',
                                'React',
                                'Inertia.js',
                                'TypeScript',
                                'PHP',
                                'MySQL',
                                'Node.js',
                            ].map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400 transition hover:border-blue-400/20 hover:text-slate-200"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Overview */}
                <div className="p-7 sm:p-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                        System Scope
                    </p>

                    <div className="mt-6 space-y-3">
                        {[
                            ['01', 'Subscriber Management'],
                            ['02', 'Network Provisioning'],
                            ['03', 'Job Order Management'],
                            ['04', 'Task Monitoring'],
                            ['05', 'API Integrations'],
                            ['06', 'Workflow Automation'],
                        ].map(([number, title]) => (
                            <div
                                key={number}
                                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-blue-400/20 hover:bg-blue-400/[0.03]"
                            >
                                <span className="font-mono text-[10px] text-blue-400/60">
                                    {number}
                                </span>

                                <span className="text-sm text-slate-300 transition group-hover:text-white">
                                    {title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Capabilities */}
            <div className="border-t border-white/10 bg-[#080D18]/50 p-7 sm:p-10">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            title: 'Subscriber Management',
                            description:
                                'Centralized subscriber information, network configuration, and service-related workflows.',
                            icon: Database,
                        },
                        {
                            title: 'OLT / ONU Integration',
                            description:
                                'Automated provisioning workflows connecting application data with network infrastructure.',
                            icon: Globe2,
                        },
                        {
                            title: 'Operations',
                            description:
                                'Job orders, assignments, scheduling, field tasks, and monitoring workflows.',
                            icon: BriefcaseBusiness,
                        },
                        {
                            title: 'Automation',
                            description:
                                'System-driven provisioning, synchronization, and operational processes.',
                            icon: Zap,
                        },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.title} className="group">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-blue-400 transition group-hover:border-blue-400/20 group-hover:bg-blue-400/5">
                                    <Icon className="h-4 w-4" />
                                </div>

                                <h4 className="mt-5 text-sm font-semibold text-white">
                                    {item.title}
                                </h4>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* My Role */}
            <div className="border-t border-white/10 p-7 sm:p-10">
                <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                            My Role
                        </p>

                        <h3 className="mt-4 text-2xl font-semibold text-white">
                            Full-Stack Development
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-400">
                            Worked across the application stack, from frontend
                            interfaces and backend logic to database structure,
                            integrations, automation, and operational
                            workflows.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {[
                            'Frontend Development',
                            'Backend Development',
                            'Database Design',
                            'Multi-Tenant Architecture',
                            'API Integration',
                            'OLT / ONU Provisioning',
                            'RADIUS Integration',
                            'Workflow Automation',
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3.5"
                            >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />

                                <span className="text-xs text-slate-400">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Supporting Projects */}
        <div className="mt-12">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                        Supporting Work
                    </p>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                        Major areas within the platform.
                    </h3>
                </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                {[
                    {
                        number: '02',
                        title: 'OLT & RADIUS Provisioning',
                        description:
                            'Network provisioning workflows connecting subscriber operations with OLT and RADIUS services.',
                        tags: ['Laravel', 'REST API', 'OLT', 'RADIUS'],
                        icon: Globe2,
                    },
                    {
                        number: '03',
                        title: 'Job Order & Task Monitoring',
                        description:
                            'Operational workflows for job orders, assignments, scheduling, field tasks, and team monitoring.',
                        tags: [
                            'Laravel',
                            'React',
                            'Inertia',
                            'TypeScript',
                        ],
                        icon: BriefcaseBusiness,
                    },
                ].map((project) => {
                    const Icon = project.icon;

                    return (
                        <article
                            key={project.number}
                            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/[0.035]"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-blue-400">
                                    <Icon className="h-4 w-4" />
                                </div>

                                <span className="font-mono text-xs text-slate-600">
                                    {project.number}
                                </span>
                            </div>

                            <h4 className="mt-6 text-lg font-semibold text-white">
                                {project.title}
                            </h4>

                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                {project.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-slate-500"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    </div>
</motion.section>

            {/* Architecture */}
            <motion.section
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="relative z-10"
            >
                <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
                    <div className="grid items-center gap-14 lg:grid-cols-2">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                                Engineering
                            </p>

                            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                From interface to infrastructure.
                            </h2>

                            <p className="mt-6 leading-8 text-slate-400">
                                I approach projects as complete systems. The
                                goal is not only to create a good-looking
                                interface, but to make sure the application
                                logic, data, integrations, and workflows work
                                together.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-[#0D1525]/70 p-6 shadow-2xl shadow-black/20">
                            <div className="space-y-3">
                                {[
                                    ['Frontend', 'React + Inertia + TypeScript'],
                                    ['Application', 'Laravel + PHP'],
                                    ['Data', 'MySQL + structured persistence'],
                                    ['Integration', 'REST APIs + external services'],
                                    ['Infrastructure', 'Network & business systems'],
                                ].map(([label, value], index) => (
                                    <div key={label}>
                                        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                                            <span className="text-sm font-medium text-slate-300">
                                                {label}
                                            </span>

                                            <span className="text-right text-xs text-slate-500">
                                                {value}
                                            </span>
                                        </div>

                                        {index < 4 && (
                                            <div className="mx-auto h-3 w-px bg-blue-400/20" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>
            {/* Engineering Challenges & Solutions */}
<motion.section
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
            <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-blue-400" />

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Engineering Challenges
                </p>
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Solving problems across
                <span className="block text-slate-400">
                    the entire system.
                </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                Real-world systems rarely involve only one layer of an
                application. My work often requires tracing problems across
                frontend interfaces, backend services, databases, APIs,
                infrastructure, and external systems.
            </p>
        </div>

        {/* Challenges */}
        <div className="mt-14 space-y-5">
            {[
                {
                    number: '01',
                    title: 'Connecting business workflows with network infrastructure',
                    challenge:
                        'Subscriber operations needed to communicate with external network services instead of remaining isolated inside the CRM.',
                    solution:
                        'Built integration workflows that allow subscriber data and network configuration to move between the application, provisioning services, and network infrastructure.',
                    technologies: [
                        'Laravel',
                        'REST APIs',
                        'OLT / ONU',
                        'RADIUS',
                    ],
                },
                {
                    number: '02',
                    title: 'Automating subscriber provisioning',
                    challenge:
                        'Provisioning network services manually can introduce repetitive work and inconsistencies between application records and infrastructure.',
                    solution:
                        'Implemented application-driven provisioning workflows that process subscriber information and communicate with external network services.',
                    technologies: [
                        'Laravel Services',
                        'API Integration',
                        'OLT',
                        'RADIUS',
                    ],
                },
                {
                    number: '03',
                    title: 'Keeping network status synchronized',
                    challenge:
                        'A subscriber being registered in the system does not automatically mean the physical network connection is online.',
                    solution:
                        'Implemented network status handling that separates provisioning information from actual connection status, allowing the CRM to represent subscriber connectivity more accurately.',
                    technologies: [
                        'Laravel',
                        'Network APIs',
                        'ONU Status',
                        'React',
                    ],
                },
                {
                    number: '04',
                    title: 'Managing multiple business workflows in one platform',
                    challenge:
                        'Subscriber management, job orders, field operations, scheduling, and task monitoring all have different workflows but need to work together.',
                    solution:
                        'Structured the application around reusable components, backend services, database relationships, and workflow-driven features so different operational modules could work within the same platform.',
                    technologies: [
                        'React',
                        'Inertia.js',
                        'Laravel',
                        'MySQL',
                    ],
                },
                {
                    number: '05',
                    title: 'Maintaining consistency across tenant environments',
                    challenge:
                        'A multi-tenant system requires database structures and application changes to remain consistent across different tenant environments.',
                    solution:
                        'Worked with tenant-aware database structures, migrations, and schema changes to keep the platform maintainable as new features and fields were introduced.',
                    technologies: [
                        'Laravel',
                        'Stancl Tenancy',
                        'MySQL',
                        'Migrations',
                    ],
                },
                {
                    number: '06',
                    title: 'Troubleshooting production systems',
                    challenge:
                        'Production problems can originate from application code, database changes, configuration, infrastructure, or integrations.',
                    solution:
                        'Used a systematic troubleshooting approach by tracing requests and dependencies across the application stack, database, services, and production environment.',
                    technologies: [
                        'Laravel',
                        'Linux',
                        'Nginx',
                        'Git',
                    ],
                },
            ].map((item) => (
                <article
                    key={item.number}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0D1525]/70 transition duration-300 hover:border-blue-400/20 hover:bg-[#101A2C]"
                >
                    <div className="grid lg:grid-cols-[80px_1fr]">
                        {/* Number */}
                        <div className="flex items-start border-b border-white/10 bg-white/[0.02] p-6 lg:border-b-0 lg:border-r">
                            <span className="font-mono text-sm text-blue-400/70">
                                {item.number}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="p-6 sm:p-8">
                            <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                                {item.title}
                            </h3>

                            <div className="mt-7 grid gap-8 lg:grid-cols-2">
                                {/* Challenge */}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />

                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                                            Challenge
                                        </p>
                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {item.challenge}
                                    </p>
                                </div>

                                {/* Solution */}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                                            Solution
                                        </p>
                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {item.solution}
                                    </p>
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                                {item.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-lg border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[11px] text-slate-500 transition group-hover:border-blue-400/10 group-hover:text-slate-400"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-10 rounded-2xl border border-blue-400/10 bg-blue-400/[0.025] px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <p className="text-sm font-semibold text-white">
                        Engineering mindset
                    </p>

                    <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
                        When something does not work, I look beyond the
                        visible error and trace how the different parts of
                        the system communicate with each other.
                    </p>
                </div>

                <div className="shrink-0 font-mono text-xs text-blue-400">
                    Diagnose → Design → Integrate → Improve
                </div>
            </div>
        </div>
    </div>
</motion.section>
{/* Production & Deployment */}
<motion.section
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Intro */}
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Production & Deployment
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Taking applications from
                    <span className="block text-slate-400">
                        development to production.
                    </span>
                </h2>

                <p className="mt-6 max-w-lg leading-8 text-slate-400">
                    My development experience extends beyond writing
                    application code. I have worked with production
                    environments, deployments, database changes, asset
                    builds, configuration, and troubleshooting to keep
                    business applications running reliably.
                </p>
            </div>

            {/* Deployment Flow */}
            <div className="rounded-3xl border border-white/10 bg-[#0D1525]/70 p-6 shadow-2xl shadow-black/20 sm:p-8">
                <div className="mb-7 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                            Development Workflow
                        </p>

                        <h3 className="mt-2 text-lg font-semibold text-white">
                            From code to production
                        </h3>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/5 text-blue-400">
                        <Server className="h-4 w-4" />
                    </div>
                </div>

                <div className="space-y-3">
                    {[
                        {
                            number: '01',
                            title: 'Development',
                            description:
                                'Build and test application features locally.',
                        },
                        {
                            number: '02',
                            title: 'Version Control',
                            description:
                                'Manage changes through Git-based workflows.',
                        },
                        {
                            number: '03',
                            title: 'Build & Deploy',
                            description:
                                'Prepare application assets and deploy changes to production.',
                        },
                        {
                            number: '04',
                            title: 'Database & Configuration',
                            description:
                                'Apply migrations and maintain production application configuration.',
                        },
                        {
                            number: '05',
                            title: 'Monitor & Troubleshoot',
                            description:
                                'Investigate production issues and continuously improve system reliability.',
                        },
                    ].map((step, index) => (
                        <div key={step.number}>
                            <div className="group flex gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition duration-300 hover:border-blue-400/20 hover:bg-blue-400/[0.03]">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/5 font-mono text-[10px] text-blue-400">
                                    {step.number}
                                </div>

                                <div>
                                    <h4 className="text-sm font-semibold text-white transition group-hover:text-blue-300">
                                        {step.title}
                                    </h4>

                                    <p className="mt-1.5 text-xs leading-6 text-slate-500">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {index < 4 && (
                                <div className="ml-8 h-3 w-px bg-blue-400/15" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Production Capabilities */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
                {
                    title: 'Laravel Deployment',
                    description:
                        'Production application setup, configuration, and deployment workflows.',
                },
                {
                    title: 'Database Management',
                    description:
                        'Migrations, schema changes, and maintaining consistent application data structures.',
                },
                {
                    title: 'Asset Builds',
                    description:
                        'Production frontend builds using modern Vite-based tooling.',
                },
                {
                    title: 'Production Troubleshooting',
                    description:
                        'Diagnosing application, database, deployment, and integration issues.',
                },
            ].map((item) => (
                <div
                    key={item.title}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/[0.035]"
                >
                    <div className="h-1 w-8 rounded-full bg-blue-400/70 transition-all duration-300 group-hover:w-12" />

                    <h3 className="mt-5 text-sm font-semibold text-white">
                        {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-500">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    </div>
</motion.section>
{/* Application Infrastructure */}
<motion.section
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Application Infrastructure
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The infrastructure behind
                <span className="block text-slate-400">
                    production applications.
                </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                I have worked with the services and infrastructure that
                support modern business applications, from web servers and
                databases to caching, background processing, real-time
                communication, and deployment environments.
            </p>
        </div>

        {/* Infrastructure Cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
                {
                    title: 'Web Server',
                    technology: 'Nginx',
                    description:
                        'Web server and application delivery within a Linux-based production environment.',
                    icon: Globe2,
                },
                {
                    title: 'Application Backend',
                    technology: 'Laravel + PHP',
                    description:
                        'Business logic, APIs, authentication, services, and application workflows.',
                    icon: Server,
                },
                {
                    title: 'Database',
                    technology: 'MySQL / MariaDB',
                    description:
                        'Relational data storage, migrations, relationships, and structured application persistence.',
                    icon: Database,
                },
                {
                    title: 'Caching & Queues',
                    technology: 'Redis',
                    description:
                        'Infrastructure for caching and background processing within the application.',
                    icon: Zap,
                },
                {
                    title: 'Real-Time',
                    technology: 'Laravel Reverb',
                    description:
                        'Real-time application communication and event-driven functionality.',
                    icon: Zap,
                },
                {
                    title: 'Server Environment',
                    technology: 'Linux',
                    description:
                        'Production environment used for application deployment, configuration, and troubleshooting.',
                    icon: Server,
                },
                {
                    title: 'Background Processing',
                    technology: 'Queues & Scheduler',
                    description:
                        'Background jobs and scheduled processes supporting automated application workflows.',
                    icon: Layers3,
                },
                {
                    title: 'Version Control',
                    technology: 'Git / GitHub',
                    description:
                        'Source control and structured development and deployment workflows.',
                    icon: Code2,
                },
            ].map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/[0.035]"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/5 text-blue-400 transition duration-300 group-hover:bg-blue-400/10">
                                <Icon className="h-4 w-4" />
                            </div>

                            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-600">
                                Infrastructure
                            </span>
                        </div>

                        <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
                            {item.title}
                        </p>

                        <h3 className="mt-2 text-lg font-semibold text-white transition group-hover:text-blue-300">
                            {item.technology}
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            {item.description}
                        </p>
                    </div>
                );
            })}
        </div>

        {/* Infrastructure Flow */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0D1525]/70 p-7 shadow-2xl shadow-black/20 sm:p-10">
            <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    Application Flow
                </p>

                <h3 className="text-xl font-semibold text-white">
                    Connecting the application stack.
                </h3>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-5">
                {[
                    ['01', 'Users', 'Application access'],
                    ['02', 'Nginx', 'Web delivery'],
                    ['03', 'Laravel', 'Business logic'],
                    ['04', 'Database / Redis', 'Data & processing'],
                    ['05', 'External Services', 'APIs & integrations'],
                ].map(([number, title, description], index) => (
                    <div key={number} className="relative">
                        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                            <span className="font-mono text-[10px] text-blue-400/60">
                                {number}
                            </span>

                            <h4 className="mt-3 text-sm font-semibold text-white">
                                {title}
                            </h4>

                            <p className="mt-1.5 text-xs leading-5 text-slate-500">
                                {description}
                            </p>
                        </div>

                        {index < 4 && (
                            <div className="absolute -right-2.5 top-1/2 hidden h-px w-5 bg-blue-400/20 md:block" />
                        )}
                    </div>
                ))}
            </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-8 flex flex-col gap-3 border-l-2 border-blue-400/40 pl-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-sm leading-7 text-slate-500">
                The infrastructure supports the application as a complete
                system — from user requests and business logic to data,
                background processing, real-time communication, and external
                integrations.
            </p>

            <span className="shrink-0 font-mono text-xs text-slate-600">
                Application • Infrastructure • Integration
            </span>
        </div>
    </div>
</motion.section>
{/* Development Workflow */}
<motion.section
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    className="relative z-10"
>
    <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Development Workflow
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From business problem
                <span className="block text-slate-400">
                    to working system.
                </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                I approach development as a complete process — understanding
                the problem, designing the solution, building the system,
                connecting integrations, and supporting the application in
                production.
            </p>
        </div>

        {/* Workflow */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
                {
                    number: '01',
                    title: 'Understand',
                    description:
                        'Understand the business process, users, requirements, and the problem the system needs to solve.',
                    icon: BriefcaseBusiness,
                },
                {
                    number: '02',
                    title: 'Design',
                    description:
                        'Plan application flows, database structures, components, and how different parts of the system interact.',
                    icon: Layers3,
                },
                {
                    number: '03',
                    title: 'Build',
                    description:
                        'Develop frontend interfaces, backend logic, database structures, reusable components, and business workflows.',
                    icon: Code2,
                },
                {
                    number: '04',
                    title: 'Integrate',
                    description:
                        'Connect APIs, external services, network infrastructure, and other systems required by the application.',
                    icon: Globe2,
                },
                {
                    number: '05',
                    title: 'Test & Troubleshoot',
                    description:
                        'Validate workflows, investigate issues, trace problems across the stack, and refine the implementation.',
                    icon: CheckCircle2,
                },
                {
                    number: '06',
                    title: 'Deploy & Improve',
                    description:
                        'Deploy changes to production, monitor system behavior, resolve issues, and continuously improve the application.',
                    icon: Server,
                },
            ].map((step) => {
                const Icon = step.icon;

                return (
                    <div
                        key={step.number}
                        className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/[0.035]"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/5 text-blue-400 transition duration-300 group-hover:bg-blue-400/10">
                                <Icon className="h-4 w-4" />
                            </div>

                            <span className="font-mono text-xs text-slate-600">
                                {step.number}
                            </span>
                        </div>

                        <h3 className="mt-6 text-base font-semibold text-white">
                            {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-500">
                            {step.description}
                        </p>
                    </div>
                );
            })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-10 rounded-2xl border border-blue-400/10 bg-blue-400/[0.025] px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-7 text-slate-400">
                    The goal is not simply to write code — it is to build a
                    system that solves the problem and continues to work in
                    the real world.
                </p>

                <span className="shrink-0 font-mono text-xs text-blue-400">
                    Build. Integrate. Improve.
                </span>
            </div>
        </div>
    </div>
</motion.section>
            {/* Services */}
            <motion.section
                id="services"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
            >
                <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                            Services
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            What I can build with you.
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
                        {services.map((service) => (
                            <div
                                key={service.number}
                                className="bg-[#0D1525] p-7 transition hover:bg-[#111C2E]"
                            >
                                <span className="font-mono text-xs text-blue-400">
                                    {service.number}
                                </span>

                                <h3 className="mt-5 text-lg font-semibold text-white">
                                    {service.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-400">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>

{/* Contact */}
{/* Contact */}
<motion.section
    id="contact"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    className="relative z-10"
>
    <div className="mx-auto max-w-6xl px-6 py-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/5 text-blue-400">
                <Mail className="h-6 w-6" />
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Let's Work Together
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Have a project in mind?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
                Whether you need a new application, an internal business
                system, or an existing workflow improved, let's talk about
                what you're trying to build.
            </p>
        </div>

        {/* Contact options */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
            <a
                href="mailto:jimuelsilvestre@gmail.com"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.05]"
            >
                <Mail className="h-5 w-5 text-blue-400" />

                <p className="mt-5 text-sm font-semibold text-white">
                    Email
                </p>

                <p className="mt-2 break-all text-sm text-slate-400 transition group-hover:text-slate-300">
                    jimuelsilvestre@gmail.com
                </p>
            </a>

            <a
                href="tel:+639632973320"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.05]"
            >
                <span className="text-lg text-blue-400">☎</span>

                <p className="mt-5 text-sm font-semibold text-white">
                    Phone
                </p>

                <p className="mt-2 text-sm text-slate-400 transition group-hover:text-slate-300">
                    0963 297 3320
                </p>
            </a>

            <a
                href="https://github.com/JimuelSilvestre"
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.05]"
            >
                <Code2 className="h-5 w-5 text-blue-400" />

                <p className="mt-5 text-sm font-semibold text-white">
                    GitHub
                </p>

                <p className="mt-2 text-sm text-slate-400 transition group-hover:text-slate-300">
                    View my projects
                </p>
            </a>
        </div>

        {/* Contact form */}
        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                    Send a Message
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                    Tell me what you're building.
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-400">
                    Fill out the form below and your message will be sent
                    directly to my email.
                </p>
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault();

                    contactForm.post('/contact', {
                        preserveScroll: true,
                    });
                }}
                className="space-y-6"
            >
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="contact-name"
                            className="text-sm font-medium text-slate-200"
                        >
                            Name
                        </label>

                        <input
                            id="contact-name"
                            type="text"
                            value={contactForm.data.name}
                            onChange={(event) =>
                                contactForm.setData(
                                    'name',
                                    event.target.value,
                                )
                            }
                            placeholder="Your name"
                            autoComplete="name"
                            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10"
                        />

                        {contactForm.errors.name && (
                            <p className="mt-2 text-xs text-red-400">
                                {contactForm.errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="contact-email"
                            className="text-sm font-medium text-slate-200"
                        >
                            Email
                        </label>

                        <input
                            id="contact-email"
                            type="email"
                            value={contactForm.data.email}
                            onChange={(event) =>
                                contactForm.setData(
                                    'email',
                                    event.target.value,
                                )
                            }
                            placeholder="you@example.com"
                            autoComplete="email"
                            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10"
                        />

                        {contactForm.errors.email && (
                            <p className="mt-2 text-xs text-red-400">
                                {contactForm.errors.email}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="contact-subject"
                        className="text-sm font-medium text-slate-200"
                    >
                        Subject
                    </label>

                    <input
                        id="contact-subject"
                        type="text"
                        value={contactForm.data.subject}
                        onChange={(event) =>
                            contactForm.setData(
                                'subject',
                                event.target.value,
                            )
                        }
                        placeholder="Project inquiry"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10"
                    />

                    {contactForm.errors.subject && (
                        <p className="mt-2 text-xs text-red-400">
                            {contactForm.errors.subject}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="contact-message"
                        className="text-sm font-medium text-slate-200"
                    >
                        Message
                    </label>

                    <textarea
                        id="contact-message"
                        value={contactForm.data.message}
                        onChange={(event) =>
                            contactForm.setData(
                                'message',
                                event.target.value,
                            )
                        }
                        placeholder="Tell me a little about your project..."
                        rows={7}
                        className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-7 text-white placeholder:text-slate-600 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10"
                    />

                    {contactForm.errors.message && (
                        <p className="mt-2 text-xs text-red-400">
                            {contactForm.errors.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-6 text-slate-500">
                        Your message will be sent securely through the
                        portfolio's server.
                    </p>

                    <button
                        type="submit"
                        disabled={contactForm.processing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {contactForm.processing
                            ? 'Sending...'
                            : 'Send Message'}

                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>

                {contactForm.recentlySuccessful && (
                    <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-sm text-emerald-300">
                        Your message has been sent successfully. Thank you
                        for reaching out!
                    </div>
                )}
            </form>
        </div>
    </div>
</motion.section>

            {/* Footer */}
            <footer className="border-t border-white/[0.06]">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
                    <div>
                        <span className="font-medium text-slate-300">
                            Jimuel Silvestre
                        </span>{' '}
                        — Full-Stack Developer
                    </div>

                    <div className="flex items-center gap-5">
                        <a
                            href="https://github.com/JimuelSilvestre"
                            target="_blank"
                            rel="noreferrer"
                            className="transition hover:text-white"
                        >
                            GitHub
                        </a>

                        <a
                            href="#"
                            className="transition hover:text-white"
                        >
                            Back to top ↑
                        </a>
                    </div>
                </div>
            </footer>
        </main>
    );
}