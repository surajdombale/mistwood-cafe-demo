'use client';

import { useEffect, useRef, useState } from 'react';
import { site, photos } from '../site.config';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

const Icon = ({ d, fill }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const Pin = () => <Icon d={<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>} />;
const Phone = () => <Icon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />} />;
const Chat = () => <Icon d={<path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z" />} />;
const Insta = () => <Icon d={<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" /></>} />;

export default function Site() {
  const [cat, setCat] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [note, setNote] = useState('');
  const timer = useRef();
  const [out, setOut] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal:not(.in)').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [cat]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // On the demo, call / WhatsApp / Instagram do not go anywhere real.
  const demo = (what) => (e) => {
    e.preventDefault();
    setNote(`Demo: on your site this button ${what}.`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(''), 3500);
  };

  const onReserve = (e) => {
    e.preventDefault();
    setOut([
      `Table request for ${site.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Date: ${form.date || '?'} at ${form.time || '?'}`,
      `Guests: ${form.guests}`,
      form.message ? `Note: ${form.message}` : '',
    ].filter(Boolean).join('\n'));
  };

  const makerLink = site.maker.whatsapp
    ? `https://wa.me/${site.maker.whatsapp}?text=${encodeURIComponent('Hi, I saw the Mistwood Café sample website. I would like one for my café.')}`
    : '';

  return (
    <>
      <div className="demo">{site.demoBanner}</div>

      <nav>
        <div className="wrap">
          <a href="#top" className="brand">{site.name}<small>{site.place}</small></a>
          <ul>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">Café</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#visit">Visit</a></li>
          </ul>
          <a className="btn btn-berry" href="#reserve">Book a table</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <img className="bg" src={photos.hero} alt="Café with big windows and trees outside" />
        <div className="wrap">
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1>{site.hero.title}</h1>
          <p className="lead">{site.hero.lead}</p>
          <div className="cta">
            <a className="btn btn-berry" href="#menu">See the menu</a>
            <a className="btn btn-ghost" href="#reserve">Book a table</a>
          </div>
        </div>
      </header>

      <section className="info" aria-label="Café details">
        <div className="wrap grid">
          {site.info.map((i) => <div className="cell" key={i.label}><small>{i.label}</small><p>{i.value}</p></div>)}
        </div>
      </section>

      <section id="about">
        <div className="wrap about">
          <div className="pic reveal"><img src={photos.mist} alt="Mist over the forest road" /></div>
          <div className="reveal">
            <p className="tag">{site.about.tag}</p>
            <h2>{site.about.title}</h2>
            <p className="sub">{site.about.text}</p>
            <div className="feats">
              {site.about.features.map((f) => <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="menu" id="menu">
        <div className="wrap center">
          <p className="tag">Menu</p>
          <h2>Something warm, something sweet</h2>
          <div className="tabs" role="tablist">
            {site.menu.map((m, i) => (
              <button key={m.cat} role="tab" aria-selected={cat === i} className={`tab ${cat === i ? 'on' : ''}`} onClick={() => setCat(i)}>{m.cat}</button>
            ))}
          </div>
          <ul className="items" role="tabpanel">
            {site.menu[cat].items.map((it) => (
              <li key={it.name}>
                <div className="line">
                  <span className="veg" aria-label="Vegetarian" />
                  <b>{it.name}</b>
                  {it.tag && <em>{it.tag}</em>}
                  <i className="dots" />
                  <span className="price">₹{it.price}</span>
                </div>
                <p>{it.desc}</p>
              </li>
            ))}
          </ul>
          <p className="note">{site.menuNote}</p>
        </div>
      </section>

      <section>
        <div className="wrap center">
          <p className="tag">{site.specials.tag}</p>
          <h2>{site.specials.title}</h2>
          <div className="cards">
            {site.specials.items.map((s) => (
              <article className="card reveal" key={s.title}>
                <div className="img"><img src={photos[s.photo]} alt={s.title} /></div>
                <div className="body"><h3>{s.title}</h3><p>{s.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="soft">
        <div className="wrap center">
          <p className="tag">Gallery</p>
          <h2>Inside Mistwood</h2>
          <div className="gal">
            {site.gallery.map((g, i) => (
              <button type="button" className={`g g${i}`} key={g.caption} onClick={() => setLightbox(photos[g.photo])} aria-label={`Open photo: ${g.caption}`}>
                <img src={photos[g.photo]} alt={g.caption} /><span>{g.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap center">
          <p className="tag">{site.reviews.tag}</p>
          <h2>{site.reviews.title}</h2>
          <p className="sub">{site.reviews.text}</p>
          <div className="reviews">
            {Array.from({ length: site.reviews.count }).map((_, i) => (
              <div className="review" key={i}>
                <span className="stars">★★★★★</span>
                <p>Your real Google review appears here.</p>
                <b>Guest name</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark" id="reserve">
        <div className="wrap cols">
          <div>
            <p className="tag">{site.reserve.tag}</p>
            <h2>{site.reserve.title}</h2>
            <p className="sub">{site.reserve.text}</p>
          </div>
          <form onSubmit={onReserve}>
            <label>Name<input required value={form.name} onChange={set('name')} /></label>
            <label>Phone / WhatsApp<input type="tel" required value={form.phone} onChange={set('phone')} /></label>
            <label>Date<input type="date" value={form.date} onChange={set('date')} /></label>
            <label>Time<input type="time" value={form.time} onChange={set('time')} /></label>
            <label>Guests
              <select value={form.guests} onChange={set('guests')}>
                {['1', '2', '3', '4', '5', '6', '7', '8', '10+'].map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <label className="full">Note<textarea placeholder="Birthday, window seat, high chair…" value={form.message} onChange={set('message')} /></label>
            <div className="full">
              <button className="btn btn-berry" type="submit" style={{ width: '100%' }}>Send on WhatsApp</button>
              {out && (
                <div className="out">
                  {out}
                  <small>Demo only. On your site this opens WhatsApp with the message ready to send to you.</small>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      <section id="visit">
        <div className="wrap visit">
          <div>
            <p className="tag">Visit</p>
            <h2>Find us</h2>
            <p><b>Address</b>{site.address}</p>
            <p><b>Open</b>{site.info[0].value}, every day</p>
            <div className="links">
              <a className="btn btn-berry" href={site.mapsLink} {...ext}><Pin /> Directions</a>
              <a className="btn btn-line" href="#" onClick={demo('calls your café')}><Phone /> Call</a>
              <a className="btn btn-line" href="#" onClick={demo('opens a WhatsApp chat with you')}><Chat /> WhatsApp</a>
              <a className="btn btn-line" href="#" onClick={demo('opens your Instagram page')}><Insta /> Instagram</a>
            </div>
          </div>
          <div className="mapwrap"><iframe title="Map of Mahabaleshwar Market" loading="lazy" src={site.mapEmbed} /></div>
        </div>
      </section>

      {makerLink && (
        <section className="maker">
          <div className="wrap">
            <p>Like this design? Get a website like this for your café or restaurant{site.maker.name ? `, made by ${site.maker.name}` : ''}.</p>
            <a className="btn btn-berry" href={makerLink} {...ext}><Chat /> Chat on WhatsApp</a>
          </div>
        </section>
      )}

      <footer>
        <div className="fname">{site.name}</div>
        <div className="social">
          <a href={site.mapsLink} {...ext}><Pin /> Location</a>
          <a href="#" onClick={demo('opens your Instagram page')}><Insta /> @{site.instagram}</a>
        </div>
        <small>Sample design · not a real café · photos from Unsplash</small>
      </footer>

      {/* sticky actions on phones */}
      <div className="mbar">
        <a href="#" onClick={demo('calls your café')}><Phone /> Call</a>
        <a href={site.mapsLink} {...ext}><Pin /> Directions</a>
        <a href="#reserve"><Chat /> Book</a>
      </div>

      <div className={`toast ${note ? 'on' : ''}`} role="status">{note}</div>

      <div className={`lb ${lightbox ? 'on' : ''}`} onClick={() => setLightbox(null)}>
        {lightbox && <img src={lightbox} alt="" />}
      </div>
    </>
  );
}
