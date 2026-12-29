import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { JaliPattern, OrnateCorner } from './Ornaments.jsx';

const BARAT_EVENTS = [
  { id: 'sehra-bandayi', title: 'Sehra Bandayi', time: '8:00 PM', start: '20270121T200000', end: '20270121T210000' },
  { id: 'barat-procession', title: 'Barat', time: '9:00 PM', start: '20270121T210000', end: '20270122T000000' },
];
const VALIMA_EVENT = { id: 'valima', title: 'Valima', time: '9:00 PM', start: '20270125T210000', end: '20270126T000000' };
const RSVP_NAMES = ['Shahid Ali', 'Shariyar Ansari', 'Waqas Khan', 'Hassan Khan', 'Sahil', 'Dawood'];
const FAMILY_NAMES = ['Mr. & Mrs. Zahid Akhtar', 'Mr. Javed Akhtar', 'Mr. Zubair Akhtar', 'Mr. & Mrs. Abid Akhtar', 'Mr. & Mrs. Dr. Ayoub', 'Mr. & Mrs. Zahid Hussain'];
const NAV_ITEMS = [
  { id: 'home', label: 'Welcome', short: 'Home' },
  { id: 'barat', label: 'Barat', short: 'Barat' },
  { id: 'valima', label: 'Valima', short: 'Valima' },
  { id: 'family', label: 'With love', short: 'Family' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
];

const cleanIcs = (value) => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

function downloadCalendarEvent(event, venue, description) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hamza Khan and Moattar//Wedding//EN',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${event.id}@hamza-moattar-wedding.local`, `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Karachi:${event.start}`, `DTEND;TZID=Asia/Karachi:${event.end}`,
    `SUMMARY:${cleanIcs(`${event.title} · Hamza & Moattar`)}`,
    `LOCATION:${cleanIcs(venue)}`, `DESCRIPTION:${cleanIcs(description)}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-hamza-moattar.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Corners({ className = '' }) {
  return <div className={`ornate-corners ${className}`} aria-hidden="true">
    <OrnateCorner className="ornate-corner ornate-corner--tl" />
    <OrnateCorner className="ornate-corner ornate-corner--tr" />
    <OrnateCorner className="ornate-corner ornate-corner--br" />
    <OrnateCorner className="ornate-corner ornate-corner--bl" />
  </div>;
}

function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const milestones = [
    { title: 'Sehra Bandayi', time: new Date('2027-01-21T20:00:00+05:00') },
    { title: 'Barat', time: new Date('2027-01-21T21:00:00+05:00') },
    { title: 'Valima', time: new Date('2027-01-25T21:00:00+05:00') },
  ];
  const next = milestones.find((event) => event.time.getTime() > now);
  if (!next) return <div className="hero-countdown"><p className="countdown-title">The celebrations have begun</p><p className="countdown-ended">We are so glad you are here.</p></div>;
  const left = next.time.getTime() - now;
  const values = [
    [Math.floor(left / 86_400_000), 'Days'],
    [Math.floor((left % 86_400_000) / 3_600_000), 'Hours'],
    [Math.floor((left % 3_600_000) / 60_000), 'Minutes'],
    [Math.floor((left % 60_000) / 1_000), 'Seconds'],
  ];
  return <div className="hero-countdown" role="timer" aria-label={`Countdown to ${next.title}`}>
    <p className="countdown-title">Next celebration <i>✦</i> {next.title}</p>
    <div className="countdown-units" aria-live="off">{values.map(([value, label]) => <span className="countdown-unit" key={label}><b>{String(value).padStart(2, '0')}</b><i>{label}</i></span>)}</div>
  </div>;
}

function Intro({ stage, onOpen }) {
  const reduceMotion = useReducedMotion();
  return <AnimatePresence mode="wait">{stage !== 'open' && <motion.section className={`intro-screen ${stage}`} role="dialog" aria-modal="true" aria-label="Wedding invitation opening" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.55 }}>
    <JaliPattern className="intro-pattern" /><Corners className="intro-corners" />
    {stage === 'loading' ? <motion.div className="loading-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
      <div className="loader-flower">✳</div><p className="eyebrow">A family invitation</p><div className="loading-track"><span /></div><small>HAMZA &amp; MOATTAR · 2027</small>
    </motion.div> : <motion.div className="envelope-scene" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <p className="eyebrow">With the blessings of our families</p>
      <motion.button className="envelope-button" onClick={onOpen} disabled={stage === 'opening'} autoFocus aria-label="Open Hamza and Moattar's wedding invitation" whileHover={reduceMotion ? undefined : { y: -4, scale: 1.015 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
        <span className="envelope-back" />
        <span className="envelope-letter"><span className="letter-mark">H <i>&amp;</i> M</span><span className="letter-names">Hamza &amp; Moattar</span><span className="letter-date">JANUARY 21 — 25, 2027</span></span>
        <span className="envelope-left" /><span className="envelope-right" /><span className="envelope-front" /><span className="envelope-flap" /><span className="envelope-seal">H<span>&amp;</span>M</span>
      </motion.button>
      <p className="open-prompt">Open the invitation</p>
      <span className="intro-bottom">WITH LOVE · KARACHI &amp; HYDERABAD</span>
    </motion.div>}
  </motion.section>}</AnimatePresence>;
}

function Navigation({ musicOn, onToggleMusic }) {
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return <>
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <a className="site-mark" href="#home" aria-label="Back to the wedding invitation"><span>H<i>&amp;</i>M</span></a>
    <nav className="section-nav" aria-label="Wedding invitation sections"><ul className="section-nav-list">
      {NAV_ITEMS.map((item) => <li key={item.id}><motion.a href={`#${item.id}`} className={`section-nav-link${active === item.id ? ' is-active' : ''}`} aria-current={active === item.id ? 'location' : undefined} aria-label={item.label} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }}>
        {active === item.id && <motion.span className="section-nav-active" layoutId="section-active" transition={{ type: 'spring', stiffness: 360, damping: 32 }} aria-hidden="true" />}
        <span className="section-nav-label">{item.label}</span><span className="section-nav-short">{item.short}</span>
      </motion.a></li>)}
    </ul></nav>
    <motion.button className={`music-toggle music-player${musicOn ? ' playing' : ''}`} onClick={onToggleMusic} aria-label={musicOn ? 'Pause background music' : 'Play background music'} title={musicOn ? 'Pause background music' : 'Play background music'} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
      <span className="music-icon">{musicOn ? '♫' : '♪'}</span>{musicOn ? 'Music on' : 'Music off'}
    </motion.button>
  </>;
}

