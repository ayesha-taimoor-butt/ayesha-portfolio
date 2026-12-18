"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import HeroScene3D from "./HeroScene3D";
import FinanceOrbit3D from "./FinanceOrbit3D";
import TiltCard3D from "./TiltCard3D";
import AnimatedCounter from "./AnimatedCounter";
import Navbar from "./Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function PortfolioApp() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSkillTab, setActiveSkillTab] = useState(PROFILE.skillCategories[0].id);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const copyValue = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
    }, 400);
  };

  const currentSkillCat =
    PROFILE.skillCategories.find((c) => c.id === activeSkillTab) ??
    PROFILE.skillCategories[0];

  return (
    <div className="relative min-h-screen bg-[#040711] text-slate-100">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400"
      />

      <Navbar />

      {/* ================= HERO SECTION WITH 3D WEBGL ================= */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
        <HeroScene3D />

        {/* Ambient radial glows */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-emerald-500/15 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-amber-500/12 blur-[140px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-300 uppercase backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to Management Trainee Officer &amp; Finance Roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-[family-name:var(--font-serif)] text-5xl leading-[1.08] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Ayesha{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                Taimoor Butt
              </span>
            </motion.h1>

            {/* Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="mt-5 flex h-9 items-center gap-3 overflow-hidden"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
                className="text-lg font-medium text-emerald-300 sm:text-xl"
              >
                {PROFILE.roles[roleIndex]}
              </motion.p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PROFILE.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#experience"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition-all hover:scale-[1.03] hover:shadow-emerald-400/35"
              >
                Explore Credentials
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-amber-400/50 hover:bg-white/10"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* KPI Strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {PROFILE.kpis.map((kpi, idx) => (
              <TiltCard3D
                key={kpi.label}
                glowColor={
                  idx % 2 === 0
                    ? "rgba(16, 185, 129, 0.22)"
                    : "rgba(251, 191, 36, 0.22)"
                }
                className="p-5"
              >
                <div className="text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter
                    value={kpi.value}
                    decimals={kpi.decimals ?? 0}
                    prefix={kpi.prefix ?? ""}
                    suffix={kpi.suffix ?? ""}
                  />
                </div>
                <div className="mt-1 text-sm font-semibold text-emerald-300">
                  {kpi.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">{kpi.sub}</div>
              </TiltCard3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT & EDUCATION SECTION ================= */}
      <section id="about" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* 3D Portrait Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-5"
            >
              <TiltCard3D
                glowColor="rgba(251, 191, 36, 0.25)"
                className="mx-auto max-w-sm p-4"
              >
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  <img
                    src="/ayesha.jpg"
                    alt="Ayesha Taimoor Butt"
                    className="h-[380px] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711] via-[#040711]/70 to-transparent p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-[family-name:var(--font-serif)] text-lg font-bold text-white">
                          {PROFILE.name}
                        </p>
                        <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                          <MapPin className="h-3.5 w-3.5" />
                          {PROFILE.location}
                        </p>
                      </div>
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold text-amber-300">
                        3.50 GPA
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>

            {/* Education & Profile Details */}
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                Profile &amp; Academic Foundation
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
                Precision in Every Ledger, Clarity in Every Report
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Combining strong academic rigor in Accounting &amp; Finance at{" "}
                <span className="font-semibold text-white">
                  COMSATS University Islamabad
                </span>{" "}
                with real-world ERP operations, I specialize in keeping customer accounts,
                stock controls, and bank reconciliations completely audit-ready.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PROFILE.education.map((edu, i) => (
                  <TiltCard3D key={edu.degree} className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-[family-name:var(--font-mono)] text-xs text-amber-300">
                          {edu.period}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-slate-300">{edu.institution}</p>
                        <p className="mt-2 inline-block rounded-md bg-white/5 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-emerald-300">
                          {edu.score}
                        </p>
                      </div>
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE SECTION ================= */}
      <section id="experience" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 max-w-2xl"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
              Professional Experience
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
              Real-World ERP &amp; Finance Operations
            </h2>
          </motion.div>

          {PROFILE.experience.map((exp) => (
            <motion.div
              key={exp.company}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <TiltCard3D
                glowColor="rgba(16, 185, 129, 0.2)"
                className="p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-amber-500/10 text-emerald-300">
                      <Briefcase className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-amber-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-300">
                      {exp.badge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs text-slate-300">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {exp.highlights.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.06 }}
                      className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-emerald-400/25 hover:bg-white/[0.04]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <p className="text-sm leading-relaxed text-slate-300">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= INTERACTIVE 3D ERP & SKILLS SECTION ================= */}
      <section id="skills" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Interactive 3D Three.js Orbit */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
                <div className="pointer-events-none absolute top-4 left-5 z-10">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    Interactive 3D Core
                  </span>
                </div>
                <FinanceOrbit3D />
              </div>
            </motion.div>

            {/* Tabbed Skill Matrix */}
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                Technical &amp; Financial Arsenal
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
                ERP Systems, Audit Controls &amp; Excel Mastery
              </h2>

              {/* Category Tabs */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {PROFILE.skillCategories.map((cat) => {
                  const active = cat.id === activeSkillTab;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveSkillTab(cat.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? "bg-gradient-to-r from-emerald-400 to-amber-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                          : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>

              <div className="glass-panel mt-6 rounded-2xl p-6 sm:p-7">
                <p className="text-sm text-slate-300">{currentSkillCat.description}</p>
                <div className="mt-6 space-y-5">
                  {currentSkillCat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-emerald-300">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800/90">
                        <motion.div
                          key={`${currentSkillCat.id}-${skill.name}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Software & Tools Proficiency Grid */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                  Software &amp; Tools
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-bold text-white">
                  Accounting, ERP &amp; Analytics Stack
                </h3>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Intermediate
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Beginner
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.softwareTools.map((tool, idx) => {
                const isIntermediate = tool.level === "Intermediate";
                return (
                  <motion.div
                    key={tool.name}
                    variants={fadeUp}
                    custom={idx * 0.5}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <TiltCard3D
                      glowColor={
                        isIntermediate
                          ? "rgba(16, 185, 129, 0.2)"
                          : "rgba(251, 191, 36, 0.2)"
                      }
                      className="p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              isIntermediate
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-amber-400/15 text-amber-300"
                            }`}
                          >
                            <Cpu className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-bold text-white">
                            {tool.name}
                          </span>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                            isIntermediate
                              ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                              : "border-amber-400/30 bg-amber-400/15 text-amber-300"
                          }`}
                        >
                          {tool.level}
                        </span>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= ACADEMIC PROJECTS SHOWCASE ================= */}
      <section id="projects" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                Academic Research &amp; Modeling
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
                Featured Financial Projects
              </h2>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROFILE.projects.map((proj, idx) => {
              const Icons = [BarChart3, TrendingUp, Layers, BookOpen];
              const Icon = Icons[idx % Icons.length];
              return (
                <motion.div
                  key={proj.title}
                  variants={fadeUp}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={idx === 0 ? "md:col-span-2" : ""}
                >
                  <TiltCard3D
                    glowColor={
                      idx === 1
                        ? "rgba(251, 191, 36, 0.22)"
                        : "rgba(16, 185, 129, 0.22)"
                    }
                    className="flex h-full flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-amber-500/15 text-amber-300">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                          {proj.metric}
                        </span>
                      </div>
                      <p className="mt-5 text-xs font-bold tracking-wider text-amber-400 uppercase">
                        {proj.tag}
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold text-white">
                        {proj.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {proj.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {proj.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CERTIFICATIONS & ACHIEVEMENTS ================= */}
      <section id="certifications" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
              Verified Credentials
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
              Certifications &amp; Leadership Achievements
            </h2>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <TiltCard3D className="h-full p-5">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                        <FileSpreadsheet className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-amber-300">
                        {cert.year}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                        {cert.category}
                      </span>
                      <h3 className="mt-1 text-sm font-bold leading-snug text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>

          {/* Achievements Row */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.achievements.map((ach, idx) => (
              <motion.div
                key={ach.title}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <TiltCard3D
                  glowColor="rgba(251, 191, 36, 0.2)"
                  className="p-5"
                >
                  <Award className="h-6 w-6 text-amber-400" />
                  <p className="mt-3 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    {ach.highlight}
                  </p>
                  <h4 className="mt-1 text-sm font-bold text-white">{ach.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {ach.detail}
                  </p>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                Let&apos;s Connect
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold text-white sm:text-4xl">
                Ready to Add Precision to Your Finance Team
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Available for Management Trainee Officer (MTO), Accounts Receivable /
                Payable, and Financial Operations roles. Reach out directly via email,
                phone, or LinkedIn.
              </p>

              <div className="mt-8 space-y-4">
                <button
                  onClick={() => copyValue("email", PROFILE.email)}
                  className="glass-panel flex w-full items-center justify-between rounded-2xl p-4 text-left transition-all hover:border-emerald-400/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="text-sm font-semibold text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  {copiedField === "email" ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                <button
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  className="glass-panel flex w-full items-center justify-between rounded-2xl p-4 text-left transition-all hover:border-amber-400/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="font-[family-name:var(--font-mono)] text-sm font-semibold text-white">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </div>
                  {copiedField === "phone" ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-panel flex w-full items-center justify-between rounded-2xl p-4 transition-all hover:border-sky-400/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      <p className="text-sm font-semibold text-white">
                        {PROFILE.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <TiltCard3D className="p-7 sm:p-9">
                {formSent ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-serif)] text-2xl font-bold text-white">
                      Message Received!
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-300">
                      Thank you for reaching out to Ayesha Taimoor Butt. You can also
                      connect directly at{" "}
                      <span className="text-emerald-300">{PROFILE.email}</span>.
                    </p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="mt-6 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="e.g. Sarah Khan"
                          className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="sarah@company.com"
                          className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                        Message or Opportunity
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share details about the role, interview schedule, or inquiry..."
                        className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] hover:shadow-emerald-400/35"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name} &mdash; BS Accounting &amp;
          Finance, COMSATS University Islamabad.
        </p>
      </footer>
    </div>
  );
}
