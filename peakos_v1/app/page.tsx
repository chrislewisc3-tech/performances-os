'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { timeline, week, nutritionTemplates, mealOptions } from '@/lib/data';

export default function Page(){
  const [checks,setChecks]=useState<boolean[]>(Array(timeline.length).fill(false));
  const pct=Math.round((checks.filter(Boolean).length / checks.length) * 100);

  return (
    <div className="app">
      <Sidebar/>
      <main className="main">
        <div className="header">
          <div>
            <h1>PeakOS v1.0</h1>
            <div className="sub">Christopher Lewis · UTMB Hajar Focus · 05:00 daily execution system</div>
          </div>
          <div>
            <span className="pill">Private MVP</span>
            <span className="pill">Nutrition Intelligence</span>
            <span className="pill">PeakIQ Ready</span>
          </div>
        </div>

        <section id="home" className="grid top">
          <div className="card hero">
            <div>
              <div className="hero-title">Good Morning, Christopher</div>
              <div className="sub">Execute calmly. Fuel the work. Recover like a professional.</div>
            </div>
            <div>
              <span className="pill">🏃 Today: Aerobic + Heat</span>
              <span className="pill">🍌 Target: ~3,800 kcal</span>
              <span className="pill">😴 Sleep: 21:00</span>
            </div>
          </div>
          <Metric label="Readiness" value="84%" note="Good to train" color="green"/>
          <Metric label="HRV" value="64" note="ms" color="blue"/>
          <Metric label="Sleep" value="8:47" note="target 9h" color="purple"/>
          <Metric label="UTMB Hajar" value="156" note="days" color="orange"/>
        </section>

        <section className="grid three" style={{marginTop:14}}>
          <div className="card timeline">
            <h2>Today’s Timeline</h2>
            {timeline.map((t,i)=>(
              <div className="item" key={i}>
                <div className="time">{t[0]}</div>
                <div><div className="title">{t[1]}</div><div className="detail">{t[2]}</div></div>
                <input type="checkbox" checked={checks[i]} onChange={e=>{const c=[...checks]; c[i]=e.target.checked; setChecks(c)}}/>
              </div>
            ))}
          </div>
          <div className="card">
            <h2>PeakIQ Briefing</h2>
            <div className="meal">
              <b className="green">Good morning Christopher.</b>
              <div className="sub" style={{fontSize:14,lineHeight:1.6}}>
                Today is a medium training day. Fuel early with performance oats, use electrolytes during the heat block, then recover with whey and banana. Keep the evening snack — it is part of the plan, not a treat.
              </div>
            </div>
            <h2 style={{marginTop:14}}>Daily Targets</h2>
            <Row a="Calories" b="~3,800 kcal"/>
            <Row a="Carbs" b="~500g"/>
            <Row a="Protein" b="~185g"/>
            <Row a="Fat" b="~85g"/>
            <Row a="Fluids" b="4.5–5.0L"/>
            <Row a="Sodium" b="3,500–5,000mg"/>
          </div>
          <div className="card">
            <h2>Completion Score</h2>
            <div className="metric">
              <div className="value green">{pct}%</div>
              <div className="progress"><div className="bar" style={{width:pct+'%'}}></div></div>
            </div>
            <span className="pill">💧 Hydration</span>
            <span className="pill">🍌 Fuel</span>
            <span className="pill">🏋 Strength</span>
            <span className="pill">🧘 Mindset</span>
            <span className="pill">😴 Sleep</span>
          </div>
        </section>

        <section id="planner" className="card" style={{marginTop:14}}>
          <h2>Weekly Planner</h2>
          <div className="day-grid">
            {week.map((d)=>(
              <div className="card day" key={d.day}>
                <div className="head">{d.day}<div className="sub">{d.type}</div></div>
                {d.sessions.map(s=><div className="session" key={s}><b>{s}</b><div className="sub">PeakOS planned session</div></div>)}
              </div>
            ))}
          </div>
        </section>

        <section id="training" className="grid four" style={{marginTop:14}}>
          <Metric label="Main Training" value="13:25" note="run / hike / bike" color="blue"/>
          <Metric label="Strength" value="4:10" note="durability included" color="purple"/>
          <Metric label="Heat" value="1:30" note="sauna / heat" color="orange"/>
          <Metric label="Total OS Work" value="23h+" note="incl. habits" color="green"/>
        </section>

        <section id="nutrition" className="card" style={{marginTop:14}}>
          <h2>Nutrition Intelligence</h2>
          <div className="grid three">
            {nutritionTemplates.map(t=>(
              <div className="card" key={t.name}>
                <h2>{t.emoji} {t.name}</h2>
                <Row a="Calories" b={t.kcal}/>
                <Row a="Carbs" b={t.carbs}/>
                <Row a="Protein" b={t.protein}/>
                <Row a="Fat" b={t.fat}/>
              </div>
            ))}
          </div>
          <div className="grid three" style={{marginTop:14}}>
            <MealLibrary title="Breakfast" options={mealOptions.breakfast}/>
            <MealLibrary title="Lunch" options={mealOptions.lunch}/>
            <MealLibrary title="Dinner" options={mealOptions.dinner}/>
          </div>
        </section>

        <section id="recovery" className="grid three" style={{marginTop:14}}>
          <div className="card"><h2>Recovery Score</h2><div className="metric"><div className="value green">84</div><div className="note">Good to train</div></div></div>
          <div className="card"><h2>Recovery Inputs</h2><Row a="HRV" b="64 ms"/><Row a="Resting HR" b="52 bpm"/><Row a="Sleep" b="8h47"/><Row a="Legs" b="8/10"/></div>
          <div className="card"><h2>Adjustment Rules</h2><Row a="HRV down 2 days" b="Reduce intensity"/><Row a="RHR +7 bpm" b="Skip sauna"/><Row a="Legs ≤5/10" b="Remove PM load"/></div>
        </section>

        <section id="strength" className="grid three" style={{marginTop:14}}>
          <Checklist title="Lower Body" items={['Squat','Romanian Deadlift','Bulgarian Split Squat','Walking Lunges','Calf Raises','Tibialis','Copenhagen Plank']}/>
          <Checklist title="Mountain Strength" items={['Step-ups','Weighted Uphill Walk','Sled Push','Farmer Carries','Core Circuit','Single-leg Stability']}/>
          <Checklist title="Foot + Durability" items={['Mobo Board','Toe Yoga','Foot Doming','Mini-band Glutes','Foam Roll Calves']}/>
        </section>

        <section id="heat" className="grid three" style={{marginTop:14}}>
          <Metric label="Heat Score" value="84%" note="building" color="orange"/>
          <div className="card"><h2>Heat Plan</h2><Row a="Mon" b="20m"/><Row a="Wed" b="20–30m"/><Row a="Thu" b="Optional"/><Row a="Fri" b="20m"/><Row a="Sat" b="Natural heat"/></div>
          <div className="card"><h2>Safety Rules</h2><Row a="Dizzy/nauseous/chills" b="Stop"/><Row a="After heat" b="Fluid + sodium"/><Row a="Bad HRV/RHR" b="Skip heat"/></div>
        </section>

        <section id="mindset" className="grid three" style={{marginTop:14}}>
          <Timer title="Breathwork" mins={10}/>
          <Timer title="Meditation" mins={10}/>
          <div className="card"><h2>Visualisation</h2><textarea defaultValue={'See yourself calm, strong and disciplined at UTMB Hajar. Fuel early. Climb steadily. Respond well when tired.'}/></div>
        </section>

        <section id="journal" className="grid two" style={{marginTop:14}}>
          <div className="card"><h2>Morning Journal</h2><textarea defaultValue={'Energy:\\nMood:\\nLegs:\\nSleep:\\nToday’s main win:'}/></div>
          <div className="card"><h2>Evening Review</h2><textarea defaultValue={'What went well?\\nWhat needs improving?\\nNutrition:\\nRecovery:\\nTomorrow’s priority:'}/></div>
        </section>

        <section id="race" className="grid two" style={{marginTop:14}}>
          <div className="card"><h2>UTMB Hajar Race Centre</h2>
            {['Start','Checkpoint 1','Checkpoint 2','Mountain Section','Finish'].map((cp,i)=>(
              <div className="cp" key={cp}><div className="dot"></div><div><b>{cp}</b><div className="sub">{i===0?'Calm start, fuel early':i===4?'Top 10 execution mindset':'Refill, calories, sodium, feet check'}</div></div><b>{i===0?'0 km':'Target'}</b></div>
            ))}
          </div>
          <div className="card"><h2>Race Book Notes</h2><textarea defaultValue={'Drop bag:\\nCrew notes:\\nFuel plan:\\nSodium:\\nShoes:\\nPoles:\\nHeadtorch:\\nRisk points:'}/></div>
        </section>

        <section id="peakiq" className="grid two" style={{marginTop:14}}>
          <div className="card hero"><div><div className="hero-title">PeakIQ</div><div className="sub">Your AI performance coach. Future version will combine training, nutrition, HRV, sleep, calendar, heat, weight and race goals.</div></div></div>
          <div className="card"><h2>Example Insight</h2><div className="meal"><b className="green">On track.</b><div className="sub">Weight trend is moving at the right rate. Keep calories the same this week. Fuel the long session properly and keep Saturday evening high-carb to avoid Sunday fatigue.</div></div></div>
        </section>

        <section id="settings" className="card" style={{marginTop:14}}>
          <h2>Settings</h2>
          <div className="grid three">
            <div><label className="sub">Wake Time</label><input defaultValue="05:00"/></div>
            <div><label className="sub">Bed Time</label><input defaultValue="21:00"/></div>
            <div><label className="sub">Race Focus</label><input defaultValue="UTMB Hajar 100M"/></div>
          </div>
        </section>

        <div className="footer">PeakOS v1.0 MVP · built for Christopher Lewis</div>
      </main>
    </div>
  )
}

