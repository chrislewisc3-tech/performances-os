import { Home, CalendarDays, Dumbbell, Flame, Apple, Brain, BookOpen, Mountain, BarChart3, Settings, HeartPulse, Bot } from 'lucide-react';

const nav = [
  ['Home', '#home', Home],
  ['Planner', '#planner', CalendarDays],
  ['Training', '#training', BarChart3],
  ['Nutrition', '#nutrition', Apple],
  ['Recovery', '#recovery', HeartPulse],
  ['Strength', '#strength', Dumbbell],
  ['Heat', '#heat', Flame],
  ['Mindset', '#mindset', Brain],
  ['Journal', '#journal', BookOpen],
  ['Race Centre', '#race', Mountain],
  ['PeakIQ', '#peakiq', Bot],
  ['Settings', '#settings', Settings],
];

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="logo">Peak<span>OS</span></div>
      <div className="tagline">Train. Fuel. Recover. Perform.<br/>Private endurance performance platform.</div>
      <nav className="nav">
        {nav.map(([name, href, Icon]: any, i) => (
          <a className={i===0 ? 'active' : ''} href={href} key={name}>
            <Icon size={18}/>{name}
          </a>
        ))}
      </nav>
    </aside>
  )
}
