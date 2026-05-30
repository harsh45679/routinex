import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useForm, useFieldArray } from "react-hook-form";
import toast, { Toaster } from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

/* ── Marquee items ── */
const TICKER_ITEMS = [
  "AI Routine Builder", "WhatsApp Delivery", "Smart Time-Blocking",
  "Priority Engine", "Zero Willpower Needed", "100% Free Forever",
  "Goal-Driven Scheduling", "Daily Execution Plans", "Built for Consistency",
];

const Input = () => {
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
    mode: "onSubmit",
    defaultValues: {
      startTime: "", endTime: "", weekdays: [],
      restHours: [{ start: "", end: "" }],
      unavailabilities: [{ start: "", end: "", reason: "" }]
    }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "restHours" });
  const { fields: unavailFields, append: unavailAppend, remove: unavailRemove } = useFieldArray({ control, name: "unavailabilities" });

  const timeOptions = [
    "08:00 AM","09:00 AM","10:00 AM","11:00 AM","12:00 PM",
    "01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM",
    "06:00 PM","07:00 PM","08:00 PM","09:00 PM","10:00 PM",
    "11:00 PM","12:00 AM","01:00 AM","02:00 AM",
    "03:00 AM","04:00 AM","05:00 AM","06:00 AM",
    "07:00 AM"
  ];
  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday" , "Sunday"];

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 500));
    reset({ startTime:"", endTime:"", weekdays:[], restHours:[{start:"",end:""}], unavailabilities:[{start:"",end:"",reason:""}] });
  };

  const [goals, setGoals] = useState([]);
  const { register: goalRegister, handleSubmit: handleGoalSubmit, reset: resetGoal, formState: { errors: goalErrors, isSubmitting: goalSubmitting } } = useForm({
    mode: "onSubmit",
    defaultValues: { name:"", startDate:"", pace:"", priority:"Medium", durationHours:"", durationMinutes:"" }
  });
  const [contactInfo, setContactInfo] = useState({ mobile:"", email:"" });

  const onGoalSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 200));
    setGoals(prev => [data, ...prev]);
    resetGoal();
  };

  const onGenerateRoutine = async () => {
    if (!contactInfo.mobile || !contactInfo.email) { toast.error("Please provide both your mobile number and email address!"); return; }
    const av = control._formValues;
    if (!av.startTime || !av.endTime || !av.weekdays?.length) { toast.error("Please fill in your daily availability!"); return; }
    if (!goals.length) { toast.error("Please add at least one goal first!"); return; }
    const allData = { availability: av, goals, contact: contactInfo };
    toast.loading("Designing your routine...", { id: "routine-loading" });
    console.log("📤 Sending data to webhook:", JSON.stringify(allData, null, 2));
    try {
      await fetch("https://n8n-2-d812.onrender.com/webhook/00892146-a0f1-4013-a16e-1427b2f98eb3", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(allData), mode: "no-cors"
      });
      toast.dismiss("routine-loading");
      toast.success("Your routine has been sent to your WhatsApp and email!", { duration: 6000, position: 'top-center' });
    } catch (err) {
      toast.dismiss("routine-loading");
      console.error("Webhook error:", err);
      toast.error("Could not connect. Please check your internet.", { duration: 5000, position: 'top-center' });
    }
  };

  const removeGoal = (i) => setGoals(prev => prev.filter((_, idx) => idx !== i));

  useEffect(() => {
    const once = { toggleActions: "play none none none", once: true };

    // Set all animated elements to their hidden initial state immediately
    gsap.set(".manifesto-line",     { opacity: 0, y: 60 });
    gsap.set(".manifesto-divider",  { scaleX: 0, opacity: 0, transformOrigin: "left center" });
    gsap.set(".form-chapter-heading", { opacity: 0, y: 50 });
    gsap.set(".leftside1",          { x: -100, opacity: 0, filter: "blur(10px)" });
    gsap.set(".rightside2",         { x: 100,  opacity: 0, filter: "blur(10px)" });
    gsap.set(".generate-btn",       { opacity: 0, y: 40, scale: 0.92 });
    gsap.set(".ticker-strip",       { opacity: 0, y: 20 });
    gsap.set(".features-heading",   { opacity: 0, y: 40 });
    gsap.set(".feature-card",       { opacity: 0, y: 60, scale: 0.94 });
    gsap.set(".hiw-heading",        { opacity: 0, y: 40 });
    gsap.set(".hiw-line",           { scaleX: 0, transformOrigin: "left center" });
    gsap.set(".hiw-step",           { opacity: 0, y: 60 });
    gsap.set(".about-left",         { opacity: 0, x: -60, filter: "blur(6px)" });
    gsap.set(".about-item",         { opacity: 0, x: 50 });
    gsap.set(".footer-cta",         { opacity: 0, scale: 0.96, y: 30 });

    // Register all ScrollTrigger animations after a tick
    const setup = () => {
      /* ── Manifesto ── */
      gsap.to(".manifesto-line", {
        opacity: 1, y: 0, duration: 1.1, stagger: 0.25, ease: "power3.out",
        scrollTrigger: { trigger: ".manifesto-section", start: "top 80%", ...once },
      });
      gsap.to(".manifesto-divider", {
        scaleX: 1, opacity: 1, duration: 1.2, ease: "power2.out",
        scrollTrigger: { trigger: ".manifesto-section", start: "top 65%", ...once },
      });

      /* ── Chapter heading ── */
      gsap.to(".form-chapter-heading", {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".form-chapter-heading", start: "top 85%", ...once },
      });

      /* ── Form cards ── */
      gsap.to(".leftside1", {
        x: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, ease: "power3.out",
        scrollTrigger: { trigger: ".scroll-section", start: "top 82%", ...once },
      });
      gsap.to(".rightside2", {
        x: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, ease: "power3.out",
        scrollTrigger: { trigger: ".scroll-section", start: "top 82%", ...once },
      });

      /* ── Generate button ── */
      gsap.to(".generate-btn", {
        opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".generate-btn", start: "top 92%", ...once },
      });

      /* ── Ticker ── */
      gsap.to(".ticker-strip", {
        opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: ".ticker-strip", start: "top 92%", ...once },
      });

      /* ── Features ── */
      gsap.to(".features-heading", {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".features-section", start: "top 85%", ...once },
      });
      gsap.to(".feature-card", {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: "power2.out",
        scrollTrigger: { trigger: ".features-section", start: "top 75%", ...once },
      });

      /* ── How It Works ── */
      gsap.to(".hiw-heading", {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".hiw-section", start: "top 85%", ...once },
      });
      gsap.to(".hiw-line", {
        scaleX: 1, duration: 1.4, ease: "power2.inOut",
        scrollTrigger: { trigger: ".hiw-section", start: "top 70%", ...once },
      });
      gsap.to(".hiw-step", {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.22, ease: "power3.out",
        scrollTrigger: { trigger: ".hiw-section", start: "top 72%", ...once },
      });

      /* ── About ── */
      gsap.to(".about-left", {
        opacity: 1, x: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ".about-section", start: "top 80%", ...once },
      });
      gsap.to(".about-item", {
        opacity: 1, x: 0, duration: 0.65, stagger: 0.14, ease: "power2.out",
        scrollTrigger: { trigger: ".about-section", start: "top 74%", ...once },
      });

      /* ── Footer CTA ── */
      gsap.to(".footer-cta", {
        opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".footer-cta", start: "top 90%", ...once },
      });

      ScrollTrigger.refresh();
    };

    // Run once on mount, then re-refresh after intro animation finishes (~4s)
    const t1 = setTimeout(setup, 50);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center relative bg-transparent">

      {/* ══════════════════════════════════════════
          MANIFESTO BRIDGE
      ══════════════════════════════════════════ */}
      <section className="manifesto-section w-full flex flex-col items-center justify-center py-16 sm:py-24 md:py-36 px-4 relative overflow-hidden">

        {/* ambient bg shift */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/8 to-transparent pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-600/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <p className="manifesto-line text-xs font-black uppercase tracking-[0.4em] text-sky-500">The Real Problem</p>

          <h2 className="manifesto-line text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter">
            Most people have goals.
          </h2>
          <h2 className="manifesto-line text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-gray-500">
            Almost none have a system.
          </h2>

          <p className="manifesto-line text-base sm:text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Motivation is unreliable. Willpower drains. But a well-engineered routine?{" "}
            <span className="text-white font-bold">That runs on autopilot.</span>
          </p>

          <div className="manifesto-divider pt-6 flex items-center gap-3 sm:gap-6 justify-center origin-left">
            <div className="h-px flex-1 max-w-[60px] sm:max-w-[100px] glow-line" />
            <span className="text-sky-500 text-[9px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.3em] text-center">This is where RoutineX comes in</span>
            <div className="h-px flex-1 max-w-[60px] sm:max-w-[100px] glow-line" />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TICKER STRIP
      ══════════════════════════════════════════ */}
      <div className="ticker-strip w-full border-y border-white/5 py-4 overflow-hidden bg-white/2 backdrop-blur-sm">
        <div className="flex marquee-track whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-8 text-sm font-semibold text-gray-500 uppercase tracking-widest">
              <span className="w-1 h-1 rounded-full bg-sky-500 inline-block flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FORM SECTION
      ══════════════════════════════════════════ */}
      <div id="generate-form" className="scroll-section w-full max-w-7xl px-4 pt-24 pb-20 flex flex-col items-center">

        {/* Chapter heading */}
        <div className="form-chapter-heading w-full max-w-4xl mb-16 text-center space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-sky-500 border border-sky-500/20 bg-sky-500/5 px-5 py-2 rounded-full">
            Chapter 01 — Build Your Plan
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tighter">
            Great routines aren't planned daily.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              They're designed once.
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Define your time and priorities. RoutineX creates your daily execution plan.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-8 w-full">

          {/* ── LEFT: Availability ── */}
          <div className="glass-card glow-border w-full lg:w-1/2 p-6 md:p-10 leftside1 relative overflow-hidden">
            {/* card ambient glow */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-sky-600/5 blur-[80px] rounded-full pointer-events-none" />

            <h2 className="text-2xl font-bold mb-8 text-sky-400 flex items-center gap-3 relative z-10">
              <span className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 text-sm font-black">1</span>
              Your Availability
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 relative z-10">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-4">College / Office Hours</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-2">Start Time</label>
                    <select {...register("startTime", { required: "Required" })} className="glass-input w-full appearance-none">
                      <option value="" className="bg-slate-900">Select</option>
                      {timeOptions.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
                    </select>
                    {errors.startTime && <p className="text-red-400 text-xs mt-1">{errors.startTime.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-2">End Time</label>
                    <select {...register("endTime", { required: "Required" })} className="glass-input w-full appearance-none">
                      <option value="" className="bg-slate-900">Select</option>
                      {timeOptions.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
                    </select>
                    {errors.endTime && <p className="text-red-400 text-xs mt-1">{errors.endTime.message}</p>}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-4">Working Days</p>
                <div className="flex flex-wrap gap-2">
                  {days.map(day => (
                    <label key={day} className="flex items-center px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors has-[:checked]:bg-sky-500/20 has-[:checked]:border-sky-500/50">
                      <input type="checkbox" value={day} className="hidden" {...register("weekdays", { required: "Select at least one" })} />
                      <span className="text-xs font-bold">{day.slice(0, 3)}</span>
                    </label>
                  ))}
                </div>
                {errors.weekdays && <p className="text-red-400 text-xs mt-2">{errors.weekdays.message}</p>}
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-4">Rest Hours</p>
                <div className="space-y-3">
                  {fields.map((field, idx) => (
                    <div key={field.id} className="flex gap-3 items-end">
                      <div className="flex-1">
                        <label className="block text-[10px] text-gray-600 mb-1">From</label>
                        <select {...register(`restHours.${idx}.start`)} className="glass-input w-full appearance-none py-2 text-sm">
                          <option value="" className="bg-slate-900">Select</option>
                          {timeOptions.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="block text-[10px] text-gray-600 mb-1">To</label>
                        <select {...register(`restHours.${idx}.end`)} className="glass-input w-full appearance-none py-2 text-sm">
                          <option value="" className="bg-slate-900">Select</option>
                          {timeOptions.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
                        </select>
                      </div>
                      {fields.length > 1 && (
                        <button type="button" onClick={() => remove(idx)} className="p-2 text-red-400/50 hover:text-red-400 transition-colors text-sm">✕</button>
                      )}
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => append({ start:"", end:"" })} className="mt-4 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest flex items-center gap-1">
                  + Add Rest Slot
                </button>
              </div>

              <div className="border-t border-white/5 pt-8">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-1">Temporary Unavailability</p>
                <p className="text-xs text-gray-700 mb-5">Exams, vacations, events.</p>
                <div className="space-y-4">
                  {unavailFields.map((field, idx) => (
                    <div key={field.id} className="p-4 bg-white/3 rounded-xl border border-white/8 relative group">
                      <button type="button" onClick={() => unavailRemove(idx)} className="absolute top-2 right-2 text-gray-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-xs">✕</button>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div>
                          <label className="block text-[10px] text-gray-600 mb-1">From</label>
                          <input type="date" {...register(`unavailabilities.${idx}.start`)} className="glass-input w-full py-2 text-sm" />
                        </div>
                        <div>
                          <label className="block text-[10px] text-gray-600 mb-1">To</label>
                          <input type="date" {...register(`unavailabilities.${idx}.end`)} className="glass-input w-full py-2 text-sm" />
                        </div>
                      </div>
                      <input type="text" placeholder="Reason (e.g. Exam Week)" {...register(`unavailabilities.${idx}.reason`)} className="glass-input w-full py-2 text-sm" />
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => unavailAppend({ start:"", end:"", reason:"" })} className="mt-4 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest flex items-center gap-1">
                  + Add Period
                </button>
              </div>
            </form>
          </div>

          {/* ── RIGHT: Goals ── */}
          <div className="glass-card glow-border w-full lg:w-1/2 p-6 md:p-10 rightside2 flex flex-col relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-600/5 blur-[80px] rounded-full pointer-events-none" />

            <h2 className="text-2xl font-bold mb-8 text-sky-400 flex items-center gap-3 relative z-10">
              <span className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 text-sm font-black">2</span>
              Your Goals
            </h2>

            {/* Goals list */}
            <div className="space-y-3 mb-6 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar relative z-10">
              {goals.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-white/5 rounded-2xl">
                  <p className="text-3xl mb-2">🎯</p>
                  <p className="text-gray-600 text-xs uppercase tracking-widest">No goals yet. Add one below.</p>
                </div>
              ) : goals.map((goal, i) => (
                <div key={i} className="bg-white/5 border border-white/8 p-4 rounded-xl relative group hover:border-sky-500/25 transition-all">
                  <button onClick={() => removeGoal(i)} className="absolute top-3 right-3 text-gray-700 hover:text-red-400 transition-colors text-xs">✕</button>
                  <h4 className="font-bold text-white mb-2 pr-5 text-sm">{goal.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                      goal.priority === 'High' ? 'bg-red-500/15 text-red-400 border border-red-500/25' :
                      goal.priority === 'Low' ? 'bg-green-500/15 text-green-400 border border-green-500/25' :
                      'bg-sky-500/15 text-sky-400 border border-sky-500/25'
                    }`}>{goal.priority}</span>
                    <span className="text-[11px] text-gray-500">📅 {goal.startDate}</span>
                    <span className="text-[11px] text-gray-500">⚡ {goal.pace}/day</span>
                    <span className="text-[11px] text-gray-500">⏱ {goal.durationHours||0}h {goal.durationMinutes||0}m</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Goal form */}
            <form onSubmit={handleGoalSubmit(onGoalSubmit)} className="space-y-4 mt-auto relative z-10">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-2">Goal Name</label>
                <input type="text" placeholder="e.g. Master React Hooks" {...goalRegister("name", { required: "Required" })} className="glass-input w-full" />
                {goalErrors.name && <p className="text-red-400 text-xs mt-1">{goalErrors.name.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-2">Start Date</label>
                  <input type="date" {...goalRegister("startDate", { required: true })} className="glass-input w-full text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-2">Daily Pace</label>
                  <input type="number" min={1} placeholder="Items/day" {...goalRegister("pace", { required: true })} className="glass-input w-full text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-2">Priority</label>
                  <select {...goalRegister("priority")} className="glass-input w-full appearance-none text-sm">
                    <option value="Low" className="bg-slate-900">Low</option>
                    <option value="Medium" className="bg-slate-900">Medium</option>
                    <option value="High" className="bg-slate-900">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-2">Duration</label>
                  <div className="flex gap-2">
                    <input type="number" min={0} placeholder="Hrs" {...goalRegister("durationHours", { required: true })} className="glass-input w-full py-2 text-center text-sm" />
                    <input type="number" min={0} max={59} placeholder="Min" {...goalRegister("durationMinutes", { required: true })} className="glass-input w-full py-2 text-center text-sm" />
                  </div>
                </div>
              </div>
              <button type="submit" disabled={goalSubmitting} className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 transition-all active:scale-[0.98] disabled:opacity-50 text-sm tracking-wide">
                {goalSubmitting ? "Adding..." : "+ Add Goal"}
              </button>
            </form>

            {/* Delivery details */}
            <div className="mt-8 pt-8 border-t border-white/5 relative z-10">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-5 flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-sky-500/10 border border-sky-500/30 inline-flex items-center justify-center text-sky-400 text-[9px] font-black">3</span>
                Delivery Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">WhatsApp Number</label>
                  <input type="tel" placeholder="+91 00000 00000" value={contactInfo.mobile} onChange={e => setContactInfo(p => ({...p, mobile: e.target.value}))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">Email Address</label>
                  <input type="email" placeholder="alex@example.com" value={contactInfo.email} onChange={e => setContactInfo(p => ({...p, email: e.target.value}))} className="glass-input w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="generate-btn mt-16 flex flex-col items-center gap-3 w-full max-w-md px-4">
          <button
            onClick={onGenerateRoutine}
            className="group w-full py-4 sm:py-5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-black text-base sm:text-xl rounded-2xl shadow-2xl shadow-emerald-900/40 transition-all active:scale-95 hover:scale-[1.02] flex items-center justify-center gap-3 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="group-hover:rotate-12 transition-transform text-2xl">🚀</span>
            <span className="relative z-10">Generate My Routine</span>
          </button>
          <p className="text-gray-700 text-xs uppercase tracking-widest">Sent to WhatsApp + Email instantly</p>
        </div>
      </div>

      <Toaster toastOptions={{ style: { background: 'rgba(10,15,30,0.95)', color: '#fff', border: '1px solid rgba(56,189,248,0.2)', backdropFilter: 'blur(12px)' } }} />

      {/* ══════════════════════════════════════════
          FEATURES SECTION
      ══════════════════════════════════════════ */}
      <div id="features" className="w-full max-w-7xl px-4 py-16 sm:py-24 md:py-32 border-t border-white/5 features-section">
        <div className="features-heading text-center mb-10 sm:mb-16 md:mb-20 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-500">Chapter 02 — Why It Works</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
            Supercharge Your Focus
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">Every feature exists for one reason: to remove friction from your daily execution.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { title:"Dynamic Time-Blocking", desc:"Intelligently fits tasks into gaps between your existing commitments.", icon:"🕒", color:"from-sky-500/10", border:"hover:border-sky-500/20" },
            { title:"Priority Engine", desc:"Automatically handles your most critical tasks when you're most fresh.", icon:"🎯", color:"from-purple-500/10", border:"hover:border-purple-500/20" },
            { title:"Smart Scheduling", desc:"Native support for exams, vacations, and temporary life shifts.", icon:"📅", color:"from-amber-500/10", border:"hover:border-amber-500/20" },
            { title:"Instant Delivery", desc:"Your routine arrives on WhatsApp and Email the second it's ready.", icon:"📱", color:"from-green-500/10", border:"hover:border-green-500/20" },
            { title:"Pace Analytics", desc:"Define goals by volume (pages/vids) and we calculate the timing.", icon:"📈", color:"from-blue-500/10", border:"hover:border-blue-500/20" },
            { title:"Iterative Control", desc:"Life changes? Update your availability and regenerate in seconds.", icon:"♻️", color:"from-pink-500/10", border:"hover:border-pink-500/20" }
          ].map((f, i) => (
            <div key={i} className={`feature-card bg-gradient-to-br ${f.color} to-transparent p-8 rounded-3xl border border-white/5 ${f.border} transition-all duration-300 hover:-translate-y-2 group backdrop-blur-sm`}>
              <div className="text-4xl mb-5 group-hover:scale-115 transition-transform duration-300 inline-block">{f.icon}</div>
              <h3 className="text-lg font-bold text-white mb-3">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════ */}
      <div id="how-it-works" className="w-full max-w-5xl px-4 py-16 md:py-24 hiw-section">
        <div className="hiw-heading text-center mb-12 sm:mb-20 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-500">Chapter 03 — The Process</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter">Three Steps to Clarity</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hiw-line hidden md:block absolute top-10 left-[16%] w-[68%] h-px bg-gradient-to-r from-sky-500/0 via-sky-500/40 to-sky-500/0 origin-left" />
          {[
            { step:"01", title:"Set Availability", desc:"Map out your office hours and non-negotiable rest periods." },
            { step:"02", title:"Add Your Goals", desc:"List what you want to achieve, their priority, and the volume." },
            { step:"03", title:"Get Your Plan", desc:"Review your optimized schedule and start executing immediately." }
          ].map((item, i) => (
            <div key={i} className="hiw-step flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full bg-sky-500/8 border border-sky-500/25 flex items-center justify-center text-sky-400 font-black text-xl mb-8 group-hover:bg-sky-500 group-hover:text-black group-hover:border-sky-500 transition-all duration-400 relative z-10">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          ABOUT SECTION
      ══════════════════════════════════════════ */}
      <div id="about-us" className="w-full max-w-7xl px-4 py-16 md:py-24 border-t border-white/5 about-section">
        <div className="glass-card p-5 sm:p-8 md:p-14 lg:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/6 blur-[120px] rounded-full -mr-40 -mt-40 pointer-events-none" />
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center relative z-10">
            <div className="about-left space-y-5 sm:space-y-8">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-500">Chapter 04 — Philosophy</p>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter">
                Designed for <br />
                <span className="text-sky-500 italic">Persistence.</span>
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-gray-400 leading-relaxed">
                <p>RoutineX isn't just another planner. It's a system built on the philosophy that <span className="text-white font-semibold underline decoration-sky-500 underline-offset-4">consistency beats intensity</span> every single time.</p>
                <p>We don't just fill your calendar — we engineer your time to respect your energy, your life, and your most ambitious dreams.</p>
              </div>
            </div>
            <div className="space-y-4">
              {["Intelligent time-blocking engine","Built-in rest-period preservation","Mobile-first daily plan delivery","Priority-aware task distribution"].map((item, i) => (
                <div key={i} className="about-item flex items-center gap-4 bg-white/3 p-5 rounded-2xl border border-white/5 hover:border-sky-500/20 transition-all duration-300">
                  <div className="w-7 h-7 rounded-full bg-sky-500/15 flex items-center justify-center text-sky-400 text-xs shrink-0 border border-sky-500/20">✓</div>
                  <span className="text-gray-300 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FOOTER CTA STRIP
      ══════════════════════════════════════════ */}
      <div className="footer-cta w-full max-w-4xl px-4 py-10 sm:py-16 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tighter">Ready to stop winging it?</h2>
        <button
          onClick={() => document.getElementById('generate-form').scrollIntoView({ behavior: 'smooth' })}
          className="group inline-flex items-center gap-3 px-7 sm:px-10 py-3.5 sm:py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-sky-600/20 active:scale-95"
        >
          Start Building My Routine
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer id="contact-us" className="w-full bg-black/60 border-t border-white/5 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-12 px-4 backdrop-blur-md">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-14 lg:gap-16 mb-10 md:mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-black text-white mb-5 tracking-tighter">RoutineX</h2>
            <p className="text-gray-500 max-w-md leading-relaxed">Your time is your only truly finite resource. We help you spend it on what matters.</p>
            <div className="flex gap-3 mt-8">
              {['𝕏','ig','in'].map(s => (
                <a key={s} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-gray-400 hover:text-sky-400 hover:border-sky-400/40 transition-all text-sm">{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-black mb-5 uppercase tracking-[0.2em] text-xs">Navigation</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><button onClick={() => window.scrollTo({top:0,behavior:'smooth'})} className="hover:text-sky-400 transition-colors">Return Home</button></li>
              <li><button onClick={() => document.getElementById('about-us').scrollIntoView({behavior:'smooth'})} className="hover:text-sky-400 transition-colors">Our Story</button></li>
              <li><button onClick={() => document.getElementById('features').scrollIntoView({behavior:'smooth'})} className="hover:text-sky-400 transition-colors">Core Features</button></li>
              <li><button onClick={() => document.getElementById('generate-form').scrollIntoView({behavior:'smooth'})} className="hover:text-sky-400 transition-colors">Get Started</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-5 uppercase tracking-[0.2em] text-xs">Support</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="flex items-center gap-2"><span>📧</span>hello@routinex.com</li>
              <li className="flex items-center gap-2"><span>💬</span>WhatsApp Support</li>
              <li className="pt-2 text-xs text-gray-700">Operating 24/7 for your productivity.</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-700 text-xs">
          <p>&copy; {new Date().getFullYear()} RoutineX Labs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Input;
