import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Acronym from "@/components/Acronym";
import { contact, team, pillars, school, software, more, steps, tracks, interests } from "@/lib/data";

const Grid = ({ items }) => (
  <Reveal className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
    {items.map(([t, d]) => (
      <div key={t} className="border-b border-r border-line bg-white p-6 transition hover:bg-sky">
        <h3 className="mb-1.5 text-lg font-bold">{t}</h3><p className="text-[.97rem] text-muted">{d}</p>
      </div>
    ))}
  </Reveal>
);
const Head = ({ title, children, tag }) => (
  <Reveal className="mb-11 max-w-3xl">{tag && <span className="tag">{tag}</span>}<h2 className="h2">{title}</h2><div className="text-muted">{children}</div></Reveal>
);

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy text-white after:absolute after:inset-x-0 after:bottom-0 after:h-14 after:bg-[repeating-linear-gradient(90deg,#FAFBFD_0_60px,transparent_60px_100px)]">
          <div className="wrap grid items-center gap-10 pb-32 pt-20 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <h1 className="animate-rise text-4xl font-extrabold tracking-tight text-white md:text-6xl">Empowering schools with AI & Robotics. Empowering businesses with smart software.</h1>
              <p className="my-6 max-w-xl animate-rise text-lg text-[#C9D8EC] [animation-delay:.15s]">
                AI & Robotics trainers and labs for schools, websites, ERP and mobile apps for businesses, and 3–6 month industry training for college students, all from one trusted team in Nalanda, Bihar.
                <span className="mt-2 block text-base text-[#8FBDF0]">स्कूलों को AI और रोबोटिक्स से सशक्त बनाना, और व्यवसायों को स्मार्ट सॉफ्टवेयर से आगे बढ़ाना।</span>
              </p>
              <div className="flex animate-rise flex-wrap gap-3 [animation-delay:.3s]">
                <a href="#services" className="btn">See all services</a>
                <a href="#contact" className="btn-ghost text-white ring-white">Talk to us</a>
              </div>
            </div>
            <div className="rotate-2 animate-rise rounded-xl bg-white p-6 [animation-delay:.3s]">
              <img src="/logo.png" alt="Tejas Fort Tech logo" className="w-full" />
            </div>
          </div>
        </section>

        {/* All services */}
        <section id="services" className="py-24"><div className="wrap">
          <Head title="Everything we do">Four service areas under one roof. Tap any area for details.</Head>
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <a key={p.title} href={p.href} className={`block rounded-lg border border-t-[5px] border-line bg-white p-6 transition hover:-translate-y-1.5 hover:border-brand ${i % 2 ? "border-t-brand" : "border-t-navy"}`}>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mb-3 font-semibold text-brand">{p.for}</p>
                <ul className="list-disc pl-5 text-muted">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </a>
            ))}
          </Reveal>
        </div></section>

        {/* Schools */}
        <section id="schools" className="bg-sky py-24"><div className="wrap grid items-start gap-14 md:grid-cols-2">
          <Reveal>
            <span className="tag">Our main focus</span>
            <h2 className="h2">Shaping young minds with AI & Robotics.</h2>
            <p className="text-muted">Turning today’s classrooms into tomorrow’s innovation labs. Everything a school needs to start teaching future technology, from the trainer in the classroom to the lab equipment and the software in the office.</p>
            <a href="#contact" className="btn mt-6">Request a school visit</a>
          </Reveal>
          <Reveal as="ul" className="border-t-2 border-navy">
            {school.map(([t, d]) => (<li key={t} className="border-b border-line py-5"><h3 className="mb-1 text-xl font-bold">{t}</h3><p className="text-muted">{d}</p></li>))}
          </Reveal>
        </div></section>

        {/* Software */}
        <section id="software" className="py-24"><div className="wrap">
          <Head title="Smart software. Seamless growth. Built for your business.">Engineering digital solutions that scale. Custom websites, apps and systems for schools, hospitals, shops and growing brands, with support after launch.</Head>
          <Grid items={software} />
        </div></section>

        {/* More */}
        <section id="more" className="pb-24"><div className="wrap">
          <Head title="IT & creative services">We stay with you after launch and handle the technical work you don’t have time for.</Head>
          <Grid items={more} />
        </div></section>

        {/* Training */}
        <section id="training" className="bg-ink py-24 text-white"><div className="wrap">
          <Reveal className="mb-11 max-w-3xl">
            <h2 className="h2 text-white">Bridging the gap between classroom theory and industry reality.</h2>
            <p className="text-[#B5C6DD]">Learn. Build. Get industry-ready. In collaboration with colleges and admission consultancies, we train Polytechnic, BCA and B.Tech students through 3 to 6 month programs, online and on campus.</p>
          </Reveal>
          <Reveal className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="border-t-[3px] border-brand pt-4">
                <span className="text-sm font-semibold text-[#8FBDF0]">Step {i + 1}</span>
                <h3 className="text-xl font-bold text-white">{t}</h3><p className="text-[#B5C6DD]">{d}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-2.5">
            {tracks.map((t) => <span key={t} className="rounded-full border border-[#3A5A86] px-4 py-2">{t}</span>)}
          </Reveal>
        </div></section>

        {/* About */}
        <section id="about" className="py-24"><div className="wrap">
          <Head title="What our name stands for">Tap any letter to see what it means for our students and clients.</Head>
          <Reveal><Acronym /></Reveal>
        </div></section>

        {/* Trust & team */}
        <section className="pb-24"><div className="wrap grid gap-12 md:grid-cols-2">
          <Reveal className="rounded-xl border-2 border-dashed border-brand bg-white p-8">
            <span className="tag">Government registered</span>
            <h3 className="text-2xl font-bold">MSME registered enterprise</h3>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
              <dt className="text-muted">Udyam No.</dt><dd className="font-semibold">{contact.udyam}</dd>
              <dt className="text-muted">Type</dt><dd className="font-semibold">Micro enterprise, Services</dd>
              <dt className="text-muted">Address</dt><dd className="font-semibold">{contact.address}</dd>
            </dl>
          </Reveal>
          <Reveal className="grid gap-5">
            <blockquote className="font-display text-2xl font-bold text-navy">“Your vision, our fort of trust & quality.”</blockquote>
            {team.map((p) => (
              <div key={p.name} className="flex items-center gap-4 rounded-xl border border-line bg-white p-5">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-navy font-display text-xl font-extrabold text-white">{p.initials}</div>
                <div><h3 className="text-xl font-bold">{p.name}</h3><p>{p.role}</p><a href={`mailto:${p.email}`} className="break-all text-brand">{p.email}</a></div>
              </div>
            ))}
          </Reveal>
        </div></section>

        {/* Contact */}
        <section id="contact" className="bg-sky py-24"><div className="wrap grid items-start gap-14 md:grid-cols-2">
          <Reveal className="space-y-4">
            <h2 className="h2">Let’s build something together</h2>
            <p className="text-muted">Tell us what you need. We reply within one working day.</p>
            <p>Call or WhatsApp<br />{contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="mr-4 font-semibold text-brand">{p}</a>)}</p>
            {[["General enquiries", contact.info], ["Support", contact.support], ["Careers & trainer jobs", contact.careers]].map(([l, e]) => (
              <p key={e}>{l}<br /><a href={`mailto:${e}`} className="break-all font-semibold text-brand">{e}</a></p>
            ))}
            <p>Office<br />{contact.address}</p>
          </Reveal>
          <Reveal
            as="form"
            action={`https://formsubmit.co/${contact.info.trim()}`}
            method="POST"
            className="grid gap-3.5 rounded-xl border border-line bg-white p-8"
          >
            <input type="hidden" name="_subject" value="New enquiry from Tejas Fort Tech" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_url" value="https://tejasforttech.in/" />

            <input type="text" name="_honey" className="hidden" />

            <input
              type="text"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
              className="field"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              autoComplete="tel"
              required
              className="field"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              autoComplete="email"
              className="field"
            />

            <select name="interest" required defaultValue="" className="field">
              <option value="">What do you need?</option>
              {interests.map((x) => (
                <option key={x} value={x}>{x}</option>
              ))}
            </select>

            <textarea
              name="message"
              rows={4}
              placeholder="School/organisation name and details"
              className="field"
            />

            <button type="submit" className="btn">
              Send enquiry
            </button>
          </Reveal>
        </div></section>
      </main>

      <footer className="bg-ink py-10 text-[.95rem] text-[#B5C6DD]">
        <div className="wrap flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} Tejas Fort Tech, Nalanda, Bihar. MSME Udyam: {contact.udyam}</span>
          <span>Transforming Education & Creating Horizons</span>
        </div>
      </footer>
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <svg viewBox="0 0 448 512" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.4-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 358.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
      </a>
    </>
  );
}