function EventArtwork({ title, kind, variant }) {
  const [scene, setScene] = useState(0);
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-12, 12]);
  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => setScene((current) => (current + 1) % 3), 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);
  return <div className={`event-art event-art--${variant}`} ref={ref}>
    <AnimatePresence mode="wait" initial={false}><motion.div key={scene} className={`event-art-scene event-art-scene--${scene}`} style={{ y }} initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }} /></AnimatePresence>
    <JaliPattern className="event-art-pattern" /><Corners className="event-art-corners" />
    <div className="event-art-caption"><span className="event-art-rule" /><p>{kind}</p><h3>Hamza <i>&amp;</i><br />Moattar</h3><span className="event-art-rule" /></div>
    <div className="event-art-controls" role="group" aria-label={`${title} decorative artwork slides`}>{[0, 1, 2].map((index) => <button key={index} type="button" className={index === scene ? 'is-active' : ''} onClick={() => setScene(index)} aria-label={`Show artwork ${index + 1}`} aria-pressed={index === scene} />)}</div>
  </div>;
}

function EventCard({ id, kind, date, title, venue, variant, calendarEvents, children }) {
  const reduceMotion = useReducedMotion();
  return <section id={id} className={`event-section event-section--${variant}`} aria-labelledby={`${id}-title`}>
    <motion.article className="event-card" initial={{ opacity: 0, y: reduceMotion ? 0 : 34, scale: reduceMotion ? 1 : 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} whileHover={reduceMotion ? undefined : { y: -4 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduceMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }}>
      <EventArtwork title={title} kind={kind} variant={variant} />
      <div className="event-body">
        <p className="event-eyebrow"><span>Wedding celebration</span><i aria-hidden="true">✦</i><span>2027</span></p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="event-date">{date}</p>
        <div className="event-flourish" aria-hidden="true"><span />&#10087;<span /></div>
        {children}
        <dl className="event-venue"><div><dt>Venue</dt><dd>{venue}</dd></div></dl>
        <div className="calendar-actions">{calendarEvents.map((event) => <motion.button key={event.id} className="calendar-button" type="button" onClick={() => downloadCalendarEvent(event, venue, `Join us for ${event.title} at the wedding of Hamza Khan and Moattar.`)} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }}>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><rect x="2.5" y="4" width="15" height="13" rx="1.5" /><path d="M6 2.5v3M14 2.5v3M2.5 8h15M6 11h2m4 0h2m-8 3h2m4 0h2" /></svg>Add {event.title} to calendar
        </motion.button>)}</div>
      </div>
    </motion.article>
  </section>;
}

