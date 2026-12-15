import { useState } from 'react';
import {
  Award,
  FileText,
  Headphones,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  COVERAGE_CITIES,
  FLEET_VEHICLES,
  IMAGES,
} from '../data/catalog';
import { SenegalCoverageMap } from '../components/SenegalCoverageMap';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedCity, setSelectedCity] = useState<string>('Dakar');

  return (
    <div className="flex-1 flex flex-col">
      {/* SECTION 2 : HERO */}
      <section
        id="accueil"
        className="relative w-full overflow-hidden bg-brand-navy py-16 lg:py-24 min-h-[540px] lg:min-h-[600px] flex items-center"
      >
        <img
          src={IMAGES.heroFleet}
          alt="Flotte de véhicules utilitaires AL MOUHID TRANSPORT au Sénégal"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-brand-navy/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-brand-navy/95 lg:via-brand-navy/85 lg:to-brand-navy/45"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="w-12 h-1 bg-brand-gold" aria-hidden="true" />
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[52px] lg:leading-[60px] tracking-tight text-brand-white text-balance">
              Partout au Sénégal, vos bagages voyagent en sécurité
            </h1>
            <p className="font-body text-lg text-brand-white/95 text-pretty max-w-prose">
              Des solutions de transport fiables pour vos déménagements, marchandises et
              livraisons, avec un accompagnement adapté à vos besoins.
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href={BRAND_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-brand-white text-brand-navy font-label text-[15px] font-semibold transition-colors hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{BRAND_CONTACT.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/devis')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-brand-gold text-on-brand-gold font-label text-[15px] font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-white whitespace-nowrap cursor-pointer"
              >
                <span>Demander un devis</span>
              </button>

              <a
                href="#vehicules"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('vehicules')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-brand-white/40 bg-brand-navy/45 text-brand-white font-label text-[15px] font-semibold transition-colors hover:bg-brand-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold whitespace-nowrap"
              >
                <span>Découvrir nos véhicules</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 : NOTRE FLOTTE DE VÉHICULES */}
      <section id="vehicules" className="w-full bg-light-surface py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-8">
          <header className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-3xl lg:text-4xl text-light-on-surface text-balance">
              Notre flotte de véhicules
            </h2>
            <p className="font-body text-base text-light-on-surface-variant text-pretty">
              Comparez nos quatre catégories de véhicules et demandez un devis adapté à votre
              chargement.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {FLEET_VEHICLES.map((vehicle) => (
              <article
                key={vehicle.id}
                className="flex flex-col h-full overflow-hidden rounded-md bg-light-surface border border-light-outline-variant/60 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`w-full aspect-[4/3] border-b border-light-outline-variant/40 overflow-hidden flex items-center justify-center ${
                    vehicle.imageMode === 'contain'
                      ? 'bg-light-surface p-2'
                      : 'bg-light-surface-container-low'
                  }`}
                >
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} AL MOUHID TRANSPORT`}
                    className={`w-full h-full ${
                      vehicle.imageMode === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="flex flex-col gap-3 p-4 flex-1">
                  <header className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-light-secondary">
                      {vehicle.dimensionTag}
                    </span>
                    <h3 className="font-title font-semibold text-base text-light-on-surface">
                      {vehicle.name}
                    </h3>
                  </header>
                  <p className="font-body text-sm text-light-on-surface-variant text-pretty flex-1 leading-relaxed">
                    {vehicle.description}
                  </p>
                  <div className="pt-2 mt-auto">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(`/devis?vehicule=${encodeURIComponent(vehicle.name)}`)
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary text-light-on-primary font-label text-[15px] font-semibold transition-colors hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
                    >
                      <span>Demander un devis</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 : NOTRE COUVERTURE GÉOGRAPHIQUE */}
      <section className="w-full bg-light-surface-container-low py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <header className="flex flex-col gap-2.5">
              <h2 className="font-headline text-3xl lg:text-4xl text-light-on-surface text-balance">
                Nous transportons vos biens partout au Sénégal.
              </h2>
              <p className="font-body text-base text-light-on-surface-variant text-pretty leading-relaxed">
                Nos équipes assurent vos déplacements de marchandises et déménagements sur
                l&apos;ensemble du territoire national, depuis Dakar vers toutes les régions du
                pays.
              </p>
            </header>

            <div className="grid grid-cols-2 gap-3">
              {COVERAGE_CITIES.map((city) => {
                const isSelected = selectedCity === city.name;
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setSelectedCity(city.name)}
                    className={`flex items-center gap-2.5 p-3 rounded border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-brand-navy text-brand-white border-brand-navy'
                        : 'bg-light-surface text-light-on-surface border-light-outline-variant/60 hover:border-brand-gold'
                    }`}
                  >
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-brand-gold' : 'text-light-secondary'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-sm font-semibold">{city.name}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-body text-sm text-light-on-surface-variant">
              Villes présentées à titre illustratif : notre service couvre l&apos;ensemble des
              régions du Sénégal sur demande.
            </p>
          </div>

          <div className="lg:col-span-7">
            <SenegalCoverageMap
              selectedCity={selectedCity}
              onSelectCity={(city) => setSelectedCity(city)}
            />
          </div>
        </div>
      </section>

      {/* SECTION 6 : POURQUOI NOUS CHOISIR ? */}
      <section id="a-propos" className="w-full bg-light-surface py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-8">
          <header className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-3xl lg:text-4xl text-light-on-surface text-balance">
              Pourquoi choisir Al Mouhid Transport ?
            </h2>
            <p className="font-body text-base text-light-on-surface-variant text-pretty">
              Des engagements concrets pour assurer la préparation, la protection et la
              tranquillité de chacun de vos transports.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="flex flex-col justify-between h-full p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant/50">
              <div className="flex flex-col gap-4">
                <div className="w-11 h-11 rounded bg-brand-navy flex items-center justify-center text-brand-gold">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-lg text-light-on-surface">
                  Plus de dix ans d&apos;expérience
                </h3>
                <p className="font-body text-base text-light-on-surface-variant text-pretty">
                  Une connaissance approfondie des itinéraires et des exigences du transport routier
                  au Sénégal.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between h-full p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant/50">
              <div className="flex flex-col gap-4">
                <div className="w-11 h-11 rounded bg-brand-navy flex items-center justify-center text-brand-gold">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-lg text-light-on-surface">
                  Sécurité des biens
                </h3>
                <p className="font-body text-base text-light-on-surface-variant text-pretty">
                  Manipulation précautionneuse, arrimage adapté et vigilance constante du départ
                  jusqu&apos;à la remise.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between h-full p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant/50">
              <div className="flex flex-col gap-4">
                <div className="w-11 h-11 rounded bg-brand-navy flex items-center justify-center text-brand-gold">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-lg text-light-on-surface">
                  Accompagnement personnalisé
                </h3>
                <p className="font-body text-base text-light-on-surface-variant text-pretty">
                  Une équipe disponible, un suivi attentif et des échanges directs pour organiser
                  chaque étape selon vos contraintes.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between h-full p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant/50">
              <div className="flex flex-col gap-4">
                <div className="w-11 h-11 rounded bg-brand-navy flex items-center justify-center text-brand-gold">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-lg text-light-on-surface">
                  Flotte adaptée et devis sur mesure
                </h3>
                <p className="font-body text-base text-light-on-surface-variant text-pretty">
                  Des véhicules adaptés à différents volumes et des propositions transparentes
                  ajustées à votre chargement et à votre trajet.
                </p>
              </div>
            </article>

            {/* Engagement 5 (Mis en avant) : Service d'emballage soigné */}
            <article className="md:col-span-2 grid grid-cols-1 md:grid-cols-12 items-stretch overflow-hidden rounded-md bg-light-surface-container-low border border-light-outline-variant/50">
              <div className="md:col-span-7 p-6 lg:p-8 flex flex-col justify-center gap-4">
                <div className="w-11 h-11 rounded bg-brand-navy flex items-center justify-center text-brand-gold">
                  <Package className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-xl text-light-on-surface">
                  Un service d&apos;emballage soigné
                </h3>
                <p className="font-body text-base text-light-on-surface-variant text-pretty max-w-prose">
                  Nous proposons un service d&apos;emballage pour protéger vos meubles,
                  marchandises, cartons et équipements avant leur transport. Une préparation adaptée
                  pour contribuer à préserver vos biens tout au long du trajet.
                </p>
              </div>
              <div className="md:col-span-5 min-h-[220px] bg-light-surface-container overflow-hidden">
                <img
                  src={IMAGES.packagingTeam}
                  alt="Équipe AL MOUHID TRANSPORT préparant et emballant soigneusement des meubles et cartons avant transport"
                  className="w-full h-full object-cover"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 7 : CALL TO ACTION */}
      <section className="w-full bg-brand-navy py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col items-center text-center gap-6">
          <div className="w-12 h-1 bg-brand-gold" aria-hidden="true" />
          <h2 className="font-headline text-3xl lg:text-4xl text-brand-white text-balance max-w-2xl">
            Vous avez un transport à organiser ?
          </h2>
          <p className="font-body text-lg text-light-on-primary-container text-pretty max-w-prose">
            Parlez-nous de votre projet et obtenez un devis adapté à vos besoins.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/devis')}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-brand-gold text-on-brand-gold font-label text-[15px] font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Demander mon devis</span>
            </button>

            <a
              href={BRAND_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-brand-white/30 text-brand-white font-label text-[15px] font-semibold transition-colors hover:bg-brand-white/10"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Échanger sur WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
