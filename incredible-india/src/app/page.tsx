import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  Feather,
  Flame,
  Map,
  MapPin,
  Mountain,
  Palette,
  Sparkles,
  Waves,
} from "lucide-react";

const destinations = [
  {
    name: "Jaipur",
    region: "Rajasthan",
    tagline: "Royal Heritage",
    description:
      "Explore palatial forts, sunset bazaars, and artisanal craft ateliers in the Pink City.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Varanasi",
    region: "Uttar Pradesh",
    tagline: "Soulful Sunrise",
    description:
      "Witness morning aartis on the ghats, silk weaving workshops, and timeless lanes along the Ganga.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Meghalaya",
    region: "North East",
    tagline: "Living Landscapes",
    description:
      "Hike to living root bridges, hidden waterfalls, and stay with warm Khasi hosts in the clouds.",
    image:
      "https://images.unsplash.com/photo-1589308078050-002c66e2b380?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Kerala Backwaters",
    region: "Kerala",
    tagline: "Slow Waterways",
    description:
      "Drift on kettuvallam houseboats, taste toddy fresh from the tap, and reset with Ayurvedic retreats.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
];

const experiences = [
  {
    name: "Modern Maharaja Trails",
    description:
      "Curated luxury trains, boutique havelis, and dining pop-ups that remix regal traditions for today.",
    icon: Sparkles,
  },
  {
    name: "Untamed Epic Adventures",
    description:
      "Trek Himalayan glaciers, dive coral kingdoms, and sail bio-luminescent bays with local experts.",
    icon: Mountain,
  },
  {
    name: "Holistic Wellness Escapes",
    description:
      "Personalised Ayurveda, yoga at UNESCO-listed retreats, and culinary journeys for mindful travellers.",
    icon: Waves,
  },
  {
    name: "Culture Remix Residencies",
    description:
      "Live with master artisans, attend contemporary art biennales, and co-create immersive storytelling.",
    icon: Palette,
  },
];

const festivals = [
  {
    title: "Rann Utsav",
    month: "November – February",
    location: "Kutch, Gujarat",
    description:
      "A moonlit desert festival celebrating music, handicrafts, and white-salt horizons.",
    image:
      "https://images.unsplash.com/photo-1581864725360-5fe0b3021e4a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hornbill Festival",
    month: "December",
    location: "Kisama, Nagaland",
    description:
      "A kaleidoscope of indigenous dance, warrior drumming, and gastronomic trails of the North East.",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Thrissur Pooram",
    month: "April – May",
    location: "Thrissur, Kerala",
    description:
      "An electrifying spectacle of percussion ensembles, decorated elephants, and fireworks.",
    image:
      "https://images.unsplash.com/photo-1500043202585-9c01a0d0ed5d?auto=format&fit=crop&w=1200&q=80",
  },
];

const journeys = [
  {
    title: "Soul of the Ganga",
    duration: "8 days · Varanasi ● Allahabad ● Patna",
    highlights: [
      "Sunrise cruises & classical music baithaks",
      "Food walks tracing timeless recipes",
      "Riverfront boutique stays & wellness rituals",
    ],
  },
  {
    title: "Deccan Design Loop",
    duration: "10 days · Hyderabad ● Hampi ● Goa",
    highlights: [
      "Craft labs with Bidri metalworkers & potters",
      "Contemporary art circuits & culinary studios",
      "Sustainable resorts blending heritage architecture",
    ],
  },
  {
    title: "Himalayan Slow Travel",
    duration: "12 days · Kashmir ● Ladakh",
    highlights: [
      "Silk-route homestays & yak-wool ateliers",
      "Stargazing at dark-sky sanctuaries",
      "Glacial lake hikes with mountain naturalists",
    ],
  },
];

const insights = [
  {
    title: "Entry Essentials",
    icon: Map,
    points: [
      "E-Visa available for 166 countries",
      "Digital customs forms & fast-track gates",
      "Nationwide 5G connectivity for e-sim travellers",
    ],
  },
  {
    title: "Smart Travel Tools",
    icon: Compass,
    points: [
      "Personalised climate calendars per destination",
      "Immersive AR guides across 40 heritage sites",
      "Multi-city rail pass powered by UPI payments",
    ],
  },
  {
    title: "Responsible Journeys",
    icon: Feather,
    points: [
      "Stay at EarthCheck certified eco lodges",
      "Support women-led micro enterprises",
      "Follow biodiversity guardianship pledges",
    ],
  },
];

const travelStories = [
  {
    quote:
      "From rooftop sitar performances in Jodhpur to private block printing sessions in Bagru, every detail felt artfully choreographed.",
    traveler: "Amelia Hart · London",
  },
  {
    quote:
      "Our family itinerary through Kerala balanced wildlife, wellness, and cuisine—with hosts who felt like lifelong friends.",
    traveler: "Nguyen Family · Singapore",
  },
  {
    quote:
      "I came for the colors of Holi, stayed for a month exploring indie cafés, design studios, and mindful retreats across the country.",
    traveler: "Jonas Keller · Berlin",
  },
];

const conciergeActions = [
  {
    title: "Plan Bespoke Journey",
    description: "Share your passions and get a handcrafted itinerary in 48 hours.",
    icon: MapPin,
  },
  {
    title: "Join Cultural Calendar",
    description:
      "Receive insider updates on festivals, exhibitions, and limited edition residencies.",
    icon: CalendarDays,
  },
  {
    title: "Collaborate & Host",
    description: "Partner with artisans and creators across India for your next retreat.",
    icon: Flame,
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-stone-50">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="section-wrapper flex items-center justify-between rounded-b-3xl bg-white/80 px-6 py-6 backdrop-blur shadow-sm ring-1 ring-black/5 md:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 via-amber-300 to-rose-400 text-white shadow-lg">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-wide text-slate-900">
                Incredible India
              </p>
              <p className="text-sm text-slate-500">
                Journey Through Timeless Wonders
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            <Link href="#experiences" className="transition hover:text-slate-900">
              Experiences
            </Link>
            <Link href="#destinations" className="transition hover:text-slate-900">
              Destinations
            </Link>
            <Link href="#festivals" className="transition hover:text-slate-900">
              Festivals
            </Link>
            <Link href="#journeys" className="transition hover:text-slate-900">
              Journeys
            </Link>
            <Link href="#insights" className="transition hover:text-slate-900">
              Plan
            </Link>
          </nav>
          <Link
            href="#concierge"
            className="hidden items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-700 lg:flex"
          >
            Start Planning
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="relative flex flex-col">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2400&q=80"
              alt="Boat on the Ganga river during sunrise in Varanasi"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-slate-900/40 to-black/20" />
          </div>
          <div className="relative z-10 section-wrapper flex flex-col gap-16 pb-32 pt-32 text-white md:pb-40 md:pt-44">
            <div className="max-w-3xl space-y-6">
              <p className="section-heading text-white/80">INSPIRATION 2024</p>
              <h1 className="font-display text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
                India’s new era of immersive journeys—beyond postcards, into living stories.
              </h1>
              <p className="max-w-2xl text-lg text-white/85 md:text-xl">
                Dive into curated itineraries blending heritage and innovation, slow travel and
                smart technology, community-led experiences and regenerative stays.
              </p>
              <div className="flex flex-col gap-4 text-sm font-medium sm:flex-row">
                <Link
                  href="#journeys"
                  className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-slate-900 shadow-lg shadow-orange-400/30 transition hover:bg-amber-50"
                >
                  Explore Journeys
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#video"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:bg-white/10"
                >
                  Discover Storyworld
                  <Sparkles className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="grid gap-6 rounded-3xl bg-white/10 p-6 backdrop-blur md:grid-cols-4 md:p-8">
              {experiences.slice(0, 3).map((experience) => (
                <div
                  key={experience.name}
                  className="group rounded-3xl border border-white/20 bg-white/5 p-4 transition hover:-translate-y-1 hover:bg-white/10 md:p-6"
                >
                  <experience.icon className="mb-4 h-7 w-7 text-amber-300" />
                  <h3 className="text-lg font-semibold">{experience.name}</h3>
                  <p className="mt-2 text-sm text-white/80">{experience.description}</p>
                </div>
              ))}
              <div className="rounded-3xl border border-white/20 bg-gradient-to-br from-amber-400/70 via-orange-500/70 to-rose-500/70 p-6 shadow-lg">
                <p className="font-display text-xl leading-relaxed">
                  2024 Spotlight: Regenerative journeys across India’s 12 biosphere reserves with
                  indigenous communities as co-creators.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="experiences" className="section-wrapper">
          <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="section-heading">CURATED EXPERIENCES</p>
              <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                Tailor your story with design-forward, responsible travel curations.
              </h2>
              <p className="text-lg text-slate-600">
                Our concierge ecosystem partners with local culture keepers, wellness experts, and
                adventure pioneers to craft meaningful travel arcs.
              </p>
            </div>
            <Link
              href="#concierge"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white"
            >
              Meet the concierge
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {experiences.map((experience) => (
              <article
                key={experience.name}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-amber-200 via-rose-200 to-orange-200 opacity-60 blur-3xl transition group-hover:opacity-80" />
                <experience.icon className="h-8 w-8 text-amber-500" />
                <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                  {experience.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {experience.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600">
                  Discover more
                  <ArrowRight className="h-4 w-4" />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section id="destinations" className="bg-gradient-to-br from-white via-amber-50/30 to-teal-50/40">
          <div className="section-wrapper">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-heading">DESTINATION ATLAS</p>
                <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                  From royal deserts to rainforest canopies—discover India’s living atlas.
                </h2>
              </div>
              <Link
                href="#insights"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-amber-100/60"
              >
                View travel intelligence
                <Compass className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {destinations.map((destination) => (
                <article
                  key={destination.name}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64">
                    <Image
                      src={destination.image}
                      alt={`${destination.name} ${destination.tagline}`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                        {destination.tagline}
                      </span>
                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-display font-semibold">
                            {destination.name}
                          </h3>
                          <p className="text-sm text-white/80">{destination.region}</p>
                        </div>
                        <MapPin className="h-6 w-6 text-white/80" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 p-6 text-slate-600">
                    <p>{destination.description}</p>
                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition hover:text-amber-700">
                      Add to itinerary
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="festivals" className="section-wrapper">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-heading">FESTIVALS & CULTURE</p>
              <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                Align your travel with India&apos;s festival pulse and cultural showstoppers.
              </h2>
            </div>
            <Link
              href="#concierge"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white"
            >
              Secure access
              <CalendarDays className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {festivals.map((festival) => (
              <article
                key={festival.title}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56">
                  <Image
                    src={festival.image}
                    alt={festival.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-3 text-sm text-amber-600">
                    <CalendarDays className="h-4 w-4" />
                    <span>{festival.month}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-900">
                    {festival.title}
                  </h3>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                    {festival.location}
                  </p>
                  <p className="flex-1 text-base leading-relaxed text-slate-600">
                    {festival.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600">
                    Request curated passes
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journeys" className="bg-slate-900 text-white">
          <div className="section-wrapper flex flex-col gap-16">
            <div className="grid gap-6 md:grid-cols-[1.25fr,1fr] md:items-end">
              <div className="space-y-4">
                <p className="section-heading text-white/80">CURATED JOURNEYS</p>
                <h2 className="font-display text-3xl font-semibold md:text-4xl">
                  Signature journeys co-created with local storytellers and cultural custodians.
                </h2>
                <p className="text-lg text-white/80">
                  Limited edition departures with small groups (max 12 travellers) or private
                  departures tailored to your pace.
                </p>
              </div>
              <div className="rounded-3xl border border-white/20 bg-white/5 p-6 text-sm text-white/80 md:p-8">
                <p className="font-semibold text-white">
                  Concierge Promise
                </p>
                <p className="mt-2">
                  Each journey includes carbon offsetting, bilingual travel designers, on-call
                  wellness facilitators, and real-time cultural briefs.
                </p>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {journeys.map((journey) => (
                <article
                  key={journey.title}
                  className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-8 transition hover:-translate-y-1 hover:bg-white/[0.12]"
                >
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                      <Compass className="h-4 w-4" />
                      Limited
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {journey.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/80">{journey.duration}</p>
                    </div>
                    <ul className="space-y-3 text-sm leading-relaxed text-white/80">
                      {journey.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-100/80">
                    Reserve a consultation
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="insights" className="section-wrapper">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-heading">PLAN YOUR ARRIVAL</p>
              <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                Unlock essential intel, smart tools, and responsible guidelines.
              </h2>
            </div>
            <Link
              href="#concierge"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white"
            >
              Talk to a travel designer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {insights.map((insight) => (
              <article
                key={insight.title}
                className="flex h-full flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <insight.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{insight.title}</h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                  {insight.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="stories" className="bg-gradient-to-b from-teal-900 via-slate-900 to-slate-950 text-white">
          <div className="section-wrapper flex flex-col gap-16">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="section-heading text-white/70">TRAVELER STORIES</p>
                <h2 className="font-display text-3xl font-semibold md:text-4xl">
                  Voices from travellers who choose mindful, design-led India journeys.
                </h2>
              </div>
              <Link
                href="#concierge"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Share your story
                <Feather className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {travelStories.map((story) => (
                <figure
                  key={story.traveler}
                  className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/10 p-8 shadow-lg transition hover:-translate-y-1 hover:bg-white/15"
                >
                  <Sparkles className="h-6 w-6 text-amber-200" />
                  <blockquote className="text-lg leading-relaxed text-white/90">
                    “{story.quote}”
                  </blockquote>
                  <figcaption className="text-sm font-semibold text-amber-200">
                    {story.traveler}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="concierge" className="section-wrapper">
          <div className="grid gap-12 rounded-4xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-amber-100/40 backdrop-blur md:grid-cols-[1.1fr,1fr] md:p-12">
            <div className="space-y-6">
              <p className="section-heading">CONCIERGE DESK</p>
              <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                India, designed for you. Begin with a two-minute discovery ritual.
              </h2>
              <p className="text-lg text-slate-600">
                Share your mood board and ambitions; our specialists craft immersive drafts with
                community-first partners and sustainable logistics.
              </p>
              <div className="grid gap-6 sm:grid-cols-2">
                {conciergeActions.map((action) => (
                  <div key={action.title} className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                      <action.icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-slate-900">{action.title}</h3>
                      <p className="text-sm text-slate-600">{action.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form className="grid gap-4 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-8 shadow-inner">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-amber-700">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Aanya Sharma"
                  className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300/60"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="email" className="text-sm font-semibold text-amber-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@email.com"
                    className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300/60"
                  />
                </div>
                <div>
                  <label htmlFor="travelers" className="text-sm font-semibold text-amber-700">
                    Travelers
                  </label>
                  <input
                    id="travelers"
                    name="travelers"
                    placeholder="2 adults, 1 child"
                    className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300/60"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="interests" className="text-sm font-semibold text-amber-700">
                  Dream moments
                </label>
                <textarea
                  id="interests"
                  name="interests"
                  rows={3}
                  placeholder="Himalayan wellness retreats, textile ateliers, progressive Indian cuisine..."
                  className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300/60"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-700"
              >
                Begin curation ritual
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-amber-700/80">
                By continuing you consent to hyper-personalised communications, local compliance
                policies, and cultural etiquette briefings.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="section-wrapper flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900">
              Incredible India
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Crafted by the Ministry of Tourism · Government of India
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <Link href="#experiences" className="transition hover:text-slate-900">
              Experiences
            </Link>
            <Link href="#destinations" className="transition hover:text-slate-900">
              Destinations
            </Link>
            <Link href="#festivals" className="transition hover:text-slate-900">
              Festivals
            </Link>
            <Link href="#journeys" className="transition hover:text-slate-900">
              Journeys
            </Link>
            <Link href="#insights" className="transition hover:text-slate-900">
              Travel Intelligence
            </Link>
          </div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Incredible India. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