function App() {
  const [stage, setStage] = useState('loading');
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(() => setStage('sealed'), 1450);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => () => {
    const audio = audioRef.current;
    if (audio) { window.clearInterval(audio.timer); audio.context.close(); }
  }, []);
  const startMusic = async () => {
    if (audioRef.current) return true;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;
    try {
      const context = new AudioContext();
      const volume = context.createGain();
      volume.gain.setValueAtTime(0, context.currentTime);
      // Keep the ambient accompaniment clearly audible on phone speakers while
      // letting it fade in gently after the visitor opens the invitation.
      volume.gain.linearRampToValueAtTime(0.12, context.currentTime + 1.4);
      volume.connect(context.destination);
      const chords = [[146.83, 174.61, 220, 261.63], [116.54, 146.83, 174.61, 220], [87.31, 110, 130.81, 164.81], [98, 130.81, 146.83, 196]];
      const oscillators = chords[0].map((frequency, index) => {
        const oscillator = context.createOscillator();
        const tone = context.createGain();
        oscillator.type = index === 0 ? 'sine' : 'triangle';
        oscillator.frequency.value = frequency;
        tone.gain.value = index === 0 ? 0.46 : 0.16;
        oscillator.connect(tone); tone.connect(volume); oscillator.start();
        return oscillator;
      });
      let chord = 0;
      const timer = window.setInterval(() => {
        chord = (chord + 1) % chords.length;
        chords[chord].forEach((frequency, index) => oscillators[index].frequency.setTargetAtTime(frequency, context.currentTime, 1.4));
      }, 4800);
      audioRef.current = { context, volume, timer };
      await context.resume();
      if (context.state !== 'running') {
        window.clearInterval(timer);
        audioRef.current = null;
        await context.close();
        return false;
      }
      setMusicOn(true);
      return true;
    } catch { return false; }
  };
  const stopMusic = () => {
    const audio = audioRef.current;
    if (audio) {
      window.clearInterval(audio.timer);
      audio.volume.gain.setTargetAtTime(0, audio.context.currentTime, 0.18);
      window.setTimeout(() => audio.context.close(), 900);
      audioRef.current = null;
    }
    setMusicOn(false);
  };
  const toggleMusic = async () => { if (musicOn) stopMusic(); else await startMusic(); };
  const openEnvelope = async () => {
    setStage('opening');
    await startMusic();
    window.setTimeout(() => setStage('open'), reduceMotion ? 100 : 1050);
  };

  return <MotionConfig reducedMotion="user">
    <Intro stage={stage} onOpen={openEnvelope} />
    <div className={`invitation-site${stage === 'open' ? ' site-visible' : ''}`} aria-hidden={stage !== 'open'}>
      <a className="skip-link" href="#main">Skip to the wedding celebrations</a>
      <Navigation musicOn={musicOn} onToggleMusic={toggleMusic} />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <JaliPattern className="hero-pattern" /><Corners className="hero-corners" />
          <motion.div className="hero-content" initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }} animate={{ opacity: stage === 'open' ? 1 : 0, y: stage === 'open' ? 0 : (reduceMotion ? 0 : 20) }} transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <p className="hero-hosts">Together with their families</p><span className="hero-diamond" aria-hidden="true">✧</span>
            <p className="hero-script">With joy and gratitude</p>
            <h1 id="hero-title">Hamza Khan <i>&amp;</i><br />Moattar</h1>
            <p className="hero-subline">Joyfully invite you to share in the celebration of their wedding</p>
            <Countdown />
            <motion.a className="hero-cta" href="#barat" whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }}>View the celebrations <span aria-hidden="true">↓</span></motion.a>
          </motion.div>
          <div className="hero-bottom-mark" aria-hidden="true">❧ &nbsp; ✧ &nbsp; ❧</div>
        </section>
        <EventCard id="barat" kind="The wedding procession" date="Thursday, January 21, 2027" title="Barat" venue="Comfort Banquet, Bakri Peeri Road, Malir Memon Goth, Near Fatima Restaurant, Karachi." variant="barat" calendarEvents={BARAT_EVENTS}>
          <div className="schedule">{BARAT_EVENTS.map((event) => <div className="schedule-row" key={event.id}><span>{event.title}</span><b>{event.time}</b></div>)}</div>
        </EventCard>
        <EventCard id="valima" kind="A reception in your honour" date="Monday, January 25, 2027" title="Valima" venue="Center Point Banquet (B), Unit No. 2, Latifabad, Hyderabad." variant="valima" calendarEvents={[VALIMA_EVENT]}>
          <div className="schedule"><div className="schedule-row"><span>Reception</span><b>9:00 PM</b></div></div>
          <p className="hosts">Hosted by the family members of<br />Mr. &amp; Mrs. Ghayazuddin (Late)</p>
        </EventCard>
        <section className="family-section" id="family" aria-labelledby="family-title">
          <motion.div className="family-card" initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <JaliPattern className="family-pattern" /><Corners className="family-corners" />
            <p className="family-eyebrow">With the blessings of our families</p><h2 id="family-title">Together in celebration</h2>
            <div className="family-flourish" aria-hidden="true"><span />✧<span /></div>
            <div className="couple-grid"><div><p className="eyebrow">The groom</p><h3>Hamza Khan</h3><p>Son of Mr. Zahid Akhter</p></div><span className="family-ampersand">&amp;</span><div><p className="eyebrow">The bride</p><h3>Moattar</h3><p>Daughter of Mr. Zeeshan Ahmed</p></div></div>
            <ul className="family-list">{FAMILY_NAMES.map((name, index) => <motion.li key={name} initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reduceMotion ? 0 : index * 0.07, duration: reduceMotion ? 0.01 : 0.42 }} whileHover={reduceMotion ? undefined : { y: -2 }}>{name}</motion.li>)}</ul>
            <p className="family-closing">Awaiting the pleasure of your presence</p>
          </motion.div>
        </section>
        <footer className="contact-footer" id="contact">
          <p className="footer-eyebrow">Kindly contact</p><h2>We look forward<br />to celebrating with you.</h2>
          <p className="rsvp-label">For RSVP</p><ul className="rsvp-list">{RSVP_NAMES.map((name) => <li key={name}>{name}</li>)}</ul>
          <a className="primary-contact" href="tel:+923171206420">Osama <span>·</span> 0317 1206420</a>
          <p className="quiet-contact">For family coordination: <a href="tel:+923113125541">Hamza Khan · 0311 3125541</a></p>
          <p className="footer-mark">H <span>&amp;</span> M</p><small>WITH LOVE, HAMZA &amp; MOATTAR · 2027</small>
        </footer>
      </main>
    </div>
  </MotionConfig>;
}

export default App;

