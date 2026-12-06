import { useMemo, useState } from 'react';
import { CalendarDays, ChevronRight, CircleHelp, ExternalLink } from 'lucide-react';
import meetingRooms from './data/meetingInfo';
import dubaiFoundersLogo from './data/dubai-founders-logo.webp';
import './QuestionsPage.css';

function App() {
  const initialRoom = useMemo(() => meetingRooms[0] ?? null, []);
  const [activeRoom, setActiveRoom] = useState(initialRoom);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Meeting room booking home">
          <img className="brand-logo" src={dubaiFoundersLogo} alt="Dubai Founders logo" />
          <span>Meeting<span>Rooms</span></span>
        </a>
        <div className="topbar-actions">
          <span className="timezone"><span className="status-dot" /> Dubai · GMT+4</span>
          <button className="help-button" type="button" aria-label="Help"><CircleHelp size={19} /></button>
        </div>
      </header>

      <main className="main-content">
        <section className="intro">
          <div>
            <p className="eyebrow"><CalendarDays size={15} /> Workspace availability</p>
            <h1>Book a meeting room</h1>
            {/* <p className="intro-copy">Choose a room to view its live calendar and find a time that works for everyone.</p> */}
          </div>
          <div className="date-card">
            <span className="date-label">Today</span>
            <strong>{new Intl.DateTimeFormat('en-AE', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date())}</strong>
          </div>
        </section>

        <nav className="room-tabs" aria-label="Meeting rooms">
          {meetingRooms.map((room) => (
            <button
              key={room.name}
              type="button"
              className={`room-tab ${activeRoom?.name === room.name ? 'active' : ''}`}
              onClick={() => setActiveRoom(room)}
            >
              <span className="room-number">{room.shortName.replace('Room ', '')}</span>
              <span>{room.name}</span>
              <ChevronRight className="tab-arrow" size={17} />
            </button>
          ))}
        </nav>

        <section className="calendar-card" aria-label={`${activeRoom?.name ?? 'Meeting room'} calendar`}>
          <div className="calendar-header">
            <div>
              <div className="calendar-title-row"><span className="live-dot" /> <h2>{activeRoom?.name}</h2></div>
              <p>{activeRoom?.provider} · Live availability</p>
            </div>
            {activeRoom && <a className="open-calendar" href={activeRoom.src} target="_blank" rel="noreferrer">Open calendar <ExternalLink size={14} /></a>}
          </div>
          <div className="iframe-wrap">
            {activeRoom ? (
              <iframe src={activeRoom.src} width={activeRoom.width} height={activeRoom.height} title={activeRoom.name} frameBorder="0" scrolling="no" />
            ) : <p className="empty-state">Select a meeting room to view its calendar.</p>}
          </div>
        </section>
      </main>

      <footer><span>Meeting room booking</span><span>Need help? Contact workplace services</span></footer>
    </div>
  );
}

export default App;
