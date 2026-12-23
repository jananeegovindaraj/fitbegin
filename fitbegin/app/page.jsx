'use client';
import { useEffect, useRef, useState } from 'react';

const img = n => `/img/${n}.jpg`;
const nav = ['Home', 'About', 'Blog', 'Services', 'Trainers'];
const facilities = [
  ['1 - 1 Trainer', 'Personalized training tailored to your goals, with full attention from a certified expert to maximize results.'],
  ['Nutrition Plan', 'Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.'],
  ['Exclusive Instruments', 'Fully equipped with the latest smart technology to deliver precise, high-quality output and results.'],
  ['Shower Facility', 'Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.'],
  ['Personal Locker', 'Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.'],
  ['Fitness Community', 'A motivating global fitness community with expert trainers, group workouts, and modern facilities.'],
];
const services = ['Personal Training', 'Assessments', 'Group Fitness Classes', 'Nutrition Coaching'];
const trainers = [['Alex Carter', 'Strength Coach'], ['Iron Zen', 'Fitness Coach'], ['FlexFuel', 'Cardio Trainer'], ['Andy Joy', 'Bodybuilding Coach']];
const quotes = [
  ['Celia Almeda', 'Corporate Professional', 'Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!'],
  ['Caleb Hart', 'Fitness Enthusiast', 'The strength and conditioning program here has taken my performance to the next level. I\u2019ve gained muscle, endurance, and confidence!'],
  ['Harper Quinn', 'Homemaker', 'I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.'],
];
const tags = ['Medical Knowledge', 'Bodybuilding', 'Reggie Food', 'Sickness', 'Life Style', 'Diet', 'Diseases', 'Healthy Food'];
const explore = ['Fleet Gallery', 'Signature Routes', 'Concierge', 'Sustainability'];
const company = ['About Us', 'Press & Awards', 'Privacy Policy', 'Term & Condition'];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('Home');
  const [info, setInfo] = useState('');
  const [status, setStatus] = useState('');
  const dialog = useRef(null);
  const open = title => { setInfo(title); dialog.current.showModal(); };

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const n = nav.find(x => x.toLowerCase() === e.target.id);
      if (n) setActive(n);
    }), { rootMargin: '0px 0px -35% 0px' });
    document.querySelectorAll('section').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  async function subscribe(e) {
    e.preventDefault();
    try {
      const r = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email: e.target.email.value }) });
      setStatus((await r.json()).message);
    } catch { setStatus('Could not subscribe. Check your connection and try again.'); }
  }
  const Btn = ({ children, onClick }) => <button className="btn" onClick={onClick}>{children} →</button>;

  return <>
    <header>
      <a href="#home" className="logo">FITBEGIN</a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
      <nav className={menu ? 'open' : ''}>
        {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} className={active === n ? 'on' : ''} onClick={() => setMenu(false)}>{n}</a>)}
      </nav>
      <button className="call" onClick={() => open('Bespoke Call')}>BESPOKE CALL</button>
    </header>
    <main>
      <section id="home" className="hero">
        <div className="wrap split">
          <div>
            <p className="kicker">— UNLEASH YOUR POTENTIAL</p>
            <h1>Once you start<br /><span>EXERCISING</span><br />Never Stop</h1>
            <p>As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
            <div className="stats"><div><b>500+</b>MEMBERS</div><div><b>50+</b>TRAINERS</div></div>
          </div>
          <div className="figure"><img src={img('hero')} alt="Athlete mid-jump" /><div className="badge">💪<div><b>100%</b>Guaranteed</div></div></div>
        </div>
      </section>

      <section className="wrap center">
        <p className="kicker">WHY CHOOSE US</p><h2><b>Top Facilities</b></h2>
        <p className="sub">Discover a wide range of premium amenities designed to enhance your workout experience and support your fitness goals perfectly.</p>
        <div className="facilities">{facilities.map(([t, d], i) =>
          <article key={t}><img src={img('f' + i)} alt="" /><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="about" className="wrap about">
        <div>
          <span className="pill">About Company</span>
          <h2>We believe in doing the right thing</h2>
          <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
          <div className="mini">{[['👍', 'Growth'], ['📈', 'Revenue']].map(([i, t]) =>
            <article key={t}><i>{i}</i><h3>{t}</h3><p>Our mission’s to drive grow &amp; improve progress.</p></article>)}</div>
          <Btn onClick={() => open('About Company')}>Learn More</Btn>
        </div>
        <img src={img('about')} alt="Group fitness class" />
      </section>

      <section id="services" className="wrap center">
        <h2>Services</h2>
        <p className="sub">Train smarter, eat better, and recover faster with our complete range of services.</p>
        <div className="services">{services.map((s, i) =>
          <article key={s}><img src={img('s' + i)} alt={s} /><footer><h3>{s}</h3><button aria-label={`About ${s}`} onClick={() => open(s)}>↗</button></footer></article>)}</div>
      </section>

      <section className="wrap club split">
        <div>
          <span className="pill">Premium Fitness Experience</span>
          <h2>Build your best body at our <em>fitness club</em></h2>
          <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
          <Btn onClick={() => open('Explore the club')}>Explore Now</Btn>
        </div>
        <div className="collage">{[0, 1, 2, 3].map(i => <img key={i} src={img('g' + i)} alt="Members training" />)}
          <div className="badge one"><div><b>Modern</b>Equipment</div></div>
          <div className="badge two"><div><b>24/7</b>Expert Support</div></div>
        </div>
      </section>

      <section id="trainers" className="wrap center">
        <h2>Our Trainers</h2>
        <p className="sub">Dedicated to helping you achieve your fitness goals with personalized guidance and motivation.</p>
        <div className="trainers">{trainers.map(([n, r], i) =>
          <button key={n} onClick={() => open(`${n}, ${r}`)}><img src={img('t' + i)} alt={n} /><span><b>{n}</b>{r}</span></button>)}</div>
      </section>

      <section className="wrap center">
        <h2>Testimonial</h2>
        <p className="sub">See what our customers have to say about their experience working with us.</p>
        <div className="quotes">{quotes.map(([n, r, q], i) =>
          <figure key={n}><img src={img('u' + i)} alt="" /><blockquote>“{q}”</blockquote><div className="stars">★★★★★</div><figcaption><b>{n}</b>{r}</figcaption></figure>)}</div>
      </section>

      <section id="blog" className="wrap">
        <div className="head"><h2>BLOG</h2><Btn onClick={() => open('Our Blog')}>Read Our Blog</Btn></div>
        <button className="feature" onClick={() => open('Best full-body home gym machines')}>
          <img src={img('b0')} alt="" /><span><small>Category. GYM | 22 Feb</small>BEST FULL-BODY<br />HOME GYM MACHINES!</span></button>
        <div className="blog">
          <article className="green"><h3>READY, SET, GO!<br />HOW TO START<br />RUNNING TO<br />STAY FIT</h3>
            <p>Walking Is Recognized As A Safe And Effective Mode Of Exercise When The Goal Is To Improve Fitness, Health, Or Both. Something As Simple As A Daily Brisk Walk Can Help Someone …</p>
            {[0, 1].map(i => <button key={i} onClick={() => open('How to read golf green grain like a pro')}>HOW TO READ GOLF GREEN GRAIN LIKE A PRO <span>→</span></button>)}</article>
          <button className="blue" onClick={() => open('Overcoming laziness in sports')}><h3>OVERCOMING LAZINESS IN SPORTS</h3><img src={img('b1')} alt="Runner" /></button>
          <button className="photo" onClick={() => open('Athletic training')}><img src={img('b2')} alt="" /><h3>ATHLETIC TRAINING IS FTAN HARD STYLES OF TRAINING</h3></button>
          <article className="violet"><div>{tags.map(t => <button key={t} onClick={() => open(t)}>{t}</button>)}</div>
            <button className="all" onClick={() => open('All Categories')}>View All Categories <span>→</span></button></article>
        </div>
      </section>
    </main>
    <footer className="site">
      <div className="wrap cols">
        <div><div className="logo">FITBEGIN</div><p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
          <p className="live">◉ LIVE FLEET STATUS<br /><b>48 cities</b> active now</p>
          {[['IG', 'instagram'], ['in', 'linkedin'], ['Bē', 'behance']].map(([t, s]) => <a className="social" key={s} href={`https://www.${s}.${s === 'behance' ? 'net' : 'com'}`} target="_blank" rel="noreferrer" aria-label={s}>{t}</a>)}</div>
        {[['EXPLORE', explore], ['COMPANY', company]].map(([h, l]) =>
          <div key={h}><h4>{h}</h4>{l.map(x => <button key={x} onClick={() => open(x)}>{x}</button>)}</div>)}
        <form onSubmit={subscribe} noValidate><h4>SIGNAL ALERTS</h4><p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
          <div><input name="email" type="email" placeholder="you@email.com" aria-label="Email" /><button>Notify</button></div>
          <p role="status">{status || 'No spam. Just bespoke invites and route whispers.'}</p></form>
      </div>
    </footer>
    <dialog ref={dialog}><h3>{info}</h3><p>Details are coming soon. Ask at the front desk to learn more.</p><form method="dialog"><button className="btn">Close</button></form></dialog>
  </>;
}
