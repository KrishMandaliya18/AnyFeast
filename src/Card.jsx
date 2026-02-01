import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Card = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    country: '', gender: '', dobDay: '', dobMonth: '', dobYear: '',
    goal: '', height: '', weight: '', exercise: '', weeklyDays: [],
    diet: ''
  });

  const cardRef = useRef(null);
  const containerRef = useRef(null);

  // --- Step Validation Logic ---
  const canProgress = () => {
    if (step === 1) return formData.country !== '';
    if (step === 2) return formData.gender !== '';
    if (step === 3) return formData.dobDay && formData.dobMonth && formData.dobYear;
    if (step === 4) return formData.goal !== '';
    if (step === 5) return formData.height && formData.weight;
    if (step === 6) return formData.exercise !== '';
    if (step === 7) return formData.weeklyDays.length > 0;
    if (step === 8) return formData.diet !== '';
    return true;
  };

  // GSAP Animation for Step Change & Step 10 Celebration
  useEffect(() => {
    if (step === 10) {
      // Celebration Particles Blast
      const colors = ['#ea580c', '#ffffff', '#fb923c'];
      for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = "absolute w-2 h-2 rounded-full pointer-events-none z-50";
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        containerRef.current.appendChild(p);

        gsap.fromTo(p, 
          { x: 0, y: 0, opacity: 1, scale: 1 }, 
          { 
            x: (Math.random() - 0.5) * 600, 
            y: (Math.random() - 0.5) * 600, 
            opacity: 0, scale: 0,
            duration: 1.5 + Math.random(), 
            ease: "power3.out",
            onComplete: () => p.remove() 
          }
        );
      }
    }

    gsap.fromTo(cardRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    );
  }, [step]);

  const updateData = (key, value) => setFormData({ ...formData, [key]: value });

  const toggleDay = (day) => {
    const days = formData.weeklyDays.includes(day)
      ? formData.weeklyDays.filter(d => d !== day)
      : [...formData.weeklyDays, day];
    updateData('weeklyDays', days);
  };

  const handleDashboardClick = () => {
    gsap.to(cardRef.current, {
      y: -100, opacity: 0, filter: "blur(15px)", scale: 0.9,
      duration: 0.7, ease: "power4.in",
      onComplete: () => alert("Welcome to your Dashboard, Krish! 🚀")
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#08080a] text-white flex flex-col items-center py-10 px-4 relative overflow-hidden">
      
      {/* 1. Top Step Indicator */}
      <div className="flex items-center space-x-2 mb-10 overflow-x-auto max-w-full pb-4">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${
              step === i + 1 ? 'bg-orange-600 border-orange-400 scale-110 shadow-lg' : 
              step > i + 1 ? 'bg-green-600 border-green-400' : 'bg-white/5 border-white/10 text-white/40'
            }`}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            {i < 9 && <div className={`w-4 md:w-8 h-[1px] ${step > i + 1 ? 'bg-green-600' : 'bg-white/10'}`} />}
          </div>
        ))}
      </div>

      {/* 2. Main Container Card */}
      <div ref={cardRef} className="w-full max-w-lg bg-[#111114] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl min-h-[450px] flex flex-col justify-between relative z-10">
        
        <div className="flex-1">
          {/* Steps 1 to 9 (as per your code) */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Select Country</h2>
              <div className="grid grid-cols-2 gap-3">
                {['India ', 'USA ', 'UK ', 'Canada '].map(c => (
                  <button key={c} onClick={() => updateData('country', c)} className={`p-4 rounded-2xl border-2 transition-all ${formData.country === c ? 'border-orange-500 bg-orange-500/10' : 'border-white/5 bg-white/5'}`}>{c}</button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 text-center">
              <h2 className="text-3xl font-bold">Your Gender</h2>
              <div className="flex justify-center gap-6">
                {['Male', 'Female', 'Other'].map(g => (
                  <button key={g} onClick={() => updateData('gender', g)} className={`w-28 h-28 rounded-full border-2 transition-all ${formData.gender === g ? 'border-orange-500 bg-orange-500/10' : 'border-white/5 bg-white/5'}`}>{g}</button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent italic">When is your birthday?</h2>
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold ml-1">Day</label>
                  <input placeholder="DD" type="number" onChange={(e) => updateData('dobDay', e.target.value)} className="p-4 rounded-2xl border border-white/10 bg-white/5 text-center text-xl outline-none focus:border-orange-500" />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold ml-1">Month</label>
                  <select onChange={(e) => updateData('dobMonth', e.target.value)} className="p-4 rounded-2xl border border-white/10 bg-white/5 outline-none focus:border-orange-500 appearance-none">
                    <option value="">Select</option>
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m} value={m} className="bg-[#111114]">{m}</option>)}
                  </select>
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold ml-1">Year</label>
                  <input placeholder="YYYY" type="number" onChange={(e) => updateData('dobYear', e.target.value)} className="p-4 rounded-2xl border border-white/10 bg-white/5 text-center text-xl outline-none focus:border-orange-500" />
                </div>
              </div>
            </div>
          )}

          {/* ... steps 4 to 8 ... */}
          {step === 4 && ( <div className="space-y-6"><h2 className="text-3xl font-bold">Fitness Goal</h2>{['Lose Weight', 'Maintain Weight', 'Gain Muscle'].map(goal => (<button key={goal} onClick={() => updateData('goal', goal)} className={`w-full p-4 rounded-xl border-2 text-left mb-3 ${formData.goal === goal ? 'border-orange-500 bg-orange-500/10' : 'border-white/5 bg-white/5'}`}>{goal}</button>))}</div>)}
          {step === 5 && ( <div className="space-y-6"><h2 className="text-3xl font-bold">Body Metrics</h2><input placeholder="Height (cm)" type="number" onChange={(e) => updateData('height', e.target.value)} className="w-full bg-white/5 p-4 rounded-xl border border-white/10 outline-none mb-4"/><input placeholder="Weight (kg)" type="number" onChange={(e) => updateData('weight', e.target.value)} className="w-full bg-white/5 p-4 rounded-xl border border-white/10 outline-none"/></div>)}
          {step === 6 && ( <div className="space-y-6"><h2 className="text-3xl font-bold">Favorite Activity</h2><div className="grid grid-cols-2 gap-3">{['Gym', 'Yoga', 'Swimming', 'Running'].map(ex => (<button key={ex} onClick={() => updateData('exercise', ex)} className={`p-4 rounded-xl border-2 ${formData.exercise === ex ? 'border-orange-500' : 'border-white/5'}`}>{ex}</button>))}</div></div>)}
          {step === 7 && ( <div className="space-y-6"><h2 className="text-3xl font-bold text-center">Active Days</h2><div className="flex flex-wrap justify-center gap-2">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (<button key={day} onClick={() => toggleDay(day)} className={`w-14 h-14 rounded-full border-2 transition-all font-bold ${formData.weeklyDays.includes(day) ? 'bg-orange-600 border-orange-400' : 'bg-white/5 border-white/10'}`}>{day}</button>))}</div></div>)}
          {step === 8 && ( <div className="space-y-6 text-center"><h2 className="text-3xl font-bold text-left">Your Diet Preference</h2><div className="grid grid-cols-3 gap-3">{['Veg', 'Non-Veg', 'Vegan'].map(d => (<button key={d} onClick={() => updateData('diet', d)} className={`p-4 rounded-xl border-2 ${formData.diet === d ? 'border-orange-500' : 'border-white/5'}`}>{d}</button>))}</div></div>)}
          
          {step === 9 && (
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-orange-500">Confirm Details</h2>
              <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2 text-sm text-gray-300">
                <p>🌍 Region: <span className="text-orange-400 font-bold">{formData.country}</span></p>
                <p>👤 Gender: <span className="text-orange-400 font-bold">{formData.gender}</span></p>
                <p>🎂 Born: <span className="text-orange-400 font-bold">{formData.dobDay} {formData.dobMonth} {formData.dobYear}</span></p>
                <p>🎯 Goal: <span className="text-orange-400 font-bold">{formData.goal}</span></p>
                <p>🏋️ Active: <span className="text-orange-400 font-bold">{formData.weeklyDays.join(', ')}</span></p>
                <p>🥗 Diet: <span className="text-orange-400 font-bold">{formData.diet}</span></p>
              </div>
            </div>
          )}

          {/* STEP 10: THE GRAND FINALE */}
          {step === 10 && (
            <div className="text-center py-6">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-orange-500 blur-3xl opacity-20 animate-pulse"></div>
                <div className="text-8xl relative animate-bounce">🏆</div>
              </div>
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-orange-500 mb-4 uppercase">
                You're All Set!
              </h2>
              <p className="text-gray-400 text-sm max-w-[280px] mx-auto leading-relaxed">
                Krish, your personalized fitness journey is ready. Let's start the transformation!
              </p>
              <button 
                onClick={handleDashboardClick}
                className="group relative mt-10 w-full py-5 font-black text-white bg-orange-600 rounded-2xl shadow-[0_10px_30px_rgba(234,88,12,0.4)] overflow-hidden active:scale-95 transition-all"
              >
                <span className="relative z-10">START DASHBOARD 🚀</span>
                <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
              </button>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        {step < 10 && (
          <div className="mt-8 flex gap-4">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="px-6 py-4 rounded-2xl bg-white/5 font-bold border border-white/10">Back</button>
            )}
            <button 
              disabled={!canProgress()} 
              onClick={() => setStep(step + 1)}
              className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all ${canProgress() ? 'bg-orange-600 shadow-xl' : 'bg-white/5 text-white/20 cursor-not-allowed'}`}
            >
              {step === 9 ? 'Complete Setup' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;