function Metric({label,value,note,color}:{label:string,value:string,note:string,color:string}){
  return <div className="card metric"><div className="label">{label}</div><div className={'value '+color}>{value}</div><div className="note">{note}</div></div>
}
function Row({a,b}:{a:string,b:string}){return <div className="row"><span>{a}</span><b>{b}</b></div>}
function MealLibrary({title,options}:{title:string,options:string[][]}){
  return <div className="card"><h2>{title} Options</h2>{options.map(o=><details className="option" key={o[0]}><summary>{o[0]}</summary><div>{o[1]}</div></details>)}</div>
}
function Checklist({title,items}:{title:string,items:string[]}){
  return <div className="card"><h2>{title}</h2>{items.map(i=><div className="row" key={i}><span>{i}</span><input type="checkbox"/></div>)}</div>
}
function Timer({title,mins}:{title:string,mins:number}){
  const [remaining,setRemaining]=useState(mins*60);
  const [running,setRunning]=useState(false);
  function start(){
    if(running) return;
    setRunning(true);
    const id=setInterval(()=>{
      setRemaining(r=>{
        if(r<=1){clearInterval(id); setRunning(false); return 0}
        return r-1;
      })
    },1000)
  }
  const mm=String(Math.floor(remaining/60)).padStart(2,'0');
  const ss=String(remaining%60).padStart(2,'0');
  return <div className="card metric"><h2>{title}</h2><div className="value blue">{mm}:{ss}</div><button onClick={start}>Start</button></div>
}
