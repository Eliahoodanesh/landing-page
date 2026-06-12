import Form from "./components/Form";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] flex items-center justify-center p-6 selection:bg-cyan-500/30">
      
      {/* 🔮 שכבות גלואו דינמיות וקטנות יותר (נעות ברקע) */}
      <div 
        className="absolute w-[400px] h-[400px] bg-blue-600/15 blur-[120px] rounded-full mix-blend-screen"
        style={{
          top: '10%',
          left: '15%',
          animation: 'float-slow 25s infinite alternate ease-in-out'
        }}
      />
      <div 
        className="absolute w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full mix-blend-screen"
        style={{
          bottom: '15%',
          right: '10%',
          animation: 'float-slow 30s infinite alternate-reverse ease-in-out'
        }}
      />
      <div 
        className="absolute w-[500px] h-[500px] bg-indigo-500/5 blur-[160px] rounded-full"
        style={{
          top: '40%',
          left: '35%',
          animation: 'float-slow 20s infinite alternate ease-in-out'
        }}
      />

      {/* 🌌 גריד עדין וחד יותר */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* 💡 נקודות אור קטנות קבועות (לאפקט עומק) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />

      {/* 🎛️ מיכל מרכזי */}
      <div className="relative w-full max-w-xl z-10">
        
        {/* הילה היקפית ממוקדת מאחורי הכרטיס */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500/10 via-cyan-500/5 to-indigo-500/10 blur-2xl opacity-70 pointer-events-none" />

        {/* 💳 כרטיס זכוכית (Glassmorphism משופר) */}
        <div className="relative bg-[#0b1329]/50 border border-white/[0.07] backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.7)] p-8 md:p-10 transition-all duration-500 hover:scale-[1.005] hover:border-white/[0.12] hover:shadow-[0_0_60px_-10px_rgba(6,182,212,0.05)]">
          
          {/* קו דקורטיבי עליון זוהר */}
          <div className="h-[2px] w-20 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 rounded-full mb-8 opacity-80" />

          {/* אפקט תאורה פנימי עדין מלמעלה */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

          {/* הטופס */}
          <div className="relative">
            <Form />
          </div>

        </div>
      </div>

      {/* ✨ הזרקת קוד האנימציה באמצעות HTML סטנדרטי התואם ל-Server Components */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float-slow {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, -60px) scale(1.1); }
          100% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}} />

    </main>
  );
}
